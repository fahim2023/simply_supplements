(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))u(c);new MutationObserver(c=>{for(const m of c)if(m.type==="childList")for(const h of m.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&u(h)}).observe(document,{childList:!0,subtree:!0});function s(c){const m={};return c.integrity&&(m.integrity=c.integrity),c.referrerPolicy&&(m.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?m.credentials="include":c.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function u(c){if(c.ep)return;c.ep=!0;const m=s(c);fetch(c.href,m)}})();var Cl={exports:{}},jr={},Nl={exports:{}},te={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ed;function cp(){if(ed)return te;ed=1;var i=Symbol.for("react.element"),a=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),u=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),m=Symbol.for("react.provider"),h=Symbol.for("react.context"),y=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),w=Symbol.for("react.memo"),S=Symbol.for("react.lazy"),A=Symbol.iterator;function N(P){return P===null||typeof P!="object"?null:(P=A&&P[A]||P["@@iterator"],typeof P=="function"?P:null)}var B={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},L=Object.assign,D={};function R(P,F,ee){this.props=P,this.context=F,this.refs=D,this.updater=ee||B}R.prototype.isReactComponent={},R.prototype.setState=function(P,F){if(typeof P!="object"&&typeof P!="function"&&P!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,P,F,"setState")},R.prototype.forceUpdate=function(P){this.updater.enqueueForceUpdate(this,P,"forceUpdate")};function _(){}_.prototype=R.prototype;function U(P,F,ee){this.props=P,this.context=F,this.refs=D,this.updater=ee||B}var M=U.prototype=new _;M.constructor=U,L(M,R.prototype),M.isPureReactComponent=!0;var W=Array.isArray,Z=Object.prototype.hasOwnProperty,ne={current:null},ie={key:!0,ref:!0,__self:!0,__source:!0};function oe(P,F,ee){var re,le={},se=null,me=null;if(F!=null)for(re in F.ref!==void 0&&(me=F.ref),F.key!==void 0&&(se=""+F.key),F)Z.call(F,re)&&!ie.hasOwnProperty(re)&&(le[re]=F[re]);var ce=arguments.length-2;if(ce===1)le.children=ee;else if(1<ce){for(var ye=Array(ce),Ye=0;Ye<ce;Ye++)ye[Ye]=arguments[Ye+2];le.children=ye}if(P&&P.defaultProps)for(re in ce=P.defaultProps,ce)le[re]===void 0&&(le[re]=ce[re]);return{$$typeof:i,type:P,key:se,ref:me,props:le,_owner:ne.current}}function pe(P,F){return{$$typeof:i,type:P.type,key:F,ref:P.ref,props:P.props,_owner:P._owner}}function Ce(P){return typeof P=="object"&&P!==null&&P.$$typeof===i}function rn(P){var F={"=":"=0",":":"=2"};return"$"+P.replace(/[=:]/g,function(ee){return F[ee]})}var Pn=/\/+/g;function $e(P,F){return typeof P=="object"&&P!==null&&P.key!=null?rn(""+P.key):F.toString(36)}function dn(P,F,ee,re,le){var se=typeof P;(se==="undefined"||se==="boolean")&&(P=null);var me=!1;if(P===null)me=!0;else switch(se){case"string":case"number":me=!0;break;case"object":switch(P.$$typeof){case i:case a:me=!0}}if(me)return me=P,le=le(me),P=re===""?"."+$e(me,0):re,W(le)?(ee="",P!=null&&(ee=P.replace(Pn,"$&/")+"/"),dn(le,F,ee,"",function(Ye){return Ye})):le!=null&&(Ce(le)&&(le=pe(le,ee+(!le.key||me&&me.key===le.key?"":(""+le.key).replace(Pn,"$&/")+"/")+P)),F.push(le)),1;if(me=0,re=re===""?".":re+":",W(P))for(var ce=0;ce<P.length;ce++){se=P[ce];var ye=re+$e(se,ce);me+=dn(se,F,ee,ye,le)}else if(ye=N(P),typeof ye=="function")for(P=ye.call(P),ce=0;!(se=P.next()).done;)se=se.value,ye=re+$e(se,ce++),me+=dn(se,F,ee,ye,le);else if(se==="object")throw F=String(P),Error("Objects are not valid as a React child (found: "+(F==="[object Object]"?"object with keys {"+Object.keys(P).join(", ")+"}":F)+"). If you meant to render a collection of children, use an array instead.");return me}function xn(P,F,ee){if(P==null)return P;var re=[],le=0;return dn(P,re,"","",function(se){return F.call(ee,se,le++)}),re}function He(P){if(P._status===-1){var F=P._result;F=F(),F.then(function(ee){(P._status===0||P._status===-1)&&(P._status=1,P._result=ee)},function(ee){(P._status===0||P._status===-1)&&(P._status=2,P._result=ee)}),P._status===-1&&(P._status=0,P._result=F)}if(P._status===1)return P._result.default;throw P._result}var xe={current:null},j={transition:null},J={ReactCurrentDispatcher:xe,ReactCurrentBatchConfig:j,ReactCurrentOwner:ne};function G(){throw Error("act(...) is not supported in production builds of React.")}return te.Children={map:xn,forEach:function(P,F,ee){xn(P,function(){F.apply(this,arguments)},ee)},count:function(P){var F=0;return xn(P,function(){F++}),F},toArray:function(P){return xn(P,function(F){return F})||[]},only:function(P){if(!Ce(P))throw Error("React.Children.only expected to receive a single React element child.");return P}},te.Component=R,te.Fragment=s,te.Profiler=c,te.PureComponent=U,te.StrictMode=u,te.Suspense=p,te.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=J,te.act=G,te.cloneElement=function(P,F,ee){if(P==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+P+".");var re=L({},P.props),le=P.key,se=P.ref,me=P._owner;if(F!=null){if(F.ref!==void 0&&(se=F.ref,me=ne.current),F.key!==void 0&&(le=""+F.key),P.type&&P.type.defaultProps)var ce=P.type.defaultProps;for(ye in F)Z.call(F,ye)&&!ie.hasOwnProperty(ye)&&(re[ye]=F[ye]===void 0&&ce!==void 0?ce[ye]:F[ye])}var ye=arguments.length-2;if(ye===1)re.children=ee;else if(1<ye){ce=Array(ye);for(var Ye=0;Ye<ye;Ye++)ce[Ye]=arguments[Ye+2];re.children=ce}return{$$typeof:i,type:P.type,key:le,ref:se,props:re,_owner:me}},te.createContext=function(P){return P={$$typeof:h,_currentValue:P,_currentValue2:P,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},P.Provider={$$typeof:m,_context:P},P.Consumer=P},te.createElement=oe,te.createFactory=function(P){var F=oe.bind(null,P);return F.type=P,F},te.createRef=function(){return{current:null}},te.forwardRef=function(P){return{$$typeof:y,render:P}},te.isValidElement=Ce,te.lazy=function(P){return{$$typeof:S,_payload:{_status:-1,_result:P},_init:He}},te.memo=function(P,F){return{$$typeof:w,type:P,compare:F===void 0?null:F}},te.startTransition=function(P){var F=j.transition;j.transition={};try{P()}finally{j.transition=F}},te.unstable_act=G,te.useCallback=function(P,F){return xe.current.useCallback(P,F)},te.useContext=function(P){return xe.current.useContext(P)},te.useDebugValue=function(){},te.useDeferredValue=function(P){return xe.current.useDeferredValue(P)},te.useEffect=function(P,F){return xe.current.useEffect(P,F)},te.useId=function(){return xe.current.useId()},te.useImperativeHandle=function(P,F,ee){return xe.current.useImperativeHandle(P,F,ee)},te.useInsertionEffect=function(P,F){return xe.current.useInsertionEffect(P,F)},te.useLayoutEffect=function(P,F){return xe.current.useLayoutEffect(P,F)},te.useMemo=function(P,F){return xe.current.useMemo(P,F)},te.useReducer=function(P,F,ee){return xe.current.useReducer(P,F,ee)},te.useRef=function(P){return xe.current.useRef(P)},te.useState=function(P){return xe.current.useState(P)},te.useSyncExternalStore=function(P,F,ee){return xe.current.useSyncExternalStore(P,F,ee)},te.useTransition=function(){return xe.current.useTransition()},te.version="18.3.1",te}var nd;function Co(){return nd||(nd=1,Nl.exports=cp()),Nl.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var td;function dp(){if(td)return jr;td=1;var i=Co(),a=Symbol.for("react.element"),s=Symbol.for("react.fragment"),u=Object.prototype.hasOwnProperty,c=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,m={key:!0,ref:!0,__self:!0,__source:!0};function h(y,p,w){var S,A={},N=null,B=null;w!==void 0&&(N=""+w),p.key!==void 0&&(N=""+p.key),p.ref!==void 0&&(B=p.ref);for(S in p)u.call(p,S)&&!m.hasOwnProperty(S)&&(A[S]=p[S]);if(y&&y.defaultProps)for(S in p=y.defaultProps,p)A[S]===void 0&&(A[S]=p[S]);return{$$typeof:a,type:y,key:N,ref:B,props:A,_owner:c.current}}return jr.Fragment=s,jr.jsx=h,jr.jsxs=h,jr}var rd;function mp(){return rd||(rd=1,Cl.exports=dp()),Cl.exports}var b=mp(),C=Co(),zr={},id;function fp(){if(id)return zr;id=1,Object.defineProperty(zr,"__esModule",{value:!0}),zr.parse=h,zr.serialize=w;const i=/^[\u0021-\u003A\u003C\u003E-\u007E]+$/,a=/^[\u0021-\u003A\u003C-\u007E]*$/,s=/^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i,u=/^[\u0020-\u003A\u003D-\u007E]*$/,c=Object.prototype.toString,m=(()=>{const N=function(){};return N.prototype=Object.create(null),N})();function h(N,B){const L=new m,D=N.length;if(D<2)return L;const R=(B==null?void 0:B.decode)||S;let _=0;do{const U=N.indexOf("=",_);if(U===-1)break;const M=N.indexOf(";",_),W=M===-1?D:M;if(U>W){_=N.lastIndexOf(";",U-1)+1;continue}const Z=y(N,_,U),ne=p(N,U,Z),ie=N.slice(Z,ne);if(L[ie]===void 0){let oe=y(N,U+1,W),pe=p(N,W,oe);const Ce=R(N.slice(oe,pe));L[ie]=Ce}_=W+1}while(_<D);return L}function y(N,B,L){do{const D=N.charCodeAt(B);if(D!==32&&D!==9)return B}while(++B<L);return L}function p(N,B,L){for(;B>L;){const D=N.charCodeAt(--B);if(D!==32&&D!==9)return B+1}return L}function w(N,B,L){const D=(L==null?void 0:L.encode)||encodeURIComponent;if(!i.test(N))throw new TypeError(`argument name is invalid: ${N}`);const R=D(B);if(!a.test(R))throw new TypeError(`argument val is invalid: ${B}`);let _=N+"="+R;if(!L)return _;if(L.maxAge!==void 0){if(!Number.isInteger(L.maxAge))throw new TypeError(`option maxAge is invalid: ${L.maxAge}`);_+="; Max-Age="+L.maxAge}if(L.domain){if(!s.test(L.domain))throw new TypeError(`option domain is invalid: ${L.domain}`);_+="; Domain="+L.domain}if(L.path){if(!u.test(L.path))throw new TypeError(`option path is invalid: ${L.path}`);_+="; Path="+L.path}if(L.expires){if(!A(L.expires)||!Number.isFinite(L.expires.valueOf()))throw new TypeError(`option expires is invalid: ${L.expires}`);_+="; Expires="+L.expires.toUTCString()}if(L.httpOnly&&(_+="; HttpOnly"),L.secure&&(_+="; Secure"),L.partitioned&&(_+="; Partitioned"),L.priority)switch(typeof L.priority=="string"?L.priority.toLowerCase():void 0){case"low":_+="; Priority=Low";break;case"medium":_+="; Priority=Medium";break;case"high":_+="; Priority=High";break;default:throw new TypeError(`option priority is invalid: ${L.priority}`)}if(L.sameSite)switch(typeof L.sameSite=="string"?L.sameSite.toLowerCase():L.sameSite){case!0:case"strict":_+="; SameSite=Strict";break;case"lax":_+="; SameSite=Lax";break;case"none":_+="; SameSite=None";break;default:throw new TypeError(`option sameSite is invalid: ${L.sameSite}`)}return _}function S(N){if(N.indexOf("%")===-1)return N;try{return decodeURIComponent(N)}catch{return N}}function A(N){return c.call(N)==="[object Date]"}return zr}fp();/**
 * react-router v7.1.5
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var od="popstate";function pp(i={}){function a(u,c){let{pathname:m,search:h,hash:y}=u.location;return jl("",{pathname:m,search:h,hash:y},c.state&&c.state.usr||null,c.state&&c.state.key||"default")}function s(u,c){return typeof c=="string"?c:qr(c)}return gp(a,s,null,i)}function Pe(i,a){if(i===!1||i===null||typeof i>"u")throw new Error(a)}function An(i,a){if(!i){typeof console<"u"&&console.warn(a);try{throw new Error(a)}catch{}}}function hp(){return Math.random().toString(36).substring(2,10)}function ad(i,a){return{usr:i.state,key:i.key,idx:a}}function jl(i,a,s=null,u){return{pathname:typeof i=="string"?i:i.pathname,search:"",hash:"",...typeof a=="string"?Xt(a):a,state:s,key:a&&a.key||u||hp()}}function qr({pathname:i="/",search:a="",hash:s=""}){return a&&a!=="?"&&(i+=a.charAt(0)==="?"?a:"?"+a),s&&s!=="#"&&(i+=s.charAt(0)==="#"?s:"#"+s),i}function Xt(i){let a={};if(i){let s=i.indexOf("#");s>=0&&(a.hash=i.substring(s),i=i.substring(0,s));let u=i.indexOf("?");u>=0&&(a.search=i.substring(u),i=i.substring(0,u)),i&&(a.pathname=i)}return a}function gp(i,a,s,u={}){let{window:c=document.defaultView,v5Compat:m=!1}=u,h=c.history,y="POP",p=null,w=S();w==null&&(w=0,h.replaceState({...h.state,idx:w},""));function S(){return(h.state||{idx:null}).idx}function A(){y="POP";let R=S(),_=R==null?null:R-w;w=R,p&&p({action:y,location:D.location,delta:_})}function N(R,_){y="PUSH";let U=jl(D.location,R,_);w=S()+1;let M=ad(U,w),W=D.createHref(U);try{h.pushState(M,"",W)}catch(Z){if(Z instanceof DOMException&&Z.name==="DataCloneError")throw Z;c.location.assign(W)}m&&p&&p({action:y,location:D.location,delta:1})}function B(R,_){y="REPLACE";let U=jl(D.location,R,_);w=S();let M=ad(U,w),W=D.createHref(U);h.replaceState(M,"",W),m&&p&&p({action:y,location:D.location,delta:0})}function L(R){let _=c.location.origin!=="null"?c.location.origin:c.location.href,U=typeof R=="string"?R:qr(R);return U=U.replace(/ $/,"%20"),Pe(_,`No window.location.(origin|href) available to create URL for href: ${U}`),new URL(U,_)}let D={get action(){return y},get location(){return i(c,h)},listen(R){if(p)throw new Error("A history only accepts one active listener");return c.addEventListener(od,A),p=R,()=>{c.removeEventListener(od,A),p=null}},createHref(R){return a(c,R)},createURL:L,encodeLocation(R){let _=L(R);return{pathname:_.pathname,search:_.search,hash:_.hash}},push:N,replace:B,go(R){return h.go(R)}};return D}function Ld(i,a,s="/"){return yp(i,a,s,!1)}function yp(i,a,s,u){let c=typeof a=="string"?Xt(a):a,m=lt(c.pathname||"/",s);if(m==null)return null;let h=Td(i);vp(h);let y=null;for(let p=0;y==null&&p<h.length;++p){let w=Rp(m);y=Np(h[p],w,u)}return y}function Td(i,a=[],s=[],u=""){let c=(m,h,y)=>{let p={relativePath:y===void 0?m.path||"":y,caseSensitive:m.caseSensitive===!0,childrenIndex:h,route:m};p.relativePath.startsWith("/")&&(Pe(p.relativePath.startsWith(u),`Absolute route path "${p.relativePath}" nested under path "${u}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),p.relativePath=p.relativePath.slice(u.length));let w=Dn([u,p.relativePath]),S=s.concat(p);m.children&&m.children.length>0&&(Pe(m.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${w}".`),Td(m.children,a,S,w)),!(m.path==null&&!m.index)&&a.push({path:w,score:Ep(w,m.index),routesMeta:S})};return i.forEach((m,h)=>{var y;if(m.path===""||!((y=m.path)!=null&&y.includes("?")))c(m,h);else for(let p of Bd(m.path))c(m,h,p)}),a}function Bd(i){let a=i.split("/");if(a.length===0)return[];let[s,...u]=a,c=s.endsWith("?"),m=s.replace(/\?$/,"");if(u.length===0)return c?[m,""]:[m];let h=Bd(u.join("/")),y=[];return y.push(...h.map(p=>p===""?m:[m,p].join("/"))),c&&y.push(...h),y.map(p=>i.startsWith("/")&&p===""?"/":p)}function vp(i){i.sort((a,s)=>a.score!==s.score?s.score-a.score:Cp(a.routesMeta.map(u=>u.childrenIndex),s.routesMeta.map(u=>u.childrenIndex)))}var wp=/^:[\w-]+$/,bp=3,Pp=2,xp=1,kp=10,Sp=-2,ld=i=>i==="*";function Ep(i,a){let s=i.split("/"),u=s.length;return s.some(ld)&&(u+=Sp),a&&(u+=Pp),s.filter(c=>!ld(c)).reduce((c,m)=>c+(wp.test(m)?bp:m===""?xp:kp),u)}function Cp(i,a){return i.length===a.length&&i.slice(0,-1).every((u,c)=>u===a[c])?i[i.length-1]-a[a.length-1]:0}function Np(i,a,s=!1){let{routesMeta:u}=i,c={},m="/",h=[];for(let y=0;y<u.length;++y){let p=u[y],w=y===u.length-1,S=m==="/"?a:a.slice(m.length)||"/",A=wo({path:p.relativePath,caseSensitive:p.caseSensitive,end:w},S),N=p.route;if(!A&&w&&s&&!u[u.length-1].route.index&&(A=wo({path:p.relativePath,caseSensitive:p.caseSensitive,end:!1},S)),!A)return null;Object.assign(c,A.params),h.push({params:c,pathname:Dn([m,A.pathname]),pathnameBase:Fp(Dn([m,A.pathnameBase])),route:N}),A.pathnameBase!=="/"&&(m=Dn([m,A.pathnameBase]))}return h}function wo(i,a){typeof i=="string"&&(i={path:i,caseSensitive:!1,end:!0});let[s,u]=Ap(i.path,i.caseSensitive,i.end),c=a.match(s);if(!c)return null;let m=c[0],h=m.replace(/(.)\/+$/,"$1"),y=c.slice(1);return{params:u.reduce((w,{paramName:S,isOptional:A},N)=>{if(S==="*"){let L=y[N]||"";h=m.slice(0,m.length-L.length).replace(/(.)\/+$/,"$1")}const B=y[N];return A&&!B?w[S]=void 0:w[S]=(B||"").replace(/%2F/g,"/"),w},{}),pathname:m,pathnameBase:h,pattern:i}}function Ap(i,a=!1,s=!0){An(i==="*"||!i.endsWith("*")||i.endsWith("/*"),`Route path "${i}" will be treated as if it were "${i.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${i.replace(/\*$/,"/*")}".`);let u=[],c="^"+i.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(h,y,p)=>(u.push({paramName:y,isOptional:p!=null}),p?"/?([^\\/]+)?":"/([^\\/]+)"));return i.endsWith("*")?(u.push({paramName:"*"}),c+=i==="*"||i==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):s?c+="\\/*$":i!==""&&i!=="/"&&(c+="(?:(?=\\/|$))"),[new RegExp(c,a?void 0:"i"),u]}function Rp(i){try{return i.split("/").map(a=>decodeURIComponent(a).replace(/\//g,"%2F")).join("/")}catch(a){return An(!1,`The URL path "${i}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${a}).`),i}}function lt(i,a){if(a==="/")return i;if(!i.toLowerCase().startsWith(a.toLowerCase()))return null;let s=a.endsWith("/")?a.length-1:a.length,u=i.charAt(s);return u&&u!=="/"?null:i.slice(s)||"/"}function Lp(i,a="/"){let{pathname:s,search:u="",hash:c=""}=typeof i=="string"?Xt(i):i;return{pathname:s?s.startsWith("/")?s:Tp(s,a):a,search:Ip(u),hash:_p(c)}}function Tp(i,a){let s=a.replace(/\/+$/,"").split("/");return i.split("/").forEach(c=>{c===".."?s.length>1&&s.pop():c!=="."&&s.push(c)}),s.length>1?s.join("/"):"/"}function Al(i,a,s,u){return`Cannot include a '${i}' character in a manually specified \`to.${a}\` field [${JSON.stringify(u)}].  Please separate it out to the \`to.${s}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Bp(i){return i.filter((a,s)=>s===0||a.route.path&&a.route.path.length>0)}function Fd(i){let a=Bp(i);return a.map((s,u)=>u===a.length-1?s.pathname:s.pathnameBase)}function Id(i,a,s,u=!1){let c;typeof i=="string"?c=Xt(i):(c={...i},Pe(!c.pathname||!c.pathname.includes("?"),Al("?","pathname","search",c)),Pe(!c.pathname||!c.pathname.includes("#"),Al("#","pathname","hash",c)),Pe(!c.search||!c.search.includes("#"),Al("#","search","hash",c)));let m=i===""||c.pathname==="",h=m?"/":c.pathname,y;if(h==null)y=s;else{let A=a.length-1;if(!u&&h.startsWith("..")){let N=h.split("/");for(;N[0]==="..";)N.shift(),A-=1;c.pathname=N.join("/")}y=A>=0?a[A]:"/"}let p=Lp(c,y),w=h&&h!=="/"&&h.endsWith("/"),S=(m||h===".")&&s.endsWith("/");return!p.pathname.endsWith("/")&&(w||S)&&(p.pathname+="/"),p}var Dn=i=>i.join("/").replace(/\/\/+/g,"/"),Fp=i=>i.replace(/\/+$/,"").replace(/^\/*/,"/"),Ip=i=>!i||i==="?"?"":i.startsWith("?")?i:"?"+i,_p=i=>!i||i==="#"?"":i.startsWith("#")?i:"#"+i;function Vp(i){return i!=null&&typeof i.status=="number"&&typeof i.statusText=="string"&&typeof i.internal=="boolean"&&"data"in i}var _d=["POST","PUT","PATCH","DELETE"];new Set(_d);var Mp=["GET",..._d];new Set(Mp);var er=C.createContext(null);er.displayName="DataRouter";var No=C.createContext(null);No.displayName="DataRouterState";var Vd=C.createContext({isTransitioning:!1});Vd.displayName="ViewTransition";var Op=C.createContext(new Map);Op.displayName="Fetchers";var Dp=C.createContext(null);Dp.displayName="Await";var Rn=C.createContext(null);Rn.displayName="Navigation";var Zr=C.createContext(null);Zr.displayName="Location";var Ln=C.createContext({outlet:null,matches:[],isDataRoute:!1});Ln.displayName="Route";var ql=C.createContext(null);ql.displayName="RouteError";function jp(i,{relative:a}={}){Pe(Jr(),"useHref() may be used only in the context of a <Router> component.");let{basename:s,navigator:u}=C.useContext(Rn),{hash:c,pathname:m,search:h}=Xr(i,{relative:a}),y=m;return s!=="/"&&(y=m==="/"?s:Dn([s,m])),u.createHref({pathname:y,search:h,hash:c})}function Jr(){return C.useContext(Zr)!=null}function Et(){return Pe(Jr(),"useLocation() may be used only in the context of a <Router> component."),C.useContext(Zr).location}var Md="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function Od(i){C.useContext(Rn).static||C.useLayoutEffect(i)}function zp(){let{isDataRoute:i}=C.useContext(Ln);return i?nh():Hp()}function Hp(){Pe(Jr(),"useNavigate() may be used only in the context of a <Router> component.");let i=C.useContext(er),{basename:a,navigator:s}=C.useContext(Rn),{matches:u}=C.useContext(Ln),{pathname:c}=Et(),m=JSON.stringify(Fd(u)),h=C.useRef(!1);return Od(()=>{h.current=!0}),C.useCallback((p,w={})=>{if(An(h.current,Md),!h.current)return;if(typeof p=="number"){s.go(p);return}let S=Id(p,JSON.parse(m),c,w.relative==="path");i==null&&a!=="/"&&(S.pathname=S.pathname==="/"?a:Dn([a,S.pathname])),(w.replace?s.replace:s.push)(S,w.state,w)},[a,s,m,c,i])}C.createContext(null);function Up(){let{matches:i}=C.useContext(Ln),a=i[i.length-1];return a?a.params:{}}function Xr(i,{relative:a}={}){let{matches:s}=C.useContext(Ln),{pathname:u}=Et(),c=JSON.stringify(Fd(s));return C.useMemo(()=>Id(i,JSON.parse(c),u,a==="path"),[i,c,u,a])}function Gp(i,a){return Dd(i,a)}function Dd(i,a,s,u){var U;Pe(Jr(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:c,static:m}=C.useContext(Rn),{matches:h}=C.useContext(Ln),y=h[h.length-1],p=y?y.params:{},w=y?y.pathname:"/",S=y?y.pathnameBase:"/",A=y&&y.route;{let M=A&&A.path||"";jd(w,!A||M.endsWith("*")||M.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${w}" (under <Route path="${M}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${M}"> to <Route path="${M==="/"?"*":`${M}/*`}">.`)}let N=Et(),B;if(a){let M=typeof a=="string"?Xt(a):a;Pe(S==="/"||((U=M.pathname)==null?void 0:U.startsWith(S)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${S}" but pathname "${M.pathname}" was given in the \`location\` prop.`),B=M}else B=N;let L=B.pathname||"/",D=L;if(S!=="/"){let M=S.replace(/^\//,"").split("/");D="/"+L.replace(/^\//,"").split("/").slice(M.length).join("/")}let R=!m&&s&&s.matches&&s.matches.length>0?s.matches:Ld(i,{pathname:D});An(A||R!=null,`No routes matched location "${B.pathname}${B.search}${B.hash}" `),An(R==null||R[R.length-1].route.element!==void 0||R[R.length-1].route.Component!==void 0||R[R.length-1].route.lazy!==void 0,`Matched leaf route at location "${B.pathname}${B.search}${B.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let _=$p(R&&R.map(M=>Object.assign({},M,{params:Object.assign({},p,M.params),pathname:Dn([S,c.encodeLocation?c.encodeLocation(M.pathname).pathname:M.pathname]),pathnameBase:M.pathnameBase==="/"?S:Dn([S,c.encodeLocation?c.encodeLocation(M.pathnameBase).pathname:M.pathnameBase])})),h,s,u);return a&&_?C.createElement(Zr.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...B},navigationType:"POP"}},_):_}function Wp(){let i=eh(),a=Vp(i)?`${i.status} ${i.statusText}`:i instanceof Error?i.message:JSON.stringify(i),s=i instanceof Error?i.stack:null,u="rgba(200,200,200, 0.5)",c={padding:"0.5rem",backgroundColor:u},m={padding:"2px 4px",backgroundColor:u},h=null;return console.error("Error handled by React Router default ErrorBoundary:",i),h=C.createElement(C.Fragment,null,C.createElement("p",null,"💿 Hey developer 👋"),C.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",C.createElement("code",{style:m},"ErrorBoundary")," or"," ",C.createElement("code",{style:m},"errorElement")," prop on your route.")),C.createElement(C.Fragment,null,C.createElement("h2",null,"Unexpected Application Error!"),C.createElement("h3",{style:{fontStyle:"italic"}},a),s?C.createElement("pre",{style:c},s):null,h)}var Kp=C.createElement(Wp,null),Qp=class extends C.Component{constructor(i){super(i),this.state={location:i.location,revalidation:i.revalidation,error:i.error}}static getDerivedStateFromError(i){return{error:i}}static getDerivedStateFromProps(i,a){return a.location!==i.location||a.revalidation!=="idle"&&i.revalidation==="idle"?{error:i.error,location:i.location,revalidation:i.revalidation}:{error:i.error!==void 0?i.error:a.error,location:a.location,revalidation:i.revalidation||a.revalidation}}componentDidCatch(i,a){console.error("React Router caught the following error during render",i,a)}render(){return this.state.error!==void 0?C.createElement(Ln.Provider,{value:this.props.routeContext},C.createElement(ql.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function qp({routeContext:i,match:a,children:s}){let u=C.useContext(er);return u&&u.static&&u.staticContext&&(a.route.errorElement||a.route.ErrorBoundary)&&(u.staticContext._deepestRenderedBoundaryId=a.route.id),C.createElement(Ln.Provider,{value:i},s)}function $p(i,a=[],s=null,u=null){if(i==null){if(!s)return null;if(s.errors)i=s.matches;else if(a.length===0&&!s.initialized&&s.matches.length>0)i=s.matches;else return null}let c=i,m=s==null?void 0:s.errors;if(m!=null){let p=c.findIndex(w=>w.route.id&&(m==null?void 0:m[w.route.id])!==void 0);Pe(p>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(m).join(",")}`),c=c.slice(0,Math.min(c.length,p+1))}let h=!1,y=-1;if(s)for(let p=0;p<c.length;p++){let w=c[p];if((w.route.HydrateFallback||w.route.hydrateFallbackElement)&&(y=p),w.route.id){let{loaderData:S,errors:A}=s,N=w.route.loader&&!S.hasOwnProperty(w.route.id)&&(!A||A[w.route.id]===void 0);if(w.route.lazy||N){h=!0,y>=0?c=c.slice(0,y+1):c=[c[0]];break}}}return c.reduceRight((p,w,S)=>{let A,N=!1,B=null,L=null;s&&(A=m&&w.route.id?m[w.route.id]:void 0,B=w.route.errorElement||Kp,h&&(y<0&&S===0?(jd("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),N=!0,L=null):y===S&&(N=!0,L=w.route.hydrateFallbackElement||null)));let D=a.concat(c.slice(0,S+1)),R=()=>{let _;return A?_=B:N?_=L:w.route.Component?_=C.createElement(w.route.Component,null):w.route.element?_=w.route.element:_=p,C.createElement(qp,{match:w,routeContext:{outlet:p,matches:D,isDataRoute:s!=null},children:_})};return s&&(w.route.ErrorBoundary||w.route.errorElement||S===0)?C.createElement(Qp,{location:s.location,revalidation:s.revalidation,component:B,error:A,children:R(),routeContext:{outlet:null,matches:D,isDataRoute:!0}}):R()},null)}function $l(i){return`${i} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Yp(i){let a=C.useContext(er);return Pe(a,$l(i)),a}function Zp(i){let a=C.useContext(No);return Pe(a,$l(i)),a}function Jp(i){let a=C.useContext(Ln);return Pe(a,$l(i)),a}function Yl(i){let a=Jp(i),s=a.matches[a.matches.length-1];return Pe(s.route.id,`${i} can only be used on routes that contain a unique "id"`),s.route.id}function Xp(){return Yl("useRouteId")}function eh(){var u;let i=C.useContext(ql),a=Zp("useRouteError"),s=Yl("useRouteError");return i!==void 0?i:(u=a.errors)==null?void 0:u[s]}function nh(){let{router:i}=Yp("useNavigate"),a=Yl("useNavigate"),s=C.useRef(!1);return Od(()=>{s.current=!0}),C.useCallback(async(c,m={})=>{An(s.current,Md),s.current&&(typeof c=="number"?i.navigate(c):await i.navigate(c,{fromRouteId:a,...m}))},[i,a])}var sd={};function jd(i,a,s){!a&&!sd[i]&&(sd[i]=!0,An(!1,s))}C.memo(th);function th({routes:i,future:a,state:s}){return Dd(i,void 0,s,a)}function Zt(i){Pe(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function rh({basename:i="/",children:a=null,location:s,navigationType:u="POP",navigator:c,static:m=!1}){Pe(!Jr(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let h=i.replace(/^\/*/,"/"),y=C.useMemo(()=>({basename:h,navigator:c,static:m,future:{}}),[h,c,m]);typeof s=="string"&&(s=Xt(s));let{pathname:p="/",search:w="",hash:S="",state:A=null,key:N="default"}=s,B=C.useMemo(()=>{let L=lt(p,h);return L==null?null:{location:{pathname:L,search:w,hash:S,state:A,key:N},navigationType:u}},[h,p,w,S,A,N,u]);return An(B!=null,`<Router basename="${h}"> is not able to match the URL "${p}${w}${S}" because it does not start with the basename, so the <Router> won't render anything.`),B==null?null:C.createElement(Rn.Provider,{value:y},C.createElement(Zr.Provider,{children:a,value:B}))}function ih({children:i,location:a}){return Gp(zl(i),a)}function zl(i,a=[]){let s=[];return C.Children.forEach(i,(u,c)=>{if(!C.isValidElement(u))return;let m=[...a,c];if(u.type===C.Fragment){s.push.apply(s,zl(u.props.children,m));return}Pe(u.type===Zt,`[${typeof u.type=="string"?u.type:u.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Pe(!u.props.index||!u.props.children,"An index route cannot have child routes.");let h={id:u.props.id||m.join("-"),caseSensitive:u.props.caseSensitive,element:u.props.element,Component:u.props.Component,index:u.props.index,path:u.props.path,loader:u.props.loader,action:u.props.action,hydrateFallbackElement:u.props.hydrateFallbackElement,HydrateFallback:u.props.HydrateFallback,errorElement:u.props.errorElement,ErrorBoundary:u.props.ErrorBoundary,hasErrorBoundary:u.props.hasErrorBoundary===!0||u.props.ErrorBoundary!=null||u.props.errorElement!=null,shouldRevalidate:u.props.shouldRevalidate,handle:u.props.handle,lazy:u.props.lazy};u.props.children&&(h.children=zl(u.props.children,m)),s.push(h)}),s}var go="get",yo="application/x-www-form-urlencoded";function Ao(i){return i!=null&&typeof i.tagName=="string"}function oh(i){return Ao(i)&&i.tagName.toLowerCase()==="button"}function ah(i){return Ao(i)&&i.tagName.toLowerCase()==="form"}function lh(i){return Ao(i)&&i.tagName.toLowerCase()==="input"}function sh(i){return!!(i.metaKey||i.altKey||i.ctrlKey||i.shiftKey)}function uh(i,a){return i.button===0&&(!a||a==="_self")&&!sh(i)}var co=null;function ch(){if(co===null)try{new FormData(document.createElement("form"),0),co=!1}catch{co=!0}return co}var dh=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Rl(i){return i!=null&&!dh.has(i)?(An(!1,`"${i}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${yo}"`),null):i}function mh(i,a){let s,u,c,m,h;if(ah(i)){let y=i.getAttribute("action");u=y?lt(y,a):null,s=i.getAttribute("method")||go,c=Rl(i.getAttribute("enctype"))||yo,m=new FormData(i)}else if(oh(i)||lh(i)&&(i.type==="submit"||i.type==="image")){let y=i.form;if(y==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let p=i.getAttribute("formaction")||y.getAttribute("action");if(u=p?lt(p,a):null,s=i.getAttribute("formmethod")||y.getAttribute("method")||go,c=Rl(i.getAttribute("formenctype"))||Rl(y.getAttribute("enctype"))||yo,m=new FormData(y,i),!ch()){let{name:w,type:S,value:A}=i;if(S==="image"){let N=w?`${w}.`:"";m.append(`${N}x`,"0"),m.append(`${N}y`,"0")}else w&&m.append(w,A)}}else{if(Ao(i))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');s=go,u=null,c=yo,h=i}return m&&c==="text/plain"&&(h=m,m=void 0),{action:u,method:s.toLowerCase(),encType:c,formData:m,body:h}}function Zl(i,a){if(i===!1||i===null||typeof i>"u")throw new Error(a)}async function fh(i,a){if(i.id in a)return a[i.id];try{let s=await import(i.module);return a[i.id]=s,s}catch(s){return console.error(`Error loading route module \`${i.module}\`, reloading page...`),console.error(s),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function ph(i){return i==null?!1:i.href==null?i.rel==="preload"&&typeof i.imageSrcSet=="string"&&typeof i.imageSizes=="string":typeof i.rel=="string"&&typeof i.href=="string"}async function hh(i,a,s){let u=await Promise.all(i.map(async c=>{let m=a.routes[c.route.id];if(m){let h=await fh(m,s);return h.links?h.links():[]}return[]}));return wh(u.flat(1).filter(ph).filter(c=>c.rel==="stylesheet"||c.rel==="preload").map(c=>c.rel==="stylesheet"?{...c,rel:"prefetch",as:"style"}:{...c,rel:"prefetch"}))}function ud(i,a,s,u,c,m){let h=(p,w)=>s[w]?p.route.id!==s[w].route.id:!0,y=(p,w)=>{var S;return s[w].pathname!==p.pathname||((S=s[w].route.path)==null?void 0:S.endsWith("*"))&&s[w].params["*"]!==p.params["*"]};return m==="assets"?a.filter((p,w)=>h(p,w)||y(p,w)):m==="data"?a.filter((p,w)=>{var A;let S=u.routes[p.route.id];if(!S||!S.hasLoader)return!1;if(h(p,w)||y(p,w))return!0;if(p.route.shouldRevalidate){let N=p.route.shouldRevalidate({currentUrl:new URL(c.pathname+c.search+c.hash,window.origin),currentParams:((A=s[0])==null?void 0:A.params)||{},nextUrl:new URL(i,window.origin),nextParams:p.params,defaultShouldRevalidate:!0});if(typeof N=="boolean")return N}return!0}):[]}function gh(i,a){return yh(i.map(s=>{let u=a.routes[s.route.id];if(!u)return[];let c=[u.module];return u.imports&&(c=c.concat(u.imports)),c}).flat(1))}function yh(i){return[...new Set(i)]}function vh(i){let a={},s=Object.keys(i).sort();for(let u of s)a[u]=i[u];return a}function wh(i,a){let s=new Set;return new Set(a),i.reduce((u,c)=>{let m=JSON.stringify(vh(c));return s.has(m)||(s.add(m),u.push({key:m,link:c})),u},[])}function bh(i){let a=typeof i=="string"?new URL(i,typeof window>"u"?"server://singlefetch/":window.location.origin):i;return a.pathname==="/"?a.pathname="_root.data":a.pathname=`${a.pathname.replace(/\/$/,"")}.data`,a}function Ph(){let i=C.useContext(er);return Zl(i,"You must render this element inside a <DataRouterContext.Provider> element"),i}function xh(){let i=C.useContext(No);return Zl(i,"You must render this element inside a <DataRouterStateContext.Provider> element"),i}var Jl=C.createContext(void 0);Jl.displayName="FrameworkContext";function zd(){let i=C.useContext(Jl);return Zl(i,"You must render this element inside a <HydratedRouter> element"),i}function kh(i,a){let s=C.useContext(Jl),[u,c]=C.useState(!1),[m,h]=C.useState(!1),{onFocus:y,onBlur:p,onMouseEnter:w,onMouseLeave:S,onTouchStart:A}=a,N=C.useRef(null);C.useEffect(()=>{if(i==="render"&&h(!0),i==="viewport"){let D=_=>{_.forEach(U=>{h(U.isIntersecting)})},R=new IntersectionObserver(D,{threshold:.5});return N.current&&R.observe(N.current),()=>{R.disconnect()}}},[i]),C.useEffect(()=>{if(u){let D=setTimeout(()=>{h(!0)},100);return()=>{clearTimeout(D)}}},[u]);let B=()=>{c(!0)},L=()=>{c(!1),h(!1)};return s?i!=="intent"?[m,N,{}]:[m,N,{onFocus:Hr(y,B),onBlur:Hr(p,L),onMouseEnter:Hr(w,B),onMouseLeave:Hr(S,L),onTouchStart:Hr(A,B)}]:[!1,N,{}]}function Hr(i,a){return s=>{i&&i(s),s.defaultPrevented||a(s)}}function Sh({page:i,...a}){let{router:s}=Ph(),u=C.useMemo(()=>Ld(s.routes,i,s.basename),[s.routes,i,s.basename]);return u?C.createElement(Ch,{page:i,matches:u,...a}):null}function Eh(i){let{manifest:a,routeModules:s}=zd(),[u,c]=C.useState([]);return C.useEffect(()=>{let m=!1;return hh(i,a,s).then(h=>{m||c(h)}),()=>{m=!0}},[i,a,s]),u}function Ch({page:i,matches:a,...s}){let u=Et(),{manifest:c,routeModules:m}=zd(),{loaderData:h,matches:y}=xh(),p=C.useMemo(()=>ud(i,a,y,c,u,"data"),[i,a,y,c,u]),w=C.useMemo(()=>ud(i,a,y,c,u,"assets"),[i,a,y,c,u]),S=C.useMemo(()=>{if(i===u.pathname+u.search+u.hash)return[];let B=new Set,L=!1;if(a.forEach(R=>{var U;let _=c.routes[R.route.id];!_||!_.hasLoader||(!p.some(M=>M.route.id===R.route.id)&&R.route.id in h&&((U=m[R.route.id])!=null&&U.shouldRevalidate)||_.hasClientLoader?L=!0:B.add(R.route.id))}),B.size===0)return[];let D=bh(i);return L&&B.size>0&&D.searchParams.set("_routes",a.filter(R=>B.has(R.route.id)).map(R=>R.route.id).join(",")),[D.pathname+D.search]},[h,u,c,p,a,i,m]),A=C.useMemo(()=>gh(w,c),[w,c]),N=Eh(w);return C.createElement(C.Fragment,null,S.map(B=>C.createElement("link",{key:B,rel:"prefetch",as:"fetch",href:B,...s})),A.map(B=>C.createElement("link",{key:B,rel:"modulepreload",href:B,...s})),N.map(({key:B,link:L})=>C.createElement("link",{key:B,...L})))}function Nh(...i){return a=>{i.forEach(s=>{typeof s=="function"?s(a):s!=null&&(s.current=a)})}}var Hd=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{Hd&&(window.__reactRouterVersion="7.1.5")}catch{}function Ah({basename:i,children:a,window:s}){let u=C.useRef();u.current==null&&(u.current=pp({window:s,v5Compat:!0}));let c=u.current,[m,h]=C.useState({action:c.action,location:c.location}),y=C.useCallback(p=>{C.startTransition(()=>h(p))},[h]);return C.useLayoutEffect(()=>c.listen(y),[c,y]),C.createElement(rh,{basename:i,children:a,location:m.location,navigationType:m.action,navigator:c})}var Ud=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,bn=C.forwardRef(function({onClick:a,discover:s="render",prefetch:u="none",relative:c,reloadDocument:m,replace:h,state:y,target:p,to:w,preventScrollReset:S,viewTransition:A,...N},B){let{basename:L}=C.useContext(Rn),D=typeof w=="string"&&Ud.test(w),R,_=!1;if(typeof w=="string"&&D&&(R=w,Hd))try{let pe=new URL(window.location.href),Ce=w.startsWith("//")?new URL(pe.protocol+w):new URL(w),rn=lt(Ce.pathname,L);Ce.origin===pe.origin&&rn!=null?w=rn+Ce.search+Ce.hash:_=!0}catch{An(!1,`<Link to="${w}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let U=jp(w,{relative:c}),[M,W,Z]=kh(u,N),ne=Th(w,{replace:h,state:y,target:p,preventScrollReset:S,relative:c,viewTransition:A});function ie(pe){a&&a(pe),pe.defaultPrevented||ne(pe)}let oe=C.createElement("a",{...N,...Z,href:R||U,onClick:_||m?a:ie,ref:Nh(B,W),target:p,"data-discover":!D&&s==="render"?"true":void 0});return M&&!D?C.createElement(C.Fragment,null,oe,C.createElement(Sh,{page:U})):oe});bn.displayName="Link";var vo=C.forwardRef(function({"aria-current":a="page",caseSensitive:s=!1,className:u="",end:c=!1,style:m,to:h,viewTransition:y,children:p,...w},S){let A=Xr(h,{relative:w.relative}),N=Et(),B=C.useContext(No),{navigator:L,basename:D}=C.useContext(Rn),R=B!=null&&Vh(A)&&y===!0,_=L.encodeLocation?L.encodeLocation(A).pathname:A.pathname,U=N.pathname,M=B&&B.navigation&&B.navigation.location?B.navigation.location.pathname:null;s||(U=U.toLowerCase(),M=M?M.toLowerCase():null,_=_.toLowerCase()),M&&D&&(M=lt(M,D)||M);const W=_!=="/"&&_.endsWith("/")?_.length-1:_.length;let Z=U===_||!c&&U.startsWith(_)&&U.charAt(W)==="/",ne=M!=null&&(M===_||!c&&M.startsWith(_)&&M.charAt(_.length)==="/"),ie={isActive:Z,isPending:ne,isTransitioning:R},oe=Z?a:void 0,pe;typeof u=="function"?pe=u(ie):pe=[u,Z?"active":null,ne?"pending":null,R?"transitioning":null].filter(Boolean).join(" ");let Ce=typeof m=="function"?m(ie):m;return C.createElement(bn,{...w,"aria-current":oe,className:pe,ref:S,style:Ce,to:h,viewTransition:y},typeof p=="function"?p(ie):p)});vo.displayName="NavLink";var Rh=C.forwardRef(({discover:i="render",fetcherKey:a,navigate:s,reloadDocument:u,replace:c,state:m,method:h=go,action:y,onSubmit:p,relative:w,preventScrollReset:S,viewTransition:A,...N},B)=>{let L=Ih(),D=_h(y,{relative:w}),R=h.toLowerCase()==="get"?"get":"post",_=typeof y=="string"&&Ud.test(y),U=M=>{if(p&&p(M),M.defaultPrevented)return;M.preventDefault();let W=M.nativeEvent.submitter,Z=(W==null?void 0:W.getAttribute("formmethod"))||h;L(W||M.currentTarget,{fetcherKey:a,method:Z,navigate:s,replace:c,state:m,relative:w,preventScrollReset:S,viewTransition:A})};return C.createElement("form",{ref:B,method:R,action:D,onSubmit:u?p:U,...N,"data-discover":!_&&i==="render"?"true":void 0})});Rh.displayName="Form";function Lh(i){return`${i} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Gd(i){let a=C.useContext(er);return Pe(a,Lh(i)),a}function Th(i,{target:a,replace:s,state:u,preventScrollReset:c,relative:m,viewTransition:h}={}){let y=zp(),p=Et(),w=Xr(i,{relative:m});return C.useCallback(S=>{if(uh(S,a)){S.preventDefault();let A=s!==void 0?s:qr(p)===qr(w);y(i,{replace:A,state:u,preventScrollReset:c,relative:m,viewTransition:h})}},[p,y,w,s,u,a,i,c,m,h])}var Bh=0,Fh=()=>`__${String(++Bh)}__`;function Ih(){let{router:i}=Gd("useSubmit"),{basename:a}=C.useContext(Rn),s=Xp();return C.useCallback(async(u,c={})=>{let{action:m,method:h,encType:y,formData:p,body:w}=mh(u,a);if(c.navigate===!1){let S=c.fetcherKey||Fh();await i.fetch(S,s,c.action||m,{preventScrollReset:c.preventScrollReset,formData:p,body:w,formMethod:c.method||h,formEncType:c.encType||y,flushSync:c.flushSync})}else await i.navigate(c.action||m,{preventScrollReset:c.preventScrollReset,formData:p,body:w,formMethod:c.method||h,formEncType:c.encType||y,replace:c.replace,state:c.state,fromRouteId:s,flushSync:c.flushSync,viewTransition:c.viewTransition})},[i,a,s])}function _h(i,{relative:a}={}){let{basename:s}=C.useContext(Rn),u=C.useContext(Ln);Pe(u,"useFormAction must be used inside a RouteContext");let[c]=u.matches.slice(-1),m={...Xr(i||".",{relative:a})},h=Et();if(i==null){m.search=h.search;let y=new URLSearchParams(m.search),p=y.getAll("index");if(p.some(S=>S==="")){y.delete("index"),p.filter(A=>A).forEach(A=>y.append("index",A));let S=y.toString();m.search=S?`?${S}`:""}}return(!i||i===".")&&c.route.index&&(m.search=m.search?m.search.replace(/^\?/,"?index&"):"?index"),s!=="/"&&(m.pathname=m.pathname==="/"?s:Dn([s,m.pathname])),qr(m)}function Vh(i,a={}){let s=C.useContext(Vd);Pe(s!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:u}=Gd("useViewTransitionState"),c=Xr(i,{relative:a.relative});if(!s.isTransitioning)return!1;let m=lt(s.currentLocation.pathname,u)||s.currentLocation.pathname,h=lt(s.nextLocation.pathname,u)||s.nextLocation.pathname;return wo(c.pathname,h)!=null||wo(c.pathname,m)!=null}new TextEncoder;var Ll={exports:{}},qe={},Tl={exports:{}},Bl={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cd;function Mh(){return cd||(cd=1,function(i){function a(j,J){var G=j.length;j.push(J);e:for(;0<G;){var P=G-1>>>1,F=j[P];if(0<c(F,J))j[P]=J,j[G]=F,G=P;else break e}}function s(j){return j.length===0?null:j[0]}function u(j){if(j.length===0)return null;var J=j[0],G=j.pop();if(G!==J){j[0]=G;e:for(var P=0,F=j.length,ee=F>>>1;P<ee;){var re=2*(P+1)-1,le=j[re],se=re+1,me=j[se];if(0>c(le,G))se<F&&0>c(me,le)?(j[P]=me,j[se]=G,P=se):(j[P]=le,j[re]=G,P=re);else if(se<F&&0>c(me,G))j[P]=me,j[se]=G,P=se;else break e}}return J}function c(j,J){var G=j.sortIndex-J.sortIndex;return G!==0?G:j.id-J.id}if(typeof performance=="object"&&typeof performance.now=="function"){var m=performance;i.unstable_now=function(){return m.now()}}else{var h=Date,y=h.now();i.unstable_now=function(){return h.now()-y}}var p=[],w=[],S=1,A=null,N=3,B=!1,L=!1,D=!1,R=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function M(j){for(var J=s(w);J!==null;){if(J.callback===null)u(w);else if(J.startTime<=j)u(w),J.sortIndex=J.expirationTime,a(p,J);else break;J=s(w)}}function W(j){if(D=!1,M(j),!L)if(s(p)!==null)L=!0,He(Z);else{var J=s(w);J!==null&&xe(W,J.startTime-j)}}function Z(j,J){L=!1,D&&(D=!1,_(oe),oe=-1),B=!0;var G=N;try{for(M(J),A=s(p);A!==null&&(!(A.expirationTime>J)||j&&!rn());){var P=A.callback;if(typeof P=="function"){A.callback=null,N=A.priorityLevel;var F=P(A.expirationTime<=J);J=i.unstable_now(),typeof F=="function"?A.callback=F:A===s(p)&&u(p),M(J)}else u(p);A=s(p)}if(A!==null)var ee=!0;else{var re=s(w);re!==null&&xe(W,re.startTime-J),ee=!1}return ee}finally{A=null,N=G,B=!1}}var ne=!1,ie=null,oe=-1,pe=5,Ce=-1;function rn(){return!(i.unstable_now()-Ce<pe)}function Pn(){if(ie!==null){var j=i.unstable_now();Ce=j;var J=!0;try{J=ie(!0,j)}finally{J?$e():(ne=!1,ie=null)}}else ne=!1}var $e;if(typeof U=="function")$e=function(){U(Pn)};else if(typeof MessageChannel<"u"){var dn=new MessageChannel,xn=dn.port2;dn.port1.onmessage=Pn,$e=function(){xn.postMessage(null)}}else $e=function(){R(Pn,0)};function He(j){ie=j,ne||(ne=!0,$e())}function xe(j,J){oe=R(function(){j(i.unstable_now())},J)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(j){j.callback=null},i.unstable_continueExecution=function(){L||B||(L=!0,He(Z))},i.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):pe=0<j?Math.floor(1e3/j):5},i.unstable_getCurrentPriorityLevel=function(){return N},i.unstable_getFirstCallbackNode=function(){return s(p)},i.unstable_next=function(j){switch(N){case 1:case 2:case 3:var J=3;break;default:J=N}var G=N;N=J;try{return j()}finally{N=G}},i.unstable_pauseExecution=function(){},i.unstable_requestPaint=function(){},i.unstable_runWithPriority=function(j,J){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var G=N;N=j;try{return J()}finally{N=G}},i.unstable_scheduleCallback=function(j,J,G){var P=i.unstable_now();switch(typeof G=="object"&&G!==null?(G=G.delay,G=typeof G=="number"&&0<G?P+G:P):G=P,j){case 1:var F=-1;break;case 2:F=250;break;case 5:F=1073741823;break;case 4:F=1e4;break;default:F=5e3}return F=G+F,j={id:S++,callback:J,priorityLevel:j,startTime:G,expirationTime:F,sortIndex:-1},G>P?(j.sortIndex=G,a(w,j),s(p)===null&&j===s(w)&&(D?(_(oe),oe=-1):D=!0,xe(W,G-P))):(j.sortIndex=F,a(p,j),L||B||(L=!0,He(Z))),j},i.unstable_shouldYield=rn,i.unstable_wrapCallback=function(j){var J=N;return function(){var G=N;N=J;try{return j.apply(this,arguments)}finally{N=G}}}}(Bl)),Bl}var dd;function Oh(){return dd||(dd=1,Tl.exports=Mh()),Tl.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var md;function Dh(){if(md)return qe;md=1;var i=Co(),a=Oh();function s(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var u=new Set,c={};function m(e,n){h(e,n),h(e+"Capture",n)}function h(e,n){for(c[e]=n,e=0;e<n.length;e++)u.add(n[e])}var y=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,w=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,S={},A={};function N(e){return p.call(A,e)?!0:p.call(S,e)?!1:w.test(e)?A[e]=!0:(S[e]=!0,!1)}function B(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function L(e,n,t,r){if(n===null||typeof n>"u"||B(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function D(e,n,t,r,o,l,d){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=l,this.removeEmptyString=d}var R={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){R[e]=new D(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];R[n]=new D(n,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){R[e]=new D(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){R[e]=new D(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){R[e]=new D(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){R[e]=new D(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){R[e]=new D(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){R[e]=new D(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){R[e]=new D(e,5,!1,e.toLowerCase(),null,!1,!1)});var _=/[\-:]([a-z])/g;function U(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(_,U);R[n]=new D(n,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(_,U);R[n]=new D(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(_,U);R[n]=new D(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){R[e]=new D(e,1,!1,e.toLowerCase(),null,!1,!1)}),R.xlinkHref=new D("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){R[e]=new D(e,1,!1,e.toLowerCase(),null,!0,!0)});function M(e,n,t,r){var o=R.hasOwnProperty(n)?R[n]:null;(o!==null?o.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(L(n,t,o,r)&&(t=null),r||o===null?N(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):o.mustUseProperty?e[o.propertyName]=t===null?o.type===3?!1:"":t:(n=o.attributeName,r=o.attributeNamespace,t===null?e.removeAttribute(n):(o=o.type,t=o===3||o===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var W=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Z=Symbol.for("react.element"),ne=Symbol.for("react.portal"),ie=Symbol.for("react.fragment"),oe=Symbol.for("react.strict_mode"),pe=Symbol.for("react.profiler"),Ce=Symbol.for("react.provider"),rn=Symbol.for("react.context"),Pn=Symbol.for("react.forward_ref"),$e=Symbol.for("react.suspense"),dn=Symbol.for("react.suspense_list"),xn=Symbol.for("react.memo"),He=Symbol.for("react.lazy"),xe=Symbol.for("react.offscreen"),j=Symbol.iterator;function J(e){return e===null||typeof e!="object"?null:(e=j&&e[j]||e["@@iterator"],typeof e=="function"?e:null)}var G=Object.assign,P;function F(e){if(P===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);P=n&&n[1]||""}return`
`+P+e}var ee=!1;function re(e,n){if(!e||ee)return"";ee=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(E){var r=E}Reflect.construct(e,[],n)}else{try{n.call()}catch(E){r=E}e.call(n.prototype)}else{try{throw Error()}catch(E){r=E}e()}}catch(E){if(E&&r&&typeof E.stack=="string"){for(var o=E.stack.split(`
`),l=r.stack.split(`
`),d=o.length-1,f=l.length-1;1<=d&&0<=f&&o[d]!==l[f];)f--;for(;1<=d&&0<=f;d--,f--)if(o[d]!==l[f]){if(d!==1||f!==1)do if(d--,f--,0>f||o[d]!==l[f]){var g=`
`+o[d].replace(" at new "," at ");return e.displayName&&g.includes("<anonymous>")&&(g=g.replace("<anonymous>",e.displayName)),g}while(1<=d&&0<=f);break}}}finally{ee=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?F(e):""}function le(e){switch(e.tag){case 5:return F(e.type);case 16:return F("Lazy");case 13:return F("Suspense");case 19:return F("SuspenseList");case 0:case 2:case 15:return e=re(e.type,!1),e;case 11:return e=re(e.type.render,!1),e;case 1:return e=re(e.type,!0),e;default:return""}}function se(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ie:return"Fragment";case ne:return"Portal";case pe:return"Profiler";case oe:return"StrictMode";case $e:return"Suspense";case dn:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case rn:return(e.displayName||"Context")+".Consumer";case Ce:return(e._context.displayName||"Context")+".Provider";case Pn:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case xn:return n=e.displayName||null,n!==null?n:se(e.type)||"Memo";case He:n=e._payload,e=e._init;try{return se(e(n))}catch{}}return null}function me(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return se(n);case 8:return n===oe?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function ce(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ye(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ye(e){var n=ye(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var o=t.get,l=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return o.call(this)},set:function(d){r=""+d,l.call(this,d)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(d){r=""+d},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function ei(e){e._valueTracker||(e._valueTracker=Ye(e))}function as(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=ye(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function ni(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Fo(e,n){var t=n.checked;return G({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function ls(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=ce(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function ss(e,n){n=n.checked,n!=null&&M(e,"checked",n,!1)}function Io(e,n){ss(e,n);var t=ce(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?_o(e,n.type,t):n.hasOwnProperty("defaultValue")&&_o(e,n.type,ce(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function us(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function _o(e,n,t){(n!=="number"||ni(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var nr=Array.isArray;function Ct(e,n,t,r){if(e=e.options,n){n={};for(var o=0;o<t.length;o++)n["$"+t[o]]=!0;for(t=0;t<e.length;t++)o=n.hasOwnProperty("$"+e[t].value),e[t].selected!==o&&(e[t].selected=o),o&&r&&(e[t].defaultSelected=!0)}else{for(t=""+ce(t),n=null,o=0;o<e.length;o++){if(e[o].value===t){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}n!==null||e[o].disabled||(n=e[o])}n!==null&&(n.selected=!0)}}function Vo(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(s(91));return G({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function cs(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(s(92));if(nr(t)){if(1<t.length)throw Error(s(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:ce(t)}}function ds(e,n){var t=ce(n.value),r=ce(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function ms(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function fs(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Mo(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?fs(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var ti,ps=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,o){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,o)})}:e}(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(ti=ti||document.createElement("div"),ti.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=ti.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function tr(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var rr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},fm=["Webkit","ms","Moz","O"];Object.keys(rr).forEach(function(e){fm.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),rr[n]=rr[e]})});function hs(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||rr.hasOwnProperty(e)&&rr[e]?(""+n).trim():n+"px"}function gs(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,o=hs(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,o):e[t]=o}}var pm=G({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Oo(e,n){if(n){if(pm[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(s(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(s(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(s(61))}if(n.style!=null&&typeof n.style!="object")throw Error(s(62))}}function Do(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var jo=null;function zo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ho=null,Nt=null,At=null;function ys(e){if(e=Er(e)){if(typeof Ho!="function")throw Error(s(280));var n=e.stateNode;n&&(n=Ei(n),Ho(e.stateNode,e.type,n))}}function vs(e){Nt?At?At.push(e):At=[e]:Nt=e}function ws(){if(Nt){var e=Nt,n=At;if(At=Nt=null,ys(e),n)for(e=0;e<n.length;e++)ys(n[e])}}function bs(e,n){return e(n)}function Ps(){}var Uo=!1;function xs(e,n,t){if(Uo)return e(n,t);Uo=!0;try{return bs(e,n,t)}finally{Uo=!1,(Nt!==null||At!==null)&&(Ps(),ws())}}function ir(e,n){var t=e.stateNode;if(t===null)return null;var r=Ei(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(s(231,n,typeof t));return t}var Go=!1;if(y)try{var or={};Object.defineProperty(or,"passive",{get:function(){Go=!0}}),window.addEventListener("test",or,or),window.removeEventListener("test",or,or)}catch{Go=!1}function hm(e,n,t,r,o,l,d,f,g){var E=Array.prototype.slice.call(arguments,3);try{n.apply(t,E)}catch(I){this.onError(I)}}var ar=!1,ri=null,ii=!1,Wo=null,gm={onError:function(e){ar=!0,ri=e}};function ym(e,n,t,r,o,l,d,f,g){ar=!1,ri=null,hm.apply(gm,arguments)}function vm(e,n,t,r,o,l,d,f,g){if(ym.apply(this,arguments),ar){if(ar){var E=ri;ar=!1,ri=null}else throw Error(s(198));ii||(ii=!0,Wo=E)}}function ut(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,n.flags&4098&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function ks(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function Ss(e){if(ut(e)!==e)throw Error(s(188))}function wm(e){var n=e.alternate;if(!n){if(n=ut(e),n===null)throw Error(s(188));return n!==e?null:e}for(var t=e,r=n;;){var o=t.return;if(o===null)break;var l=o.alternate;if(l===null){if(r=o.return,r!==null){t=r;continue}break}if(o.child===l.child){for(l=o.child;l;){if(l===t)return Ss(o),e;if(l===r)return Ss(o),n;l=l.sibling}throw Error(s(188))}if(t.return!==r.return)t=o,r=l;else{for(var d=!1,f=o.child;f;){if(f===t){d=!0,t=o,r=l;break}if(f===r){d=!0,r=o,t=l;break}f=f.sibling}if(!d){for(f=l.child;f;){if(f===t){d=!0,t=l,r=o;break}if(f===r){d=!0,r=l,t=o;break}f=f.sibling}if(!d)throw Error(s(189))}}if(t.alternate!==r)throw Error(s(190))}if(t.tag!==3)throw Error(s(188));return t.stateNode.current===t?e:n}function Es(e){return e=wm(e),e!==null?Cs(e):null}function Cs(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=Cs(e);if(n!==null)return n;e=e.sibling}return null}var Ns=a.unstable_scheduleCallback,As=a.unstable_cancelCallback,bm=a.unstable_shouldYield,Pm=a.unstable_requestPaint,Se=a.unstable_now,xm=a.unstable_getCurrentPriorityLevel,Ko=a.unstable_ImmediatePriority,Rs=a.unstable_UserBlockingPriority,oi=a.unstable_NormalPriority,km=a.unstable_LowPriority,Ls=a.unstable_IdlePriority,ai=null,kn=null;function Sm(e){if(kn&&typeof kn.onCommitFiberRoot=="function")try{kn.onCommitFiberRoot(ai,e,void 0,(e.current.flags&128)===128)}catch{}}var mn=Math.clz32?Math.clz32:Nm,Em=Math.log,Cm=Math.LN2;function Nm(e){return e>>>=0,e===0?32:31-(Em(e)/Cm|0)|0}var li=64,si=4194304;function lr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function ui(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,o=e.suspendedLanes,l=e.pingedLanes,d=t&268435455;if(d!==0){var f=d&~o;f!==0?r=lr(f):(l&=d,l!==0&&(r=lr(l)))}else d=t&~o,d!==0?r=lr(d):l!==0&&(r=lr(l));if(r===0)return 0;if(n!==0&&n!==r&&!(n&o)&&(o=r&-r,l=n&-n,o>=l||o===16&&(l&4194240)!==0))return n;if(r&4&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-mn(n),o=1<<t,r|=e[t],n&=~o;return r}function Am(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Rm(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,l=e.pendingLanes;0<l;){var d=31-mn(l),f=1<<d,g=o[d];g===-1?(!(f&t)||f&r)&&(o[d]=Am(f,n)):g<=n&&(e.expiredLanes|=f),l&=~f}}function Qo(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Ts(){var e=li;return li<<=1,!(li&4194240)&&(li=64),e}function qo(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function sr(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-mn(n),e[n]=t}function Lm(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var o=31-mn(t),l=1<<o;n[o]=0,r[o]=-1,e[o]=-1,t&=~l}}function $o(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-mn(t),o=1<<r;o&n|e[r]&n&&(e[r]|=n),t&=~o}}var de=0;function Bs(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Fs,Yo,Is,_s,Vs,Zo=!1,ci=[],Hn=null,Un=null,Gn=null,ur=new Map,cr=new Map,Wn=[],Tm="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ms(e,n){switch(e){case"focusin":case"focusout":Hn=null;break;case"dragenter":case"dragleave":Un=null;break;case"mouseover":case"mouseout":Gn=null;break;case"pointerover":case"pointerout":ur.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":cr.delete(n.pointerId)}}function dr(e,n,t,r,o,l){return e===null||e.nativeEvent!==l?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:l,targetContainers:[o]},n!==null&&(n=Er(n),n!==null&&Yo(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,o!==null&&n.indexOf(o)===-1&&n.push(o),e)}function Bm(e,n,t,r,o){switch(n){case"focusin":return Hn=dr(Hn,e,n,t,r,o),!0;case"dragenter":return Un=dr(Un,e,n,t,r,o),!0;case"mouseover":return Gn=dr(Gn,e,n,t,r,o),!0;case"pointerover":var l=o.pointerId;return ur.set(l,dr(ur.get(l)||null,e,n,t,r,o)),!0;case"gotpointercapture":return l=o.pointerId,cr.set(l,dr(cr.get(l)||null,e,n,t,r,o)),!0}return!1}function Os(e){var n=ct(e.target);if(n!==null){var t=ut(n);if(t!==null){if(n=t.tag,n===13){if(n=ks(t),n!==null){e.blockedOn=n,Vs(e.priority,function(){Is(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function di(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=Xo(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);jo=r,t.target.dispatchEvent(r),jo=null}else return n=Er(t),n!==null&&Yo(n),e.blockedOn=t,!1;n.shift()}return!0}function Ds(e,n,t){di(e)&&t.delete(n)}function Fm(){Zo=!1,Hn!==null&&di(Hn)&&(Hn=null),Un!==null&&di(Un)&&(Un=null),Gn!==null&&di(Gn)&&(Gn=null),ur.forEach(Ds),cr.forEach(Ds)}function mr(e,n){e.blockedOn===n&&(e.blockedOn=null,Zo||(Zo=!0,a.unstable_scheduleCallback(a.unstable_NormalPriority,Fm)))}function fr(e){function n(o){return mr(o,e)}if(0<ci.length){mr(ci[0],e);for(var t=1;t<ci.length;t++){var r=ci[t];r.blockedOn===e&&(r.blockedOn=null)}}for(Hn!==null&&mr(Hn,e),Un!==null&&mr(Un,e),Gn!==null&&mr(Gn,e),ur.forEach(n),cr.forEach(n),t=0;t<Wn.length;t++)r=Wn[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<Wn.length&&(t=Wn[0],t.blockedOn===null);)Os(t),t.blockedOn===null&&Wn.shift()}var Rt=W.ReactCurrentBatchConfig,mi=!0;function Im(e,n,t,r){var o=de,l=Rt.transition;Rt.transition=null;try{de=1,Jo(e,n,t,r)}finally{de=o,Rt.transition=l}}function _m(e,n,t,r){var o=de,l=Rt.transition;Rt.transition=null;try{de=4,Jo(e,n,t,r)}finally{de=o,Rt.transition=l}}function Jo(e,n,t,r){if(mi){var o=Xo(e,n,t,r);if(o===null)ga(e,n,r,fi,t),Ms(e,r);else if(Bm(o,e,n,t,r))r.stopPropagation();else if(Ms(e,r),n&4&&-1<Tm.indexOf(e)){for(;o!==null;){var l=Er(o);if(l!==null&&Fs(l),l=Xo(e,n,t,r),l===null&&ga(e,n,r,fi,t),l===o)break;o=l}o!==null&&r.stopPropagation()}else ga(e,n,r,null,t)}}var fi=null;function Xo(e,n,t,r){if(fi=null,e=zo(r),e=ct(e),e!==null)if(n=ut(e),n===null)e=null;else if(t=n.tag,t===13){if(e=ks(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return fi=e,null}function js(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(xm()){case Ko:return 1;case Rs:return 4;case oi:case km:return 16;case Ls:return 536870912;default:return 16}default:return 16}}var Kn=null,ea=null,pi=null;function zs(){if(pi)return pi;var e,n=ea,t=n.length,r,o="value"in Kn?Kn.value:Kn.textContent,l=o.length;for(e=0;e<t&&n[e]===o[e];e++);var d=t-e;for(r=1;r<=d&&n[t-r]===o[l-r];r++);return pi=o.slice(e,1<r?1-r:void 0)}function hi(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function gi(){return!0}function Hs(){return!1}function Ze(e){function n(t,r,o,l,d){this._reactName=t,this._targetInst=o,this.type=r,this.nativeEvent=l,this.target=d,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(t=e[f],this[f]=t?t(l):l[f]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?gi:Hs,this.isPropagationStopped=Hs,this}return G(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=gi)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=gi)},persist:function(){},isPersistent:gi}),n}var Lt={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},na=Ze(Lt),pr=G({},Lt,{view:0,detail:0}),Vm=Ze(pr),ta,ra,hr,yi=G({},pr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:oa,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==hr&&(hr&&e.type==="mousemove"?(ta=e.screenX-hr.screenX,ra=e.screenY-hr.screenY):ra=ta=0,hr=e),ta)},movementY:function(e){return"movementY"in e?e.movementY:ra}}),Us=Ze(yi),Mm=G({},yi,{dataTransfer:0}),Om=Ze(Mm),Dm=G({},pr,{relatedTarget:0}),ia=Ze(Dm),jm=G({},Lt,{animationName:0,elapsedTime:0,pseudoElement:0}),zm=Ze(jm),Hm=G({},Lt,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Um=Ze(Hm),Gm=G({},Lt,{data:0}),Gs=Ze(Gm),Wm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Km={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Qm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function qm(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Qm[e])?!!n[e]:!1}function oa(){return qm}var $m=G({},pr,{key:function(e){if(e.key){var n=Wm[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=hi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Km[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:oa,charCode:function(e){return e.type==="keypress"?hi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?hi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Ym=Ze($m),Zm=G({},yi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ws=Ze(Zm),Jm=G({},pr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:oa}),Xm=Ze(Jm),ef=G({},Lt,{propertyName:0,elapsedTime:0,pseudoElement:0}),nf=Ze(ef),tf=G({},yi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),rf=Ze(tf),of=[9,13,27,32],aa=y&&"CompositionEvent"in window,gr=null;y&&"documentMode"in document&&(gr=document.documentMode);var af=y&&"TextEvent"in window&&!gr,Ks=y&&(!aa||gr&&8<gr&&11>=gr),Qs=" ",qs=!1;function $s(e,n){switch(e){case"keyup":return of.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ys(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Tt=!1;function lf(e,n){switch(e){case"compositionend":return Ys(n);case"keypress":return n.which!==32?null:(qs=!0,Qs);case"textInput":return e=n.data,e===Qs&&qs?null:e;default:return null}}function sf(e,n){if(Tt)return e==="compositionend"||!aa&&$s(e,n)?(e=zs(),pi=ea=Kn=null,Tt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Ks&&n.locale!=="ko"?null:n.data;default:return null}}var uf={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zs(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!uf[e.type]:n==="textarea"}function Js(e,n,t,r){vs(r),n=xi(n,"onChange"),0<n.length&&(t=new na("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var yr=null,vr=null;function cf(e){gu(e,0)}function vi(e){var n=Vt(e);if(as(n))return e}function df(e,n){if(e==="change")return n}var Xs=!1;if(y){var la;if(y){var sa="oninput"in document;if(!sa){var eu=document.createElement("div");eu.setAttribute("oninput","return;"),sa=typeof eu.oninput=="function"}la=sa}else la=!1;Xs=la&&(!document.documentMode||9<document.documentMode)}function nu(){yr&&(yr.detachEvent("onpropertychange",tu),vr=yr=null)}function tu(e){if(e.propertyName==="value"&&vi(vr)){var n=[];Js(n,vr,e,zo(e)),xs(cf,n)}}function mf(e,n,t){e==="focusin"?(nu(),yr=n,vr=t,yr.attachEvent("onpropertychange",tu)):e==="focusout"&&nu()}function ff(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return vi(vr)}function pf(e,n){if(e==="click")return vi(n)}function hf(e,n){if(e==="input"||e==="change")return vi(n)}function gf(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var fn=typeof Object.is=="function"?Object.is:gf;function wr(e,n){if(fn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var o=t[r];if(!p.call(n,o)||!fn(e[o],n[o]))return!1}return!0}function ru(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function iu(e,n){var t=ru(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=ru(t)}}function ou(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?ou(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function au(){for(var e=window,n=ni();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=ni(e.document)}return n}function ua(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function yf(e){var n=au(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&ou(t.ownerDocument.documentElement,t)){if(r!==null&&ua(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var o=t.textContent.length,l=Math.min(r.start,o);r=r.end===void 0?l:Math.min(r.end,o),!e.extend&&l>r&&(o=r,r=l,l=o),o=iu(t,l);var d=iu(t,r);o&&d&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==d.node||e.focusOffset!==d.offset)&&(n=n.createRange(),n.setStart(o.node,o.offset),e.removeAllRanges(),l>r?(e.addRange(n),e.extend(d.node,d.offset)):(n.setEnd(d.node,d.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var vf=y&&"documentMode"in document&&11>=document.documentMode,Bt=null,ca=null,br=null,da=!1;function lu(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;da||Bt==null||Bt!==ni(r)||(r=Bt,"selectionStart"in r&&ua(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),br&&wr(br,r)||(br=r,r=xi(ca,"onSelect"),0<r.length&&(n=new na("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=Bt)))}function wi(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var Ft={animationend:wi("Animation","AnimationEnd"),animationiteration:wi("Animation","AnimationIteration"),animationstart:wi("Animation","AnimationStart"),transitionend:wi("Transition","TransitionEnd")},ma={},su={};y&&(su=document.createElement("div").style,"AnimationEvent"in window||(delete Ft.animationend.animation,delete Ft.animationiteration.animation,delete Ft.animationstart.animation),"TransitionEvent"in window||delete Ft.transitionend.transition);function bi(e){if(ma[e])return ma[e];if(!Ft[e])return e;var n=Ft[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in su)return ma[e]=n[t];return e}var uu=bi("animationend"),cu=bi("animationiteration"),du=bi("animationstart"),mu=bi("transitionend"),fu=new Map,pu="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Qn(e,n){fu.set(e,n),m(n,[e])}for(var fa=0;fa<pu.length;fa++){var pa=pu[fa],wf=pa.toLowerCase(),bf=pa[0].toUpperCase()+pa.slice(1);Qn(wf,"on"+bf)}Qn(uu,"onAnimationEnd"),Qn(cu,"onAnimationIteration"),Qn(du,"onAnimationStart"),Qn("dblclick","onDoubleClick"),Qn("focusin","onFocus"),Qn("focusout","onBlur"),Qn(mu,"onTransitionEnd"),h("onMouseEnter",["mouseout","mouseover"]),h("onMouseLeave",["mouseout","mouseover"]),h("onPointerEnter",["pointerout","pointerover"]),h("onPointerLeave",["pointerout","pointerover"]),m("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),m("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),m("onBeforeInput",["compositionend","keypress","textInput","paste"]),m("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),m("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),m("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Pr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Pf=new Set("cancel close invalid load scroll toggle".split(" ").concat(Pr));function hu(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,vm(r,n,void 0,e),e.currentTarget=null}function gu(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],o=r.event;r=r.listeners;e:{var l=void 0;if(n)for(var d=r.length-1;0<=d;d--){var f=r[d],g=f.instance,E=f.currentTarget;if(f=f.listener,g!==l&&o.isPropagationStopped())break e;hu(o,f,E),l=g}else for(d=0;d<r.length;d++){if(f=r[d],g=f.instance,E=f.currentTarget,f=f.listener,g!==l&&o.isPropagationStopped())break e;hu(o,f,E),l=g}}}if(ii)throw e=Wo,ii=!1,Wo=null,e}function he(e,n){var t=n[xa];t===void 0&&(t=n[xa]=new Set);var r=e+"__bubble";t.has(r)||(yu(n,e,2,!1),t.add(r))}function ha(e,n,t){var r=0;n&&(r|=4),yu(t,e,r,n)}var Pi="_reactListening"+Math.random().toString(36).slice(2);function xr(e){if(!e[Pi]){e[Pi]=!0,u.forEach(function(t){t!=="selectionchange"&&(Pf.has(t)||ha(t,!1,e),ha(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Pi]||(n[Pi]=!0,ha("selectionchange",!1,n))}}function yu(e,n,t,r){switch(js(n)){case 1:var o=Im;break;case 4:o=_m;break;default:o=Jo}t=o.bind(null,n,t,e),o=void 0,!Go||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(n,t,{capture:!0,passive:o}):e.addEventListener(n,t,!0):o!==void 0?e.addEventListener(n,t,{passive:o}):e.addEventListener(n,t,!1)}function ga(e,n,t,r,o){var l=r;if(!(n&1)&&!(n&2)&&r!==null)e:for(;;){if(r===null)return;var d=r.tag;if(d===3||d===4){var f=r.stateNode.containerInfo;if(f===o||f.nodeType===8&&f.parentNode===o)break;if(d===4)for(d=r.return;d!==null;){var g=d.tag;if((g===3||g===4)&&(g=d.stateNode.containerInfo,g===o||g.nodeType===8&&g.parentNode===o))return;d=d.return}for(;f!==null;){if(d=ct(f),d===null)return;if(g=d.tag,g===5||g===6){r=l=d;continue e}f=f.parentNode}}r=r.return}xs(function(){var E=l,I=zo(t),V=[];e:{var T=fu.get(e);if(T!==void 0){var z=na,K=e;switch(e){case"keypress":if(hi(t)===0)break e;case"keydown":case"keyup":z=Ym;break;case"focusin":K="focus",z=ia;break;case"focusout":K="blur",z=ia;break;case"beforeblur":case"afterblur":z=ia;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":z=Us;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":z=Om;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":z=Xm;break;case uu:case cu:case du:z=zm;break;case mu:z=nf;break;case"scroll":z=Vm;break;case"wheel":z=rf;break;case"copy":case"cut":case"paste":z=Um;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":z=Ws}var Q=(n&4)!==0,Ee=!Q&&e==="scroll",x=Q?T!==null?T+"Capture":null:T;Q=[];for(var v=E,k;v!==null;){k=v;var O=k.stateNode;if(k.tag===5&&O!==null&&(k=O,x!==null&&(O=ir(v,x),O!=null&&Q.push(kr(v,O,k)))),Ee)break;v=v.return}0<Q.length&&(T=new z(T,K,null,t,I),V.push({event:T,listeners:Q}))}}if(!(n&7)){e:{if(T=e==="mouseover"||e==="pointerover",z=e==="mouseout"||e==="pointerout",T&&t!==jo&&(K=t.relatedTarget||t.fromElement)&&(ct(K)||K[Tn]))break e;if((z||T)&&(T=I.window===I?I:(T=I.ownerDocument)?T.defaultView||T.parentWindow:window,z?(K=t.relatedTarget||t.toElement,z=E,K=K?ct(K):null,K!==null&&(Ee=ut(K),K!==Ee||K.tag!==5&&K.tag!==6)&&(K=null)):(z=null,K=E),z!==K)){if(Q=Us,O="onMouseLeave",x="onMouseEnter",v="mouse",(e==="pointerout"||e==="pointerover")&&(Q=Ws,O="onPointerLeave",x="onPointerEnter",v="pointer"),Ee=z==null?T:Vt(z),k=K==null?T:Vt(K),T=new Q(O,v+"leave",z,t,I),T.target=Ee,T.relatedTarget=k,O=null,ct(I)===E&&(Q=new Q(x,v+"enter",K,t,I),Q.target=k,Q.relatedTarget=Ee,O=Q),Ee=O,z&&K)n:{for(Q=z,x=K,v=0,k=Q;k;k=It(k))v++;for(k=0,O=x;O;O=It(O))k++;for(;0<v-k;)Q=It(Q),v--;for(;0<k-v;)x=It(x),k--;for(;v--;){if(Q===x||x!==null&&Q===x.alternate)break n;Q=It(Q),x=It(x)}Q=null}else Q=null;z!==null&&vu(V,T,z,Q,!1),K!==null&&Ee!==null&&vu(V,Ee,K,Q,!0)}}e:{if(T=E?Vt(E):window,z=T.nodeName&&T.nodeName.toLowerCase(),z==="select"||z==="input"&&T.type==="file")var q=df;else if(Zs(T))if(Xs)q=hf;else{q=ff;var $=mf}else(z=T.nodeName)&&z.toLowerCase()==="input"&&(T.type==="checkbox"||T.type==="radio")&&(q=pf);if(q&&(q=q(e,E))){Js(V,q,t,I);break e}$&&$(e,T,E),e==="focusout"&&($=T._wrapperState)&&$.controlled&&T.type==="number"&&_o(T,"number",T.value)}switch($=E?Vt(E):window,e){case"focusin":(Zs($)||$.contentEditable==="true")&&(Bt=$,ca=E,br=null);break;case"focusout":br=ca=Bt=null;break;case"mousedown":da=!0;break;case"contextmenu":case"mouseup":case"dragend":da=!1,lu(V,t,I);break;case"selectionchange":if(vf)break;case"keydown":case"keyup":lu(V,t,I)}var Y;if(aa)e:{switch(e){case"compositionstart":var X="onCompositionStart";break e;case"compositionend":X="onCompositionEnd";break e;case"compositionupdate":X="onCompositionUpdate";break e}X=void 0}else Tt?$s(e,t)&&(X="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(X="onCompositionStart");X&&(Ks&&t.locale!=="ko"&&(Tt||X!=="onCompositionStart"?X==="onCompositionEnd"&&Tt&&(Y=zs()):(Kn=I,ea="value"in Kn?Kn.value:Kn.textContent,Tt=!0)),$=xi(E,X),0<$.length&&(X=new Gs(X,e,null,t,I),V.push({event:X,listeners:$}),Y?X.data=Y:(Y=Ys(t),Y!==null&&(X.data=Y)))),(Y=af?lf(e,t):sf(e,t))&&(E=xi(E,"onBeforeInput"),0<E.length&&(I=new Gs("onBeforeInput","beforeinput",null,t,I),V.push({event:I,listeners:E}),I.data=Y))}gu(V,n)})}function kr(e,n,t){return{instance:e,listener:n,currentTarget:t}}function xi(e,n){for(var t=n+"Capture",r=[];e!==null;){var o=e,l=o.stateNode;o.tag===5&&l!==null&&(o=l,l=ir(e,t),l!=null&&r.unshift(kr(e,l,o)),l=ir(e,n),l!=null&&r.push(kr(e,l,o))),e=e.return}return r}function It(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function vu(e,n,t,r,o){for(var l=n._reactName,d=[];t!==null&&t!==r;){var f=t,g=f.alternate,E=f.stateNode;if(g!==null&&g===r)break;f.tag===5&&E!==null&&(f=E,o?(g=ir(t,l),g!=null&&d.unshift(kr(t,g,f))):o||(g=ir(t,l),g!=null&&d.push(kr(t,g,f)))),t=t.return}d.length!==0&&e.push({event:n,listeners:d})}var xf=/\r\n?/g,kf=/\u0000|\uFFFD/g;function wu(e){return(typeof e=="string"?e:""+e).replace(xf,`
`).replace(kf,"")}function ki(e,n,t){if(n=wu(n),wu(e)!==n&&t)throw Error(s(425))}function Si(){}var ya=null,va=null;function wa(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var ba=typeof setTimeout=="function"?setTimeout:void 0,Sf=typeof clearTimeout=="function"?clearTimeout:void 0,bu=typeof Promise=="function"?Promise:void 0,Ef=typeof queueMicrotask=="function"?queueMicrotask:typeof bu<"u"?function(e){return bu.resolve(null).then(e).catch(Cf)}:ba;function Cf(e){setTimeout(function(){throw e})}function Pa(e,n){var t=n,r=0;do{var o=t.nextSibling;if(e.removeChild(t),o&&o.nodeType===8)if(t=o.data,t==="/$"){if(r===0){e.removeChild(o),fr(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=o}while(t);fr(n)}function qn(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function Pu(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var _t=Math.random().toString(36).slice(2),Sn="__reactFiber$"+_t,Sr="__reactProps$"+_t,Tn="__reactContainer$"+_t,xa="__reactEvents$"+_t,Nf="__reactListeners$"+_t,Af="__reactHandles$"+_t;function ct(e){var n=e[Sn];if(n)return n;for(var t=e.parentNode;t;){if(n=t[Tn]||t[Sn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=Pu(e);e!==null;){if(t=e[Sn])return t;e=Pu(e)}return n}e=t,t=e.parentNode}return null}function Er(e){return e=e[Sn]||e[Tn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Vt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(s(33))}function Ei(e){return e[Sr]||null}var ka=[],Mt=-1;function $n(e){return{current:e}}function ge(e){0>Mt||(e.current=ka[Mt],ka[Mt]=null,Mt--)}function fe(e,n){Mt++,ka[Mt]=e.current,e.current=n}var Yn={},Ve=$n(Yn),Ue=$n(!1),dt=Yn;function Ot(e,n){var t=e.type.contextTypes;if(!t)return Yn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var o={},l;for(l in t)o[l]=n[l];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=o),o}function Ge(e){return e=e.childContextTypes,e!=null}function Ci(){ge(Ue),ge(Ve)}function xu(e,n,t){if(Ve.current!==Yn)throw Error(s(168));fe(Ve,n),fe(Ue,t)}function ku(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var o in r)if(!(o in n))throw Error(s(108,me(e)||"Unknown",o));return G({},t,r)}function Ni(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Yn,dt=Ve.current,fe(Ve,e),fe(Ue,Ue.current),!0}function Su(e,n,t){var r=e.stateNode;if(!r)throw Error(s(169));t?(e=ku(e,n,dt),r.__reactInternalMemoizedMergedChildContext=e,ge(Ue),ge(Ve),fe(Ve,e)):ge(Ue),fe(Ue,t)}var Bn=null,Ai=!1,Sa=!1;function Eu(e){Bn===null?Bn=[e]:Bn.push(e)}function Rf(e){Ai=!0,Eu(e)}function Zn(){if(!Sa&&Bn!==null){Sa=!0;var e=0,n=de;try{var t=Bn;for(de=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}Bn=null,Ai=!1}catch(o){throw Bn!==null&&(Bn=Bn.slice(e+1)),Ns(Ko,Zn),o}finally{de=n,Sa=!1}}return null}var Dt=[],jt=0,Ri=null,Li=0,on=[],an=0,mt=null,Fn=1,In="";function ft(e,n){Dt[jt++]=Li,Dt[jt++]=Ri,Ri=e,Li=n}function Cu(e,n,t){on[an++]=Fn,on[an++]=In,on[an++]=mt,mt=e;var r=Fn;e=In;var o=32-mn(r)-1;r&=~(1<<o),t+=1;var l=32-mn(n)+o;if(30<l){var d=o-o%5;l=(r&(1<<d)-1).toString(32),r>>=d,o-=d,Fn=1<<32-mn(n)+o|t<<o|r,In=l+e}else Fn=1<<l|t<<o|r,In=e}function Ea(e){e.return!==null&&(ft(e,1),Cu(e,1,0))}function Ca(e){for(;e===Ri;)Ri=Dt[--jt],Dt[jt]=null,Li=Dt[--jt],Dt[jt]=null;for(;e===mt;)mt=on[--an],on[an]=null,In=on[--an],on[an]=null,Fn=on[--an],on[an]=null}var Je=null,Xe=null,ve=!1,pn=null;function Nu(e,n){var t=cn(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function Au(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,Je=e,Xe=qn(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,Je=e,Xe=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=mt!==null?{id:Fn,overflow:In}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=cn(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,Je=e,Xe=null,!0):!1;default:return!1}}function Na(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Aa(e){if(ve){var n=Xe;if(n){var t=n;if(!Au(e,n)){if(Na(e))throw Error(s(418));n=qn(t.nextSibling);var r=Je;n&&Au(e,n)?Nu(r,t):(e.flags=e.flags&-4097|2,ve=!1,Je=e)}}else{if(Na(e))throw Error(s(418));e.flags=e.flags&-4097|2,ve=!1,Je=e}}}function Ru(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Je=e}function Ti(e){if(e!==Je)return!1;if(!ve)return Ru(e),ve=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!wa(e.type,e.memoizedProps)),n&&(n=Xe)){if(Na(e))throw Lu(),Error(s(418));for(;n;)Nu(e,n),n=qn(n.nextSibling)}if(Ru(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){Xe=qn(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}Xe=null}}else Xe=Je?qn(e.stateNode.nextSibling):null;return!0}function Lu(){for(var e=Xe;e;)e=qn(e.nextSibling)}function zt(){Xe=Je=null,ve=!1}function Ra(e){pn===null?pn=[e]:pn.push(e)}var Lf=W.ReactCurrentBatchConfig;function Cr(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(s(309));var r=t.stateNode}if(!r)throw Error(s(147,e));var o=r,l=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===l?n.ref:(n=function(d){var f=o.refs;d===null?delete f[l]:f[l]=d},n._stringRef=l,n)}if(typeof e!="string")throw Error(s(284));if(!t._owner)throw Error(s(290,e))}return e}function Bi(e,n){throw e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function Tu(e){var n=e._init;return n(e._payload)}function Bu(e){function n(x,v){if(e){var k=x.deletions;k===null?(x.deletions=[v],x.flags|=16):k.push(v)}}function t(x,v){if(!e)return null;for(;v!==null;)n(x,v),v=v.sibling;return null}function r(x,v){for(x=new Map;v!==null;)v.key!==null?x.set(v.key,v):x.set(v.index,v),v=v.sibling;return x}function o(x,v){return x=ot(x,v),x.index=0,x.sibling=null,x}function l(x,v,k){return x.index=k,e?(k=x.alternate,k!==null?(k=k.index,k<v?(x.flags|=2,v):k):(x.flags|=2,v)):(x.flags|=1048576,v)}function d(x){return e&&x.alternate===null&&(x.flags|=2),x}function f(x,v,k,O){return v===null||v.tag!==6?(v=bl(k,x.mode,O),v.return=x,v):(v=o(v,k),v.return=x,v)}function g(x,v,k,O){var q=k.type;return q===ie?I(x,v,k.props.children,O,k.key):v!==null&&(v.elementType===q||typeof q=="object"&&q!==null&&q.$$typeof===He&&Tu(q)===v.type)?(O=o(v,k.props),O.ref=Cr(x,v,k),O.return=x,O):(O=to(k.type,k.key,k.props,null,x.mode,O),O.ref=Cr(x,v,k),O.return=x,O)}function E(x,v,k,O){return v===null||v.tag!==4||v.stateNode.containerInfo!==k.containerInfo||v.stateNode.implementation!==k.implementation?(v=Pl(k,x.mode,O),v.return=x,v):(v=o(v,k.children||[]),v.return=x,v)}function I(x,v,k,O,q){return v===null||v.tag!==7?(v=Pt(k,x.mode,O,q),v.return=x,v):(v=o(v,k),v.return=x,v)}function V(x,v,k){if(typeof v=="string"&&v!==""||typeof v=="number")return v=bl(""+v,x.mode,k),v.return=x,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Z:return k=to(v.type,v.key,v.props,null,x.mode,k),k.ref=Cr(x,null,v),k.return=x,k;case ne:return v=Pl(v,x.mode,k),v.return=x,v;case He:var O=v._init;return V(x,O(v._payload),k)}if(nr(v)||J(v))return v=Pt(v,x.mode,k,null),v.return=x,v;Bi(x,v)}return null}function T(x,v,k,O){var q=v!==null?v.key:null;if(typeof k=="string"&&k!==""||typeof k=="number")return q!==null?null:f(x,v,""+k,O);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case Z:return k.key===q?g(x,v,k,O):null;case ne:return k.key===q?E(x,v,k,O):null;case He:return q=k._init,T(x,v,q(k._payload),O)}if(nr(k)||J(k))return q!==null?null:I(x,v,k,O,null);Bi(x,k)}return null}function z(x,v,k,O,q){if(typeof O=="string"&&O!==""||typeof O=="number")return x=x.get(k)||null,f(v,x,""+O,q);if(typeof O=="object"&&O!==null){switch(O.$$typeof){case Z:return x=x.get(O.key===null?k:O.key)||null,g(v,x,O,q);case ne:return x=x.get(O.key===null?k:O.key)||null,E(v,x,O,q);case He:var $=O._init;return z(x,v,k,$(O._payload),q)}if(nr(O)||J(O))return x=x.get(k)||null,I(v,x,O,q,null);Bi(v,O)}return null}function K(x,v,k,O){for(var q=null,$=null,Y=v,X=v=0,Be=null;Y!==null&&X<k.length;X++){Y.index>X?(Be=Y,Y=null):Be=Y.sibling;var ue=T(x,Y,k[X],O);if(ue===null){Y===null&&(Y=Be);break}e&&Y&&ue.alternate===null&&n(x,Y),v=l(ue,v,X),$===null?q=ue:$.sibling=ue,$=ue,Y=Be}if(X===k.length)return t(x,Y),ve&&ft(x,X),q;if(Y===null){for(;X<k.length;X++)Y=V(x,k[X],O),Y!==null&&(v=l(Y,v,X),$===null?q=Y:$.sibling=Y,$=Y);return ve&&ft(x,X),q}for(Y=r(x,Y);X<k.length;X++)Be=z(Y,x,X,k[X],O),Be!==null&&(e&&Be.alternate!==null&&Y.delete(Be.key===null?X:Be.key),v=l(Be,v,X),$===null?q=Be:$.sibling=Be,$=Be);return e&&Y.forEach(function(at){return n(x,at)}),ve&&ft(x,X),q}function Q(x,v,k,O){var q=J(k);if(typeof q!="function")throw Error(s(150));if(k=q.call(k),k==null)throw Error(s(151));for(var $=q=null,Y=v,X=v=0,Be=null,ue=k.next();Y!==null&&!ue.done;X++,ue=k.next()){Y.index>X?(Be=Y,Y=null):Be=Y.sibling;var at=T(x,Y,ue.value,O);if(at===null){Y===null&&(Y=Be);break}e&&Y&&at.alternate===null&&n(x,Y),v=l(at,v,X),$===null?q=at:$.sibling=at,$=at,Y=Be}if(ue.done)return t(x,Y),ve&&ft(x,X),q;if(Y===null){for(;!ue.done;X++,ue=k.next())ue=V(x,ue.value,O),ue!==null&&(v=l(ue,v,X),$===null?q=ue:$.sibling=ue,$=ue);return ve&&ft(x,X),q}for(Y=r(x,Y);!ue.done;X++,ue=k.next())ue=z(Y,x,X,ue.value,O),ue!==null&&(e&&ue.alternate!==null&&Y.delete(ue.key===null?X:ue.key),v=l(ue,v,X),$===null?q=ue:$.sibling=ue,$=ue);return e&&Y.forEach(function(up){return n(x,up)}),ve&&ft(x,X),q}function Ee(x,v,k,O){if(typeof k=="object"&&k!==null&&k.type===ie&&k.key===null&&(k=k.props.children),typeof k=="object"&&k!==null){switch(k.$$typeof){case Z:e:{for(var q=k.key,$=v;$!==null;){if($.key===q){if(q=k.type,q===ie){if($.tag===7){t(x,$.sibling),v=o($,k.props.children),v.return=x,x=v;break e}}else if($.elementType===q||typeof q=="object"&&q!==null&&q.$$typeof===He&&Tu(q)===$.type){t(x,$.sibling),v=o($,k.props),v.ref=Cr(x,$,k),v.return=x,x=v;break e}t(x,$);break}else n(x,$);$=$.sibling}k.type===ie?(v=Pt(k.props.children,x.mode,O,k.key),v.return=x,x=v):(O=to(k.type,k.key,k.props,null,x.mode,O),O.ref=Cr(x,v,k),O.return=x,x=O)}return d(x);case ne:e:{for($=k.key;v!==null;){if(v.key===$)if(v.tag===4&&v.stateNode.containerInfo===k.containerInfo&&v.stateNode.implementation===k.implementation){t(x,v.sibling),v=o(v,k.children||[]),v.return=x,x=v;break e}else{t(x,v);break}else n(x,v);v=v.sibling}v=Pl(k,x.mode,O),v.return=x,x=v}return d(x);case He:return $=k._init,Ee(x,v,$(k._payload),O)}if(nr(k))return K(x,v,k,O);if(J(k))return Q(x,v,k,O);Bi(x,k)}return typeof k=="string"&&k!==""||typeof k=="number"?(k=""+k,v!==null&&v.tag===6?(t(x,v.sibling),v=o(v,k),v.return=x,x=v):(t(x,v),v=bl(k,x.mode,O),v.return=x,x=v),d(x)):t(x,v)}return Ee}var Ht=Bu(!0),Fu=Bu(!1),Fi=$n(null),Ii=null,Ut=null,La=null;function Ta(){La=Ut=Ii=null}function Ba(e){var n=Fi.current;ge(Fi),e._currentValue=n}function Fa(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function Gt(e,n){Ii=e,La=Ut=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&n&&(We=!0),e.firstContext=null)}function ln(e){var n=e._currentValue;if(La!==e)if(e={context:e,memoizedValue:n,next:null},Ut===null){if(Ii===null)throw Error(s(308));Ut=e,Ii.dependencies={lanes:0,firstContext:e}}else Ut=Ut.next=e;return n}var pt=null;function Ia(e){pt===null?pt=[e]:pt.push(e)}function Iu(e,n,t,r){var o=n.interleaved;return o===null?(t.next=t,Ia(n)):(t.next=o.next,o.next=t),n.interleaved=t,_n(e,r)}function _n(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var Jn=!1;function _a(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function _u(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Vn(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function Xn(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,ae&2){var o=r.pending;return o===null?n.next=n:(n.next=o.next,o.next=n),r.pending=n,_n(e,t)}return o=r.interleaved,o===null?(n.next=n,Ia(r)):(n.next=o.next,o.next=n),r.interleaved=n,_n(e,t)}function _i(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,$o(e,t)}}function Vu(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var o=null,l=null;if(t=t.firstBaseUpdate,t!==null){do{var d={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};l===null?o=l=d:l=l.next=d,t=t.next}while(t!==null);l===null?o=l=n:l=l.next=n}else o=l=n;t={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:l,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function Vi(e,n,t,r){var o=e.updateQueue;Jn=!1;var l=o.firstBaseUpdate,d=o.lastBaseUpdate,f=o.shared.pending;if(f!==null){o.shared.pending=null;var g=f,E=g.next;g.next=null,d===null?l=E:d.next=E,d=g;var I=e.alternate;I!==null&&(I=I.updateQueue,f=I.lastBaseUpdate,f!==d&&(f===null?I.firstBaseUpdate=E:f.next=E,I.lastBaseUpdate=g))}if(l!==null){var V=o.baseState;d=0,I=E=g=null,f=l;do{var T=f.lane,z=f.eventTime;if((r&T)===T){I!==null&&(I=I.next={eventTime:z,lane:0,tag:f.tag,payload:f.payload,callback:f.callback,next:null});e:{var K=e,Q=f;switch(T=n,z=t,Q.tag){case 1:if(K=Q.payload,typeof K=="function"){V=K.call(z,V,T);break e}V=K;break e;case 3:K.flags=K.flags&-65537|128;case 0:if(K=Q.payload,T=typeof K=="function"?K.call(z,V,T):K,T==null)break e;V=G({},V,T);break e;case 2:Jn=!0}}f.callback!==null&&f.lane!==0&&(e.flags|=64,T=o.effects,T===null?o.effects=[f]:T.push(f))}else z={eventTime:z,lane:T,tag:f.tag,payload:f.payload,callback:f.callback,next:null},I===null?(E=I=z,g=V):I=I.next=z,d|=T;if(f=f.next,f===null){if(f=o.shared.pending,f===null)break;T=f,f=T.next,T.next=null,o.lastBaseUpdate=T,o.shared.pending=null}}while(!0);if(I===null&&(g=V),o.baseState=g,o.firstBaseUpdate=E,o.lastBaseUpdate=I,n=o.shared.interleaved,n!==null){o=n;do d|=o.lane,o=o.next;while(o!==n)}else l===null&&(o.shared.lanes=0);yt|=d,e.lanes=d,e.memoizedState=V}}function Mu(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],o=r.callback;if(o!==null){if(r.callback=null,r=t,typeof o!="function")throw Error(s(191,o));o.call(r)}}}var Nr={},En=$n(Nr),Ar=$n(Nr),Rr=$n(Nr);function ht(e){if(e===Nr)throw Error(s(174));return e}function Va(e,n){switch(fe(Rr,n),fe(Ar,e),fe(En,Nr),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Mo(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=Mo(n,e)}ge(En),fe(En,n)}function Wt(){ge(En),ge(Ar),ge(Rr)}function Ou(e){ht(Rr.current);var n=ht(En.current),t=Mo(n,e.type);n!==t&&(fe(Ar,e),fe(En,t))}function Ma(e){Ar.current===e&&(ge(En),ge(Ar))}var we=$n(0);function Mi(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Oa=[];function Da(){for(var e=0;e<Oa.length;e++)Oa[e]._workInProgressVersionPrimary=null;Oa.length=0}var Oi=W.ReactCurrentDispatcher,ja=W.ReactCurrentBatchConfig,gt=0,be=null,Ae=null,Le=null,Di=!1,Lr=!1,Tr=0,Tf=0;function Me(){throw Error(s(321))}function za(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!fn(e[t],n[t]))return!1;return!0}function Ha(e,n,t,r,o,l){if(gt=l,be=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Oi.current=e===null||e.memoizedState===null?_f:Vf,e=t(r,o),Lr){l=0;do{if(Lr=!1,Tr=0,25<=l)throw Error(s(301));l+=1,Le=Ae=null,n.updateQueue=null,Oi.current=Mf,e=t(r,o)}while(Lr)}if(Oi.current=Hi,n=Ae!==null&&Ae.next!==null,gt=0,Le=Ae=be=null,Di=!1,n)throw Error(s(300));return e}function Ua(){var e=Tr!==0;return Tr=0,e}function Cn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Le===null?be.memoizedState=Le=e:Le=Le.next=e,Le}function sn(){if(Ae===null){var e=be.alternate;e=e!==null?e.memoizedState:null}else e=Ae.next;var n=Le===null?be.memoizedState:Le.next;if(n!==null)Le=n,Ae=e;else{if(e===null)throw Error(s(310));Ae=e,e={memoizedState:Ae.memoizedState,baseState:Ae.baseState,baseQueue:Ae.baseQueue,queue:Ae.queue,next:null},Le===null?be.memoizedState=Le=e:Le=Le.next=e}return Le}function Br(e,n){return typeof n=="function"?n(e):n}function Ga(e){var n=sn(),t=n.queue;if(t===null)throw Error(s(311));t.lastRenderedReducer=e;var r=Ae,o=r.baseQueue,l=t.pending;if(l!==null){if(o!==null){var d=o.next;o.next=l.next,l.next=d}r.baseQueue=o=l,t.pending=null}if(o!==null){l=o.next,r=r.baseState;var f=d=null,g=null,E=l;do{var I=E.lane;if((gt&I)===I)g!==null&&(g=g.next={lane:0,action:E.action,hasEagerState:E.hasEagerState,eagerState:E.eagerState,next:null}),r=E.hasEagerState?E.eagerState:e(r,E.action);else{var V={lane:I,action:E.action,hasEagerState:E.hasEagerState,eagerState:E.eagerState,next:null};g===null?(f=g=V,d=r):g=g.next=V,be.lanes|=I,yt|=I}E=E.next}while(E!==null&&E!==l);g===null?d=r:g.next=f,fn(r,n.memoizedState)||(We=!0),n.memoizedState=r,n.baseState=d,n.baseQueue=g,t.lastRenderedState=r}if(e=t.interleaved,e!==null){o=e;do l=o.lane,be.lanes|=l,yt|=l,o=o.next;while(o!==e)}else o===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function Wa(e){var n=sn(),t=n.queue;if(t===null)throw Error(s(311));t.lastRenderedReducer=e;var r=t.dispatch,o=t.pending,l=n.memoizedState;if(o!==null){t.pending=null;var d=o=o.next;do l=e(l,d.action),d=d.next;while(d!==o);fn(l,n.memoizedState)||(We=!0),n.memoizedState=l,n.baseQueue===null&&(n.baseState=l),t.lastRenderedState=l}return[l,r]}function Du(){}function ju(e,n){var t=be,r=sn(),o=n(),l=!fn(r.memoizedState,o);if(l&&(r.memoizedState=o,We=!0),r=r.queue,Ka(Uu.bind(null,t,r,e),[e]),r.getSnapshot!==n||l||Le!==null&&Le.memoizedState.tag&1){if(t.flags|=2048,Fr(9,Hu.bind(null,t,r,o,n),void 0,null),Te===null)throw Error(s(349));gt&30||zu(t,n,o)}return o}function zu(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=be.updateQueue,n===null?(n={lastEffect:null,stores:null},be.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function Hu(e,n,t,r){n.value=t,n.getSnapshot=r,Gu(n)&&Wu(e)}function Uu(e,n,t){return t(function(){Gu(n)&&Wu(e)})}function Gu(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!fn(e,t)}catch{return!0}}function Wu(e){var n=_n(e,1);n!==null&&vn(n,e,1,-1)}function Ku(e){var n=Cn();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Br,lastRenderedState:e},n.queue=e,e=e.dispatch=If.bind(null,be,e),[n.memoizedState,e]}function Fr(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=be.updateQueue,n===null?(n={lastEffect:null,stores:null},be.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function Qu(){return sn().memoizedState}function ji(e,n,t,r){var o=Cn();be.flags|=e,o.memoizedState=Fr(1|n,t,void 0,r===void 0?null:r)}function zi(e,n,t,r){var o=sn();r=r===void 0?null:r;var l=void 0;if(Ae!==null){var d=Ae.memoizedState;if(l=d.destroy,r!==null&&za(r,d.deps)){o.memoizedState=Fr(n,t,l,r);return}}be.flags|=e,o.memoizedState=Fr(1|n,t,l,r)}function qu(e,n){return ji(8390656,8,e,n)}function Ka(e,n){return zi(2048,8,e,n)}function $u(e,n){return zi(4,2,e,n)}function Yu(e,n){return zi(4,4,e,n)}function Zu(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Ju(e,n,t){return t=t!=null?t.concat([e]):null,zi(4,4,Zu.bind(null,n,e),t)}function Qa(){}function Xu(e,n){var t=sn();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&za(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function ec(e,n){var t=sn();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&za(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function nc(e,n,t){return gt&21?(fn(t,n)||(t=Ts(),be.lanes|=t,yt|=t,e.baseState=!0),n):(e.baseState&&(e.baseState=!1,We=!0),e.memoizedState=t)}function Bf(e,n){var t=de;de=t!==0&&4>t?t:4,e(!0);var r=ja.transition;ja.transition={};try{e(!1),n()}finally{de=t,ja.transition=r}}function tc(){return sn().memoizedState}function Ff(e,n,t){var r=rt(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},rc(e))ic(n,t);else if(t=Iu(e,n,t,r),t!==null){var o=ze();vn(t,e,r,o),oc(t,n,r)}}function If(e,n,t){var r=rt(e),o={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(rc(e))ic(n,o);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=n.lastRenderedReducer,l!==null))try{var d=n.lastRenderedState,f=l(d,t);if(o.hasEagerState=!0,o.eagerState=f,fn(f,d)){var g=n.interleaved;g===null?(o.next=o,Ia(n)):(o.next=g.next,g.next=o),n.interleaved=o;return}}catch{}finally{}t=Iu(e,n,o,r),t!==null&&(o=ze(),vn(t,e,r,o),oc(t,n,r))}}function rc(e){var n=e.alternate;return e===be||n!==null&&n===be}function ic(e,n){Lr=Di=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function oc(e,n,t){if(t&4194240){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,$o(e,t)}}var Hi={readContext:ln,useCallback:Me,useContext:Me,useEffect:Me,useImperativeHandle:Me,useInsertionEffect:Me,useLayoutEffect:Me,useMemo:Me,useReducer:Me,useRef:Me,useState:Me,useDebugValue:Me,useDeferredValue:Me,useTransition:Me,useMutableSource:Me,useSyncExternalStore:Me,useId:Me,unstable_isNewReconciler:!1},_f={readContext:ln,useCallback:function(e,n){return Cn().memoizedState=[e,n===void 0?null:n],e},useContext:ln,useEffect:qu,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,ji(4194308,4,Zu.bind(null,n,e),t)},useLayoutEffect:function(e,n){return ji(4194308,4,e,n)},useInsertionEffect:function(e,n){return ji(4,2,e,n)},useMemo:function(e,n){var t=Cn();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=Cn();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=Ff.bind(null,be,e),[r.memoizedState,e]},useRef:function(e){var n=Cn();return e={current:e},n.memoizedState=e},useState:Ku,useDebugValue:Qa,useDeferredValue:function(e){return Cn().memoizedState=e},useTransition:function(){var e=Ku(!1),n=e[0];return e=Bf.bind(null,e[1]),Cn().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=be,o=Cn();if(ve){if(t===void 0)throw Error(s(407));t=t()}else{if(t=n(),Te===null)throw Error(s(349));gt&30||zu(r,n,t)}o.memoizedState=t;var l={value:t,getSnapshot:n};return o.queue=l,qu(Uu.bind(null,r,l,e),[e]),r.flags|=2048,Fr(9,Hu.bind(null,r,l,t,n),void 0,null),t},useId:function(){var e=Cn(),n=Te.identifierPrefix;if(ve){var t=In,r=Fn;t=(r&~(1<<32-mn(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=Tr++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=Tf++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},Vf={readContext:ln,useCallback:Xu,useContext:ln,useEffect:Ka,useImperativeHandle:Ju,useInsertionEffect:$u,useLayoutEffect:Yu,useMemo:ec,useReducer:Ga,useRef:Qu,useState:function(){return Ga(Br)},useDebugValue:Qa,useDeferredValue:function(e){var n=sn();return nc(n,Ae.memoizedState,e)},useTransition:function(){var e=Ga(Br)[0],n=sn().memoizedState;return[e,n]},useMutableSource:Du,useSyncExternalStore:ju,useId:tc,unstable_isNewReconciler:!1},Mf={readContext:ln,useCallback:Xu,useContext:ln,useEffect:Ka,useImperativeHandle:Ju,useInsertionEffect:$u,useLayoutEffect:Yu,useMemo:ec,useReducer:Wa,useRef:Qu,useState:function(){return Wa(Br)},useDebugValue:Qa,useDeferredValue:function(e){var n=sn();return Ae===null?n.memoizedState=e:nc(n,Ae.memoizedState,e)},useTransition:function(){var e=Wa(Br)[0],n=sn().memoizedState;return[e,n]},useMutableSource:Du,useSyncExternalStore:ju,useId:tc,unstable_isNewReconciler:!1};function hn(e,n){if(e&&e.defaultProps){n=G({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}function qa(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:G({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Ui={isMounted:function(e){return(e=e._reactInternals)?ut(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=ze(),o=rt(e),l=Vn(r,o);l.payload=n,t!=null&&(l.callback=t),n=Xn(e,l,o),n!==null&&(vn(n,e,o,r),_i(n,e,o))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=ze(),o=rt(e),l=Vn(r,o);l.tag=1,l.payload=n,t!=null&&(l.callback=t),n=Xn(e,l,o),n!==null&&(vn(n,e,o,r),_i(n,e,o))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=ze(),r=rt(e),o=Vn(t,r);o.tag=2,n!=null&&(o.callback=n),n=Xn(e,o,r),n!==null&&(vn(n,e,r,t),_i(n,e,r))}};function ac(e,n,t,r,o,l,d){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,l,d):n.prototype&&n.prototype.isPureReactComponent?!wr(t,r)||!wr(o,l):!0}function lc(e,n,t){var r=!1,o=Yn,l=n.contextType;return typeof l=="object"&&l!==null?l=ln(l):(o=Ge(n)?dt:Ve.current,r=n.contextTypes,l=(r=r!=null)?Ot(e,o):Yn),n=new n(t,l),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Ui,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=l),n}function sc(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&Ui.enqueueReplaceState(n,n.state,null)}function $a(e,n,t,r){var o=e.stateNode;o.props=t,o.state=e.memoizedState,o.refs={},_a(e);var l=n.contextType;typeof l=="object"&&l!==null?o.context=ln(l):(l=Ge(n)?dt:Ve.current,o.context=Ot(e,l)),o.state=e.memoizedState,l=n.getDerivedStateFromProps,typeof l=="function"&&(qa(e,n,l,t),o.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(n=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),n!==o.state&&Ui.enqueueReplaceState(o,o.state,null),Vi(e,t,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function Kt(e,n){try{var t="",r=n;do t+=le(r),r=r.return;while(r);var o=t}catch(l){o=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:n,stack:o,digest:null}}function Ya(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function Za(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var Of=typeof WeakMap=="function"?WeakMap:Map;function uc(e,n,t){t=Vn(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){Yi||(Yi=!0,ml=r),Za(e,n)},t}function cc(e,n,t){t=Vn(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=n.value;t.payload=function(){return r(o)},t.callback=function(){Za(e,n)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(t.callback=function(){Za(e,n),typeof r!="function"&&(nt===null?nt=new Set([this]):nt.add(this));var d=n.stack;this.componentDidCatch(n.value,{componentStack:d!==null?d:""})}),t}function dc(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new Of;var o=new Set;r.set(n,o)}else o=r.get(n),o===void 0&&(o=new Set,r.set(n,o));o.has(t)||(o.add(t),e=Jf.bind(null,e,n,t),n.then(e,e))}function mc(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function fc(e,n,t,r,o){return e.mode&1?(e.flags|=65536,e.lanes=o,e):(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=Vn(-1,1),n.tag=2,Xn(t,n,1))),t.lanes|=1),e)}var Df=W.ReactCurrentOwner,We=!1;function je(e,n,t,r){n.child=e===null?Fu(n,null,t,r):Ht(n,e.child,t,r)}function pc(e,n,t,r,o){t=t.render;var l=n.ref;return Gt(n,o),r=Ha(e,n,t,r,l,o),t=Ua(),e!==null&&!We?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~o,Mn(e,n,o)):(ve&&t&&Ea(n),n.flags|=1,je(e,n,r,o),n.child)}function hc(e,n,t,r,o){if(e===null){var l=t.type;return typeof l=="function"&&!wl(l)&&l.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=l,gc(e,n,l,r,o)):(e=to(t.type,null,r,n,n.mode,o),e.ref=n.ref,e.return=n,n.child=e)}if(l=e.child,!(e.lanes&o)){var d=l.memoizedProps;if(t=t.compare,t=t!==null?t:wr,t(d,r)&&e.ref===n.ref)return Mn(e,n,o)}return n.flags|=1,e=ot(l,r),e.ref=n.ref,e.return=n,n.child=e}function gc(e,n,t,r,o){if(e!==null){var l=e.memoizedProps;if(wr(l,r)&&e.ref===n.ref)if(We=!1,n.pendingProps=r=l,(e.lanes&o)!==0)e.flags&131072&&(We=!0);else return n.lanes=e.lanes,Mn(e,n,o)}return Ja(e,n,t,r,o)}function yc(e,n,t){var r=n.pendingProps,o=r.children,l=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(n.mode&1))n.memoizedState={baseLanes:0,cachePool:null,transitions:null},fe(qt,en),en|=t;else{if(!(t&1073741824))return e=l!==null?l.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,fe(qt,en),en|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=l!==null?l.baseLanes:t,fe(qt,en),en|=r}else l!==null?(r=l.baseLanes|t,n.memoizedState=null):r=t,fe(qt,en),en|=r;return je(e,n,o,t),n.child}function vc(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function Ja(e,n,t,r,o){var l=Ge(t)?dt:Ve.current;return l=Ot(n,l),Gt(n,o),t=Ha(e,n,t,r,l,o),r=Ua(),e!==null&&!We?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~o,Mn(e,n,o)):(ve&&r&&Ea(n),n.flags|=1,je(e,n,t,o),n.child)}function wc(e,n,t,r,o){if(Ge(t)){var l=!0;Ni(n)}else l=!1;if(Gt(n,o),n.stateNode===null)Wi(e,n),lc(n,t,r),$a(n,t,r,o),r=!0;else if(e===null){var d=n.stateNode,f=n.memoizedProps;d.props=f;var g=d.context,E=t.contextType;typeof E=="object"&&E!==null?E=ln(E):(E=Ge(t)?dt:Ve.current,E=Ot(n,E));var I=t.getDerivedStateFromProps,V=typeof I=="function"||typeof d.getSnapshotBeforeUpdate=="function";V||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(f!==r||g!==E)&&sc(n,d,r,E),Jn=!1;var T=n.memoizedState;d.state=T,Vi(n,r,d,o),g=n.memoizedState,f!==r||T!==g||Ue.current||Jn?(typeof I=="function"&&(qa(n,t,I,r),g=n.memoizedState),(f=Jn||ac(n,t,f,r,T,g,E))?(V||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(n.flags|=4194308)):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=g),d.props=r,d.state=g,d.context=E,r=f):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{d=n.stateNode,_u(e,n),f=n.memoizedProps,E=n.type===n.elementType?f:hn(n.type,f),d.props=E,V=n.pendingProps,T=d.context,g=t.contextType,typeof g=="object"&&g!==null?g=ln(g):(g=Ge(t)?dt:Ve.current,g=Ot(n,g));var z=t.getDerivedStateFromProps;(I=typeof z=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(f!==V||T!==g)&&sc(n,d,r,g),Jn=!1,T=n.memoizedState,d.state=T,Vi(n,r,d,o);var K=n.memoizedState;f!==V||T!==K||Ue.current||Jn?(typeof z=="function"&&(qa(n,t,z,r),K=n.memoizedState),(E=Jn||ac(n,t,E,r,T,K,g)||!1)?(I||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(r,K,g),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(r,K,g)),typeof d.componentDidUpdate=="function"&&(n.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof d.componentDidUpdate!="function"||f===e.memoizedProps&&T===e.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||f===e.memoizedProps&&T===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=K),d.props=r,d.state=K,d.context=g,r=E):(typeof d.componentDidUpdate!="function"||f===e.memoizedProps&&T===e.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||f===e.memoizedProps&&T===e.memoizedState||(n.flags|=1024),r=!1)}return Xa(e,n,t,r,l,o)}function Xa(e,n,t,r,o,l){vc(e,n);var d=(n.flags&128)!==0;if(!r&&!d)return o&&Su(n,t,!1),Mn(e,n,l);r=n.stateNode,Df.current=n;var f=d&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&d?(n.child=Ht(n,e.child,null,l),n.child=Ht(n,null,f,l)):je(e,n,f,l),n.memoizedState=r.state,o&&Su(n,t,!0),n.child}function bc(e){var n=e.stateNode;n.pendingContext?xu(e,n.pendingContext,n.pendingContext!==n.context):n.context&&xu(e,n.context,!1),Va(e,n.containerInfo)}function Pc(e,n,t,r,o){return zt(),Ra(o),n.flags|=256,je(e,n,t,r),n.child}var el={dehydrated:null,treeContext:null,retryLane:0};function nl(e){return{baseLanes:e,cachePool:null,transitions:null}}function xc(e,n,t){var r=n.pendingProps,o=we.current,l=!1,d=(n.flags&128)!==0,f;if((f=d)||(f=e!==null&&e.memoizedState===null?!1:(o&2)!==0),f?(l=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),fe(we,o&1),e===null)return Aa(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(n.mode&1?e.data==="$!"?n.lanes=8:n.lanes=1073741824:n.lanes=1,null):(d=r.children,e=r.fallback,l?(r=n.mode,l=n.child,d={mode:"hidden",children:d},!(r&1)&&l!==null?(l.childLanes=0,l.pendingProps=d):l=ro(d,r,0,null),e=Pt(e,r,t,null),l.return=n,e.return=n,l.sibling=e,n.child=l,n.child.memoizedState=nl(t),n.memoizedState=el,e):tl(n,d));if(o=e.memoizedState,o!==null&&(f=o.dehydrated,f!==null))return jf(e,n,d,r,f,o,t);if(l){l=r.fallback,d=n.mode,o=e.child,f=o.sibling;var g={mode:"hidden",children:r.children};return!(d&1)&&n.child!==o?(r=n.child,r.childLanes=0,r.pendingProps=g,n.deletions=null):(r=ot(o,g),r.subtreeFlags=o.subtreeFlags&14680064),f!==null?l=ot(f,l):(l=Pt(l,d,t,null),l.flags|=2),l.return=n,r.return=n,r.sibling=l,n.child=r,r=l,l=n.child,d=e.child.memoizedState,d=d===null?nl(t):{baseLanes:d.baseLanes|t,cachePool:null,transitions:d.transitions},l.memoizedState=d,l.childLanes=e.childLanes&~t,n.memoizedState=el,r}return l=e.child,e=l.sibling,r=ot(l,{mode:"visible",children:r.children}),!(n.mode&1)&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function tl(e,n){return n=ro({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function Gi(e,n,t,r){return r!==null&&Ra(r),Ht(n,e.child,null,t),e=tl(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function jf(e,n,t,r,o,l,d){if(t)return n.flags&256?(n.flags&=-257,r=Ya(Error(s(422))),Gi(e,n,d,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(l=r.fallback,o=n.mode,r=ro({mode:"visible",children:r.children},o,0,null),l=Pt(l,o,d,null),l.flags|=2,r.return=n,l.return=n,r.sibling=l,n.child=r,n.mode&1&&Ht(n,e.child,null,d),n.child.memoizedState=nl(d),n.memoizedState=el,l);if(!(n.mode&1))return Gi(e,n,d,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var f=r.dgst;return r=f,l=Error(s(419)),r=Ya(l,r,void 0),Gi(e,n,d,r)}if(f=(d&e.childLanes)!==0,We||f){if(r=Te,r!==null){switch(d&-d){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=o&(r.suspendedLanes|d)?0:o,o!==0&&o!==l.retryLane&&(l.retryLane=o,_n(e,o),vn(r,e,o,-1))}return vl(),r=Ya(Error(s(421))),Gi(e,n,d,r)}return o.data==="$?"?(n.flags|=128,n.child=e.child,n=Xf.bind(null,e),o._reactRetry=n,null):(e=l.treeContext,Xe=qn(o.nextSibling),Je=n,ve=!0,pn=null,e!==null&&(on[an++]=Fn,on[an++]=In,on[an++]=mt,Fn=e.id,In=e.overflow,mt=n),n=tl(n,r.children),n.flags|=4096,n)}function kc(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),Fa(e.return,n,t)}function rl(e,n,t,r,o){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:o}:(l.isBackwards=n,l.rendering=null,l.renderingStartTime=0,l.last=r,l.tail=t,l.tailMode=o)}function Sc(e,n,t){var r=n.pendingProps,o=r.revealOrder,l=r.tail;if(je(e,n,r.children,t),r=we.current,r&2)r=r&1|2,n.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&kc(e,t,n);else if(e.tag===19)kc(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(fe(we,r),!(n.mode&1))n.memoizedState=null;else switch(o){case"forwards":for(t=n.child,o=null;t!==null;)e=t.alternate,e!==null&&Mi(e)===null&&(o=t),t=t.sibling;t=o,t===null?(o=n.child,n.child=null):(o=t.sibling,t.sibling=null),rl(n,!1,o,t,l);break;case"backwards":for(t=null,o=n.child,n.child=null;o!==null;){if(e=o.alternate,e!==null&&Mi(e)===null){n.child=o;break}e=o.sibling,o.sibling=t,t=o,o=e}rl(n,!0,t,null,l);break;case"together":rl(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Wi(e,n){!(n.mode&1)&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function Mn(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),yt|=n.lanes,!(t&n.childLanes))return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,t=ot(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=ot(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function zf(e,n,t){switch(n.tag){case 3:bc(n),zt();break;case 5:Ou(n);break;case 1:Ge(n.type)&&Ni(n);break;case 4:Va(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,o=n.memoizedProps.value;fe(Fi,r._currentValue),r._currentValue=o;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?(fe(we,we.current&1),n.flags|=128,null):t&n.child.childLanes?xc(e,n,t):(fe(we,we.current&1),e=Mn(e,n,t),e!==null?e.sibling:null);fe(we,we.current&1);break;case 19:if(r=(t&n.childLanes)!==0,e.flags&128){if(r)return Sc(e,n,t);n.flags|=128}if(o=n.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),fe(we,we.current),r)break;return null;case 22:case 23:return n.lanes=0,yc(e,n,t)}return Mn(e,n,t)}var Ec,il,Cc,Nc;Ec=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}},il=function(){},Cc=function(e,n,t,r){var o=e.memoizedProps;if(o!==r){e=n.stateNode,ht(En.current);var l=null;switch(t){case"input":o=Fo(e,o),r=Fo(e,r),l=[];break;case"select":o=G({},o,{value:void 0}),r=G({},r,{value:void 0}),l=[];break;case"textarea":o=Vo(e,o),r=Vo(e,r),l=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Si)}Oo(t,r);var d;t=null;for(E in o)if(!r.hasOwnProperty(E)&&o.hasOwnProperty(E)&&o[E]!=null)if(E==="style"){var f=o[E];for(d in f)f.hasOwnProperty(d)&&(t||(t={}),t[d]="")}else E!=="dangerouslySetInnerHTML"&&E!=="children"&&E!=="suppressContentEditableWarning"&&E!=="suppressHydrationWarning"&&E!=="autoFocus"&&(c.hasOwnProperty(E)?l||(l=[]):(l=l||[]).push(E,null));for(E in r){var g=r[E];if(f=o!=null?o[E]:void 0,r.hasOwnProperty(E)&&g!==f&&(g!=null||f!=null))if(E==="style")if(f){for(d in f)!f.hasOwnProperty(d)||g&&g.hasOwnProperty(d)||(t||(t={}),t[d]="");for(d in g)g.hasOwnProperty(d)&&f[d]!==g[d]&&(t||(t={}),t[d]=g[d])}else t||(l||(l=[]),l.push(E,t)),t=g;else E==="dangerouslySetInnerHTML"?(g=g?g.__html:void 0,f=f?f.__html:void 0,g!=null&&f!==g&&(l=l||[]).push(E,g)):E==="children"?typeof g!="string"&&typeof g!="number"||(l=l||[]).push(E,""+g):E!=="suppressContentEditableWarning"&&E!=="suppressHydrationWarning"&&(c.hasOwnProperty(E)?(g!=null&&E==="onScroll"&&he("scroll",e),l||f===g||(l=[])):(l=l||[]).push(E,g))}t&&(l=l||[]).push("style",t);var E=l;(n.updateQueue=E)&&(n.flags|=4)}},Nc=function(e,n,t,r){t!==r&&(n.flags|=4)};function Ir(e,n){if(!ve)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Oe(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var o=e.child;o!==null;)t|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)t|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function Hf(e,n,t){var r=n.pendingProps;switch(Ca(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Oe(n),null;case 1:return Ge(n.type)&&Ci(),Oe(n),null;case 3:return r=n.stateNode,Wt(),ge(Ue),ge(Ve),Da(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Ti(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,pn!==null&&(hl(pn),pn=null))),il(e,n),Oe(n),null;case 5:Ma(n);var o=ht(Rr.current);if(t=n.type,e!==null&&n.stateNode!=null)Cc(e,n,t,r,o),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Oe(n),null}if(e=ht(En.current),Ti(n)){r=n.stateNode,t=n.type;var l=n.memoizedProps;switch(r[Sn]=n,r[Sr]=l,e=(n.mode&1)!==0,t){case"dialog":he("cancel",r),he("close",r);break;case"iframe":case"object":case"embed":he("load",r);break;case"video":case"audio":for(o=0;o<Pr.length;o++)he(Pr[o],r);break;case"source":he("error",r);break;case"img":case"image":case"link":he("error",r),he("load",r);break;case"details":he("toggle",r);break;case"input":ls(r,l),he("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!l.multiple},he("invalid",r);break;case"textarea":cs(r,l),he("invalid",r)}Oo(t,l),o=null;for(var d in l)if(l.hasOwnProperty(d)){var f=l[d];d==="children"?typeof f=="string"?r.textContent!==f&&(l.suppressHydrationWarning!==!0&&ki(r.textContent,f,e),o=["children",f]):typeof f=="number"&&r.textContent!==""+f&&(l.suppressHydrationWarning!==!0&&ki(r.textContent,f,e),o=["children",""+f]):c.hasOwnProperty(d)&&f!=null&&d==="onScroll"&&he("scroll",r)}switch(t){case"input":ei(r),us(r,l,!0);break;case"textarea":ei(r),ms(r);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(r.onclick=Si)}r=o,n.updateQueue=r,r!==null&&(n.flags|=4)}else{d=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=fs(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=d.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=d.createElement(t,{is:r.is}):(e=d.createElement(t),t==="select"&&(d=e,r.multiple?d.multiple=!0:r.size&&(d.size=r.size))):e=d.createElementNS(e,t),e[Sn]=n,e[Sr]=r,Ec(e,n,!1,!1),n.stateNode=e;e:{switch(d=Do(t,r),t){case"dialog":he("cancel",e),he("close",e),o=r;break;case"iframe":case"object":case"embed":he("load",e),o=r;break;case"video":case"audio":for(o=0;o<Pr.length;o++)he(Pr[o],e);o=r;break;case"source":he("error",e),o=r;break;case"img":case"image":case"link":he("error",e),he("load",e),o=r;break;case"details":he("toggle",e),o=r;break;case"input":ls(e,r),o=Fo(e,r),he("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=G({},r,{value:void 0}),he("invalid",e);break;case"textarea":cs(e,r),o=Vo(e,r),he("invalid",e);break;default:o=r}Oo(t,o),f=o;for(l in f)if(f.hasOwnProperty(l)){var g=f[l];l==="style"?gs(e,g):l==="dangerouslySetInnerHTML"?(g=g?g.__html:void 0,g!=null&&ps(e,g)):l==="children"?typeof g=="string"?(t!=="textarea"||g!=="")&&tr(e,g):typeof g=="number"&&tr(e,""+g):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(c.hasOwnProperty(l)?g!=null&&l==="onScroll"&&he("scroll",e):g!=null&&M(e,l,g,d))}switch(t){case"input":ei(e),us(e,r,!1);break;case"textarea":ei(e),ms(e);break;case"option":r.value!=null&&e.setAttribute("value",""+ce(r.value));break;case"select":e.multiple=!!r.multiple,l=r.value,l!=null?Ct(e,!!r.multiple,l,!1):r.defaultValue!=null&&Ct(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=Si)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return Oe(n),null;case 6:if(e&&n.stateNode!=null)Nc(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=ht(Rr.current),ht(En.current),Ti(n)){if(r=n.stateNode,t=n.memoizedProps,r[Sn]=n,(l=r.nodeValue!==t)&&(e=Je,e!==null))switch(e.tag){case 3:ki(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&ki(r.nodeValue,t,(e.mode&1)!==0)}l&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[Sn]=n,n.stateNode=r}return Oe(n),null;case 13:if(ge(we),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ve&&Xe!==null&&n.mode&1&&!(n.flags&128))Lu(),zt(),n.flags|=98560,l=!1;else if(l=Ti(n),r!==null&&r.dehydrated!==null){if(e===null){if(!l)throw Error(s(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Sn]=n}else zt(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;Oe(n),l=!1}else pn!==null&&(hl(pn),pn=null),l=!0;if(!l)return n.flags&65536?n:null}return n.flags&128?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,n.mode&1&&(e===null||we.current&1?Re===0&&(Re=3):vl())),n.updateQueue!==null&&(n.flags|=4),Oe(n),null);case 4:return Wt(),il(e,n),e===null&&xr(n.stateNode.containerInfo),Oe(n),null;case 10:return Ba(n.type._context),Oe(n),null;case 17:return Ge(n.type)&&Ci(),Oe(n),null;case 19:if(ge(we),l=n.memoizedState,l===null)return Oe(n),null;if(r=(n.flags&128)!==0,d=l.rendering,d===null)if(r)Ir(l,!1);else{if(Re!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(d=Mi(e),d!==null){for(n.flags|=128,Ir(l,!1),r=d.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)l=t,e=r,l.flags&=14680066,d=l.alternate,d===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=d.childLanes,l.lanes=d.lanes,l.child=d.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=d.memoizedProps,l.memoizedState=d.memoizedState,l.updateQueue=d.updateQueue,l.type=d.type,e=d.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return fe(we,we.current&1|2),n.child}e=e.sibling}l.tail!==null&&Se()>$t&&(n.flags|=128,r=!0,Ir(l,!1),n.lanes=4194304)}else{if(!r)if(e=Mi(d),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),Ir(l,!0),l.tail===null&&l.tailMode==="hidden"&&!d.alternate&&!ve)return Oe(n),null}else 2*Se()-l.renderingStartTime>$t&&t!==1073741824&&(n.flags|=128,r=!0,Ir(l,!1),n.lanes=4194304);l.isBackwards?(d.sibling=n.child,n.child=d):(t=l.last,t!==null?t.sibling=d:n.child=d,l.last=d)}return l.tail!==null?(n=l.tail,l.rendering=n,l.tail=n.sibling,l.renderingStartTime=Se(),n.sibling=null,t=we.current,fe(we,r?t&1|2:t&1),n):(Oe(n),null);case 22:case 23:return yl(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&n.mode&1?en&1073741824&&(Oe(n),n.subtreeFlags&6&&(n.flags|=8192)):Oe(n),null;case 24:return null;case 25:return null}throw Error(s(156,n.tag))}function Uf(e,n){switch(Ca(n),n.tag){case 1:return Ge(n.type)&&Ci(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Wt(),ge(Ue),ge(Ve),Da(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 5:return Ma(n),null;case 13:if(ge(we),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));zt()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return ge(we),null;case 4:return Wt(),null;case 10:return Ba(n.type._context),null;case 22:case 23:return yl(),null;case 24:return null;default:return null}}var Ki=!1,De=!1,Gf=typeof WeakSet=="function"?WeakSet:Set,H=null;function Qt(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){ke(e,n,r)}else t.current=null}function ol(e,n,t){try{t()}catch(r){ke(e,n,r)}}var Ac=!1;function Wf(e,n){if(ya=mi,e=au(),ua(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var o=r.anchorOffset,l=r.focusNode;r=r.focusOffset;try{t.nodeType,l.nodeType}catch{t=null;break e}var d=0,f=-1,g=-1,E=0,I=0,V=e,T=null;n:for(;;){for(var z;V!==t||o!==0&&V.nodeType!==3||(f=d+o),V!==l||r!==0&&V.nodeType!==3||(g=d+r),V.nodeType===3&&(d+=V.nodeValue.length),(z=V.firstChild)!==null;)T=V,V=z;for(;;){if(V===e)break n;if(T===t&&++E===o&&(f=d),T===l&&++I===r&&(g=d),(z=V.nextSibling)!==null)break;V=T,T=V.parentNode}V=z}t=f===-1||g===-1?null:{start:f,end:g}}else t=null}t=t||{start:0,end:0}}else t=null;for(va={focusedElem:e,selectionRange:t},mi=!1,H=n;H!==null;)if(n=H,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,H=e;else for(;H!==null;){n=H;try{var K=n.alternate;if(n.flags&1024)switch(n.tag){case 0:case 11:case 15:break;case 1:if(K!==null){var Q=K.memoizedProps,Ee=K.memoizedState,x=n.stateNode,v=x.getSnapshotBeforeUpdate(n.elementType===n.type?Q:hn(n.type,Q),Ee);x.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var k=n.stateNode.containerInfo;k.nodeType===1?k.textContent="":k.nodeType===9&&k.documentElement&&k.removeChild(k.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(s(163))}}catch(O){ke(n,n.return,O)}if(e=n.sibling,e!==null){e.return=n.return,H=e;break}H=n.return}return K=Ac,Ac=!1,K}function _r(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var l=o.destroy;o.destroy=void 0,l!==void 0&&ol(n,t,l)}o=o.next}while(o!==r)}}function Qi(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function al(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function Rc(e){var n=e.alternate;n!==null&&(e.alternate=null,Rc(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[Sn],delete n[Sr],delete n[xa],delete n[Nf],delete n[Af])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Lc(e){return e.tag===5||e.tag===3||e.tag===4}function Tc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Lc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ll(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=Si));else if(r!==4&&(e=e.child,e!==null))for(ll(e,n,t),e=e.sibling;e!==null;)ll(e,n,t),e=e.sibling}function sl(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(sl(e,n,t),e=e.sibling;e!==null;)sl(e,n,t),e=e.sibling}var Fe=null,gn=!1;function et(e,n,t){for(t=t.child;t!==null;)Bc(e,n,t),t=t.sibling}function Bc(e,n,t){if(kn&&typeof kn.onCommitFiberUnmount=="function")try{kn.onCommitFiberUnmount(ai,t)}catch{}switch(t.tag){case 5:De||Qt(t,n);case 6:var r=Fe,o=gn;Fe=null,et(e,n,t),Fe=r,gn=o,Fe!==null&&(gn?(e=Fe,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):Fe.removeChild(t.stateNode));break;case 18:Fe!==null&&(gn?(e=Fe,t=t.stateNode,e.nodeType===8?Pa(e.parentNode,t):e.nodeType===1&&Pa(e,t),fr(e)):Pa(Fe,t.stateNode));break;case 4:r=Fe,o=gn,Fe=t.stateNode.containerInfo,gn=!0,et(e,n,t),Fe=r,gn=o;break;case 0:case 11:case 14:case 15:if(!De&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var l=o,d=l.destroy;l=l.tag,d!==void 0&&(l&2||l&4)&&ol(t,n,d),o=o.next}while(o!==r)}et(e,n,t);break;case 1:if(!De&&(Qt(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(f){ke(t,n,f)}et(e,n,t);break;case 21:et(e,n,t);break;case 22:t.mode&1?(De=(r=De)||t.memoizedState!==null,et(e,n,t),De=r):et(e,n,t);break;default:et(e,n,t)}}function Fc(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new Gf),n.forEach(function(r){var o=ep.bind(null,e,r);t.has(r)||(t.add(r),r.then(o,o))})}}function yn(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var o=t[r];try{var l=e,d=n,f=d;e:for(;f!==null;){switch(f.tag){case 5:Fe=f.stateNode,gn=!1;break e;case 3:Fe=f.stateNode.containerInfo,gn=!0;break e;case 4:Fe=f.stateNode.containerInfo,gn=!0;break e}f=f.return}if(Fe===null)throw Error(s(160));Bc(l,d,o),Fe=null,gn=!1;var g=o.alternate;g!==null&&(g.return=null),o.return=null}catch(E){ke(o,n,E)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Ic(n,e),n=n.sibling}function Ic(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(yn(n,e),Nn(e),r&4){try{_r(3,e,e.return),Qi(3,e)}catch(Q){ke(e,e.return,Q)}try{_r(5,e,e.return)}catch(Q){ke(e,e.return,Q)}}break;case 1:yn(n,e),Nn(e),r&512&&t!==null&&Qt(t,t.return);break;case 5:if(yn(n,e),Nn(e),r&512&&t!==null&&Qt(t,t.return),e.flags&32){var o=e.stateNode;try{tr(o,"")}catch(Q){ke(e,e.return,Q)}}if(r&4&&(o=e.stateNode,o!=null)){var l=e.memoizedProps,d=t!==null?t.memoizedProps:l,f=e.type,g=e.updateQueue;if(e.updateQueue=null,g!==null)try{f==="input"&&l.type==="radio"&&l.name!=null&&ss(o,l),Do(f,d);var E=Do(f,l);for(d=0;d<g.length;d+=2){var I=g[d],V=g[d+1];I==="style"?gs(o,V):I==="dangerouslySetInnerHTML"?ps(o,V):I==="children"?tr(o,V):M(o,I,V,E)}switch(f){case"input":Io(o,l);break;case"textarea":ds(o,l);break;case"select":var T=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!l.multiple;var z=l.value;z!=null?Ct(o,!!l.multiple,z,!1):T!==!!l.multiple&&(l.defaultValue!=null?Ct(o,!!l.multiple,l.defaultValue,!0):Ct(o,!!l.multiple,l.multiple?[]:"",!1))}o[Sr]=l}catch(Q){ke(e,e.return,Q)}}break;case 6:if(yn(n,e),Nn(e),r&4){if(e.stateNode===null)throw Error(s(162));o=e.stateNode,l=e.memoizedProps;try{o.nodeValue=l}catch(Q){ke(e,e.return,Q)}}break;case 3:if(yn(n,e),Nn(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{fr(n.containerInfo)}catch(Q){ke(e,e.return,Q)}break;case 4:yn(n,e),Nn(e);break;case 13:yn(n,e),Nn(e),o=e.child,o.flags&8192&&(l=o.memoizedState!==null,o.stateNode.isHidden=l,!l||o.alternate!==null&&o.alternate.memoizedState!==null||(dl=Se())),r&4&&Fc(e);break;case 22:if(I=t!==null&&t.memoizedState!==null,e.mode&1?(De=(E=De)||I,yn(n,e),De=E):yn(n,e),Nn(e),r&8192){if(E=e.memoizedState!==null,(e.stateNode.isHidden=E)&&!I&&e.mode&1)for(H=e,I=e.child;I!==null;){for(V=H=I;H!==null;){switch(T=H,z=T.child,T.tag){case 0:case 11:case 14:case 15:_r(4,T,T.return);break;case 1:Qt(T,T.return);var K=T.stateNode;if(typeof K.componentWillUnmount=="function"){r=T,t=T.return;try{n=r,K.props=n.memoizedProps,K.state=n.memoizedState,K.componentWillUnmount()}catch(Q){ke(r,t,Q)}}break;case 5:Qt(T,T.return);break;case 22:if(T.memoizedState!==null){Mc(V);continue}}z!==null?(z.return=T,H=z):Mc(V)}I=I.sibling}e:for(I=null,V=e;;){if(V.tag===5){if(I===null){I=V;try{o=V.stateNode,E?(l=o.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(f=V.stateNode,g=V.memoizedProps.style,d=g!=null&&g.hasOwnProperty("display")?g.display:null,f.style.display=hs("display",d))}catch(Q){ke(e,e.return,Q)}}}else if(V.tag===6){if(I===null)try{V.stateNode.nodeValue=E?"":V.memoizedProps}catch(Q){ke(e,e.return,Q)}}else if((V.tag!==22&&V.tag!==23||V.memoizedState===null||V===e)&&V.child!==null){V.child.return=V,V=V.child;continue}if(V===e)break e;for(;V.sibling===null;){if(V.return===null||V.return===e)break e;I===V&&(I=null),V=V.return}I===V&&(I=null),V.sibling.return=V.return,V=V.sibling}}break;case 19:yn(n,e),Nn(e),r&4&&Fc(e);break;case 21:break;default:yn(n,e),Nn(e)}}function Nn(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(Lc(t)){var r=t;break e}t=t.return}throw Error(s(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(tr(o,""),r.flags&=-33);var l=Tc(e);sl(e,l,o);break;case 3:case 4:var d=r.stateNode.containerInfo,f=Tc(e);ll(e,f,d);break;default:throw Error(s(161))}}catch(g){ke(e,e.return,g)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Kf(e,n,t){H=e,_c(e)}function _c(e,n,t){for(var r=(e.mode&1)!==0;H!==null;){var o=H,l=o.child;if(o.tag===22&&r){var d=o.memoizedState!==null||Ki;if(!d){var f=o.alternate,g=f!==null&&f.memoizedState!==null||De;f=Ki;var E=De;if(Ki=d,(De=g)&&!E)for(H=o;H!==null;)d=H,g=d.child,d.tag===22&&d.memoizedState!==null?Oc(o):g!==null?(g.return=d,H=g):Oc(o);for(;l!==null;)H=l,_c(l),l=l.sibling;H=o,Ki=f,De=E}Vc(e)}else o.subtreeFlags&8772&&l!==null?(l.return=o,H=l):Vc(e)}}function Vc(e){for(;H!==null;){var n=H;if(n.flags&8772){var t=n.alternate;try{if(n.flags&8772)switch(n.tag){case 0:case 11:case 15:De||Qi(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!De)if(t===null)r.componentDidMount();else{var o=n.elementType===n.type?t.memoizedProps:hn(n.type,t.memoizedProps);r.componentDidUpdate(o,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var l=n.updateQueue;l!==null&&Mu(n,l,r);break;case 3:var d=n.updateQueue;if(d!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}Mu(n,d,t)}break;case 5:var f=n.stateNode;if(t===null&&n.flags&4){t=f;var g=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":g.autoFocus&&t.focus();break;case"img":g.src&&(t.src=g.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var E=n.alternate;if(E!==null){var I=E.memoizedState;if(I!==null){var V=I.dehydrated;V!==null&&fr(V)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(s(163))}De||n.flags&512&&al(n)}catch(T){ke(n,n.return,T)}}if(n===e){H=null;break}if(t=n.sibling,t!==null){t.return=n.return,H=t;break}H=n.return}}function Mc(e){for(;H!==null;){var n=H;if(n===e){H=null;break}var t=n.sibling;if(t!==null){t.return=n.return,H=t;break}H=n.return}}function Oc(e){for(;H!==null;){var n=H;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{Qi(4,n)}catch(g){ke(n,t,g)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var o=n.return;try{r.componentDidMount()}catch(g){ke(n,o,g)}}var l=n.return;try{al(n)}catch(g){ke(n,l,g)}break;case 5:var d=n.return;try{al(n)}catch(g){ke(n,d,g)}}}catch(g){ke(n,n.return,g)}if(n===e){H=null;break}var f=n.sibling;if(f!==null){f.return=n.return,H=f;break}H=n.return}}var Qf=Math.ceil,qi=W.ReactCurrentDispatcher,ul=W.ReactCurrentOwner,un=W.ReactCurrentBatchConfig,ae=0,Te=null,Ne=null,Ie=0,en=0,qt=$n(0),Re=0,Vr=null,yt=0,$i=0,cl=0,Mr=null,Ke=null,dl=0,$t=1/0,On=null,Yi=!1,ml=null,nt=null,Zi=!1,tt=null,Ji=0,Or=0,fl=null,Xi=-1,eo=0;function ze(){return ae&6?Se():Xi!==-1?Xi:Xi=Se()}function rt(e){return e.mode&1?ae&2&&Ie!==0?Ie&-Ie:Lf.transition!==null?(eo===0&&(eo=Ts()),eo):(e=de,e!==0||(e=window.event,e=e===void 0?16:js(e.type)),e):1}function vn(e,n,t,r){if(50<Or)throw Or=0,fl=null,Error(s(185));sr(e,t,r),(!(ae&2)||e!==Te)&&(e===Te&&(!(ae&2)&&($i|=t),Re===4&&it(e,Ie)),Qe(e,r),t===1&&ae===0&&!(n.mode&1)&&($t=Se()+500,Ai&&Zn()))}function Qe(e,n){var t=e.callbackNode;Rm(e,n);var r=ui(e,e===Te?Ie:0);if(r===0)t!==null&&As(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&As(t),n===1)e.tag===0?Rf(jc.bind(null,e)):Eu(jc.bind(null,e)),Ef(function(){!(ae&6)&&Zn()}),t=null;else{switch(Bs(r)){case 1:t=Ko;break;case 4:t=Rs;break;case 16:t=oi;break;case 536870912:t=Ls;break;default:t=oi}t=qc(t,Dc.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function Dc(e,n){if(Xi=-1,eo=0,ae&6)throw Error(s(327));var t=e.callbackNode;if(Yt()&&e.callbackNode!==t)return null;var r=ui(e,e===Te?Ie:0);if(r===0)return null;if(r&30||r&e.expiredLanes||n)n=no(e,r);else{n=r;var o=ae;ae|=2;var l=Hc();(Te!==e||Ie!==n)&&(On=null,$t=Se()+500,wt(e,n));do try{Yf();break}catch(f){zc(e,f)}while(!0);Ta(),qi.current=l,ae=o,Ne!==null?n=0:(Te=null,Ie=0,n=Re)}if(n!==0){if(n===2&&(o=Qo(e),o!==0&&(r=o,n=pl(e,o))),n===1)throw t=Vr,wt(e,0),it(e,r),Qe(e,Se()),t;if(n===6)it(e,r);else{if(o=e.current.alternate,!(r&30)&&!qf(o)&&(n=no(e,r),n===2&&(l=Qo(e),l!==0&&(r=l,n=pl(e,l))),n===1))throw t=Vr,wt(e,0),it(e,r),Qe(e,Se()),t;switch(e.finishedWork=o,e.finishedLanes=r,n){case 0:case 1:throw Error(s(345));case 2:bt(e,Ke,On);break;case 3:if(it(e,r),(r&130023424)===r&&(n=dl+500-Se(),10<n)){if(ui(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){ze(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=ba(bt.bind(null,e,Ke,On),n);break}bt(e,Ke,On);break;case 4:if(it(e,r),(r&4194240)===r)break;for(n=e.eventTimes,o=-1;0<r;){var d=31-mn(r);l=1<<d,d=n[d],d>o&&(o=d),r&=~l}if(r=o,r=Se()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Qf(r/1960))-r,10<r){e.timeoutHandle=ba(bt.bind(null,e,Ke,On),r);break}bt(e,Ke,On);break;case 5:bt(e,Ke,On);break;default:throw Error(s(329))}}}return Qe(e,Se()),e.callbackNode===t?Dc.bind(null,e):null}function pl(e,n){var t=Mr;return e.current.memoizedState.isDehydrated&&(wt(e,n).flags|=256),e=no(e,n),e!==2&&(n=Ke,Ke=t,n!==null&&hl(n)),e}function hl(e){Ke===null?Ke=e:Ke.push.apply(Ke,e)}function qf(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var o=t[r],l=o.getSnapshot;o=o.value;try{if(!fn(l(),o))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function it(e,n){for(n&=~cl,n&=~$i,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-mn(n),r=1<<t;e[t]=-1,n&=~r}}function jc(e){if(ae&6)throw Error(s(327));Yt();var n=ui(e,0);if(!(n&1))return Qe(e,Se()),null;var t=no(e,n);if(e.tag!==0&&t===2){var r=Qo(e);r!==0&&(n=r,t=pl(e,r))}if(t===1)throw t=Vr,wt(e,0),it(e,n),Qe(e,Se()),t;if(t===6)throw Error(s(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,bt(e,Ke,On),Qe(e,Se()),null}function gl(e,n){var t=ae;ae|=1;try{return e(n)}finally{ae=t,ae===0&&($t=Se()+500,Ai&&Zn())}}function vt(e){tt!==null&&tt.tag===0&&!(ae&6)&&Yt();var n=ae;ae|=1;var t=un.transition,r=de;try{if(un.transition=null,de=1,e)return e()}finally{de=r,un.transition=t,ae=n,!(ae&6)&&Zn()}}function yl(){en=qt.current,ge(qt)}function wt(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,Sf(t)),Ne!==null)for(t=Ne.return;t!==null;){var r=t;switch(Ca(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Ci();break;case 3:Wt(),ge(Ue),ge(Ve),Da();break;case 5:Ma(r);break;case 4:Wt();break;case 13:ge(we);break;case 19:ge(we);break;case 10:Ba(r.type._context);break;case 22:case 23:yl()}t=t.return}if(Te=e,Ne=e=ot(e.current,null),Ie=en=n,Re=0,Vr=null,cl=$i=yt=0,Ke=Mr=null,pt!==null){for(n=0;n<pt.length;n++)if(t=pt[n],r=t.interleaved,r!==null){t.interleaved=null;var o=r.next,l=t.pending;if(l!==null){var d=l.next;l.next=o,r.next=d}t.pending=r}pt=null}return e}function zc(e,n){do{var t=Ne;try{if(Ta(),Oi.current=Hi,Di){for(var r=be.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}Di=!1}if(gt=0,Le=Ae=be=null,Lr=!1,Tr=0,ul.current=null,t===null||t.return===null){Re=1,Vr=n,Ne=null;break}e:{var l=e,d=t.return,f=t,g=n;if(n=Ie,f.flags|=32768,g!==null&&typeof g=="object"&&typeof g.then=="function"){var E=g,I=f,V=I.tag;if(!(I.mode&1)&&(V===0||V===11||V===15)){var T=I.alternate;T?(I.updateQueue=T.updateQueue,I.memoizedState=T.memoizedState,I.lanes=T.lanes):(I.updateQueue=null,I.memoizedState=null)}var z=mc(d);if(z!==null){z.flags&=-257,fc(z,d,f,l,n),z.mode&1&&dc(l,E,n),n=z,g=E;var K=n.updateQueue;if(K===null){var Q=new Set;Q.add(g),n.updateQueue=Q}else K.add(g);break e}else{if(!(n&1)){dc(l,E,n),vl();break e}g=Error(s(426))}}else if(ve&&f.mode&1){var Ee=mc(d);if(Ee!==null){!(Ee.flags&65536)&&(Ee.flags|=256),fc(Ee,d,f,l,n),Ra(Kt(g,f));break e}}l=g=Kt(g,f),Re!==4&&(Re=2),Mr===null?Mr=[l]:Mr.push(l),l=d;do{switch(l.tag){case 3:l.flags|=65536,n&=-n,l.lanes|=n;var x=uc(l,g,n);Vu(l,x);break e;case 1:f=g;var v=l.type,k=l.stateNode;if(!(l.flags&128)&&(typeof v.getDerivedStateFromError=="function"||k!==null&&typeof k.componentDidCatch=="function"&&(nt===null||!nt.has(k)))){l.flags|=65536,n&=-n,l.lanes|=n;var O=cc(l,f,n);Vu(l,O);break e}}l=l.return}while(l!==null)}Gc(t)}catch(q){n=q,Ne===t&&t!==null&&(Ne=t=t.return);continue}break}while(!0)}function Hc(){var e=qi.current;return qi.current=Hi,e===null?Hi:e}function vl(){(Re===0||Re===3||Re===2)&&(Re=4),Te===null||!(yt&268435455)&&!($i&268435455)||it(Te,Ie)}function no(e,n){var t=ae;ae|=2;var r=Hc();(Te!==e||Ie!==n)&&(On=null,wt(e,n));do try{$f();break}catch(o){zc(e,o)}while(!0);if(Ta(),ae=t,qi.current=r,Ne!==null)throw Error(s(261));return Te=null,Ie=0,Re}function $f(){for(;Ne!==null;)Uc(Ne)}function Yf(){for(;Ne!==null&&!bm();)Uc(Ne)}function Uc(e){var n=Qc(e.alternate,e,en);e.memoizedProps=e.pendingProps,n===null?Gc(e):Ne=n,ul.current=null}function Gc(e){var n=e;do{var t=n.alternate;if(e=n.return,n.flags&32768){if(t=Uf(t,n),t!==null){t.flags&=32767,Ne=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Re=6,Ne=null;return}}else if(t=Hf(t,n,en),t!==null){Ne=t;return}if(n=n.sibling,n!==null){Ne=n;return}Ne=n=e}while(n!==null);Re===0&&(Re=5)}function bt(e,n,t){var r=de,o=un.transition;try{un.transition=null,de=1,Zf(e,n,t,r)}finally{un.transition=o,de=r}return null}function Zf(e,n,t,r){do Yt();while(tt!==null);if(ae&6)throw Error(s(327));t=e.finishedWork;var o=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(s(177));e.callbackNode=null,e.callbackPriority=0;var l=t.lanes|t.childLanes;if(Lm(e,l),e===Te&&(Ne=Te=null,Ie=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Zi||(Zi=!0,qc(oi,function(){return Yt(),null})),l=(t.flags&15990)!==0,t.subtreeFlags&15990||l){l=un.transition,un.transition=null;var d=de;de=1;var f=ae;ae|=4,ul.current=null,Wf(e,t),Ic(t,e),yf(va),mi=!!ya,va=ya=null,e.current=t,Kf(t),Pm(),ae=f,de=d,un.transition=l}else e.current=t;if(Zi&&(Zi=!1,tt=e,Ji=o),l=e.pendingLanes,l===0&&(nt=null),Sm(t.stateNode),Qe(e,Se()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)o=n[t],r(o.value,{componentStack:o.stack,digest:o.digest});if(Yi)throw Yi=!1,e=ml,ml=null,e;return Ji&1&&e.tag!==0&&Yt(),l=e.pendingLanes,l&1?e===fl?Or++:(Or=0,fl=e):Or=0,Zn(),null}function Yt(){if(tt!==null){var e=Bs(Ji),n=un.transition,t=de;try{if(un.transition=null,de=16>e?16:e,tt===null)var r=!1;else{if(e=tt,tt=null,Ji=0,ae&6)throw Error(s(331));var o=ae;for(ae|=4,H=e.current;H!==null;){var l=H,d=l.child;if(H.flags&16){var f=l.deletions;if(f!==null){for(var g=0;g<f.length;g++){var E=f[g];for(H=E;H!==null;){var I=H;switch(I.tag){case 0:case 11:case 15:_r(8,I,l)}var V=I.child;if(V!==null)V.return=I,H=V;else for(;H!==null;){I=H;var T=I.sibling,z=I.return;if(Rc(I),I===E){H=null;break}if(T!==null){T.return=z,H=T;break}H=z}}}var K=l.alternate;if(K!==null){var Q=K.child;if(Q!==null){K.child=null;do{var Ee=Q.sibling;Q.sibling=null,Q=Ee}while(Q!==null)}}H=l}}if(l.subtreeFlags&2064&&d!==null)d.return=l,H=d;else e:for(;H!==null;){if(l=H,l.flags&2048)switch(l.tag){case 0:case 11:case 15:_r(9,l,l.return)}var x=l.sibling;if(x!==null){x.return=l.return,H=x;break e}H=l.return}}var v=e.current;for(H=v;H!==null;){d=H;var k=d.child;if(d.subtreeFlags&2064&&k!==null)k.return=d,H=k;else e:for(d=v;H!==null;){if(f=H,f.flags&2048)try{switch(f.tag){case 0:case 11:case 15:Qi(9,f)}}catch(q){ke(f,f.return,q)}if(f===d){H=null;break e}var O=f.sibling;if(O!==null){O.return=f.return,H=O;break e}H=f.return}}if(ae=o,Zn(),kn&&typeof kn.onPostCommitFiberRoot=="function")try{kn.onPostCommitFiberRoot(ai,e)}catch{}r=!0}return r}finally{de=t,un.transition=n}}return!1}function Wc(e,n,t){n=Kt(t,n),n=uc(e,n,1),e=Xn(e,n,1),n=ze(),e!==null&&(sr(e,1,n),Qe(e,n))}function ke(e,n,t){if(e.tag===3)Wc(e,e,t);else for(;n!==null;){if(n.tag===3){Wc(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(nt===null||!nt.has(r))){e=Kt(t,e),e=cc(n,e,1),n=Xn(n,e,1),e=ze(),n!==null&&(sr(n,1,e),Qe(n,e));break}}n=n.return}}function Jf(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=ze(),e.pingedLanes|=e.suspendedLanes&t,Te===e&&(Ie&t)===t&&(Re===4||Re===3&&(Ie&130023424)===Ie&&500>Se()-dl?wt(e,0):cl|=t),Qe(e,n)}function Kc(e,n){n===0&&(e.mode&1?(n=si,si<<=1,!(si&130023424)&&(si=4194304)):n=1);var t=ze();e=_n(e,n),e!==null&&(sr(e,n,t),Qe(e,t))}function Xf(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Kc(e,t)}function ep(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(t=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(s(314))}r!==null&&r.delete(n),Kc(e,t)}var Qc;Qc=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||Ue.current)We=!0;else{if(!(e.lanes&t)&&!(n.flags&128))return We=!1,zf(e,n,t);We=!!(e.flags&131072)}else We=!1,ve&&n.flags&1048576&&Cu(n,Li,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;Wi(e,n),e=n.pendingProps;var o=Ot(n,Ve.current);Gt(n,t),o=Ha(null,n,r,e,o,t);var l=Ua();return n.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,Ge(r)?(l=!0,Ni(n)):l=!1,n.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,_a(n),o.updater=Ui,n.stateNode=o,o._reactInternals=n,$a(n,r,e,t),n=Xa(null,n,r,!0,l,t)):(n.tag=0,ve&&l&&Ea(n),je(null,n,o,t),n=n.child),n;case 16:r=n.elementType;e:{switch(Wi(e,n),e=n.pendingProps,o=r._init,r=o(r._payload),n.type=r,o=n.tag=tp(r),e=hn(r,e),o){case 0:n=Ja(null,n,r,e,t);break e;case 1:n=wc(null,n,r,e,t);break e;case 11:n=pc(null,n,r,e,t);break e;case 14:n=hc(null,n,r,hn(r.type,e),t);break e}throw Error(s(306,r,""))}return n;case 0:return r=n.type,o=n.pendingProps,o=n.elementType===r?o:hn(r,o),Ja(e,n,r,o,t);case 1:return r=n.type,o=n.pendingProps,o=n.elementType===r?o:hn(r,o),wc(e,n,r,o,t);case 3:e:{if(bc(n),e===null)throw Error(s(387));r=n.pendingProps,l=n.memoizedState,o=l.element,_u(e,n),Vi(n,r,null,t);var d=n.memoizedState;if(r=d.element,l.isDehydrated)if(l={element:r,isDehydrated:!1,cache:d.cache,pendingSuspenseBoundaries:d.pendingSuspenseBoundaries,transitions:d.transitions},n.updateQueue.baseState=l,n.memoizedState=l,n.flags&256){o=Kt(Error(s(423)),n),n=Pc(e,n,r,t,o);break e}else if(r!==o){o=Kt(Error(s(424)),n),n=Pc(e,n,r,t,o);break e}else for(Xe=qn(n.stateNode.containerInfo.firstChild),Je=n,ve=!0,pn=null,t=Fu(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(zt(),r===o){n=Mn(e,n,t);break e}je(e,n,r,t)}n=n.child}return n;case 5:return Ou(n),e===null&&Aa(n),r=n.type,o=n.pendingProps,l=e!==null?e.memoizedProps:null,d=o.children,wa(r,o)?d=null:l!==null&&wa(r,l)&&(n.flags|=32),vc(e,n),je(e,n,d,t),n.child;case 6:return e===null&&Aa(n),null;case 13:return xc(e,n,t);case 4:return Va(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=Ht(n,null,r,t):je(e,n,r,t),n.child;case 11:return r=n.type,o=n.pendingProps,o=n.elementType===r?o:hn(r,o),pc(e,n,r,o,t);case 7:return je(e,n,n.pendingProps,t),n.child;case 8:return je(e,n,n.pendingProps.children,t),n.child;case 12:return je(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,o=n.pendingProps,l=n.memoizedProps,d=o.value,fe(Fi,r._currentValue),r._currentValue=d,l!==null)if(fn(l.value,d)){if(l.children===o.children&&!Ue.current){n=Mn(e,n,t);break e}}else for(l=n.child,l!==null&&(l.return=n);l!==null;){var f=l.dependencies;if(f!==null){d=l.child;for(var g=f.firstContext;g!==null;){if(g.context===r){if(l.tag===1){g=Vn(-1,t&-t),g.tag=2;var E=l.updateQueue;if(E!==null){E=E.shared;var I=E.pending;I===null?g.next=g:(g.next=I.next,I.next=g),E.pending=g}}l.lanes|=t,g=l.alternate,g!==null&&(g.lanes|=t),Fa(l.return,t,n),f.lanes|=t;break}g=g.next}}else if(l.tag===10)d=l.type===n.type?null:l.child;else if(l.tag===18){if(d=l.return,d===null)throw Error(s(341));d.lanes|=t,f=d.alternate,f!==null&&(f.lanes|=t),Fa(d,t,n),d=l.sibling}else d=l.child;if(d!==null)d.return=l;else for(d=l;d!==null;){if(d===n){d=null;break}if(l=d.sibling,l!==null){l.return=d.return,d=l;break}d=d.return}l=d}je(e,n,o.children,t),n=n.child}return n;case 9:return o=n.type,r=n.pendingProps.children,Gt(n,t),o=ln(o),r=r(o),n.flags|=1,je(e,n,r,t),n.child;case 14:return r=n.type,o=hn(r,n.pendingProps),o=hn(r.type,o),hc(e,n,r,o,t);case 15:return gc(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,o=n.pendingProps,o=n.elementType===r?o:hn(r,o),Wi(e,n),n.tag=1,Ge(r)?(e=!0,Ni(n)):e=!1,Gt(n,t),lc(n,r,o),$a(n,r,o,t),Xa(null,n,r,!0,e,t);case 19:return Sc(e,n,t);case 22:return yc(e,n,t)}throw Error(s(156,n.tag))};function qc(e,n){return Ns(e,n)}function np(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function cn(e,n,t,r){return new np(e,n,t,r)}function wl(e){return e=e.prototype,!(!e||!e.isReactComponent)}function tp(e){if(typeof e=="function")return wl(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Pn)return 11;if(e===xn)return 14}return 2}function ot(e,n){var t=e.alternate;return t===null?(t=cn(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function to(e,n,t,r,o,l){var d=2;if(r=e,typeof e=="function")wl(e)&&(d=1);else if(typeof e=="string")d=5;else e:switch(e){case ie:return Pt(t.children,o,l,n);case oe:d=8,o|=8;break;case pe:return e=cn(12,t,n,o|2),e.elementType=pe,e.lanes=l,e;case $e:return e=cn(13,t,n,o),e.elementType=$e,e.lanes=l,e;case dn:return e=cn(19,t,n,o),e.elementType=dn,e.lanes=l,e;case xe:return ro(t,o,l,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Ce:d=10;break e;case rn:d=9;break e;case Pn:d=11;break e;case xn:d=14;break e;case He:d=16,r=null;break e}throw Error(s(130,e==null?e:typeof e,""))}return n=cn(d,t,n,o),n.elementType=e,n.type=r,n.lanes=l,n}function Pt(e,n,t,r){return e=cn(7,e,r,n),e.lanes=t,e}function ro(e,n,t,r){return e=cn(22,e,r,n),e.elementType=xe,e.lanes=t,e.stateNode={isHidden:!1},e}function bl(e,n,t){return e=cn(6,e,null,n),e.lanes=t,e}function Pl(e,n,t){return n=cn(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function rp(e,n,t,r,o){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=qo(0),this.expirationTimes=qo(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qo(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function xl(e,n,t,r,o,l,d,f,g){return e=new rp(e,n,t,f,g),n===1?(n=1,l===!0&&(n|=8)):n=0,l=cn(3,null,null,n),e.current=l,l.stateNode=e,l.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},_a(l),e}function ip(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ne,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function $c(e){if(!e)return Yn;e=e._reactInternals;e:{if(ut(e)!==e||e.tag!==1)throw Error(s(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(Ge(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(s(171))}if(e.tag===1){var t=e.type;if(Ge(t))return ku(e,t,n)}return n}function Yc(e,n,t,r,o,l,d,f,g){return e=xl(t,r,!0,e,o,l,d,f,g),e.context=$c(null),t=e.current,r=ze(),o=rt(t),l=Vn(r,o),l.callback=n??null,Xn(t,l,o),e.current.lanes=o,sr(e,o,r),Qe(e,r),e}function io(e,n,t,r){var o=n.current,l=ze(),d=rt(o);return t=$c(t),n.context===null?n.context=t:n.pendingContext=t,n=Vn(l,d),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=Xn(o,n,d),e!==null&&(vn(e,o,d,l),_i(e,o,d)),d}function oo(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Zc(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function kl(e,n){Zc(e,n),(e=e.alternate)&&Zc(e,n)}function op(){return null}var Jc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Sl(e){this._internalRoot=e}ao.prototype.render=Sl.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));io(e,n,null,null)},ao.prototype.unmount=Sl.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;vt(function(){io(null,e,null,null)}),n[Tn]=null}};function ao(e){this._internalRoot=e}ao.prototype.unstable_scheduleHydration=function(e){if(e){var n=_s();e={blockedOn:null,target:e,priority:n};for(var t=0;t<Wn.length&&n!==0&&n<Wn[t].priority;t++);Wn.splice(t,0,e),t===0&&Os(e)}};function El(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function lo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Xc(){}function ap(e,n,t,r,o){if(o){if(typeof r=="function"){var l=r;r=function(){var E=oo(d);l.call(E)}}var d=Yc(n,r,e,0,null,!1,!1,"",Xc);return e._reactRootContainer=d,e[Tn]=d.current,xr(e.nodeType===8?e.parentNode:e),vt(),d}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var f=r;r=function(){var E=oo(g);f.call(E)}}var g=xl(e,0,!1,null,null,!1,!1,"",Xc);return e._reactRootContainer=g,e[Tn]=g.current,xr(e.nodeType===8?e.parentNode:e),vt(function(){io(n,g,t,r)}),g}function so(e,n,t,r,o){var l=t._reactRootContainer;if(l){var d=l;if(typeof o=="function"){var f=o;o=function(){var g=oo(d);f.call(g)}}io(n,d,e,o)}else d=ap(t,n,e,o,r);return oo(d)}Fs=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=lr(n.pendingLanes);t!==0&&($o(n,t|1),Qe(n,Se()),!(ae&6)&&($t=Se()+500,Zn()))}break;case 13:vt(function(){var r=_n(e,1);if(r!==null){var o=ze();vn(r,e,1,o)}}),kl(e,1)}},Yo=function(e){if(e.tag===13){var n=_n(e,134217728);if(n!==null){var t=ze();vn(n,e,134217728,t)}kl(e,134217728)}},Is=function(e){if(e.tag===13){var n=rt(e),t=_n(e,n);if(t!==null){var r=ze();vn(t,e,n,r)}kl(e,n)}},_s=function(){return de},Vs=function(e,n){var t=de;try{return de=e,n()}finally{de=t}},Ho=function(e,n,t){switch(n){case"input":if(Io(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var o=Ei(r);if(!o)throw Error(s(90));as(r),Io(r,o)}}}break;case"textarea":ds(e,t);break;case"select":n=t.value,n!=null&&Ct(e,!!t.multiple,n,!1)}},bs=gl,Ps=vt;var lp={usingClientEntryPoint:!1,Events:[Er,Vt,Ei,vs,ws,gl]},Dr={findFiberByHostInstance:ct,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},sp={bundleType:Dr.bundleType,version:Dr.version,rendererPackageName:Dr.rendererPackageName,rendererConfig:Dr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:W.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Es(e),e===null?null:e.stateNode},findFiberByHostInstance:Dr.findFiberByHostInstance||op,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var uo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!uo.isDisabled&&uo.supportsFiber)try{ai=uo.inject(sp),kn=uo}catch{}}return qe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=lp,qe.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!El(n))throw Error(s(200));return ip(e,n,null,t)},qe.createRoot=function(e,n){if(!El(e))throw Error(s(299));var t=!1,r="",o=Jc;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),n=xl(e,1,!1,null,null,t,!1,r,o),e[Tn]=n.current,xr(e.nodeType===8?e.parentNode:e),new Sl(n)},qe.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=Es(n),e=e===null?null:e.stateNode,e},qe.flushSync=function(e){return vt(e)},qe.hydrate=function(e,n,t){if(!lo(n))throw Error(s(200));return so(null,e,n,!0,t)},qe.hydrateRoot=function(e,n,t){if(!El(e))throw Error(s(405));var r=t!=null&&t.hydratedSources||null,o=!1,l="",d=Jc;if(t!=null&&(t.unstable_strictMode===!0&&(o=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onRecoverableError!==void 0&&(d=t.onRecoverableError)),n=Yc(n,null,e,1,t??null,o,!1,l,d),e[Tn]=n.current,xr(e),r)for(e=0;e<r.length;e++)t=r[e],o=t._getVersion,o=o(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,o]:n.mutableSourceEagerHydrationData.push(t,o);return new ao(n)},qe.render=function(e,n,t){if(!lo(n))throw Error(s(200));return so(null,e,n,!1,t)},qe.unmountComponentAtNode=function(e){if(!lo(e))throw Error(s(40));return e._reactRootContainer?(vt(function(){so(null,null,e,!1,function(){e._reactRootContainer=null,e[Tn]=null})}),!0):!1},qe.unstable_batchedUpdates=gl,qe.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!lo(t))throw Error(s(200));if(e==null||e._reactInternals===void 0)throw Error(s(38));return so(e,n,t,!1,r)},qe.version="18.3.1-next-f1338f8080-20240426",qe}var fd;function jh(){if(fd)return Ll.exports;fd=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(a){console.error(a)}}return i(),Ll.exports=Dh(),Ll.exports}var mo={},pd;function zh(){if(pd)return mo;pd=1;var i=jh();return mo.createRoot=i.createRoot,mo.hydrateRoot=i.hydrateRoot,mo}var Hh=zh();const Wd="/simply_supplements/assets/vita.png";var Fl={exports:{}},Il={};/**
 * @license React
 * use-sync-external-store-with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hd;function Uh(){if(hd)return Il;hd=1;var i=Co();function a(p,w){return p===w&&(p!==0||1/p===1/w)||p!==p&&w!==w}var s=typeof Object.is=="function"?Object.is:a,u=i.useSyncExternalStore,c=i.useRef,m=i.useEffect,h=i.useMemo,y=i.useDebugValue;return Il.useSyncExternalStoreWithSelector=function(p,w,S,A,N){var B=c(null);if(B.current===null){var L={hasValue:!1,value:null};B.current=L}else L=B.current;B=h(function(){function R(Z){if(!_){if(_=!0,U=Z,Z=A(Z),N!==void 0&&L.hasValue){var ne=L.value;if(N(ne,Z))return M=ne}return M=Z}if(ne=M,s(U,Z))return ne;var ie=A(Z);return N!==void 0&&N(ne,ie)?(U=Z,ne):(U=Z,M=ie)}var _=!1,U,M,W=S===void 0?null:S;return[function(){return R(w())},W===null?void 0:function(){return R(W())}]},[w,S,A,N]);var D=u(p,B[0],B[1]);return m(function(){L.hasValue=!0,L.value=D},[D]),y(D),D},Il}var gd;function Gh(){return gd||(gd=1,Fl.exports=Uh()),Fl.exports}var Wh=Gh();function Kh(i){i()}function Qh(){let i=null,a=null;return{clear(){i=null,a=null},notify(){Kh(()=>{let s=i;for(;s;)s.callback(),s=s.next})},get(){const s=[];let u=i;for(;u;)s.push(u),u=u.next;return s},subscribe(s){let u=!0;const c=a={callback:s,next:null,prev:a};return c.prev?c.prev.next=c:i=c,function(){!u||i===null||(u=!1,c.next?c.next.prev=c.prev:a=c.prev,c.prev?c.prev.next=c.next:i=c.next)}}}}var yd={notify(){},get:()=>[]};function qh(i,a){let s,u=yd,c=0,m=!1;function h(D){S();const R=u.subscribe(D);let _=!1;return()=>{_||(_=!0,R(),A())}}function y(){u.notify()}function p(){L.onStateChange&&L.onStateChange()}function w(){return m}function S(){c++,s||(s=i.subscribe(p),u=Qh())}function A(){c--,s&&c===0&&(s(),s=void 0,u.clear(),u=yd)}function N(){m||(m=!0,S())}function B(){m&&(m=!1,A())}const L={addNestedSub:h,notifyNestedSubs:y,handleChangeWrapper:p,isSubscribed:w,trySubscribe:N,tryUnsubscribe:B,getListeners:()=>u};return L}var $h=()=>typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",Yh=$h(),Zh=()=>typeof navigator<"u"&&navigator.product==="ReactNative",Jh=Zh(),Xh=()=>Yh||Jh?C.useLayoutEffect:C.useEffect,eg=Xh(),_l=Symbol.for("react-redux-context"),Vl=typeof globalThis<"u"?globalThis:{};function ng(){if(!C.createContext)return{};const i=Vl[_l]??(Vl[_l]=new Map);let a=i.get(C.createContext);return a||(a=C.createContext(null),i.set(C.createContext,a)),a}var st=ng();function tg(i){const{children:a,context:s,serverState:u,store:c}=i,m=C.useMemo(()=>{const p=qh(c);return{store:c,subscription:p,getServerState:u?()=>u:void 0}},[c,u]),h=C.useMemo(()=>c.getState(),[c]);eg(()=>{const{subscription:p}=m;return p.onStateChange=p.notifyNestedSubs,p.trySubscribe(),h!==c.getState()&&p.notifyNestedSubs(),()=>{p.tryUnsubscribe(),p.onStateChange=void 0}},[m,h]);const y=s||st;return C.createElement(y.Provider,{value:m},a)}var rg=tg;function Xl(i=st){return function(){return C.useContext(i)}}var Kd=Xl();function Qd(i=st){const a=i===st?Kd:Xl(i),s=()=>{const{store:u}=a();return u};return Object.assign(s,{withTypes:()=>s}),s}var ig=Qd();function og(i=st){const a=i===st?ig:Qd(i),s=()=>a().dispatch;return Object.assign(s,{withTypes:()=>s}),s}var es=og(),ag=(i,a)=>i===a;function lg(i=st){const a=i===st?Kd:Xl(i),s=(u,c={})=>{const{equalityFn:m=ag}=typeof c=="function"?{equalityFn:c}:c,h=a(),{store:y,subscription:p,getServerState:w}=h;C.useRef(!0);const S=C.useCallback({[u.name](N){return u(N)}}[u.name],[u]),A=Wh.useSyncExternalStoreWithSelector(p.addNestedSub,y.getState,w||y.getState,S,m);return C.useDebugValue(A),A};return Object.assign(s,{withTypes:()=>s}),s}var bo=lg();/**
 * @license lucide-react v0.515.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sg=i=>i.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),ug=i=>i.replace(/^([A-Z])|[\s-_]+(\w)/g,(a,s,u)=>u?u.toUpperCase():s.toLowerCase()),vd=i=>{const a=ug(i);return a.charAt(0).toUpperCase()+a.slice(1)},qd=(...i)=>i.filter((a,s,u)=>!!a&&a.trim()!==""&&u.indexOf(a)===s).join(" ").trim(),cg=i=>{for(const a in i)if(a.startsWith("aria-")||a==="role"||a==="title")return!0};/**
 * @license lucide-react v0.515.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var dg={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.515.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mg=C.forwardRef(({color:i="currentColor",size:a=24,strokeWidth:s=2,absoluteStrokeWidth:u,className:c="",children:m,iconNode:h,...y},p)=>C.createElement("svg",{ref:p,...dg,width:a,height:a,stroke:i,strokeWidth:u?Number(s)*24/Number(a):s,className:qd("lucide",c),...!m&&!cg(y)&&{"aria-hidden":"true"},...y},[...h.map(([w,S])=>C.createElement(w,S)),...Array.isArray(m)?m:[m]]));/**
 * @license lucide-react v0.515.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ns=(i,a)=>{const s=C.forwardRef(({className:u,...c},m)=>C.createElement(mg,{ref:m,iconNode:a,className:qd(`lucide-${sg(vd(i))}`,`lucide-${i}`,u),...c}));return s.displayName=vd(i),s};/**
 * @license lucide-react v0.515.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fg=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],pg=ns("circle-check-big",fg);/**
 * @license lucide-react v0.515.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hg=[["circle",{cx:"8",cy:"21",r:"1",key:"jimo8o"}],["circle",{cx:"19",cy:"21",r:"1",key:"13723u"}],["path",{d:"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",key:"9zh506"}]],$d=ns("shopping-cart",hg);/**
 * @license lucide-react v0.515.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gg=[["path",{d:"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",key:"wrbu53"}],["path",{d:"M15 18H9",key:"1lyqi6"}],["path",{d:"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",key:"lysw3i"}],["circle",{cx:"17",cy:"18",r:"2",key:"332jqn"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}]],yg=ns("truck",gg);function vg(){const i=bo(u=>u.cartState.cartList),a="block py-1.5 px-2 text-primary font-heading font-semibold md:p-0 md:border-b-2 md:border-primary",s="block py-1.5 px-2 text-gray-700 hover:text-primary hover:bg-gray-100 rounded md:hover:bg-transparent md:p-0 transition";return b.jsx("header",{children:b.jsx("nav",{className:"bg-white fixed w-full z-20 top-0 start-0 border-b border-gray-200 shadow-sm font-sans",children:b.jsxs("div",{className:"max-w-screen-xl flex flex-wrap items-center justify-between mx-auto px-4 py-0",children:[b.jsxs(bn,{to:"/",className:"flex items-center gap-2",children:[b.jsx("img",{src:Wd,alt:"VitaEssence Logo",className:"w-36"}),b.jsx("span",{className:"sr-only",children:"VitaEssence"})]}),b.jsx("div",{className:"items-center justify-between hidden w-full md:flex md:w-auto",id:"navbar-sticky",children:b.jsxs("ul",{className:"flex flex-col md:flex-row gap-2 md:gap-6 mt-3 md:mt-0 font-medium bg-gray-50 md:bg-transparent p-3 md:p-0 rounded md:border-0 border border-gray-100",children:[b.jsx("li",{children:b.jsx(vo,{to:"/",end:!0,className:({isActive:u})=>u?a:s,children:"Home"})}),b.jsx("li",{children:b.jsx(vo,{to:"/products",end:!0,className:({isActive:u})=>u?a:s,children:"Products"})}),b.jsx("li",{className:"relative",children:b.jsxs(vo,{to:"/cart",className:({isActive:u})=>u?a:s,children:[b.jsx($d,{className:"w-9 h-9 text-primary border-2 rounded-full p-1"}),i.length>0&&b.jsx("span",{className:"absolute -top-1 -right-1 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold",children:i.length})]})})]})})]})})})}function _e(i){return`Minified Redux error #${i}; visit https://redux.js.org/Errors?code=${i} for the full message or use the non-minified dev environment for full errors. `}var wg=typeof Symbol=="function"&&Symbol.observable||"@@observable",wd=wg,Ml=()=>Math.random().toString(36).substring(7).split("").join("."),bg={INIT:`@@redux/INIT${Ml()}`,REPLACE:`@@redux/REPLACE${Ml()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${Ml()}`},Po=bg;function ts(i){if(typeof i!="object"||i===null)return!1;let a=i;for(;Object.getPrototypeOf(a)!==null;)a=Object.getPrototypeOf(a);return Object.getPrototypeOf(i)===a||Object.getPrototypeOf(i)===null}function Yd(i,a,s){if(typeof i!="function")throw new Error(_e(2));if(typeof a=="function"&&typeof s=="function"||typeof s=="function"&&typeof arguments[3]=="function")throw new Error(_e(0));if(typeof a=="function"&&typeof s>"u"&&(s=a,a=void 0),typeof s<"u"){if(typeof s!="function")throw new Error(_e(1));return s(Yd)(i,a)}let u=i,c=a,m=new Map,h=m,y=0,p=!1;function w(){h===m&&(h=new Map,m.forEach((R,_)=>{h.set(_,R)}))}function S(){if(p)throw new Error(_e(3));return c}function A(R){if(typeof R!="function")throw new Error(_e(4));if(p)throw new Error(_e(5));let _=!0;w();const U=y++;return h.set(U,R),function(){if(_){if(p)throw new Error(_e(6));_=!1,w(),h.delete(U),m=null}}}function N(R){if(!ts(R))throw new Error(_e(7));if(typeof R.type>"u")throw new Error(_e(8));if(typeof R.type!="string")throw new Error(_e(17));if(p)throw new Error(_e(9));try{p=!0,c=u(c,R)}finally{p=!1}return(m=h).forEach(U=>{U()}),R}function B(R){if(typeof R!="function")throw new Error(_e(10));u=R,N({type:Po.REPLACE})}function L(){const R=A;return{subscribe(_){if(typeof _!="object"||_===null)throw new Error(_e(11));function U(){const W=_;W.next&&W.next(S())}return U(),{unsubscribe:R(U)}},[wd](){return this}}}return N({type:Po.INIT}),{dispatch:N,subscribe:A,getState:S,replaceReducer:B,[wd]:L}}function Pg(i){Object.keys(i).forEach(a=>{const s=i[a];if(typeof s(void 0,{type:Po.INIT})>"u")throw new Error(_e(12));if(typeof s(void 0,{type:Po.PROBE_UNKNOWN_ACTION()})>"u")throw new Error(_e(13))})}function xg(i){const a=Object.keys(i),s={};for(let m=0;m<a.length;m++){const h=a[m];typeof i[h]=="function"&&(s[h]=i[h])}const u=Object.keys(s);let c;try{Pg(s)}catch(m){c=m}return function(h={},y){if(c)throw c;let p=!1;const w={};for(let S=0;S<u.length;S++){const A=u[S],N=s[A],B=h[A],L=N(B,y);if(typeof L>"u")throw y&&y.type,new Error(_e(14));w[A]=L,p=p||L!==B}return p=p||u.length!==Object.keys(h).length,p?w:h}}function xo(...i){return i.length===0?a=>a:i.length===1?i[0]:i.reduce((a,s)=>(...u)=>a(s(...u)))}function kg(...i){return a=>(s,u)=>{const c=a(s,u);let m=()=>{throw new Error(_e(15))};const h={getState:c.getState,dispatch:(p,...w)=>m(p,...w)},y=i.map(p=>p(h));return m=xo(...y)(c.dispatch),{...c,dispatch:m}}}function Sg(i){return ts(i)&&"type"in i&&typeof i.type=="string"}var Zd=Symbol.for("immer-nothing"),bd=Symbol.for("immer-draftable"),nn=Symbol.for("immer-state");function wn(i,...a){throw new Error(`[Immer] minified error nr: ${i}. Full error at: https://bit.ly/3cXEKWf`)}var Jt=Object.getPrototypeOf;function kt(i){return!!i&&!!i[nn]}function zn(i){var a;return i?Jd(i)||Array.isArray(i)||!!i[bd]||!!((a=i.constructor)!=null&&a[bd])||Lo(i)||To(i):!1}var Eg=Object.prototype.constructor.toString();function Jd(i){if(!i||typeof i!="object")return!1;const a=Jt(i);if(a===null)return!0;const s=Object.hasOwnProperty.call(a,"constructor")&&a.constructor;return s===Object?!0:typeof s=="function"&&Function.toString.call(s)===Eg}function ko(i,a){Ro(i)===0?Reflect.ownKeys(i).forEach(s=>{a(s,i[s],i)}):i.forEach((s,u)=>a(u,s,i))}function Ro(i){const a=i[nn];return a?a.type_:Array.isArray(i)?1:Lo(i)?2:To(i)?3:0}function Hl(i,a){return Ro(i)===2?i.has(a):Object.prototype.hasOwnProperty.call(i,a)}function Xd(i,a,s){const u=Ro(i);u===2?i.set(a,s):u===3?i.add(s):i[a]=s}function Cg(i,a){return i===a?i!==0||1/i===1/a:i!==i&&a!==a}function Lo(i){return i instanceof Map}function To(i){return i instanceof Set}function xt(i){return i.copy_||i.base_}function Ul(i,a){if(Lo(i))return new Map(i);if(To(i))return new Set(i);if(Array.isArray(i))return Array.prototype.slice.call(i);const s=Jd(i);if(a===!0||a==="class_only"&&!s){const u=Object.getOwnPropertyDescriptors(i);delete u[nn];let c=Reflect.ownKeys(u);for(let m=0;m<c.length;m++){const h=c[m],y=u[h];y.writable===!1&&(y.writable=!0,y.configurable=!0),(y.get||y.set)&&(u[h]={configurable:!0,writable:!0,enumerable:y.enumerable,value:i[h]})}return Object.create(Jt(i),u)}else{const u=Jt(i);if(u!==null&&s)return{...i};const c=Object.create(u);return Object.assign(c,i)}}function rs(i,a=!1){return Bo(i)||kt(i)||!zn(i)||(Ro(i)>1&&(i.set=i.add=i.clear=i.delete=Ng),Object.freeze(i),a&&Object.entries(i).forEach(([s,u])=>rs(u,!0))),i}function Ng(){wn(2)}function Bo(i){return Object.isFrozen(i)}var Ag={};function St(i){const a=Ag[i];return a||wn(0,i),a}var $r;function em(){return $r}function Rg(i,a){return{drafts_:[],parent_:i,immer_:a,canAutoFreeze_:!0,unfinalizedDrafts_:0}}function Pd(i,a){a&&(St("Patches"),i.patches_=[],i.inversePatches_=[],i.patchListener_=a)}function Gl(i){Wl(i),i.drafts_.forEach(Lg),i.drafts_=null}function Wl(i){i===$r&&($r=i.parent_)}function xd(i){return $r=Rg($r,i)}function Lg(i){const a=i[nn];a.type_===0||a.type_===1?a.revoke_():a.revoked_=!0}function kd(i,a){a.unfinalizedDrafts_=a.drafts_.length;const s=a.drafts_[0];return i!==void 0&&i!==s?(s[nn].modified_&&(Gl(a),wn(4)),zn(i)&&(i=So(a,i),a.parent_||Eo(a,i)),a.patches_&&St("Patches").generateReplacementPatches_(s[nn].base_,i,a.patches_,a.inversePatches_)):i=So(a,s,[]),Gl(a),a.patches_&&a.patchListener_(a.patches_,a.inversePatches_),i!==Zd?i:void 0}function So(i,a,s){if(Bo(a))return a;const u=a[nn];if(!u)return ko(a,(c,m)=>Sd(i,u,a,c,m,s)),a;if(u.scope_!==i)return a;if(!u.modified_)return Eo(i,u.base_,!0),u.base_;if(!u.finalized_){u.finalized_=!0,u.scope_.unfinalizedDrafts_--;const c=u.copy_;let m=c,h=!1;u.type_===3&&(m=new Set(c),c.clear(),h=!0),ko(m,(y,p)=>Sd(i,u,c,y,p,s,h)),Eo(i,c,!1),s&&i.patches_&&St("Patches").generatePatches_(u,s,i.patches_,i.inversePatches_)}return u.copy_}function Sd(i,a,s,u,c,m,h){if(kt(c)){const y=m&&a&&a.type_!==3&&!Hl(a.assigned_,u)?m.concat(u):void 0,p=So(i,c,y);if(Xd(s,u,p),kt(p))i.canAutoFreeze_=!1;else return}else h&&s.add(c);if(zn(c)&&!Bo(c)){if(!i.immer_.autoFreeze_&&i.unfinalizedDrafts_<1)return;So(i,c),(!a||!a.scope_.parent_)&&typeof u!="symbol"&&Object.prototype.propertyIsEnumerable.call(s,u)&&Eo(i,c)}}function Eo(i,a,s=!1){!i.parent_&&i.immer_.autoFreeze_&&i.canAutoFreeze_&&rs(a,s)}function Tg(i,a){const s=Array.isArray(i),u={type_:s?1:0,scope_:a?a.scope_:em(),modified_:!1,finalized_:!1,assigned_:{},parent_:a,base_:i,draft_:null,copy_:null,revoke_:null,isManual_:!1};let c=u,m=is;s&&(c=[u],m=Yr);const{revoke:h,proxy:y}=Proxy.revocable(c,m);return u.draft_=y,u.revoke_=h,y}var is={get(i,a){if(a===nn)return i;const s=xt(i);if(!Hl(s,a))return Bg(i,s,a);const u=s[a];return i.finalized_||!zn(u)?u:u===Ol(i.base_,a)?(Dl(i),i.copy_[a]=Ql(u,i)):u},has(i,a){return a in xt(i)},ownKeys(i){return Reflect.ownKeys(xt(i))},set(i,a,s){const u=nm(xt(i),a);if(u!=null&&u.set)return u.set.call(i.draft_,s),!0;if(!i.modified_){const c=Ol(xt(i),a),m=c==null?void 0:c[nn];if(m&&m.base_===s)return i.copy_[a]=s,i.assigned_[a]=!1,!0;if(Cg(s,c)&&(s!==void 0||Hl(i.base_,a)))return!0;Dl(i),Kl(i)}return i.copy_[a]===s&&(s!==void 0||a in i.copy_)||Number.isNaN(s)&&Number.isNaN(i.copy_[a])||(i.copy_[a]=s,i.assigned_[a]=!0),!0},deleteProperty(i,a){return Ol(i.base_,a)!==void 0||a in i.base_?(i.assigned_[a]=!1,Dl(i),Kl(i)):delete i.assigned_[a],i.copy_&&delete i.copy_[a],!0},getOwnPropertyDescriptor(i,a){const s=xt(i),u=Reflect.getOwnPropertyDescriptor(s,a);return u&&{writable:!0,configurable:i.type_!==1||a!=="length",enumerable:u.enumerable,value:s[a]}},defineProperty(){wn(11)},getPrototypeOf(i){return Jt(i.base_)},setPrototypeOf(){wn(12)}},Yr={};ko(is,(i,a)=>{Yr[i]=function(){return arguments[0]=arguments[0][0],a.apply(this,arguments)}});Yr.deleteProperty=function(i,a){return Yr.set.call(this,i,a,void 0)};Yr.set=function(i,a,s){return is.set.call(this,i[0],a,s,i[0])};function Ol(i,a){const s=i[nn];return(s?xt(s):i)[a]}function Bg(i,a,s){var c;const u=nm(a,s);return u?"value"in u?u.value:(c=u.get)==null?void 0:c.call(i.draft_):void 0}function nm(i,a){if(!(a in i))return;let s=Jt(i);for(;s;){const u=Object.getOwnPropertyDescriptor(s,a);if(u)return u;s=Jt(s)}}function Kl(i){i.modified_||(i.modified_=!0,i.parent_&&Kl(i.parent_))}function Dl(i){i.copy_||(i.copy_=Ul(i.base_,i.scope_.immer_.useStrictShallowCopy_))}var Fg=class{constructor(i){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.produce=(a,s,u)=>{if(typeof a=="function"&&typeof s!="function"){const m=s;s=a;const h=this;return function(p=m,...w){return h.produce(p,S=>s.call(this,S,...w))}}typeof s!="function"&&wn(6),u!==void 0&&typeof u!="function"&&wn(7);let c;if(zn(a)){const m=xd(this),h=Ql(a,void 0);let y=!0;try{c=s(h),y=!1}finally{y?Gl(m):Wl(m)}return Pd(m,u),kd(c,m)}else if(!a||typeof a!="object"){if(c=s(a),c===void 0&&(c=a),c===Zd&&(c=void 0),this.autoFreeze_&&rs(c,!0),u){const m=[],h=[];St("Patches").generateReplacementPatches_(a,c,m,h),u(m,h)}return c}else wn(1,a)},this.produceWithPatches=(a,s)=>{if(typeof a=="function")return(h,...y)=>this.produceWithPatches(h,p=>a(p,...y));let u,c;return[this.produce(a,s,(h,y)=>{u=h,c=y}),u,c]},typeof(i==null?void 0:i.autoFreeze)=="boolean"&&this.setAutoFreeze(i.autoFreeze),typeof(i==null?void 0:i.useStrictShallowCopy)=="boolean"&&this.setUseStrictShallowCopy(i.useStrictShallowCopy)}createDraft(i){zn(i)||wn(8),kt(i)&&(i=Ig(i));const a=xd(this),s=Ql(i,void 0);return s[nn].isManual_=!0,Wl(a),s}finishDraft(i,a){const s=i&&i[nn];(!s||!s.isManual_)&&wn(9);const{scope_:u}=s;return Pd(u,a),kd(void 0,u)}setAutoFreeze(i){this.autoFreeze_=i}setUseStrictShallowCopy(i){this.useStrictShallowCopy_=i}applyPatches(i,a){let s;for(s=a.length-1;s>=0;s--){const c=a[s];if(c.path.length===0&&c.op==="replace"){i=c.value;break}}s>-1&&(a=a.slice(s+1));const u=St("Patches").applyPatches_;return kt(i)?u(i,a):this.produce(i,c=>u(c,a))}};function Ql(i,a){const s=Lo(i)?St("MapSet").proxyMap_(i,a):To(i)?St("MapSet").proxySet_(i,a):Tg(i,a);return(a?a.scope_:em()).drafts_.push(s),s}function Ig(i){return kt(i)||wn(10,i),tm(i)}function tm(i){if(!zn(i)||Bo(i))return i;const a=i[nn];let s;if(a){if(!a.modified_)return a.base_;a.finalized_=!0,s=Ul(i,a.scope_.immer_.useStrictShallowCopy_)}else s=Ul(i,!0);return ko(s,(u,c)=>{Xd(s,u,tm(c))}),a&&(a.finalized_=!1),s}var tn=new Fg,rm=tn.produce;tn.produceWithPatches.bind(tn);tn.setAutoFreeze.bind(tn);tn.setUseStrictShallowCopy.bind(tn);tn.applyPatches.bind(tn);tn.createDraft.bind(tn);tn.finishDraft.bind(tn);function im(i){return({dispatch:s,getState:u})=>c=>m=>typeof m=="function"?m(s,u,i):c(m)}var _g=im(),Vg=im,Mg=typeof window<"u"&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(arguments.length!==0)return typeof arguments[0]=="object"?xo:xo.apply(null,arguments)};function Ed(i,a){function s(...u){if(a){let c=a(...u);if(!c)throw new Error(jn(0));return{type:i,payload:c.payload,..."meta"in c&&{meta:c.meta},..."error"in c&&{error:c.error}}}return{type:i,payload:u[0]}}return s.toString=()=>`${i}`,s.type=i,s.match=u=>Sg(u)&&u.type===i,s}var om=class Kr extends Array{constructor(...a){super(...a),Object.setPrototypeOf(this,Kr.prototype)}static get[Symbol.species](){return Kr}concat(...a){return super.concat.apply(this,a)}prepend(...a){return a.length===1&&Array.isArray(a[0])?new Kr(...a[0].concat(this)):new Kr(...a.concat(this))}};function Cd(i){return zn(i)?rm(i,()=>{}):i}function Nd(i,a,s){return i.has(a)?i.get(a):i.set(a,s(a)).get(a)}function Og(i){return typeof i=="boolean"}var Dg=()=>function(a){const{thunk:s=!0,immutableCheck:u=!0,serializableCheck:c=!0,actionCreatorCheck:m=!0}=a??{};let h=new om;return s&&(Og(s)?h.push(_g):h.push(Vg(s.extraArgument))),h},jg="RTK_autoBatch",Ad=i=>a=>{setTimeout(a,i)},zg=(i={type:"raf"})=>a=>(...s)=>{const u=a(...s);let c=!0,m=!1,h=!1;const y=new Set,p=i.type==="tick"?queueMicrotask:i.type==="raf"?typeof window<"u"&&window.requestAnimationFrame?window.requestAnimationFrame:Ad(10):i.type==="callback"?i.queueNotification:Ad(i.timeout),w=()=>{h=!1,m&&(m=!1,y.forEach(S=>S()))};return Object.assign({},u,{subscribe(S){const A=()=>c&&S(),N=u.subscribe(A);return y.add(S),()=>{N(),y.delete(S)}},dispatch(S){var A;try{return c=!((A=S==null?void 0:S.meta)!=null&&A[jg]),m=!c,m&&(h||(h=!0,p(w))),u.dispatch(S)}finally{c=!0}}})},Hg=i=>function(s){const{autoBatch:u=!0}=s??{};let c=new om(i);return u&&c.push(zg(typeof u=="object"?u:void 0)),c};function Ug(i){const a=Dg(),{reducer:s=void 0,middleware:u,devTools:c=!0,preloadedState:m=void 0,enhancers:h=void 0}=i||{};let y;if(typeof s=="function")y=s;else if(ts(s))y=xg(s);else throw new Error(jn(1));let p;typeof u=="function"?p=u(a):p=a();let w=xo;c&&(w=Mg({trace:!1,...typeof c=="object"&&c}));const S=kg(...p),A=Hg(S);let N=typeof h=="function"?h(A):A();const B=w(...N);return Yd(y,m,B)}function am(i){const a={},s=[];let u;const c={addCase(m,h){const y=typeof m=="string"?m:m.type;if(!y)throw new Error(jn(28));if(y in a)throw new Error(jn(29));return a[y]=h,c},addMatcher(m,h){return s.push({matcher:m,reducer:h}),c},addDefaultCase(m){return u=m,c}};return i(c),[a,s,u]}function Gg(i){return typeof i=="function"}function Wg(i,a){let[s,u,c]=am(a),m;if(Gg(i))m=()=>Cd(i());else{const y=Cd(i);m=()=>y}function h(y=m(),p){let w=[s[p.type],...u.filter(({matcher:S})=>S(p)).map(({reducer:S})=>S)];return w.filter(S=>!!S).length===0&&(w=[c]),w.reduce((S,A)=>{if(A)if(kt(S)){const B=A(S,p);return B===void 0?S:B}else{if(zn(S))return rm(S,N=>A(N,p));{const N=A(S,p);if(N===void 0){if(S===null)return S;throw Error("A case reducer on a non-draftable value must not return undefined")}return N}}return S},y)}return h.getInitialState=m,h}var Kg=Symbol.for("rtk-slice-createasyncthunk");function Qg(i,a){return`${i}/${a}`}function qg({creators:i}={}){var s;const a=(s=i==null?void 0:i.asyncThunk)==null?void 0:s[Kg];return function(c){const{name:m,reducerPath:h=m}=c;if(!m)throw new Error(jn(11));const y=(typeof c.reducers=="function"?c.reducers(Zg()):c.reducers)||{},p=Object.keys(y),w={sliceCaseReducersByName:{},sliceCaseReducersByType:{},actionCreators:{},sliceMatchers:[]},S={addCase(M,W){const Z=typeof M=="string"?M:M.type;if(!Z)throw new Error(jn(12));if(Z in w.sliceCaseReducersByType)throw new Error(jn(13));return w.sliceCaseReducersByType[Z]=W,S},addMatcher(M,W){return w.sliceMatchers.push({matcher:M,reducer:W}),S},exposeAction(M,W){return w.actionCreators[M]=W,S},exposeCaseReducer(M,W){return w.sliceCaseReducersByName[M]=W,S}};p.forEach(M=>{const W=y[M],Z={reducerName:M,type:Qg(m,M),createNotation:typeof c.reducers=="function"};Xg(W)?ny(Z,W,S,a):Jg(Z,W,S)});function A(){const[M={},W=[],Z=void 0]=typeof c.extraReducers=="function"?am(c.extraReducers):[c.extraReducers],ne={...M,...w.sliceCaseReducersByType};return Wg(c.initialState,ie=>{for(let oe in ne)ie.addCase(oe,ne[oe]);for(let oe of w.sliceMatchers)ie.addMatcher(oe.matcher,oe.reducer);for(let oe of W)ie.addMatcher(oe.matcher,oe.reducer);Z&&ie.addDefaultCase(Z)})}const N=M=>M,B=new Map;let L;function D(M,W){return L||(L=A()),L(M,W)}function R(){return L||(L=A()),L.getInitialState()}function _(M,W=!1){function Z(ie){let oe=ie[M];return typeof oe>"u"&&W&&(oe=R()),oe}function ne(ie=N){const oe=Nd(B,W,()=>new WeakMap);return Nd(oe,ie,()=>{const pe={};for(const[Ce,rn]of Object.entries(c.selectors??{}))pe[Ce]=$g(rn,ie,R,W);return pe})}return{reducerPath:M,getSelectors:ne,get selectors(){return ne(Z)},selectSlice:Z}}const U={name:m,reducer:D,actions:w.actionCreators,caseReducers:w.sliceCaseReducersByName,getInitialState:R,..._(h),injectInto(M,{reducerPath:W,...Z}={}){const ne=W??h;return M.inject({reducerPath:ne,reducer:D},Z),{...U,..._(ne,!0)}}};return U}}function $g(i,a,s,u){function c(m,...h){let y=a(m);return typeof y>"u"&&u&&(y=s()),i(y,...h)}return c.unwrapped=i,c}var Yg=qg();function Zg(){function i(a,s){return{_reducerDefinitionType:"asyncThunk",payloadCreator:a,...s}}return i.withTypes=()=>i,{reducer(a){return Object.assign({[a.name](...s){return a(...s)}}[a.name],{_reducerDefinitionType:"reducer"})},preparedReducer(a,s){return{_reducerDefinitionType:"reducerWithPrepare",prepare:a,reducer:s}},asyncThunk:i}}function Jg({type:i,reducerName:a,createNotation:s},u,c){let m,h;if("reducer"in u){if(s&&!ey(u))throw new Error(jn(17));m=u.reducer,h=u.prepare}else m=u;c.addCase(i,m).exposeCaseReducer(a,m).exposeAction(a,h?Ed(i,h):Ed(i))}function Xg(i){return i._reducerDefinitionType==="asyncThunk"}function ey(i){return i._reducerDefinitionType==="reducerWithPrepare"}function ny({type:i,reducerName:a},s,u,c){if(!c)throw new Error(jn(18));const{payloadCreator:m,fulfilled:h,pending:y,rejected:p,settled:w,options:S}=s,A=c(i,m,S);u.exposeAction(a,A),h&&u.addCase(A.fulfilled,h),y&&u.addCase(A.pending,y),p&&u.addCase(A.rejected,p),w&&u.addMatcher(A.settled,w),u.exposeCaseReducer(a,{fulfilled:h||fo,pending:y||fo,rejected:p||fo,settled:w||fo})}function fo(){}function jn(i){return`Minified Redux Toolkit error #${i}; visit https://redux-toolkit.js.org/Errors?code=${i} for the full message or use the non-minified dev environment for full errors. `}const lm=Yg({name:"cart",initialState:{cartList:[],total:0},reducers:{add(i,a){const s={...a.payload,quantity:1},u=i.cartList.find(c=>c["EAN number"]===s["EAN number"]);u?u.quantity+=1:i.cartList.push(s),i.total+=s["RRP (£) inc VAT"]},remove(i,a){const s=i.cartList.filter(c=>c["EAN number"]!==a.payload["EAN number"]),u=i.total-a.payload["RRP (£) inc VAT"];return{...i,total:u,cartList:s}},increment(i,a){const s=i.cartList.find(u=>u["EAN number"]===a.payload["EAN number"]);s&&(s.quantity+=1,i.total+=s["RRP (£) inc VAT"])},decrement(i,a){const s=i.cartList.find(u=>u["EAN number"]===a.payload["EAN number"]);s&&(s.quantity>1?(s.quantity-=1,i.total-=s["RRP (£) inc VAT"]):(i.cartList=i.cartList.filter(u=>u["EAN number"]!==s["EAN number"]),i.total-=s["RRP (£) inc VAT"]))}}}),{add:sm,remove:os,increment:ty,decrement:ry,total:Iy}=lm.actions,iy=lm.reducer;function oy({product:i}){const a=es(),s=bo(m=>m.cartState.cartList),[u,c]=C.useState(!1);return C.useEffect(()=>{const m=s.find(h=>h["EAN number"]===i["EAN number"]);c(!!m)},[s,i]),b.jsxs("div",{className:`
        flex flex-col 
        max-w-sm mx-5 my-7 p-5 
        border border-gray-200 
        rounded-2xl 
        shadow-lg 
        hover:shadow-xl 
        transition 
        bg-white 
        font-sans
      `,children:[b.jsx("h3",{className:"font-heading text-xl font-semibold text-primary text-center mb-3",children:b.jsx(bn,{to:`/products/${i["EAN number"]}`,children:i["Product Name"]})}),b.jsx("div",{className:"flex justify-center mb-4",children:b.jsx("img",{className:"w-48 h-48 object-contain rounded-lg border border-gray-100",src:i["Product image front"],alt:i["Product Name"]})}),b.jsxs("p",{className:"text-gray-700 mb-4",children:[`${i["Basic product description (add to and adapt for unique content and better rankings)"].slice(0,120)}... `,b.jsx(bn,{className:"text-primary font-medium hover:underline",to:`/products/${i["EAN number"]}`,children:"Read More"})]}),b.jsxs("div",{className:"flex justify-between items-center mt-auto",children:[b.jsxs("p",{className:"text-lg font-bold text-gray-900",children:["£",i["RRP (£) inc VAT"].toFixed(2)]}),u?b.jsx("button",{type:"button",className:"bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-semibold transition",onClick:()=>a(os(i)),children:"Remove"}):b.jsx("button",{type:"button",className:"bg-primary hover:bg-teal-800 text-white px-4 py-2 rounded-md text-sm font-semibold transition",onClick:()=>a(sm(i)),children:"Add to Cart"})]})]},i["EAN number"])}function ay({product:i}){const a=es(),s=(i["RRP (£) inc VAT"]*i.quantity).toFixed(2);return b.jsx("article",{className:"font-sans",children:b.jsxs("div",{className:"flex flex-wrap md:flex-nowrap items-center justify-between gap-4 p-4 m-4 border border-gray-200 rounded-xl shadow bg-white hover:shadow-md transition",children:[b.jsx("div",{children:b.jsx("img",{src:i["Product image front"],alt:i["Product Name"],className:"w-20 h-auto rounded-md object-contain border border-gray-100"})}),b.jsx("div",{className:"flex-1 min-w-[120px]",children:b.jsx("p",{className:"font-heading font-semibold text-base md:text-lg text-primary",children:i["Product Name"]})}),b.jsxs("div",{className:"flex items-center justify-center gap-2 flex-1",children:[b.jsx("button",{onClick:()=>a(ry(i)),className:"px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded font-semibold text-gray-700 transition",children:"-"}),b.jsx("span",{className:"px-3 font-semibold text-gray-800",children:i.quantity}),b.jsx("button",{onClick:()=>a(ty(i)),className:"px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded font-semibold text-gray-700 transition",children:"+"})]}),b.jsx("div",{className:"flex-1 text-center",children:b.jsxs("p",{className:"font-bold text-base md:text-lg text-primary",children:["£",s]})}),b.jsx("div",{children:b.jsx("button",{onClick:()=>a(os(i)),className:"px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs md:text-sm rounded font-semibold transition",children:"Remove"})})]})})}const ly=[{"Product Name":"Acai Immuno Defence","Product code":"SN099B","Quantity ":{" type":"100 capsules"},"EAN number":"5060200680971","Pot weight (in grams)":92,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`100 capsules per pot

Each capsules provides:                 %NRV*
Zinc - 1.5mg                            15%
Vitamin B6 - 0.21mg                     15%
Biotin - 8μg                            16%    

*NRV = Nutrient Reference Value

Also provides:
Acai Berry** - 1000mg
Beetroot** - 500mg
Pomegranate Seed (providing 4mg Ellagic Acid)** - 200mg
Moringa Oleifera - 100mg
Grape Seed** - 3.6mg
Resveratrol - 2.5mg

** = Equivalent weight from extract
The acai berry does not originate from the UK.

INGREDIENTS: Stoneground Brown Rice Flour (Oryza Sativa), Moringa Oleifera Powder, Capsule Shell: Hydroxypropyl Methylcellulose (HPMC), Beetroot (Beta vulgaris) Extract, Acai Berry (Euterpe Oleracea Martius) Extract, Bamboo Extract (Bambusa Vulgaris), Pomegranate Seed (Punica Granatum) Extract, Resveratrol from Japanese Knotweed (Polygonum Cuspidatum) Extract, Zinc (Zinc Citrate), Vitamin B6 (Pyridoxine Hydrochloride), Grape Seed (Vitis Vinifera) Extract, Vitamin B7 (as Biotin Pure).`,Suitability:`Suitable for vegetarians and vegans
Kosher approved`,"Usage guidelines":"Take 1 capsule, 1 to 3 times per day or as required","Basic product description (add to and adapt for unique content and better rankings)":`Acai berry immunity complex with herbs, vitamins and minerals:
 
A high-potency formulation, which combines Brazilian acai berry with a range of other beneficial ingredients, including vitamins, minerals and herbs (such as zinc, vitamin B6, biotin, Moringa oleifera, beetroot and more) to provide support for immunity, energy, bones, hair, skin, nails and more. 

Zinc contributes to normal DNA synthesis, normal acid-base metabolism, normal carbohydrate metabolism, normal cognitive function, normal fertility and reproduction, normal macronutrient metabolism, normal metabolism of fatty acids, normal metabolism of vitamin A, normal protein synthesis, the maintenance of normal bones, the maintenance of normal hair, nails and skin, the maintenance of normal testosterone levels in the blood, the maintenance of normal vision, the normal function of the immune system, the protection of cells from oxidative stress and it has a role in the process of cell division. 

Vitamin B6 contributes to the normal function of the immune system, the regulation of hormonal activity, normal cysteine synthesis, normal energy-yielding metabolism, normal homocysteine metabolism, normal protein and glycogen metabolism and the reduction of tiredness and fatigue. 

Biotin contributes to normal energy-yielding metabolism, normal functioning of the nervous system, normal macronutrient metabolism, normal psychological function, normal hair and skin and the maintenance of normal mucous membranes. `,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"6.85","RRP (£) inc VAT":16.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/SN099B_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/SN099B_back.png"},FIELD18:""},{"Product Name":"Advanced Immunity Spectrum","Product code":"IMUC60","Quantity ":{" type":"60 capsules"},"EAN number":"5060200681626","Pot weight (in grams)":82,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`60 capsules per pot

Each capsules provides:        %NRV*
- Vitamin C - 512mg      640%
- Baobab Fruit Pulp - 100mg    -
- Black Aged Garlic** - 50mg   -
- Acerola Cherry** - 48mg    - 
- Olive Leaf** - 40mg     -
- Turmeric** - 36mg      -
- Rosehip** - 25mg      -
- Citrus Bioflavonoids - 25mg   -
- Cayenne Pepper** - 20mg    -
- Reishi Mushroom Fruiting Body** - 20mg    -
- Black Elderberry** - 15mg    -
- Grapefruit Seed** - 15mg    -
- Ginger Root** - 10mg     -
- Bioperine - 2.6mg      -
- Lactobacillus Acidophilus - 0.7mg  -
(125 million CFU)
- Vitamin E - 5mg α-TE (7.5iu)   41%
- Zinc - 5mg       50%
- Vitamin B6 - 1.5mg     107%
- Selenium - 10μg      18%
- Vitamin D - 2.5µg (100iu)    50%

*NRV = Nutrient Reference Value
- = NRV not established | ** = Equivalent weight from extract

INGREDIENTS: Ascorbic Acid (Vitamin C), Baobab Fruit Pulp (Adansonia Digitata), Capsule: Hydroxypropyl Methylcellulose (HPMC), Brown Rice Flour (Gluten Free) (Oryza Sativa), Acerola Extract (Malpighia Glabra), Citrus Bioflavonoids Complex, Zinc Citrate, Vitamin E as D-alpha tocopheryl succinate, Grapefruit Seed Extract (Citrus Paradisi), Bioperine™(Piper Nigrum), Elderberry Extract (Sambucus Nigra), Cayenne Pepper Extract (Capsicum Annuum), Olive Leaf Extract (Olea Europaea), Reishi Mushroom Fruiting Body Extract (Ganoderma Lucidum), Selenomethionine (Calcium Phosphate), Vitamin B6 (Pyridoxine Hydrochloride), Turmeric Root Extract (Curcuma Longa), Rosehip Extract (Rosa Canina), Vegan Vitamin D3 (Cholecalciferol), Ginger Root Extract (Zingiber Officinale), Lactobacillus Acidophilus, Black Garlic Extract (Allium Sativum).`,Suitability:`Suitable for vegetarians and vegans
Kosher approved


`,"Usage guidelines":"Take 1 capsule 1 to 3 times per day or as advised.","Basic product description (add to and adapt for unique content and better rankings)":`Powerful immunity complex with herbs, roots, biotics, vitamins, minerals and reishi mushroom:
 
A powerful immunity combination of vitamin C from multiple sources PLUS specific synergistic herbs, bacteria culture (125 million CFU), vitamins, minerals and reishi mushroom.

Vitamin B6 contributes to the normal function of the immune system, the regulation of hormonal activity, normal cysteine synthesis, normal energy-yielding metabolism, normal homocysteine metabolism, normal protein and glycogen metabolism and the reduction of tiredness and fatigue. 

Vitamin C contributes to maintaining the normal function of the immune system. It also contributes to normal collagen formation for the normal function of blood vessels, bones, cartilage, gums, skin and teeth, normal energy-yielding metabolism, normal functioning of the nervous system, normal psychological function, protection of cells from oxidative stress, the reduction of tiredness and fatigue, the regeneration of the reduced form of vitamin E and increases iron absorption.

Vitamin D contributes to the normal function of the immune system and healthy inflammatory response, normal absorption/utilisation of calcium and phosphorus, normal blood calcium levels, the maintenance of normal bones, the maintenance of normal muscle function, the maintenance of normal teeth, it has a role in the process of cell division and is needed for normal growth and development of bone in children. 

Vitamin E contributes to the protection of cells from oxidative stress. 

Selenium contributes to the maintenance of normal hair, the maintenance of normal nails, the normal function of the immune system, normal thyroid function and the protection of cells from oxidative stress. 

Zinc contributes to normal DNA synthesis, normal acid-base metabolism, normal carbohydrate metabolism, normal cognitive function, normal fertility and reproduction, normal macronutrient metabolism, normal metabolism of fatty acids, normal metabolism of vitamin A, normal protein synthesis, the maintenance of normal bones, the maintenance of normal hair, nails and skin, the maintenance of normal testosterone levels in the blood, the maintenance of normal vision, the normal function of the immune system, the protection of cells from oxidative stress and it has a role in the process of cell division. 

 `,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"6.99","RRP (£) inc VAT":14.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/IMUC60_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/IMUC60_back.png"},FIELD18:""},{"Product Name":"Antarctic Krill Oil","Product code":"KO60","Quantity ":{" type":"60 gel capsules"},"EAN number":"5060200680988","Pot weight (in grams)":75,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`60 capsules per pot

Each capsule provides:
ANTARCTIC KRILL OIL  - 500mg

Of which...
Total Phospholipids (of which Phosphatidyl Choline 150mg, of which Choline 25mg) - 200mg
Omega 3 (of which EPA 60mg, DHA 28mg) - 110mg
Astaxanthin - 50μg

Ingredients: Krill Oil (Euphausia Superba) Extract (CRUSTACEAN), Capsule Shell (Bovine Gelatin, glycerol, sorbitol, water).
The krill oil does not originate from the UK.

ALLERGY ADVICE: for allergens, see ingredients in BOLD.
Not suitable for persons with an allergy to FISH or SHELLFISH. People with coagulopathy or taking blood thinning medication should consult their doctor before use. Not intended for use by pregnant or lactating mothers.`,Suitability:"NOT suitable for vegetarians and vegans","Usage guidelines":"Take 1 to 2 capsules per day or as advised by a health professional.","Basic product description (add to and adapt for unique content and better rankings)":`Antarctic Krill oil capsules - 500mg:
 
Krill oil comes from krill - tiny shrimp-like creatures that live in very cold ocean waters.

Krill oil contains two types of omega-3 fatty acid: eicosapentaenoic acid (EPA) and docosahexaenoic acid (DHA). 

EPA and DHA contribute to the normal function of the heart (with a daily intake of 250mg).
DHA and EPA contribute to the maintenance of normal blood pressure (with a daily intake of 3g of EPA and DHA).*
DHA contributes to the maintenance of normal blood triglyceride levels (with a daily intake of 2g of DHA and when taken in combination with EPA).*
DHA contributes to maintenance of normal brain function (with a daily intake of 250mg of DHA).
DHA contributes to maintenance of normal vision (with a daily intake of 250mg of DHA).

*Users should not exceed a supplemental daily intake of 5g of EPA and DHA combined.

Krill oil also contains astaxanthin, as well as phospholipids. 

Astaxanthin is a pigment that belongs to a group of chemicals called carotenoids. It occurs naturally in certain algae and causes the pink/red colour of krill.

Phospholipids are a type of large group of organic compounds called “lipids” (naturally-occurring molecules). Phospholipids are a major component of all cell membranes. 
 
Unlike some fish oil capsules, with Antarctic krill oil there is no fishy after-taste!`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"8.7","RRP (£) inc VAT":16.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/KO60_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/KO60_back.png"},FIELD18:""},{"Product Name":"Apple Cider Vinegar Complex","Product code":"ACV-120","Quantity ":{" type":"120 capsules"},"EAN number":"5060200681657","Pot weight (in grams)":94,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`120 capsules per pot

Each capsule provides:      %NRV*
Chromium - 10μg        25%

*NRV = Nutrient Reference Value

Also provides:
Apple Cider Vinegar - 400mg
Green Tea Leaf** - 30mg
Cayenne Pepper** - 25mg
Ginger Root** - 20mg
Turmeric Root** - 20mg
Organic Black Pepper** - 1.5mg

** = Equivalent weight from extract

The apple cider vinegar does not originate from the UK.

Ingredients: Apple Cider Vinegar Powder (Malus Sylvestris), Stoneground Brown Rice Flour (Oryza Sativa), Capsule Shell: Hydroxypropyl Methylcellulose (HPMC), Cayenne Pepper Fruit Extract (Capsicum Annuum), Ginger Root Extract (Zingiber Officinale), Black Pepper Powder (Piper Nigrum), Turmeric Root Extract (Curcuma Longa), Green Tea Leaf Extract (Camellia Sinensis), Chromium Picolinate.`,Suitability:`Suitable for vegetarians and vegans

`,"Usage guidelines":"Take 1 capsule, 2 to 3 times per day or as advised.","Basic product description (add to and adapt for unique content and better rankings)":`Apple cider vinegar powder plus herbs:
 
This apple cider vinegar complex is a herbal weight management and digestive health combination.

This food supplement has been formulated with a specialist blend of synergistic herbs and nutrients. Each capsule combines 400mg of apple cider vinegar powder with cayenne, ginger root, turmeric, green tea leaf, organic black pepper and chromium.

Chromium contributes to normal macronutrient metabolism and to the maintenance of normal blood glucose levels`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"5.75","RRP (£) inc VAT":12.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/ACV-120_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/ACV-120_back.png"},FIELD18:""},{"Product Name":"Ashwagandha Botanical Complex","Product code":"ASWG90","Quantity ":{" type":"90 capsules"},"EAN number":"5060200681787","Pot weight (in grams)":86,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`90 capsules per pot

Each capsule provides:                 %NRV*
Ashwagandha Root (KSM66)** - 400mg      -
Cordyceps Mushroom** - 200mg        -
Panax Ginseng** - 200mg           -
Peruvian Maca Root** - 200mg        -
Liquorice Root** - 100mg          -
Black Pepper** - 52mg            -
Reishi Mushroom** - 25mg          -
Schisandra Chinensis - 25mg         -
Vitamin B3 (Niacin) - 20mg          125%
Vitamin B5 (Pantothenic Acid) - 10mg     168%
Gotu Kola** - 5mg             -
Turmeric Powder (Organic) - 5mg        -
Vitamin B6 (Pyridoxine) - 2mg        143%
Vitamin B12 (Cyanocobalamin) - 25μg      1000%

*NRV = Nutrient Reference Value
- = NRV not established
** = Equivalent weight from extract

INGREDIENTS: Stoneground Brown Rice Flour (Oryza Sativa), Capsule Shell: Hydroxypropyl Methylcellulose (HPMC), Cordyceps Mushroom Fruiting Body Extract (Cordyceps sinensis), Ashwagandha Extract KSM66 (Withania somnifera), Deglycyrhized Liquorice Extract (Glycyrrhiza Glabra), Schisandra Chinensis Berries Powder, Vitamin B3 (Nicotinamide), Peruvian Maca Root Extract (Lepidium Meyenii), Pantothenic Acid (D-Calcium Panthonate), Black Pepper Extract (Piper nigrum), Turmeric Root Powder (Curcuma Longa), Panax Ginseng Extract (Panax Ginseng), Vitamin B6 (Pyridoxal 5 Phosphate), Reishi Mushroom Fruiting Body Extract (Ganoderma Lucidum), Gotu Kola Extract, Vitamin B12 (Cyanocobalamin).`,Suitability:`Suitable for vegetarians and vegans
Kosher approved

`,"Usage guidelines":"Take 1 capsule, 1 to 3 times per day or as required.","Basic product description (add to and adapt for unique content and better rankings)":`Ashwagandha KSM66, root, botanical, mushroom and vitamin complex:
 
A synergistic combination of ashwagandha KSM66, other roots, herbs, mushrooms (reishi and cordyceps) and vitamins formulated to support the nervous system, immune system, energy levels, mental performance and a general sense of calm, focus and vitality.

The adrenal glands produce hormones that underpin the body's mechanisms for coping with physical and mental stress. Overtraining in athletes, chronic anxiety, worry, nervous tension and other factors associated with excessive cortisol release are linked to adrenal exhaustion and fatigue. Over-reliance on caffeine and other stimulants also taxes the adrenals.

This food supplement helps to regulate hormonal activity, allowing users to better manage their stress response on a day to day basis. This clever formula helps the body to adapt to what it needs - backed by science. 

It combines important nutrients and nutraceuticals that support hormonal and adrenal health. Pantothenic acid, for example, is involved in the synthesis and release of adrenal hormones.

This ashwagandha complex works best when combined with adequate rest and sound nutrition, and offers support for those who wish to put their body back in balance, boost immunity and reinvigorate their energy levels to better manage life's daily physical and mental stresses.

Vitamin B3 (niacin) contributes to normal psychological function, normal energy-yielding metabolism, normal functioning of the nervous system, the maintenance of normal mucous membranes, the maintenance of normal skin and the reduction of tiredness and fatigue. 

Vitamin B5 (pantothenic acid) contributes to normal energy-yielding metabolism, normal mental performance, normal synthesis and metabolism of steroid hormones, vitamin D and some neurotransmitters, and the reduction of tiredness and fatigue. 

Vitamin B6 (pyridoxine) contributes to the normal function of the immune system, the regulation of hormonal activity, normal cysteine synthesis, normal energy-yielding metabolism, normal homocysteine metabolism, normal protein and glycogen metabolism and the reduction of tiredness and fatigue. 

Vitamin B12 (cyanocobalamin) contributes to normal energy-yielding metabolism, normal functioning of the nervous system, normal homocysteine metabolism, normal psychological function, normal red blood cell formation, normal function of the immune system, the reduction of tiredness and fatigue and it has a role in the process of cell division. `,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"7.25","RRP (£) inc VAT":14.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/ASWG90_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/ASWG90_back.png"},FIELD18:""},{"Product Name":"CherryBeet","Product code":"BRMC60","Quantity ":{" type":"60 capsules"},"EAN number":"5060200681008","Pot weight (in grams)":64,"Pot type":"Flat postal friendly pot ","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`60 capsules per pot

Each capsule provides:       %NRV*
Vitamin B6 - 2mg        142%  

*NRV = Nutrient Reference Value                    

Also provides:
Beetroot** - 2250mg
Montmorency Tart Cherry Fruit** - 2250mg
Turmeric Root** - 50mg
Black Pepper - 5mg

** = Equivalent weight from extract

INGREDIENTS: Montmorency Cherry Extract (Prunus cerasus Montmorency), Stoneground Brown Rice Flour (Oryza Sativa), Beetroot Extract (Beta Vulgaris), Capsule Shell: Hydroxypropyl Methylcellulose (HPMC), Turmeric Root Extract (Curcuma Longa), Black Pepper Powder (Piper Nigrum), Vitamin B6 (as Pyridoxine Hydrochloride).

The beetroot and Montmorency cherry do not originate from the UK.

NOTE: May turn urine a pink colour.`,Suitability:`Suitable for vegetarians and vegans
Kosher approved`,"Usage guidelines":"Take 1 capsule, 1 to 3 times per day, preferably with food.","Basic product description (add to and adapt for unique content and better rankings)":`Beetroot and cherry PLUS nutritive allies – energy and immunity support:
 
This unique supplement combines beetroot with Montmorency (sour) cherry, to provide a concentrated formula - 4500mg per capsule. 

These potent ingredients are then complemented by the addition of three nutritive allies in the same formula - vitamin B6, black pepper and turmeric.

Particularly popular with athletes, this combination food supplement offers those who place high demands on their body a winning combination for support of energy levels (the reduction of tiredness and fatigue), energy-yielding metabolism, immunity, red blood cell formation, the nervous system, hormonal activity, protein and glycogen metabolism and more.`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"6.3","RRP (£) inc VAT":13.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/BRMC60_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/BRMC60_back.png"},FIELD18:""},{"Product Name":"COL-Clear A","Product code":"052L-00","Quantity ":{" type":"100 capsules"},"EAN number":"5060200681015","Pot weight (in grams)":108,"Pot type":"Flat postal friendly pot ","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`100 capsules per pot

Each proprietary blend capsule provides:
Rhubarb Powder
Cayenne Powder
Burdock Root Powder
Sugar Beet Fibre (50mg)
Ginger Root
Clove Bud Powder
Barberry Bark
Fennel Seed
Liquorice Root
Dandelion Root

Also provides: Dietary Fibre - 170mg (23%)
Of which:
Capsule Shell - 120mg
Sugar Beet Fibre - 50mg

INGREDIENTS: Rhubarb Powder (Rheum Palmatum), Stoneground Brown Rice Flour (Gluten Free) (Oryza Sativa), Capsule Shell: Hydroxypropyl Methylcellulose (HPMC), Rhubarb Root Extract (Rheum Palmatum), Cayenne Pepper Fruit Powder (Capsicum Annuum), Sugar Beet Fibre (Beta Vulgaris), Cloves Powder (Syzygium Aromaticum), Bamboo Silica Extract (Bambusa Vulgaris), Burdock Root Extract (Arctium Lappa), Ginger Root Extract (Zingiber Officinale), Barberry Bark Extract (Berberis Vulgaris), Fennel Seed Powder (Foeniculum Vulgare), Dandelion Root Extract (Taraxacum Officinale), Deglycerized Liquorice Root Extract (Glycyrrhiza Glabra).`,Suitability:`Suitable for vegetarians and vegans
Kosher approved`,"Usage guidelines":`1 or 2 capsules to be taken 1 to 3 times per day or as advised.

`,"Basic product description (add to and adapt for unique content and better rankings)":`Herbal colonics complex (with sugar beet fibre):
 
A combination of active herbal ingredients: 

- rhubarb, cayenne pepper, sugar beet fibre, cloves, burdock root, barberry bark, ginger root, fennel seed, dandelion root and liquorice root.

Sugar beet fibre (a source of both soluble and insoluble dietary fibre) has been included in this formulation, because it contributes to an increase in faecal bulk.

Popular with colonic hydrotherapists for use before, during and after treatments.`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"6.55","RRP (£) inc VAT":14.6,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/052L-00_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/052L-00_back.png"},FIELD18:""},{"Product Name":"COL-Clear B","Product code":"L055-00","Quantity ":{" type":"100 capsules"},"EAN number":"5060200681022","Pot weight (in grams)":110,"Pot type":"Flat postal friendly pot ","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`100 capsules per pot

Each proprietary blend capsule provides:
Rhubarb
Burdock Root
Cayenne Pepper
Fennel Seed
Ginger Root
Glucomannan
Aloe Vera Leaf
Liquorice Root
Barberry Bark
Dandelion Root

INGREDIENTS: Rhubarb Powder, Capsule Shell: Hydroxypropyl Methylcellulose (HPMC), Stoneground Brown Rice Flour, Glucomannan Powder, Rhubarb Extract, Deglycyrrhized Liquorice Extract, Fennel Seed Powder, Ginger Root Extract, Barberry Bark Extract, Dandelion Root Extract, Burdock Root Extract, Bamboo Silica Extract, Aloe Vera Leaf Extract, Cayenne Pepper Extract`,Suitability:`Suitable for vegetarians and vegans
Kosher approved`,"Usage guidelines":`1 or 2 capsules to be taken 1 to 3 times per day or as advised.

`,"Basic product description (add to and adapt for unique content and better rankings)":`Herbal colon care (with glucomannan):

A combination of active herbal ingredients for colon health support: rhubarb, burdock root, cayenne, fennel seed, ginger root, glucomannan, aloe vera, liquorice root, barberry and dandelion root.

Popular with colonic hydrotherapists for use before, during and after treatments.`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"6.55","RRP (£) inc VAT":14.4,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/L055-00_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/L055-00_back.png"},FIELD18:""},{"Product Name":"Collagen Ultra Beauty","Product code":"CCX60","Quantity ":{" type":"60 capsules"},"EAN number":"5060200681404","Pot weight (in grams)":76,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`60 capsules per pot

Each capsule provides:                 %NRV*
Marine Collagen - 400mg        -
Pomegranate Seed** (providing 2.4mg Ellagic Acid) - 270mg     -
Pine Bark** (providing 5mg Proanthocyanidins) - 78.9mg          -
Vitamin C - 40mg                   50%
Hyaluronic Acid - 22.5mg                -
Vitamin B3 (Niacin) - 16mg NE              100%
Grapefruit Seed** - 15mg                -
Rosemary Leaf** - 15mg                 -
Silica - 5mg                     -
Astaxanthin - 0.2mg                  -
Zinc - 5mg                      50%
Copper - 0.5mg                    50%
Vitamin E - 11mg α-TE (16.4iu)             92%
Biotin - 220μg                    440%
Selenium - 50μg                    91%

*NRV = Nutrient Reference Value
- = NRV not established | ** = Equivalent weight from extract

INGREDIENTS: Marine Collagen Powder (Type I) (Peptan F2000ld) (FISH), Capsule Shell: Hydroxypropyl Methylcellulose (HPMC), Stoneground Brown Rice Flour (Oryza Sativa), Ascorbic Acid, Hyaluronic Acid (1M Dalton) Powder (Acidum Hyaluronicum), Zinc Citrate, Vitamin B3 (Nicotinamide), Vitamin E (d-Alpha-Tocopherol) Powder, Selenomethionine (calcium phosphate), Astaxanthin Powder (Haematococcus Pluvialis), Bamboo Silica Extract (Bambusa Vulgaris), Pomegranate Seed Extract (Punica Granatum), Pine Bark Extract (Pinus Massoniana Lamb), Grapefruit Seed Extract (Citrus Paradisi), Copper Glycinate, Rosemary Leaf Extract (Rosmarinus Officinalis), Biotin.

ALLERGY ADVICE: for allergens, see ingredients in BOLD.`,Suitability:"NOT suitable for vegetarians and vegans","Usage guidelines":"Take 1 to 2 capsules daily, preferably with meals.","Basic product description (add to and adapt for unique content and better rankings)":`Marine collagen beauty complex:

Collagen is an important complex structural protein in the body, but this specialist formula provides more than just collagen. It contains a tailored combination of marine collagen, as well as a clever vitamin, mineral, herbal and nutrient complex that is designed to work from within to help protect the body on a cellular level against ageing and oxidative stress. 

These ingredients and their actions are backed by science, offering targeted nutritional supplementation to support both health and beauty.

Marine collagen: 
Marine collagen is the primary ingredient in this supplement and is obtained from marine sources - widely regarded as the highest quality, and most bioavailable source of collagen. This is then complemented by the inclusion of hand-picked vitamin, mineral, herbal and other nutrient allies.

Vitamins:
Vitamin B3 (niacin), vitamin C, vitamin E and biotin.

Minerals:
Silica, zinc, copper and selenium.

Herbs and other nutrients:
Pomegranate  (providing ellagic acid), hyaluronic acid (1M Dalton), grapefruit seed, rosemary leaf, pine bark (providing proanthocyanidins) and astaxanthin.

More about the ingredients...

Biotin contributes to normal energy-yielding metabolism, normal functioning of the nervous system, normal macronutrient metabolism, normal psychological function, normal hair and skin and the maintenance of normal mucous membranes. 

Vitamin B3 (niacin) contributes to normal psychological function, normal energy-yielding metabolism, normal functioning of the nervous system, the maintenance of normal mucous membranes, the maintenance of normal skin and the reduction of tiredness and fatigue. 

Vitamin C contributes to maintaining the normal function of the immune system. It also contributes to normal collagen formation for the normal function of blood vessels, bones, cartilage, gums, skin and teeth, normal energy-yielding metabolism, normal functioning of the nervous system, normal psychological function, protection of cells from oxidative stress, the reduction of tiredness and fatigue, the regeneration of the reduced form of vitamin E and increases iron absorption. 

Vitamin E contributes to the protection of cells from oxidative stress. 

Zinc contributes to normal DNA synthesis, normal acid-base metabolism, normal carbohydrate metabolism, normal cognitive function, normal fertility and reproduction, normal macronutrient metabolism, normal metabolism of fatty acids, normal metabolism of vitamin A, normal protein synthesis, the maintenance of normal bones, the maintenance of normal hair, nails and skin, the maintenance of normal testosterone levels in the blood, the maintenance of normal vision, the normal function of the immune system, the protection of cells from oxidative stress and it has a role in the process of cell division.

Copper contributes to the maintenance of normal connective tissues, normal hair pigmentation, normal skin pigmentation, protection of cells from oxidative stress, normal function of the immune system, normal functioning of the nervous system, normal energy-yielding metabolism and normal iron transport in the body. 

Selenium contributes to the maintenance of normal hair, the maintenance of normal nails, the normal function of the immune system, normal thyroid function and the protection of cells from oxidative stress. 
`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"7.9","RRP (£) inc VAT":17.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/CCX60_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/CCX60_back.png"},FIELD18:""},{"Product Name":"Dietary Fibre Complex","Product code":"DF120","Quantity ":{" type":"100 capsules"},"EAN number":"5060200681039","Pot weight (in grams)":116,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`100 capsules per pot

Each capsule provides:
Psyllium Husk - 500mg
Rhubarb* - 450mg
Broccoli* - 75mg
Flaxseed - 70mg
Sugar Beet Fibre - 60mg
Prune* - 50mg
Fenugreek Seed* - 40mg
Apple Pectin - 20mg
Fig Fruit* - 20mg
Carrot - 5mg
Fennel Seed* - 5mg

* = Equivalent weight from extract

Dietary Fibre: minimum 513mg per capsule

INGREDIENTS: Psyllium Husk Powder (Plantago ovata), Capsule Shell: Hydroxypropyl Methylcellulose (HPMC), Flaxseed Powder (Linum usitatissimum), Sugar Beet Fibre Powder (Beta Vulgaris), Stoneground Brown Rice Flour (Oryza Sativa), Apple Pectin Powder (Malus pumila), Rhubarb Root Extract (Rheum Palmatum), Fenugreek Seed Extract (Trigonella Foenum-Graecum), Prune Juice Extract (Prunus Salicinas), Broccoli Extract (Brassica Oleracea), Fig Fruit Extract (Ficus Carica), Carrot Powder (Daucus carota), Fennel Seed Extract (Foeniculum Vulgare)`,Suitability:`Suitable for vegetarians and vegans
Kosher approved`,"Usage guidelines":"Take 1 or 2 capsules, 1 to 3 times per day or adjust intake as required. Always take with a minimum of 250ml of water. Ideally take before an evening meal or split total intake over 2 meals.","Basic product description (add to and adapt for unique content and better rankings)":`A multi-fibres blend in capsules:
 
A high fibre food supplement, with 513mg of dietary fibre per capsule.

Dietary fibre (both soluble and insoluble) from psyllium husk, flaxseed, sugar bee, fenugreek, apple pectin, rhubarb, prune juice fruit extract, broccoli, carrot and fig fruit.

Fibre is a key ingredient to a healthy, varied and balanced diet. And this dietary fibre complex offers more than just roughage! It also provides cellulose, pectin, hemicellulose, lignin and gums.

Sugar beet fibre, in particular, contributes to an increase in faecal bulk in two ways: the insoluble components of the fibre increase faecal bulk by absorbing water in the large intestine, while the soluble components are fermented by bacteria in the large intestine leading to an increase in bacterial mass. 
`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"5.55","RRP (£) inc VAT":11.6,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/DF120_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/DF120_back.png"},FIELD18:""},{"Product Name":"DIGESTIVEaid","Product code":"SN014","Quantity ":{" type":"90 capsules"},"EAN number":"5060200681046","Pot weight (in grams)":85,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`90 capsules per pot

Each capsule provides:
Turmeric Root* (providing 20mg Curcuminoids) - 421mg
Betaine Hydrochloride (providing 110.58mg of Betaine) - 145mg
Alfalfa - 50mg
Amylase (providing 2250SKB of Amylase) - 45mg
Apple Cider Vinegar - 30mg
Caraway Seed - 20mg
Chamomile Flower - 20mg
Fennel Seed - 20mg
Ginger Root* - 20mg
Peppermint Leaf - 20mg
Protease 4.5 (providing 540HUT) - 10.8mg
Lipase (providing 330 Units) - 6.6mg
Protease (providing 23.9HUT) - 4.78mg
Bromelain (providing 6GDU) - 3mg
Papain (providing 0.3USP Units) - 0.15mg
Protease 3 (providing 48HUT) - 0.03mg

* = Equivalent weight from extract

INGREDIENTS: Betaine Hydrochloride Powder, Capsule Shell: Hydroxypropyl Methylcellulose (HPMC), Stoneground Brown Rice Flour (Oryza Sativa), Alfalfa Herb Powder (Medicago Sativa), Amylase, Apple Cider Vinegar Powder (Malus Sylvestris), Turmeric Root Extract (Curcuma Longa), Peppermint Leaf Powder (Mentha x Piperita), Chamomile Flower Powder (Matricaria Chamomilla), Fennel Seed Powder (Foeniculum Vulgare), Caraway Seed Powder (Carum Carvi), Protease 4.5 50,000HUT/g, Lipase 50,000 U/g, Protease 5000HUT/g (from vegetable), Bromelain 2000GDU/g, Ginger Root Extract (Zingiber Officinale), Papain 2000 USP-U/mg, Protease 3 1.6 M HUT/g.`,Suitability:"Suitable for vegetarians and vegans","Usage guidelines":`Take 1 or 2 capsules with each main meal or as advised by a health professional.

If taken alone (i.e. rather than in combination with other digestive supplements), start off on a higher intake of 2 - 3 capsules before breakfast, lunch and the evening meal for 3 - 4 weeks. Thereafter, reduce to 1 - 2 capsules, 2 - 3 times per day or as required.

Warning:
Do not take if peptic ulcers are present.`,"Basic product description (add to and adapt for unique content and better rankings)":`Plant derived enzymes plus herbs:
 
Plant-derived digestive enzymes (betaine hydrochloride, lipase, amylase, protease, bromelain and papain), combined with a range of herbs (alfalfa, apple cider vinegar powder, caraway seed, chamomile, fennel seed, ginger root, peppermint leaf and turmeric root, with curcuminoids).`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"6.98","RRP (£) inc VAT":15.1,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/SN014_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/SN014_back.png"},FIELD18:""},{"Product Name":"D-Mannose Power Complex","Product code":"DM8871","Quantity ":{" type":"90 capsules"},"EAN number":"5060200681879","Pot weight (in grams)":81,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`90 capsules per pot

Each serving (2 capsules) provides:    %NRV*
Zinc - 1.5mg         16%

*NRV = Nutrient Reference Value

Also provides:
D-Mannose - 900mg
Cranberry** - 2160mg
Bamboo Leaf** (providing 15mg silica) - 20mg
Lactobacillus Acidophilus (providing 2 billion CFU) - 10mg
Ceylon Cinnamon** - 10mg
Oregano Leaf** - 4mg

** = Equivalent weight from extract

INGREDIENTS: D-Mannose Powder, Capsule Shell: Hydroxypropyl Methylcellulose (HPMC), Cranberry Extract (Vaccinium Macrocarpon), Bamboo Leaf Extract (Bambusa Vulgaris), Lactobacillus Acidophilus Powder, Zinc Glycinate, Oregano Leaf Extract (Origanum Vulgare), Ceylon Cinnamon Bark Extract (Cinnamomum Zeylanicum).`,Suitability:`Suitable for vegetarians and vegans
Kosher approved`,"Usage guidelines":"Take 2 capsules, 2 to 3 times per day or as advised, with water or unsweetened cranberry juice. ","Basic product description (add to and adapt for unique content and better rankings)":`High-strength D-mannose, cranberry, botanical and biotic complex:

A high-strength D-mannose (900mg per serving) supplement, enriched with cranberry (2160mg), Lactobacillus acidophilus (2 billion CFU), zinc, cinnamon, oregano and bamboo leaf - all in one convenient and easy to take capsule.

It has been specially formulated to provides the optimal mix of D-mannose and cranberry extract, plus we have added zinc as it contributes to the normal function of the immune system and the protection of cells against oxidative stress.

A favourite amongst female customers.

Zinc contributes to normal DNA synthesis, normal acid-base metabolism, normal carbohydrate metabolism, normal cognitive function, normal fertility and reproduction, normal macronutrient metabolism, normal metabolism of fatty acids, normal metabolism of vitamin A, normal protein synthesis, the maintenance of normal bones, the maintenance of normal hair, nails and skin, the maintenance of normal testosterone levels in the blood, the maintenance of normal vision, the normal function of the immune system, the protection of cells from oxidative stress and it has a role in the process of cell division. `,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"7.98  [SPECIAL OFFERS RANGE - NO FURTHER DISCOUNTS APPLY]","RRP (£) inc VAT":18.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/DM8871_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/DM8871_back.png"},FIELD18:""},{"Product Name":"EyeNourish Complex","Product code":"E8142","Quantity ":{" type":"60 capsules"},"EAN number":"5060200681800","Pot weight (in grams)":76,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`60 capsules per pot

Each capsule provides:        %NRV*
Vitamin C - 40mg                     50%
Zinc - 5mg         50%
Manganese - 2mg                  100%
Copper - 0.5mg                       50%
Selenium - 55μg                     100%
Vitamin E - 6mg α-TE (9 I.U.)  50%

*NRV = Nutrient Reference Value

Also provides:             
Pine Bark** - 1250mg
Providing : 79mg of Proanthocyanidins
Bilberry Fruit** - 550mg
Lutein Esters - Equivalent to Free 7.5mg Lutein - 15mg
Citrus Bioflavonoids - 5mg
Providing : 3.00mg of Hesperidin**  
Zeaxanthin - 2mg

** = Equivalent weight from extract

INGREDIENTS: Stoneground Brown Rice Flour (Gluten Free) (Oryza Sativa), Bilberry Fruit Extract (Vaccinium myrtillus), Capsule: Hydroxypropyl Methylcellulose (HPMC), Pine Bark Extract (Pinus Massoniana Lamb), Lutein Esters, Vitamin C (Ascorbic Acid), Zeaxanthin, Zinc (Zinc Citrate), Selenomethionine (calcium phosphate), Manganese (Manganese Citrate), Vitamin E (D-alpha tocopheryl succinate), Citrus Bioflavonoids Complex, Copper (Copper citrate).`,Suitability:`Suitable for vegetarians and vegans
Kosher approved`,"Usage guidelines":"As a food supplement for adults only, take 1 capsule, 1 to 3 times per day with food or as advised. Caution: this product should be avoided during pregnancy, breastfeeding and if you take medication, unless advised by a medical practitioner. ","Basic product description (add to and adapt for unique content and better rankings)":`Normal vision formula:

A comprehensive eye supplement, offering all-round support for normal vision (backed by science). 

This research-based formula includes a range of specific herbs, vitamins, minerals and other nutrients for eye health, including:

The herbs:
Bilberry fruit and pine bark.

The nutrients:
Lutein, zeaxanthin and bioflavonoids. 
​
The vitamins and minerals:
Vitamin C, zinc, manganese, copper, selenium and vitamin E.

NO magnesium stearate in this formula.

Zinc contributes to the maintenance of normal vision, normal DNA synthesis, normal acid-base metabolism, normal carbohydrate metabolism, normal cognitive function, normal fertility and reproduction, normal macronutrient metabolism, normal metabolism of fatty acids, normal metabolism of vitamin A, normal protein synthesis, the maintenance of normal bones, the maintenance of normal hair, nails and skin, the maintenance of normal testosterone levels in the blood, the normal function of the immune system, the protection of cells from oxidative stress and it has a role in the process of cell division. 

Selenium contributes to the maintenance of normal hair, the maintenance of normal nails, the normal function of the immune system, normal thyroid function and the protection of cells from oxidative stress. 

Copper contributes to the maintenance of normal connective tissues, normal hair pigmentation, normal skin pigmentation, protection of cells from oxidative stress, normal function of the immune system, normal functioning of the nervous system, normal energy-yielding metabolism and normal iron transport in the body. 

Manganese contributes to normal energy-yielding metabolism, the maintenance of normal bones, the normal formation of connective tissue and to the protection of cells from oxidative stress. 

Vitamin C contributes to maintaining the normal function of the immune system. It also contributes to normal collagen formation for the normal function of blood vessels, bones, cartilage, gums, skin and teeth, normal energy-yielding metabolism, normal functioning of the nervous system, normal psychological function, protection of cells from oxidative stress, the reduction of tiredness and fatigue, the regeneration of the reduced form of vitamin E and increases iron absorption. 

Vitamin E contributes to the protection of cells from oxidative stress. `,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"5.65 [SPECIAL OFFERS RANGE - NO FURTHER DISCOUNTS APPLY]","RRP (£) inc VAT":14.25,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/E8142_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/E8142_back.png"},FIELD18:""},{"Product Name":"Fibre & Full","Product code":"SN040","Quantity ":{" type":"180g powder"},"EAN number":"5060200681053","Pot weight (in grams)":262,"Pot type":"Round pot (Securitainer 650ml) ","Pot dimensions":"Pot base diameter = 75mm; pot height = 150mm","Label size (see Own Label FAQs page for dimensions)":"Label 1",Ingredients:`180g powder per pot

Per 5g serving:
Fibre - 3.5g
Glucomannan Powder - 1.05g
Sugar Beet Fibre - 0.33g

Ingredients: Psyllium Whole Husks Powder (Plantago ovata); Glucomannan Powder (Amorphophallus Konjac); Sugar Beet Fibre Powder (Beta Vulgaris); L-Glutamine Powder; Inulin Powder (Fructo-oligosaccharides); Fennel Seed Powder (Foeniculum Vulgare); Peppermint Leaf Powder (Mentha Piperita); Ginger Root Powder (Zingiber officinale); Bacteria Blend: Lactobacillus Acidophilus, Bifidobacterium Bifidum; Sweetener: Stevia Leaf Extract (Steviol glycosides).

NOTE: 1 serving = 5g (1 heaped teaspoon) and contains 1g of glucomannan.`,Suitability:`Suitable for vegetarians and vegans
Kosher approved`,"Usage guidelines":`1 serving = 5g (1 heaped teaspoon)

Take 30 minutes before a meal.

Add 1 to 2 teaspoons of powder (5g to 10g) to a small amount of water or juice (¼ of a glass). Mix slowly in all directions until it turns into a smoothe paste. Stir as you add more liquid until glass is full. Drink immediately and then follow with another glass of liquid. Take 1 to 3 times daily.
 
NOTE: Taking without water can cause choking. Try to use a minimum of 250ml liquid per 1 heaped teaspoon.`,"Basic product description (add to and adapt for unique content and better rankings)":`High dietary fibre, bulk and weight loss blend:
 
An all-in-one dietary fibre based bowel support and weight loss supplement in a tasty, easy-to-take powder form.

With a special combination of psyllium husks, sugar beet fibre, glucommanan, L-Glutamine, FOS, viable bacteria, herbs and stevia leaf extract, the variety of nutrients and high fibre content of this shake make it is ideal for long-term use, as well as part of a cleanse and detox programme or weight management programme.

Increase in faecal bulk:
Sugar beet fibre contributes to an increase in faecal bulk in two ways: the insoluble components of the fibre increase faecal bulk by absorbing water in the large intestine, while the soluble components are fermented by bacteria in the large intestine leading to an increase in bacterial mass.

Reduction of body weight / weight management support:
Glucomannan in the context of an energy restricted diet contributes to weight loss.

This beneficial effect is obtained with a daily intake of 3g of glucomannan in three doses of 1g each, together with 1-2 glasses of water, before meals and in the context of an energy-restricted diet. 1 teaspoon (5g) of this powder contains 1g of glucomannan.

Blood cholesterol management:
Glucomannan contributes to the maintenance of normal blood cholesterol levels

This beneficial effect is obtained with a daily intake of 4g of glucomannan per day.`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"6.88","RRP (£) inc VAT":13.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/SN040_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/SN040_rght.png"},FIELD18:"https://www.dropshipwebhosting.co.uk/image/data/product/additional/SN040_left.png"},{"Product Name":"Garcinia Cambogia Complex","Product code":"SN006","Quantity ":{" type":"90 capsules"},"EAN number":"5060200681060","Pot weight (in grams)":90,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`90 capsules per pot

Each capsule provides:       %NRV*
Chromium - 100μg        250%

*NRV = Nutrient Reference Value

Also provides:
Garcinia Cambogia - 260mg
Green Coffee** - 1500mg
Cinnamon** - 399mg
White Kidney Bean** - 200mg
Bamboo** - 200mg
Glucomannan - 100mg
Conjugated Linoleic Acid (CLA) - 12mg

** = Equivalent weight from extract

INGREDIENTS: Garcinia Cambogia Whole Fruit Powder (Garcinia Gummi-Gutta), Capsule: Hydroxypropyl Methylcellulose (HPMC), Brown Rice Flour (Oryza Sativa), Konjac Glucomannan Powder (Amorphophallus Konjac), Green Coffee Bean Extract (Coffea Arabica L.), White Kidney Bean Extract (Phaseolus Vulgaris), Conjugated Linoleic Acid Powder (MILK), Bamboo Extract (Bambusa Vulgaris), Cinnamon Bark Extract (Cinnamonmum cassia), Chromium Picolinate.

ALLERGY ADVICE: for allergens, see ingredients in BOLD.
Contains caffeine. Not recommended for children or pregnant women (1.5mg per capsule).`,Suitability:`Suitable for vegetarians
Kosher approved`,"Usage guidelines":"Take 1 capsule, 2 to 4 times per day or as advised. Take 30 minutes before meals. ","Basic product description (add to and adapt for unique content and better rankings)":`Garcinia cambogia complex:
 
A combination herbal formula with garcinia cambogia, glucomannan, green coffee, white kidney bean, Conjugated Linoleic Acid (CLA), cinnamon and chromium picolinate - all in one easy-to-take capsule!

Technically called Garcinia gummi-gutta, garcinia cambogia is a tropical fruit that is native to Indonesia and looks like a small pumpkin that is green to pale yellow in colour. 

Blood glucose and nutrient metabolism:
Chromium contributes to the maintenance of normal blood glucose levels and to normal macronutrient metabolism.`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"6.65","RRP (£) inc VAT":13.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/SN006_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/SN006_back.png"},FIELD18:""},{"Product Name":"Green Coffee Bean EXTREME","Product code":"GCE60","Quantity ":{" type":"60 capsules"},"EAN number":"5060200681077","Pot weight (in grams)":58,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`60 capsules per pot

Each capsule provides:         %NRV*
Iodine - 200μg           133%  
Chromium - 50μg           125%  

*NRV = Nutrient Reference Value                    

Also provides:
Green Coffee** - 8000mg
Cinnamon** - 300mg
Kelp** - 80mg
Cayenne Pepper** - 40mg

** = Equivalent weight from extract

INGREDIENTS: Green Coffee Bean Extract 50% Chlorogenic Acid (Coffea Robusta), Capsule Shell: Hydroxypropyl Methylcellulose (HPMC), Kelp Extract (Laminaria Japonica), Ceylon Cinnamon Bark Extract (Cinnamomum Zeylanicum), Bamboo Silica Extract (Bambusa Vulgaris), Cayenne Pepper Fruit Extract (Capsicum Annuum), Chromium Picolinate.

Contains caffeine. Not recommended for children or pregnant women (8mg per capsule).

The green coffee bean does not originate from the UK.`,Suitability:`Suitable for vegetarians and vegans
Kosher approved

`,"Usage guidelines":"Take 1 capsule, 1 to 3 times per day or as advised. ","Basic product description (add to and adapt for unique content and better rankings)":`Green coffee bean extract complex formula:

We are all familiar with coffee; the difference between our usual coffee and the green coffee beans used in this food supplement is simply that they are raw and haven't been roasted. 

This product contains 8000mg green coffee bean and provides 50% chlorogenic acid (CGA).

It also contains kelp (a source of iodine), cinnamon, cayenne and chromium for that extra kick!

Iodine contributes to: normal cognitive function, normal energy-yielding metabolism, normal functioning of the nervous system, the maintenance of normal skin, the normal production of thyroid hormones and normal thyroid function, as well as to the normal growth of children.

Chromium contributes to the maintenance of normal blood glucose levels and to normal macronutrient metabolism.

`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"5.05","RRP (£) inc VAT":12.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/GCE60_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/GCE60_back.png"},FIELD18:""},{"Product Name":"GreeNourish Complete (ORGANIC)","Product code":"SN105","Quantity ":{" type":"300g powder"},"EAN number":"5060200681459","Pot weight (in grams)":382,"Pot type":"Round pot (Pont 1000ml)  - white lid","Pot dimensions":"Pot base diameter = 115mm; pot height = 145mm","Label size (see Own Label FAQs page for dimensions)":"Label 1",Ingredients:`300g powder per pot

NOTE: Contains a minimum of 20 servings. Reference intake of an average adult (8400kJ / 2000kcal) (%RI* = Reference Intake).

Ingredients (dried, powdered): Pre-Sprouted Activated BARLEY, Lucuma Fruit, Linseed (Flaxseed), WHEAT GRASS, Quinoa, BARLEY Grass, Apple, Acai Berry, Baobab Fruit Pulp, Kelp (Ascophyllum Nodosum), Spirulina, Turmeric, Alfalfa, Carrot, Bilberry Fruit, Spinach Leaf, BARLEY Grass Juice, WHEAT GRASS Juice, Beet, Acerola Cherry Extract, Chlorella (Broken Cell Wall), Nettle, Tomato, Bilberry Extract, Blueberry, Cranberry, Green Cabbage, Kale, Parsley, Kale Sprout, Broccoli Sprout, Reishi Mushroom, Cordyceps Mushroom, Shiitake Mushroom, Cauliflower Sprout, Maitake Mushroom, Enzyme Blend* (protease*, amylase*, bromelain*, cellulase*, lactase*, papain*, lipase*). * = Non organic ingredient

ALLERGY ADVICE: for allergens see ingredients in BOLD.`,Suitability:`Suitable for vegetarians and vegans
Organic
Kosher approved`,"Usage guidelines":"Mix 1½ heaped scoops (15g) into water, fruit or vegetable juice, soya milk etc. Add fresh fruits and blend into an organic foods and vitamin boosting smoothie. Use 1 to 3 times per day, or as required.","Basic product description (add to and adapt for unique content and better rankings)":`High-fibre organic blend of green foods, vegetables, fruits, berries, herbs, mushrooms, sprouts and seeds PLUS bio-active enzymes:
 
This is no ordinary green shake - a high fibre organic foods blend with over 35 ingredients, including: green foods, vegetables, fruits, berries, herbs, mushrooms and seeds PLUS bio-active enzymes in a single serving - organic vegan nutrition made easy, with naturally high food form vitamin C content.

This powder contains organic ingredients, in concentrated powder form, from:

11 green foods:
Pre-sprouted activated barley, wheat grass, quinoa, barley grass, alfalfa, Ascophyllum (kelp), spirulina, barley grass juice, wheat grass juice, chlorella and nettle.

9 fruits and berries:
Apple, acai berry, bilberry fruit, lucuma fruit, baobab fruit, Acerola cherry, bilberry, blueberry and cranberry.

7 vegetables:
Beet, carrot, tomato, kale, parsley, green cabbage and spinach leaf.

2 herb and seeds:
Linseed / flaxseed and turmeric.

7 sprouts and mushrooms and bio-active enzymes:
Kale sprout, broccoli sprout, reishi mushroom, cordyceps mushroom, shiitake mushroom, cauliflower sprout, maitake mushroom, protease, amylase, bromelain, cellulase, lactase, papain and lipase.

Vitamin C and immunity

This vegan green shake and plant protein powder contains vitamin C from ascorbic acid.

Vitamin C contributes to maintaining the normal function of the immune system.

It also contributes to normal collagen formation for the normal function of blood vessels, bones, cartilage, gums, skin and teeth, normal energy-yielding metabolism, normal functioning of the nervous system, normal psychological function, protection of cells from oxidative stress, the reduction of tiredness and fatigue, the regeneration of the reduced form of vitamin E and increases iron absorption.

Digestion

Barley grain fibre contributes to an increase in faecal bulk.`,"Nutritional information":`Nutritional Information per 100g

Energy - 1505kJ/358kcal
Fat - 5.7g
of which saturates - 1g
of which monounsaturates - 1.2g
of which polyunsaturates - 3.2g
Carbohydrate - 59g
of which sugars - 12.5g
Fibre - 17.1g
Protein - 9.1g
Salt - 0.1g

Vitamins per 100g      Per 15g   %NRV*
*Vitamin C (ascorbic acid) - 86mg  13mg   16%

*The vitamin C content is from the food ingredients, i.e. food form. It is not added man-made ascorbic acid. `,"Wholesale price before VAT and discounts (£)":"11.3","RRP (£) inc VAT":22.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/SN105_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/SN105_rght.png"},FIELD18:"https://www.dropshipwebhosting.co.uk/image/data/product/additional/SN105_left.png"},{"Product Name":"GummyNourish","Product code":"MVG60","Quantity ":{" type":"60 gummies"},"EAN number":"5060200681855","Pot weight (in grams)":208,"Pot type":"Round clear plastic bottle","Pot dimensions":"Bottle height = 130mm; diameter = 62mm","Label size (see Own Label FAQs page for dimensions)":"Label 3 ",Ingredients:`60 gummies per bottle

Each gummy provides:           %NRV*
Vitamin A - 300μg RE    38%
Vitamin C - 40mg     50%
Vitamin D - 5μg (200iu)    100%
Vitamin E - 6.7mg α-TE (10iu)  56%
Vitamin B6 - 0.5mg     36%
Vitamin B12 - 2μg     80%
Pantothenic Acid - 1.5mg   25%
Folic Acid - 120μg     60%
Biotin - 30μg      60%
Iodine - 20μg      13%
Inositol - 10μg      -
Zinc - 1.5μg      -

*NRV = Nutrient Reference Value                    

Ingredients: Glucose Syrup, Sucrose, Water, Gelling Agents (Gelatine, Pectin, Gellan Gum), Sweetener (Sorbitol), Vitamin C (Ascorbic Acid), Apple Juice Concentrate, Acids (Citric Acid, Malic Acid), Vitamin E (D-Alpha Tocopheryl Acetate), Natural Strawberry Flavour, Vitamin B12 (Cyanocobalamin), Pantothenic Acid (D-Calcium Pantothenate), Vegetable Oils (Coconut Oil, Canola Oil), Glazing Agent (Carnauba Wax), Vitamin B6 (Pyridoxine Hydrochloride), Vitamin A (Retinyl Palmitate), Sunflower Seed Oil, Folic Acid, Colour (Carmine), Biotin, Iodine (Potassium Iodide), Inositol, Vitamin D (Cholecalciferol), Zinc (Zinc Citrate).`,Suitability:"NOT suitable for vegetarians and vegans","Usage guidelines":"Chew 1 or 2 gummies per day.","Basic product description (add to and adapt for unique content and better rankings)":`Daily multivitamin chewable gummies for adults (natural strawberry flavour):

A multi-vitamin and multi-mineral chewable gummy supplement for adults. Ideal for those who hate pills, tablets and capsules or have difficulty swallowing - gummies are a fun and tasty way to take vitamins.

These delicious natural strawberry flavour gummies are packed with essential nutrients to help support the body's nutritional needs and daily wellness (backed by science), including nutrients which:

- support daily energy release
- support normal immune function
- support collagen formation
- assist the body's metabolism of macronutrients.
​
High-strength vitamins and mineral combination
This multivitamin supplement for adults is filled with a nutritious blend of essential vitamins, minerals and other nutrients. 

Energy release
Contains vitamins B6 and B12 which each help to release energy from food.

Immune system support
Nutrients such as vitamin C, vitamin D and zinc each help to support the normal function of the immune system and fortify the body's defences.

Metabolism
Biotin and zinc contribute to the normal metabolism of fat, protein and carbohydrates.

High in vitamin D (100% NRV)
Provides 100% NRV of vitamin D which can help to support the normal function of the immune system and maintain normal strong bones.

Hair, skin, teeth, nails and bones 
Biotin helps to maintain healthy hair and nails. Vitamin C ensures the normal formation of collagen to maintain healthy skin and bones. Vitamin D supports blood calcium levels, healthy teeth and the normal function of bones, while vitamin A and E protect against oxidative stress - essential for those trying to achieve that glow from within and reduce the effects and signs of ageing.

Inositol
​Inositol is a form of sugar found in the body, in some foods and as a supplement. The body needs inositol for the development and growth of cells. 

Vitamin A contributes to normal iron metabolism, the maintenance of normal mucous membranes, the maintenance of normal skin, the maintenance of normal vision, the normal function of the immune system and has a role in the process of cell specialisation. 

Vitamin B5 (pantothenic acid) contributes to normal energy-yielding metabolism, normal mental performance, normal synthesis and metabolism of steroid hormones, vitamin D and some neurotransmitters, and the reduction of tiredness and fatigue. 
​
Vitamin B6 contributes to normal cysteine synthesis, normal energy-yielding metabolism, normal functioning of the nervous system, normal homocysteine metabolism, normal protein and glycogen metabolism, normal psychological function, normal red blood cell formation, normal function of the immune system, the reduction of tiredness and fatigue and the regulation of hormonal activity. 

Vitamin B7 (biotin) contributes to normal energy-yielding metabolism, normal functioning of the nervous system, normal macronutrient metabolism, normal psychological function, normal hair and skin and the maintenance of normal mucous membranes. 

Vitamin B12: Vitamin B12 contributes to normal energy-yielding metabolism, normal functioning of the nervous system, normal homocysteine metabolism, normal psychological function, normal red blood cell formation, normal function of the immune system, the reduction of tiredness and fatigue and it has a role in the process of cell division. 

Vitamin C contributes to maintaining the normal function of the immune system. It also contributes to normal collagen formation for the normal function of blood vessels, bones, cartilage, gums, skin and teeth, normal energy-yielding metabolism, normal functioning of the nervous system, normal psychological function, protection of cells from oxidative stress, the reduction of tiredness and fatigue, the regeneration of the reduced form of vitamin E and increases iron absorption. 

Vitamin D contributes to the normal function of the immune system and healthy inflammatory response, normal absorption/utilisation of calcium and phosphorus, normal blood calcium levels, the maintenance of normal bones, the maintenance of normal muscle function, the maintenance of normal teeth, it has a role in the process of cell division and is needed for normal growth and development of bone in children. 

Vitamin E contributes to the protection of cells from oxidative stress. 

Folic acid contributes to normal psychological function, the normal function of the immune system, the reduction of tiredness and fatigue, normal homocysteine metabolism, normal amino acid synthesis, normal blood formation, the process of cell division and maternal tissue growth during pregnancy. 

Iodine contributes to normal cognitive function, normal energy-yielding metabolism, normal functioning of the nervous system, the maintenance of normal skin, the normal production of thyroid hormones and normal thyroid function and the normal growth of children. 
​
Zinc contributes to normal DNA synthesis, normal acid-base metabolism, normal carbohydrate metabolism, normal cognitive function, normal fertility and reproduction, normal macronutrient metabolism, normal metabolism of fatty acids, normal metabolism of vitamin A, normal protein synthesis, the maintenance of normal bones, the maintenance of normal hair, nails and skin, the maintenance of normal testosterone levels in the blood, the maintenance of normal vision, the normal function of the immune system, the protection of cells from oxidative stress and it has a role in the process of cell division.`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"3.83 [SPECIAL OFFERS RANGE - NO FURTHER DISCOUNTS APPLY]","RRP (£) inc VAT":15.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/MVG60_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/MVG60_rght.png"},FIELD18:"https://www.dropshipwebhosting.co.uk/image/data/product/additional/MVG60_left.png"},{"Product Name":"Gut Buddies Infantis Complex","Product code":"KP30S","Quantity ":{" type":"60g powder"},"EAN number":"5060200681091","Pot weight (in grams)":93,"Pot type":"Round pot (Securitainer 49 x 100 - 180ml)","Pot dimensions":"Pot base diameter = 45mm; pot height = 100mm","Label size (see Own Label FAQs page for dimensions)":"Label 1 (100x75)",Ingredients:`60g powder per pot

Ingredients: Fructooligosaccharide (FOS), Live bacteria mix: Bifidobacterium infantis, Lactobacillus bulgaricus, Lactobacillus acidophilus, Bifidobacterium breve, Lactobacillus casei, Lactobacillus rhamnosus, Streptococcus thermophilus.`,Suitability:`Suitable for vegetarians and vegans
Kosher approved`,"Usage guidelines":"Add 1 scoop (1g) powder daily to food or liquid for a period of at least 15 days, or as advised. Can be mixed into food, water, milk, juice or other liquids.","Basic product description (add to and adapt for unique content and better rankings)":`A live culture powder suitable for children – 1 billion strength:
 
A specific combination of viable organisms from 7 strains: Bifidobacterium infantis (one of the dominant cultures in children), Lactobacillus bulgaricus, Lactobacillus acidophilus, Bifidobacterium breve, Lactobacillus casei, Lactobacillus rhamnosus and Streptococcus thermophilus. 

This easy-to-administer, tasteless powder provides 1 billion live cultures, plus FOS (fructooligosaccharide) fibres.

From birth onwards, this vegan product can be given as a supplement. It is free from sugars, artificial flavours and colourings, which can be found in other children's supplements and foods containing live cultures.`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"7.24","RRP (£) inc VAT":16.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/KP30S_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/KP30S_rght.png"},FIELD18:"https://www.dropshipwebhosting.co.uk/image/data/product/additional/KP30S_left.png"},{"Product Name":"Happy-Flex Combination","Product code":"HF60","Quantity ":{" type":"60 capsules"},"EAN number":"5060200681107","Pot weight (in grams)":82,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`60 capsules per pot

Each capsule provides:    %NRV*
Vitamin C - 12mg     15%                   

*NRV = Nutrient Reference Value

Also provides:
Turmeric** (providing 50mg Curcuminoids) - 2631mg
Glucosamine Hydrochloride - 300mg
Bamboo** (providing 22.50mg Silica) - 300mg
Methylsulphonyl Methane (MSM) - 200mg
Korean Panax Ginseng** - 100mg 
Nettle Leaf** - 100mg
Rosehip** - 100mg
Horsetail** - 50mg
Ginger Root** - 40mg
Montmorency Cherry - 20mg
Apple Cider Vinegar - 5mg
Bromelain (6GDU) - 5mg
Kelp** - 5mg
Papain - 5mg

** = Equivalent weight from extract

INGREDIENTS: Glucosamine Hydrochloride (HCl) Powder (Vegan), Methylsulphonyl Methane (MSM) Powder, Capsule Shell: Hydroxypropyl Methylcellulose (HPMC), Brown Rice Flour (Oryza Sativa), Turmeric Root Extract (Curcuma Longa), Bamboo Extract (Bambusa Vulgaris), Nettle Leaf Extract (Urtica dioica), Montmorency Cherry Powder (Prunus cerasus Montmorency), Vitamin C (as Ascorbic Acid), Korean Panax Ginseng Extract, Apple Cider Vinegar Powder (Malus Sylvestris), Bromelain, Horsetail Extract (Equisetum arvense), Papain (Carica papaya), Rosehip Extract (Rosa Canina), Ginger Root Extract (Zingiber Officinale), Kelp Extract (Ascophyllum nodosum).`,Suitability:"Suitable for vegetarians and vegans","Usage guidelines":"Take 1 capsule, 2 to 3 times per day, preferably with food. ","Basic product description (add to and adapt for unique content and better rankings)":`A collagen, bone and cartilage support formula:

Cartilage and bone health are important for long-term vitality.

This vegan food supplement has been formulated to provide a tailored combination of glucosamine HCl, Methylsulphonyl Methane (MSM), vitamin C and other herbal and food-based ingredients, including: turmeric extract (with curcuminoids), nettle leaf, Montmorency cherry, Korean panax ginseng, apple cider vinegar powder, bromelain, horsetail herb, kelp, papain, rosehip and ginger root - all in one easy-to-take formula.

It offers specific support for collagen formation, as well as the normal function of cartilage and bones.

Collagen is a structural protein found in several connective tissues in the body including bones, cartilage, gums, skin, tendons and blood vessels.

Vitamin C is a co-factor for collagen synthesis. It contributes to normal collagen formation for the normal function of blood vessels, bones, cartilage, gums, skin and teeth. It also contributes to maintaining the normal function of the immune system, as well as normal energy-yielding metabolism, normal functioning of the nervous system, normal psychological function, protection of cells from oxidative stress, the reduction of tiredness and fatigue, the regeneration of the reduced form of vitamin E and increases iron absorption.

Glucosamine is an amino sugar that is produced naturally in the body. Glucosamine hydrochloride is one of several forms of glucosamine and the glucosamine HCl contained in this food supplement is derived from vegan sources.

Methylsulphonylmethane (MSM) is a naturally-occurring chemical found in plants, animals and humans - a source of sulphur.

Curcumin is the yellow pigment associated with turmeric, and to a lesser extent ginger.`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"6.9","RRP (£) inc VAT":15.96,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/HF60_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/HF60_back.png"},FIELD18:""},{"Product Name":"HempNourish","Product code":"HPP500","Quantity ":{" type":"500g powder"},"EAN number":"5060200681794","Pot weight (in grams)":588,"Pot type":"Round pot (1500ml round barrel type (white))","Pot dimensions":"Pot base diameter = 123mm; pot height = 170mm","Label size (see Own Label FAQs page for dimensions)":"Label 1",Ingredients:`500g powder per pot

NOTE: Contains 16 servings. Reference intake of an average adult (8400kJ / 2000kcal) (%RI* = Reference Intake).

Ingredients: Hemp Seed Protein Powder (Cannabis sativa L); Herbal Blend: (Alfalfa Powder (Medicago sativa), Beetroot Powder (Beta Vulgaris), Ceylon Cinnamon Bark Powder (Cinnamomum zeylanicum), Dandelion Root Powder (Taraxacum officinale), Green Tea Leaf Powder (Camellia Sinensis), Spirulina Powder (Arthrospira platensis), Acerola Cherry Fruit Extract (Malpighia glabra), Chlorella Powder (Chlorella vulgaris), Blackcurrant Fruit Extract (Ribes nigrum), Parsley Leaf Powder (Petroselinum crispum), Baobab Fruit Pulp Powder (Adansonia digitata), Spinach Leaf Powder (Spinacia oleracea l.), Acai Berry Extract (Euterpe Oleracae Martius), Fenugreek Extract (Trigonella foenum-graecum); Sweetener: Stevia Leaf Extract (Steviol glycosides).

Manufactured in the United Kingdom under UK GMP and ISO 22000 standards in an Informed Sports Factory.`,Suitability:`Suitable for vegetarians and vegans



`,"Usage guidelines":"For best results add ¾ of a scoop OR 3 heaped teaspoons (30g) into a glass or shaker. Add water, fruit juice, almond or coconut milk, or another liquid of your choice for a delicious shake. Be adventurous with this powder - add it to yoghurt, mix with berries etc.","Basic product description (add to and adapt for unique content and better rankings)":`Hemp protein powder and herbal blend:
 
This vegan protein powder blend provides complete, balanced and natural protein from hemp seed, as well as a range of added herbs. It is also high in dietary fibre.

The protein
The protein in this formula is plant-based protein from hemp seed, providing 45.2g per 100g. Hemp seed provides complete plant proteins (all essential amino acids), making it an excellent alternative to animal protein.

It is easily digestible and does not cause bloating or flatulence, which many people experience with dairy-based protein powders - an ideal alternative to whey and soya.

Unlike many other hemp protein powders on the market, this formula contains no hexane or other toxic chemicals, which are often used during the hemp protein extraction process. Our hemp protein is extracted using only water, pressure and then flocculation.

The added herbs
As well as the nutritious hemp protein, this formula also contains a number of foods and herbs, namely:

Alfalfa, red beetroot, Ceylon cinnamon bark, dandelion root, green tea, spirulina, Acerola cherry fruit, chlorella, blackcurrant fruit, parsley leaf, baobab fruit, spinach leaf, acai berry and fenugreek.

This powder can be used as part of a high-protein vegan diet plan.

High in protein 
High in dietary fibre
No added sugar (contains naturally occurring sugars)
No artificial flavours or sweeteners
No GMOs
No hexane`,"Nutritional information":`Nutritional information per 100g

Energy - 1532kJ/366 kcal
Fat - 8.0g
of which
- Saturates 1.0g
- Monounsaturates 1.1g
- Polyunsaturates 6.6g
Carbohydrate - 20.3g
- of which sugar 3.2g
Fibre - 16.2g
Protein - 45.2g
Salt - 0g`,"Wholesale price before VAT and discounts (£)":"8.5","RRP (£) inc VAT":16.5,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/HPP500_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/HPP500_rght.png"},FIELD18:"https://www.dropshipwebhosting.co.uk/image/data/product/additional/HPP500_left.png"},{"Product Name":"Home Enema Kit","Product code":"SNE01","Quantity ":{" type":"1 kit (2 litre capacity)"},"EAN number":"N/a","Pot weight (in grams)":185,"Pot type":"Cardboard box","Pot dimensions":`Box: 
Height = 250mm, 
Width = 162mm, 
Depth = 40mm`,"Label size (see Own Label FAQs page for dimensions)":"N/a",Ingredients:"N/a",Suitability:"N/a","Usage guidelines":`[NOTE TO RESELLER: The manufacturer does not supply instructions on how to use the enema kit. Log into your account on our website and visit the Usage tab on the product page for basic enema kit usage guidelines.]

This Enteroclisma home-use enema kit has both an anal cannula for colonic enemas and also a vaginal irrigation cannula.

Further information
Best practice is to replenish the bowel flora with probiotics after use. Ideally combined with other digestive system supplements and intestinal products for best results.`,"Basic product description (add to and adapt for unique content and better rankings)":`A home-use enema kit for colonic care (2 litre capacity):

This Enteroclisma enema kit for personal use is like having a colonic hydrotherapy session in the privacy of your own home.

Durable and easy to use, the kit is re-usable. It has both an anal cannula for colonic enemas and also a vaginal irrigation cannula.

PLEASE NOTE: The enema kit is packed in a soft cardboard outer box (as seen). This is posted to you in an unlabelled and discreet padded envelope. Unfortunately, the outer boxes are often flattened in the post during transit.
`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"6.65","RRP (£) inc VAT":10.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/home-enema-kit-front.JPG","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/home-enema-kit-back.JPG"},FIELD18:""},{"Product Name":"InternaCALM","Product code":"SAB30","Quantity ":{" type":"30 capsules"},"EAN number":"5060200681138","Pot weight (in grams)":38,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`30 capsules per pot

Each capsule provides:       %NRV*
Biotin  - 8µg         16%
Vitamin D (D3) - 2.50µg (100iu)     50%  

*NRV = Nutrient Reference Value

Also provides: 
Saccharomyces Boulardii - 5 billion CFU
Olive Leaf** (providing 2.00mg of Oleuropein) - 200mg
Bamboo silica** - 10mg

** = Equivalent weight from extract

INGREDIENTS: Saccharomyces Boulardii, Stoneground Brown Rice Flour (Oryza Sativa), Capsule Shell: Hydroxypropyl Methylcellulose (HPMC), Bamboo Silica Extract (Bambusa Vulgaris), Olive Leaf Extract (Olea Europaea), Vitamin D3 (Cholecalciferol) (Vegan), Biotin.`,Suitability:`Suitable for vegetarians and vegans
Kosher approved

`,"Usage guidelines":`Take 1 capsule, 1 to 3 times per day before meals or as advised. Up to 6 capsules per day.

This product is stable at room temperature, but may be refrigerated to preserve freshness.

NOTE: Included in each pot is a small food grade approved sachet to ensure the product remains unaffected by moisture after it is opened for use. As stated on the sachet, this is not to be eaten.`,"Basic product description (add to and adapt for unique content and better rankings)":`Saccharomyces boulardii yeast (5 billion strength) PLUS immunity, inflammation response and mucous membrane support:
 
This Saccharomyces boulardii yeast formula contains 5 billion micro-organisms per capsule, as well as olive leaf extract (containing 0.60mg of Oleuropein), biotin and vitamin D3.

Saccharomyces boulardii is a yeast, originally extracted from the lychee fruit. It is a micro-organism that differs greatly from other better-known species, such as acidophilus and bifidobacterium bacteria strains for example. 

Vitamin D contributes to the normal function of the immune system and healthy inflammatory response, normal absorption/utilisation of calcium and phosphorus, normal blood calcium levels, the maintenance of normal bones, the maintenance of normal muscle function, the maintenance of normal teeth, it has a role in the process of cell division and is needed for normal growth and development of bone in children. 

Biotin contributes to normal energy-yielding metabolism, normal functioning of the nervous system, normal macronutrient metabolism, normal psychological function, normal hair and skin and the maintenance of normal mucous membranes.


`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"6.15","RRP (£) inc VAT":11.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/SAB30_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/SAB30_back.png"},FIELD18:""},{"Product Name":"L-Glutamine","Product code":"SN0181","Quantity ":{" type":"100g powder"},"EAN number":"5060200681145","Pot weight (in grams)":136,"Pot type":"Flat postal friendly pot ","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`100g powder per pot

NOTE: Total number of servings will vary between 7 and 20 (based on 5g - 15g powder per serving).

Ingredients:
L-Glutamine powder`,Suitability:`Suitable for vegetarians and vegans
Kosher approved
`,"Usage guidelines":"Take 5g (1tsp) to 15g (3tsp) per day or as required or advised by a practitioner.","Basic product description (add to and adapt for unique content and better rankings)":`L-Glutamine amino acid powder:
 
Protein makes up the structure of all cells and tissues in the body, including muscle tissue, internal organs, tendons, skin, hair and nails. 

Amino acids are the building blocks of protein and there are 20 of them. 12 of these can be made in the body and so are referred to as non-essential amino acids, while the other 8 are known as essential amino acids (as they must be sourced from the diet). 

Glutamine is a non-essential amino acid and is the most abundant free amino acid in muscle cells. 

This L-Glutamine food supplement is sourced from fermented glucose.

`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"6.9","RRP (£) inc VAT":11.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/SN0181_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/SN0181_back.png"},FIELD18:""},{"Product Name":"LIPOSOMAL Vitamins D3 + K2","Product code":"LIPD3K2","Quantity ":{" type":"300ml liquid"},"EAN number":"5060200681824","Pot weight (in grams)":515,"Pot type":"Round amber plastic bottle","Pot dimensions":"Bottle height = 155mm; diameter = 65mm","Label size (see Own Label FAQs page for dimensions)":"Label 3 ",Ingredients:`300ml liquid per bottle

Serving Size: 5ml
Servings Per Bottle: 60

          %NRV*

Vitamin D3 - 100µg (4000iu)        2000%
Vitamin K2 (Menaquinone-7) - 100µg     125%

*NRV = Nutrient Reference Value

Ingredients: Purified Water, Xylitol, Vegetable Glycerol, Phosphatidylcholine Rich Sunflower Lecithin, Preservative (Potassium Sorbate), Vitamin K2 Compound (Olive Oil, Menaquinone-7), Natural Flavourings, Vitamin D3 Compound (Medium Chain Triglycerides, Cholecalciferol), Acidity Regulator (Citric Acid).

Flavour: Mixed red fruits with a hint of butterscotch.`,Suitability:`Suitable for vegetarians
Kosher approved`,"Usage guidelines":"Take 5ml (1 teaspoon) once per day or as advised. Can also be mixed with water, juice or liquid of your choice.","Basic product description (add to and adapt for unique content and better rankings)":`Liposomal vitamin D3 and K2 (MK-7) liquid (natural red fruits and butterscotch flavour):

A high strength vegetarian liposomal vitamin D3 and K2 liquid supplement, which provides vitamin D3 4000IU (cholecalciferol) and vitamin K2 100μg (in the form of Menaquinone-7 (MK-7), a highly bioavailable form of vitamin K).

For strong bones and immune system support

Vitamin D is scientifically proven to contribute to the normal function of the immune system, as well as the maintenance of muscles, bones and teeth. It also contributes to normal calcium absorption. Vitamin K is scientifically proven to support the maintenance of normal bones and blood clotting. 

Vitamin D3 and K2 work in synergy, ensuring the efficient absorption of calcium to help keep bones, joints and muscles strong. 

This red fruits and butterscotch flavoured vitamin D3 and K2 liquid tastes great, but it can also be mixed into water, juices, shakes and smoothies. It is a perfect alternative to vitamin D tablets, sugary vitamin D gummies and vitamin D3 sprays. Plus, it is suitable for vegetarians and those on a kosher diet.

Superior absorption and bioavailability 

What are liposomes?

This high strength liposomal vitamin D3 and K2 liquid delivers superior absorption compared to standard vitamin D supplements. It uses nano-technology called "liposomes" - tiny phospholipid bubbles that shield and protect these key vitamins against the harsh stomach acid of the digestive system, to help ensure they get absorbed into the bloodstream.

Unlike regular vitamin D drops, our high strength vitamin D3 and K2 liposomal liquid is gentle on the stomach.

Highest quality 

Our vitamin D3 and K2 high strength liquid uses enhanced liposomal delivery and contains sunflower lecithin (an essential source of phospholipids).

NO magnesium stearate or synthetic flavours in this formula.

Backed by science

Vitamin D contributes to the normal function of the immune system and healthy inflammatory response, normal absorption/utilisation of calcium and phosphorus, normal blood calcium levels, the maintenance of normal bones, the maintenance of normal muscle function, the maintenance of normal teeth, it has a role in the process of cell division and is needed for normal growth and development of bone in children. 

Vitamin K contributes to normal blood clotting and to the maintenance of normal bones. `,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"11.20 [SPECIAL OFFERS RANGE - NO FURTHER DISCOUNTS APPLY]","RRP (£) inc VAT":24.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/LIPD3K2_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/LIPD3K2_rght.png"},FIELD18:"https://www.dropshipwebhosting.co.uk/image/data/product/additional/LIPD3K2_left.png"},{"Product Name":"Liver Clear","Product code":"SN145","Quantity ":{" type":"60 capsules"},"EAN number":"5060200681152","Pot weight (in grams)":60,"Pot type":"Flat postal friendly pot ","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`60 capsules per pot

Each capsule provides:        %NRV*
Choline - 85.8mg         -     
Biotin - 8.8μg          18%              

*NRV = Nutrient Reference Value

Also provides:
Fresh Artichoke** - 4800mg
Black Aged Garlic** - 500mg
Beetroot** - 420mg
Burdock Root** - 160mg
Parsley Leaf - 100mg
Turmeric** - 500mg
Liquorice Root** - 200mg
Cayenne Pepper** - 30mg
Fennel Seed** - 30mg
Silica - 22mg
N-Acetyl L- Cysteine - 20mg
Alpha Lipoic Acid - 10mg
Dandelion Root** - 10mg
Ginger Root** - 5mg

** = Equivalent weight from extract

INGREDIENTS: Choline Bitartrate Powder, Capsule: Hydroxypropyl Methylcellulose (HPMC), Artichoke Leaf Extract (Cynara Scolymus), Parsley Leaf Powder (Petroselinum Crispum), Stoneground Brown Rice Flour (Oryza Sativa), Beetroot Extract (Beta vulgaris), Burdock Root Extract (Arctium Lappa), Bamboo Extract (Bambusa Vulgaris), Deglycyrhized Liquorice Extract (Glycyrrhiza Glabra), N-Acetyl Cysteine Powder (vegan grade), A-Lipoic Acid Powder, Turmeric Root Extract (Curcuma Longa), Black Aged Garlic Extract (Allium Sativum), Fennel Seed Extract (Foeniculum Vulgare), Cayenne Pepper Fruit Extract (Capsicum Frutescens), Dandelion Root Extract (Taraxacum Officinale), Biotin`,Suitability:`Suitable for vegetarians and vegans
Kosher approved`,"Usage guidelines":"Take 1 capsule, 1 to 3 times per day or as required.","Basic product description (add to and adapt for unique content and better rankings)":`Liver function support:
 
The liver has many vital functions, including removing harmful waste products from the body, the storage of nutrients for timely energy release, and maintaining vitality and well-being.

This food supplement is a healthy liver support formula, with a combination of herbal extracts and powders, plus vitamins - choline, biotin, artichoke, black aged garlic, turmeric, beetroot, liquorice root, burdock root, parsley leaf, cayenne pepper, fennel seed, silica, N-Acetyl L-Cysteine, Alpha Lipoic Acid (ALA), dandelion root and ginger root.

Ideal taken as part of a full body cleanse and detox programme.

A bit more about the ingredients...

Choline:
Choline is a water-soluble vitamin. Some animals are unable to produce choline, but must consume it through their diet to remain healthy. Humans, however, make choline in the liver. Choline contributes to normal homocysteine metabolism, normal lipid metabolism and to the maintenance of normal liver function. 

Biotin:
Biotin is a water-soluble B-vitamin, also called vitamin B7 and formerly known as vitamin H or coenzyme R. It contributes to normal energy-yielding metabolism, normal functioning of the nervous system, normal macronutrient metabolism, normal psychological function, normal hair and skin and the maintenance of normal mucous membranes.`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"6.8","RRP (£) inc VAT":13.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/SN145_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/SN145_back.png"},FIELD18:""},{"Product Name":"Maca Complex Plus","Product code":"MACA90","Quantity ":{" type":"90 capsules"},"EAN number":"5060200681718","Pot weight (in grams)":75,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`90 capsules per pot

Each capsule provides:       %NRV*
Zinc - 5mg          50%

*NRV = Nutrient Reference Value

Also provides
Maca Root** - 3000mg
Ginkgo Biloba** - 100mg
Panax Ginseng - 100mg
Ginger Root** - 50mg
L-Arginine - 50mg
Damiana Leaf - 25mg
Black Pepper (Organic) - 5mg

** = Equivalent weight from extract

INGREDIENTS: Stoneground Brown Rice Flour (Oryza Sativa); Capsule Shell: Hydroxypropyl Methylcellulose (HPMC); Maca Root Extract (Lepidium meyenii); L-Arginine Hydrochloride Powder (vegan); Damiana Leaf Powder (Turnera diffusa); Zinc Citrate; Panax Ginseng Powder; Black Pepper Powder (Piper Nigrum) (ORG); Ginger Root Extract (Zingiber Officinale); Ginkgo Biloba Extract.`,Suitability:`Suitable for vegetarians and vegans
Kosher approved

`,"Usage guidelines":"Take 1 capsule, 1 to 3 times per day or as required.","Basic product description (add to and adapt for unique content and better rankings)":`Maca root, herbal and mineral combination:
 
A specialist combination maca root, herb and mineral formula, designed to support sexual health, fertility and reproduction.

This food supplement combines 3000mg of maca root with ginkgo biloba, Panax ginseng, ginger root, L-Arginine, damiana leaf, organic black pepper and zinc.

Zinc contributes to normal DNA synthesis, normal acid-base metabolism, normal carbohydrate metabolism, normal cognitive function, normal fertility and reproduction, normal macronutrient metabolism, normal metabolism of fatty acids, normal metabolism of vitamin A, normal protein synthesis, the maintenance of normal bones, the maintenance of normal hair, nails and skin, the maintenance of normal testosterone levels in the blood, the maintenance of normal vision, the normal function of the immune system, the protection of cells from oxidative stress and it has a role in the process of cell division.
`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"5.26","RRP (£) inc VAT":10.69,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/MACA90_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/MACA90_back.png"},FIELD18:""},{"Product Name":"MaxNourish (ORGANIC)","Product code":"MSFO","Quantity ":{" type":"100 capsules"},"EAN number":"5060200681169","Pot weight (in grams)":82,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`100 capsules per pot

Each proprietary blend vegetarian capsule provides:

- Organic Greens Blend:
Pre-Sprouted Activated BARLEY, WHEAT GRASS, BARLEY Grass, BARLEY Grass Juice, WHEAT GRASS Juice.

- Organic Fruit and Berry Blend:
Apple, Acai Berry, Acerola Cherry, Bilberry Fruit, Baobab Fruit Pulp, Bilberry, Blueberry, Cranberry, Lucuma Fruit.

- Organic Vegetable Blend:
Broccoli Sprout, Beet, Carrot, Cauliflower Sprout, Green Cabbage. Kale Sprout, Kale, Parsley, Spinach Leaf, Tomato.

- Other Organic Ingredients:
Alfalfa, Chlorella (Broken Cell Wall), Cordyceps Mushroom, Linseed (Flaxseed), Maitake Mushroom, Nettle, Quinoa, Reishi Mushroom, Kelp (Ascophyllum Nodosum), Shiitake Mushroom, Spirulina, Turmeric.

INGREDIENTS (dried, powdered): Capsule Shell: Hydroxypropyl Methylcellulose (HPMC)*, Pre-Sprouted Activated BARLEY Powder (Hordeum vulgare), Lucuma Fruit Powder (Pouteria lucuma), Linseed (Flaxseed) Powder (Linum usitatissimum), WHEAT GRASS Powder (Triticum aestivum), Quinoa Powder (Chenopodium quinoa), BARLEY Grass Powder (Hordeum vulgare), Acai Berry Powder (Euterpe oleracea), Baobab Pulp Powder (Adansonia digitata), Seagreens® Kelp Powder (Ascophyllum Nodosum), Spirulina Powder (Arthrospira platensis), Turmeric Powder (Curcuma longa), Apple Powder (Malus Sylvestris), Alfalfa Powder (Medicago sativa), Carrot Powder (Daucus carota), Bilberry Fruit Powder (Vaccinium myrtillus), Spinach Leaf Powder (Spinacia oleracea), BARLEY Grass Juice Powder (Hordeum vulgare), WHEAT GRASS Juice Powder (Triticum aestivum), Beetroot Powder (Beta vulgaris), Acerola Cherry Extract (Malphigia glabra), Chlorella vulgaris (Broken Cell Wall) Powder, Nettle Leaf Powder (Urtica dioica), Tomato Powder (Lycopersicum esculentum), Bilberry Extract (Vaccinium myrtillus), Blueberry Powder (Vaccinium sp.), Cranberry Powder (Vaccinium macrocarpon), Green Cabbage Powder (Brassica oleracea), Kale Powder (Brassica oleracea acephala), Parsley Powder (Carum petroselinum), Kale Sprout Powder (Brassica oleracea acephala), Broccoli Sprout Powder (Brassica oleracea italica), Reishi Mushroom Powder (Ganoderma Lucidum), Cordyceps Mushroom Powder (Cordyceps sinensis), Shiitake Mushroom Powder (Lentinula edodes), Cauliflower Sprout Powder (Brassica oleracea botrytis), Maitake Mushroom Powder (Grifola frondosa), Enzyme Blend*  (protease*, amylase*, bromelain*, cellulase*, lactase*, papain*, lipase*). 
* = Non organic.

ALLERGY ADVICE: For allergens including gluten, see ingredients in BOLD. 
This product contains GLUTEN. May contain MUSTARD.`,Suitability:`Suitable for vegetarians and vegans
Organic
Kosher approved`,"Usage guidelines":"Take 1 or 2 capsules, 1 to 3 times per day or as advised. Take up to 16 capsules per day, depending upon your requirements. ","Basic product description (add to and adapt for unique content and better rankings)":`Organic superblend in capsules:

An organic and vegan multi-nutrient blend, in easy-to-take capsules.

Quickly and easily access 35+ organic fruits, vegetables, grains, greens, berries, seeds, herbals and enzymes on a daily basis, with just this one food supplement.

Organic greens blend:
Pre-sprouted activated barley, wheat grass, barley grass, barley grass juice and wheat grass juice.

Organic fruit and berry blend:
Acai berry, Acerola cherry, apple, bilberry fruit, baobab fruit pulp, bilberry, blueberry, cranberry and lucuma fruit.

Organic vegetable blend:
Broccoli sprout, beet, carrot, cauliflower sprout, green cabbage, kale sprout, kale, parsley, spinach leaf and tomato.

Other organic ingredients:
Alfalfa, chlorella (broken cell wall), cordyceps mushroom, linseed (flaxseed), maitake mushroom, nettle, quinoa, reishi mushroom, kelp (Ascophyllum Nodosum), shiitake mushroom, spirulina and turmeric.

Enzyme blend (non organic ingredients):
Protease, amylase, bromelain, cellulase, lactase, papain and lipase.`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"8.06","RRP (£) inc VAT":16.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/MSFO_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/MSFO_back.png"},FIELD18:""},{"Product Name":"MEALtime (Chocolate Flavour) ","Product code":"0616MCF","Quantity ":{" type":"300g powder"},"EAN number":"5060200681183","Pot weight (in grams)":388,"Pot type":"Round pot (Pont 1000ml)  - white lid","Pot dimensions":"Pot base diameter = 115mm; pot height = 145mm","Label size (see Own Label FAQs page for dimensions)":"Label 1",Ingredients:`300g powder per pot

Contains 12 servings. Reference intake of an average adult (8400kJ / 2000kcal) (%RI* = Reference Intake).

Ingredients: SOY (Glycina Maxima) Protein Isolate (SOY); Fibre (Chicory Root (Cichorium intybus) Extract); Cocoa (Theobroma cacao) Powder; Flavouring; Vitamin and Mineral Blend ((Magnesium Citrate, Sodium Chloride, Vitamin C (Ascorbic Acid), Ferrous Citrate, Zinc Citrate, Vitamin E (DL-AlphaTocopheryl Acetate), Vitamin B3 (Niacin), Vitamin A (Acetate), Copper Citrate, Vitamin B12 (Cyanocobalamin), Vitamin B2 (Riboflavin), Folic Acid (Folacin), Potassium Iodide)); Sweetener: Stevia Leaf Extract (Steviol glycosides).

ALLERGY ADVICE: for allergens see ingredients in BOLD.

Vitamins and minerals per 100g:

Vitamin A - 827µg/2756iu
Vitamin E - 12.4mg/17.9iu
Vitamin C - 82.7mg
Riboflavin - 1.4mg
Niacin - 16.5mg
Folic Acid - 206.8µg
Vitamin B12 - 2.6µg
Potassium - 1312mg
Chloride - 494mg
Phosphorus - 637mg
Magnesium - 367mg
Iron - 16.4mg
Zinc - 10.7mg
Copper - 1.3mg
Iodine - 155.4µg
Sodium - 680mg

Manufactured in the United Kingdom under UK GMP and ISO 22000 standards in an Informed Sports Factory.`,Suitability:"Suitable for vegetarians and vegans","Usage guidelines":"For best results add 1 scoop OR 3 heaped teaspoons (25g) into a glass. Add water, fruit juice, soya milk or other liquid of your choice for a delicious high protein shake. Be adventurous with this powder - add it to yoghurt, mix with berries etc.","Basic product description (add to and adapt for unique content and better rankings)":`A vegan chocolate flavoured shake:

Mix this delicious chocolate flavoured powder blend into a high-protein, high-fibre smoothie using a liquid of your choice and you will be accessing a range of nutrients quickly and easily. 

Ideal used as a daily shake and/or healthy snack in combination with a balanced diet, this delicious blend contains:

- vitamins and minerals (vitamin A, vitamin B12, vitamin C, vitamin E, riboflavin, niacin, folic acid, potassium, chloride, phosphorus, magnesium, iron, zinc, copper, iodine and sodium)
- dietary fibre from chicory root extract
- and high quality plant protein from non-GM soy protein isolate.

Vitamin A contributes to normal iron metabolism, the maintenance of normal mucous membranes, the maintenance of normal skin, the maintenance of normal vision, the normal function of the immune system and has a role in the process of cell specialisation.

Vitamin E contributes to the protection of cells from oxidative stress.

Vitamin C contributes to maintaining the normal function of the immune system. It also contributes to normal collagen formation for the normal function of blood vessels, bones, cartilage, gums, skin and teeth, normal energy-yielding metabolism, normal functioning of the nervous system, normal psychological function, protection of cells from oxidative stress, the reduction of tiredness and fatigue, the regeneration of the reduced form of vitamin E and increases iron absorption.

Riboflavin contributes to normal energy-yielding metabolism, normal functioning of the nervous system, the maintenance of normal mucous membranes, the maintenance of normal red blood cells, the maintenance of normal skin, the maintenance of normal vision, the normal metabolism of iron, the protection of cells from oxidative stress and the reduction of tiredness and fatigue.

Niacin contributes to normal psychological function, normal energy-yielding metabolism, normal functioning of the nervous system, the maintenance of normal mucous membranes, the maintenance of normal skin and the reduction of tiredness and fatigue.

Supplemental folic acid intake increases maternal folate status. Low maternal folate status is a risk factor in the development of neural tube defects in the developing foetus. The target population is women of child-bearing age and the beneficial effect is obtained with a supplemental folic acid daily intake of 400 μg for at least one month before and up to three months after conception.

Vitamin B12 contributes to normal energy-yielding metabolism, normal functioning of the nervous system, normal homocysteine metabolism, normal psychological function, normal red blood cell formation, normal function of the immune system, the reduction of tiredness and fatigue and it has a role in the process of cell division.

Potassium contributes to normal functioning of the nervous system, normal muscle function and to the maintenance of normal blood pressure.

Chloride contributes to contributes to normal digestion by production of hydrochloric acid in the stomach.

Phosphorus contributes to normal energy-yielding metabolism, normal function of cell membranes, the maintenance of normal bones and the maintenance of normal teeth.

Magnesium contributes to a reduction of tiredness and fatigue, electrolyte balance, normal energy-yielding metabolism, normal functioning of the nervous system, normal muscle function, normal protein synthesis, normal psychological function, the maintenance of normal bones and teeth, and it has a role in the process of cell division.

Iron contributes to normal cognitive function, normal energy-yielding metabolism, normal formation of red blood cells and haemoglobin, normal oxygen transport in the body, normal function of the immune system, the reduction of tiredness and fatigue, the process of cell division and to the normal cognitive development of children.

Zinc contributes to normal DNA synthesis, normal acid-base metabolism, normal carbohydrate metabolism, normal cognitive function, normal fertility and reproduction, normal macronutrient metabolism, normal metabolism of fatty acids, normal metabolism of vitamin A, normal protein synthesis, the maintenance of normal bones, the maintenance of normal hair, nails and skin, the maintenance of normal testosterone levels in the blood, the maintenance of normal vision, the normal function of the immune system, the protection of cells from oxidative stress and it has a role in the process of cell division.

Copper contributes to the maintenance of normal connective tissues, normal hair pigmentation, normal skin pigmentation, protection of cells from oxidative stress, normal function of the immune system, normal functioning of the nervous system, normal energy-yielding metabolism and normal iron transport in the body.

Iodine contributes to normal cognitive function, normal energy-yielding metabolism, normal functioning of the nervous system, the maintenance of normal skin, the normal production of thyroid hormones and normal thyroid function and the normal growth of children.

Protein contributes to a growth in muscle mass, the maintenance of muscle mass and the maintenance of normal bones.

NON-GM soy protein isolate
No artificial sweeteners
High in protein
Low in fat
High in fibre
Suitable for vegetarians and vegans`,"Nutritional information":`Nutritional information per 100g

Energy - 1551kJ / 370kcal
Fat - 3.2g
of which saturates - 0.5g
Carbohydrate - 9.1g
of which sugars - 0.8g
Fibre - 9.9g
Protein - 71.3g
Salt - 1.77g`,"Wholesale price before VAT and discounts (£)":"7.98","RRP (£) inc VAT":13.3,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/0616MCF_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/0616MCF_rght.png"},FIELD18:"https://www.dropshipwebhosting.co.uk/image/data/product/additional/0616MCF_left.png"},{"Product Name":"MEALtime (Vanilla Flavour)","Product code":"SN049","Quantity ":{" type":"300g powder"},"EAN number":"5060200681190","Pot weight (in grams)":388,"Pot type":"Round pot (Pont 1000ml)  - white lid","Pot dimensions":"Pot base diameter = 115mm; pot height = 145mm","Label size (see Own Label FAQs page for dimensions)":"Label 1",Ingredients:`300g powder per pot

Contains 12 servings. Reference intake of an average adult (8400kJ / 2000kcal) (%RI* = Reference Intake).

Ingredients: SOY (Glycina Maxima) Protein Isolate (SOY); Fibre (Chicory Root (Cichorium intybus) Extract); Natural Flavour; Maltodextrin; Vitamin and Mineral Blend: ((Potassium Chloride, Magnesium Citrate, Vitamin C (Ascorbic Acid), Ferrous Citrate, Zinc Citrate, Copper Citrate, Vitamin E (DL-Alpha-Tocopheryl Acetate), Vitamin B3 (Niacin), Vitamin A (Acetate), Vitamin B12 (Cyanocobalamin), Vitamin B2 (Riboflavin), Vitamin B6 (Pyridoxine Hydrochloride), Vitamin B1 (Thiamine), Folic Acid (Folacin), Potassium Iodide)); Sweetener: Stevia Leaf Extract (Steviol glycosides).

ALLERGY ADVICE: for allergens see ingredients in BOLD.

Vitamins and minerals per 100g:

Vitamin A - 800µg/2664iu
Vitamin E - 12mg/17.9iu
Vitamin C - 80mg
Thiamine - 1.1mg
Riboflavin - 1.4mg
Niacin - 16mg
Vitamin B6 - 1.4mg
Folic acid - 200µg
Vitamin B12 - 2.5µg
Potassium - 1205mg
Chloride - 542mg
Phosphorus - 615mg
Magnesium - 378mg
Iron - 14mg
Zinc - 10mg
Copper - 1.3mg
Iodine - 150µg

Manufactured in the United Kingdom under UK GMP and ISO 22000 standards in an Informed Sports Factory.`,Suitability:"Suitable for vegetarians and vegans","Usage guidelines":"For best results add 1 scoop OR 3 heaped teaspoons (25g) into a glass. Add water, fruit juice, soya milk or other liquid of your choice for a delicious high protein shake. Be adventurous with this powder - add it to yoghurt, mix with berries etc.","Basic product description (add to and adapt for unique content and better rankings)":`A vegan vanilla flavoured shake:

Mix this delicious vanilla flavoured powder blend into a high-protein, high-fibre smoothie using a liquid of your choice and you will be accessing a range of nutrients quickly and easily. 

Ideal used as a daily shake and/or healthy snack in combination with a balanced diet, this delicious blend contains:

- vitamins and minerals (vitamin A, vitamin B12, vitamin C, vitamin E, riboflavin, niacin, folic acid, potassium, chloride, phosphorus, magnesium, iron, zinc, copper, iodine and sodium)
- dietary fibre from chicory root extract
- and high quality plant protein from non-GM soy protein isolate.

Protein contributes to a growth in muscle mass, the maintenance of muscle mass and the maintenance of normal bones. 

Vitamin A contributes to normal iron metabolism, the maintenance of normal mucous membranes, the maintenance of normal skin, the maintenance of normal vision, the normal function of the immune system and has a role in the process of cell specialisation. 

Vitamin B6 contributes to normal cysteine synthesis, normal energy-yielding metabolism, normal functioning of the nervous system, normal homocysteine metabolism, normal protein and glycogen metabolism, normal psychological function, normal red blood cell formation, normal function of the immune system, the reduction of tiredness and fatigue and the regulation of hormonal activity. 

Vitamin B12 contributes to normal energy-yielding metabolism, normal functioning of the nervous system, normal homocysteine metabolism, normal psychological function, normal red blood cell formation, normal function of the immune system, the reduction of tiredness and fatigue and it has a role in the process of cell division. 

Vitamin C contributes to maintaining the normal function of the immune system. It also contributes to normal collagen formation for the normal function of blood vessels, bones, cartilage, gums, skin and teeth, normal energy-yielding metabolism, normal functioning of the nervous system, normal psychological function, protection of cells from oxidative stress, the reduction of tiredness and fatigue, the regeneration of the reduced form of vitamin E and increases iron absorption. 

Vitamin E contributes to the protection of cells from oxidative stress. 

Thiamine contributes to normal energy-yielding metabolism, normal functioning of the nervous system, normal psychological function and the normal function of the heart. 

Riboflavin contributes to normal energy-yielding metabolism, normal functioning of the nervous system, the maintenance of normal mucous membranes, the maintenance of normal red blood cells, the maintenance of normal skin, the maintenance of normal vision, the normal metabolism of iron, the protection of cells from oxidative stress and the reduction of tiredness and fatigue. 

Niacin contributes to normal psychological function, normal energy-yielding metabolism, normal functioning of the nervous system, the maintenance of normal mucous membranes, the maintenance of normal skin and the reduction of tiredness and fatigue. 

Supplemental folic acid intake increases maternal folate status. Low maternal folate status is a risk factor in the development of neural tube defects in the developing foetus. The target population is women of child-bearing age and the beneficial effect is obtained with a supplemental folic acid daily intake of 400 μg for at least one month before and up to three months after conception. 

Potassium contributes to the normal functioning of the nervous system, normal muscle function and the maintenance of normal blood pressure. 

Chloride contributes to normal digestion by production of hydrochloric acid in the stomach. 

Phosphorus contributes to normal energy-yielding metabolism, normal function of cell membranes, the maintenance of normal bones and the maintenance of normal teeth. 

Magnesium contributes to a reduction of tiredness and fatigue, electrolyte balance, normal energy-yielding metabolism, normal functioning of the nervous system, normal muscle function, normal protein synthesis, normal psychological function, the maintenance of normal bones and teeth, and it has a role in the process of cell division. 

Iron contributes to normal cognitive function, normal energy-yielding metabolism, normal formation of red blood cells and haemoglobin, normal oxygen transport in the body, normal function of the immune system, the reduction of tiredness and fatigue, the process of cell division and to the normal cognitive development of children. 

Zinc contributes to normal DNA synthesis, normal acid-base metabolism, normal carbohydrate metabolism, normal cognitive function, normal fertility and reproduction, normal macronutrient metabolism, normal metabolism of fatty acids, normal metabolism of vitamin A, normal protein synthesis, the maintenance of normal bones, the maintenance of normal hair, nails and skin, the maintenance of normal testosterone levels in the blood, the maintenance of normal vision, the normal function of the immune system, the protection of cells from oxidative stress and it has a role in the process of cell division. 

Copper contributes to the maintenance of normal connective tissues, normal hair pigmentation, normal skin pigmentation, protection of cells from oxidative stress, normal function of the immune system, normal functioning of the nervous system, normal energy-yielding metabolism and normal iron transport in the body. 

Iodine contributes to normal cognitive function, normal energy-yielding metabolism, normal functioning of the nervous system, the maintenance of normal skin, the normal production of thyroid hormones and normal thyroid function and the normal growth of children. 

NON-GM soy protein isolate
No artificial sweeteners
High in protein
Low in fat
High in fibre
Suitable for vegetarians and vegans`,"Nutritional information":`Nutritional information per 100g

Energy - 1462kJ / 349kcal
Fat - 2.5g
of which saturates - 0.0g
Carbohydrate - 4.5g
of which sugars - 0.8g
Fibre - 10.3g
Protein - 72.2g
Salt – 1.8g`,"Wholesale price before VAT and discounts (£)":"7.98","RRP (£) inc VAT":13.3,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/SN049_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/SN049_rght.png"},FIELD18:"https://www.dropshipwebhosting.co.uk/image/data/product/additional/SN049_left.png"},{"Product Name":"MENOstage","Product code":"SN015","Quantity ":{" type":"60 capsules"},"EAN number":"5060200681206","Pot weight (in grams)":58,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`60 capsules per pot

Each capsule provides:        %NRV*
Vitamin B6 - 5mg          357%
Zinc - 2.5mg            25%

*NRV = Nutrient Reference Value

Also provides:     
Red Clover** - 800mg
Wild Yam** - 800mg
Bamboo** (providing 15mg silica) - 200mg
Sage Leaf** - 200mg
Schizandra Berry - 100mg
Hops** - 80mg
Alfalfa - 20mg
Siberian Ginseng** - 20mg
Kelp** - 20mg
SOYA Isoflavones** - 20mg

** = Equivalent weight from extract

INGREDIENTS: Brown Rice Flour (Oryza Sativa), Schizandra Chinesis Berries Powder, Capsule Shell: Hydroxypropyl Methylcellulose (HPMC), Wild Yam Extract (Dioscorea), Red Clover Extract (Trifolium pratense), Alfalfa Powder (Meticago sativa), Bamboo Extract (Bambusa vulgaris), Sage Leaf Extract (Salvia officinalis), SOYA Isoflavones (40% isoflavones), Hops Extract (Humulus lupulus), Zinc Citrate, Vitamin B6 (Pyridoxine hydrochloride), Kelp Extract (Ascophyllum nodosum), Siberian Ginseng Extract (Eleutherococcus senticosus).

ALLERGY ADVICE: for allergens, see ingredients in BOLD.`,Suitability:`Suitable for vegetarians and vegans
Kosher approved`,"Usage guidelines":`Take 1 capsule, 2 to 3 times per day or as advised, preferably with food. 

WARNING: Long-term intake of amounts greater than 10mg of vitamin B6 daily may lead to mild tingling and numbness.`,"Basic product description (add to and adapt for unique content and better rankings)":`Herbal food supplement for women:
 
A gentle daily food supplement, specifically formulated with women in mind.

It contains a specially formulated blend of herbal ingredients and other key nutrients to support women through difficult monthly cycles, as well as during perimenopause and the menopause.

Isoflavones are a class of naturally-occurring organic plant compounds found in soybeans, chickpeas and other legumes. They are a sub-category of phytochemicals and phyto-oestrogens.

Vitamin B6 contributes to the regulation of hormonal activity, as well as normal cysteine synthesis, normal energy-yielding metabolism, normal functioning of the nervous system, normal homocysteine metabolism, normal protein and glycogen metabolism, normal psychological function, normal red blood cell formation, normal function of the immune system and the reduction of tiredness and fatigue.

Zinc contributes to normal fertility and reproduction, as well as the maintenance of normal bones, hair, nails, skin, vision, immune system and normal cognitive function.`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"6.15","RRP (£) inc VAT":12.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/SN015_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/SN015_back.png"},FIELD18:""},{"Product Name":"Multi-Flora ProBio","Product code":"PB30","Quantity ":{" type":"30 capsules"},"EAN number":"5060200681213","Pot weight (in grams)":32,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`30 capsules per pot

Each proprietary blend capsule provides:
- Lactobacillus rhamnosus
- Lactobacillus casei
- Lactobacillus acidophilus
- Bifidobacterium infantis
- Streptococcus thermophilus
- Bifidobacterium breve
- Bifidobacterium longum
- Lactobacillus bulgaricus

4 billion viable organisms per capsule.

Ingredients: Capsule Shell: Hydroxypropyl Methylcellulose (HMPC); Brown Rice Flour (Oryza Sativa); Bio-Live Bacteria Blend: Lactobacillus rhamnosus, Lactobacillus casei, Lactobacillus acidophillus, Bifidobacterium infantis, Streptococcus thermophilus, Bifdobacterium breve, Bifidobacterium longum, Lactobacillus bulgaricus.`,Suitability:`Suitable for vegetarians and vegans
Kosher approved`,"Usage guidelines":`Take 1 capsule, 1 to 3 times per day before meals or as advised. 

If this live bacteria biotic is taken alone (as opposed to in combination with other digestive health supplements), start off with a higher intake of 3 - 4 capsules, split up throughout the day with food for 2 - 4 weeks. Thereafter, intake to be reduced to 1 capsule, 1 to 2 times per day.
 
Best results are achieved when: it is combined with other digestive health supplements and intestinal products and is taken continuously for 2 - 3 months, together with improved eating habits.

Does not require refrigeration.

NOTE: Included in each pot is a small food grade approved sachet to ensure the product remains unaffected by moisture after it is opened for use. As stated on the sachet, this is not to be eaten.`,"Basic product description (add to and adapt for unique content and better rankings)":`A vegan, multi-strain live culture combination (4 billion CFU strength):
 
A combination of 8 different live cultures, providing 4 billion viable organisms per capsule: 

Lactobacillus rhamnosus, Lactobacillus casei, Lactobacillus acidophilus, Bifidobacterium infantis, Streptococcus thermophilus, Bifidobacterium breve, Bifidobacterium longum and Lactobacillus bulgaricus.

With no added sugars, artificial flavourings or colourings, this vegan food supplement provides an alternative to sugary yoghurts and yoghurt drinks containing live cultures.

Contains human compatible bacteria strains which are bile and acid tolerant with high adherence ability.

No need to refrigerate.`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"4.76","RRP (£) inc VAT":10.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/PB30_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/PB30_back.png"},FIELD18:""},{"Product Name":"Multi-Mushroom Organic Complex","Product code":"MMB90","Quantity ":{" type":"90 capsules"},"EAN number":"5060200681442","Pot weight (in grams)":77,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`90 capsules per pot

Each capsules provides:                 %NRV*
Vitamin C (from Organic Acerola Fruit (Malphigia glabra)) - 12mg      15%

*NRV = Nutrient Reference Value

Also provides:
Organic Shiitake Mushroom (Lentinula edodes) Fruiting Body - 130mg
Organic Chaga Mushroom (Inonotus obliquus) Fruiting Body - 80mg
Organic Maitake Mushroom (Grifola frondosa) Fruiting Body - 80mg
Organic Acerola Fruit (Malphigia glabra) - 71mg
Organic Reishi Mushroom (Ganoderma lucidum) Fruiting Body - 65mg
Organic Astragalus Root (Astragalus membranaceus) Fruiting Body - 20mg
Organic Lion's Mane Mushroom (Hericium erinaceus) Fruiting Body - 20mg
Organic Black Pepper (Piper nigrum) - 5mg

INGREDIENTS: Organic Shiitake Mushroom Powder (Lentinula edodes), Capsule Shell: Hydroxypropyl Methylcellulose (HPMC), Organic Chaga Mushroom Powder (Inonotus obliquus), Organic Maitake Mushroom Powder (Grifola frondosa), Organic Acerola Fruit Powder (Malphigia glabra) (17% Vitamin C), Organic Reishi Mushroom Powder (Ganoderma lucidum), Organic Astragalus Root Powder (Astragalus membranaceus), Organic Lion's Mane Mushroom Powder (Hericium erinaceus), Organic Black Pepper Powder (Piper nigrum).`,Suitability:`Suitable for vegetarians and vegans
Organic
Kosher approved`,"Usage guidelines":"Take 1 capsule, 1 to 3 times per day or as required.","Basic product description (add to and adapt for unique content and better rankings)":`Organic mushroom and herbal complex:
 
An organic mushroom immunity blend with Maitake, Reishi, Shiitake, Lion's Mane, Chaga PLUS Astragalus root, Acerola fruit and black pepper - all in one convenient capsule, providing important nutrients (such as vitamin C and vegan vitamin D).

As well as its primary immunity properties (backed by science), this special complex supports everything from energy levels, to protection of cells from oxidative stress.

The ingredients used in this food supplement have been certified organic by the Soil Association, meaning no toxic pesticides or fertilisers have been used resulting in a "clean" product.

Vitamin C contributes to maintaining the normal function of the immune system. It also contributes to normal collagen formation for the normal function of blood vessels, bones, cartilage, gums, skin and teeth, normal energy-yielding metabolism, normal functioning of the nervous system, normal psychological function, protection of cells from oxidative stress, the reduction of tiredness and fatigue, the regeneration of the reduced form of vitamin E and increases iron absorption.`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"8.96","RRP (£) inc VAT":17.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/MMB90_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/MMB90_back.png"},FIELD18:""},{"Product Name":"Nat-Lax TNT","Product code":"070L-0","Quantity ":{" type":"90 capsules"},"EAN number":"5060200681862","Pot weight (in grams)":97,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`90 capsules per pot

Each proprietary blend capsule provides:
- Rhubarb
- Glucomannan
- Cayenne Pepper
- Sugar Beet Fibre (45mg)
- Dandelion Root
- Aloe Vera Leaf
- Ginger Root
- Nettle Leaf
- Barberry Bark
- Black Garlic

Also provides: Dietary Fibre - 172mg
Of which
Capsule Shell - 120mg
Sugar Beet Fibre - 45mg
Glucomannan - 7mg

INGREDIENTS: Rhubarb Root Powder (Rheum Palmatum), Glucomannan Powder (Amorphophallus Konjac), Cayenne Fruit Pepper Powder (Capsicum Annuum), Rhubarb Root Extract (Rheum Palmatum), Sugar Beet Fibre (Beta Vulgaris), Stoneground Brown Rice Flour (Gluten Free) (Oryza Sativa), Dandelion Root Extract (Taraxacum Officinale), Aloe Vera 200x Powder (Aloe Barbadensis Miller), Ginger Root Extract (Zingiber Officinale), Nettle Leaf Extract (Urtica diocia), Barberry Bark Extract (Berberis Vulgaris), Black Garlic Extract (Allium Sativum).`,Suitability:`Suitable for vegetarians and vegans
Kosher approved`,"Usage guidelines":"Take 1 or 2 capsules, 1 to 3 times per day or as advised.","Basic product description (add to and adapt for unique content and better rankings)":`Herbal colon blend:
 
A combination of herbal ingredients designed to support an increase in faecal bulk, including sugar beet fibre, glucomannan, rhubarb, cayenne pepper, dandelion root, aloe vera leaf, ginger root, nettle leaf, black garlic and barberry bark.

A favourite with colonic hydrotherapy clinics.`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"6","RRP (£) inc VAT":13.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/070L-0_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/070L-0_back.png"},FIELD18:""},{"Product Name":"Nattokinase Power Complex","Product code":"NATT60","Quantity ":{" type":"60 capsules"},"EAN number":"5060200681862","Pot weight (in grams)":58,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`60 capsules per pot

Each capsule provides:                   %NRV*
Nattokinase from FERMENTED SOYBEAN EXTRACT (Contains SOY) - 100mg   -
- Providing 2000 FUs 
Black Seed** - 250mg              -
Carrageen Sea Moss** - 250mg            -
Green Tea** - 150mg               -
Dandelion Root** - 50mg              -
N-Acetyl Cysteine - 40mg             -
Coriander Leaf - 30mg              -
Fennel Seed** - 30mg              -
Vitamin D - 5.5µg (220iu)             110%
Selenium - 55μg                100%


*NRV = Nutrient Reference Value
- = NRV not established | 
** = Equivalent weight from extract

Ingredients: Nattokinase (SOY), Capsule: Hydroxypropyl Methylcellulose (HPMC), Black Seed Extract (Nigella Sativa), Carrageen Sea Moss Extract (Chondrus Crispus), N-Acetyl Cysteine Powder, Stoneground Brown Rice Flour (Gluten Free) (Oryza Sativa), Coriander Leaf Powder (Cilantro), Dandelion Root Extract (Taraxacum Officinale), Selenomethionine (as Calcium Phosphate), Green Tea Extract (Camellia Sinensis), Fennel Seed Extract (Foeniculum Vulgare), Vitamin D3 (Vegan) (as Cholecalciferol).

ALLERGY ADVICE: for allergens, see ingredients in BOLD.`,Suitability:`Suitable for vegetarians and vegans
Kosher approved`,"Usage guidelines":`Take 1 capsule per day, or as advised.

WARNING: Do not take this product while using blood pressure or blood thinning medication, or if you are pregnant or nursing. Persons taking medication should only consume this product under medical supervision.`,"Basic product description (add to and adapt for unique content and better rankings)":`A special nattokinase combination formula:
 
A powerful nattokinase (100mg and 2000 Fibrinolytic Units) complex, with added botanicals (​black seed, carrageen sea moss, green tea, dandelion root, N-Acetyl Cysteine (NAC), coriander leaf, fennel seed, vitamin D and selenium).

The nattokinase is from fermented natto food which has many health benefits.

It is designed to offer support in a world in which it has never been more important to take care of your health and support your immune system on a daily basis.

Selenium contributes to the protection of cells from oxidative stress, the normal function of the immune system, normal thyroid function and the maintenance of normal hair and nails. 

Vitamin D contributes to the normal function of the immune system and healthy inflammatory response, normal absorption/utilisation of calcium and phosphorus, normal blood calcium levels, the maintenance of normal bones, the maintenance of normal muscle function, the maintenance of normal teeth, it has a role in the process of cell division and is needed for normal growth and development of bone in children.`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"7.50 [SPECIAL OFFERS RANGE - NO FURTHER DISCOUNTS APPLY]","RRP (£) inc VAT":17.98,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/NATT60_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/NATT60_back.png"},FIELD18:""},{"Product Name":"NaturaC","Product code":"SS360","Quantity ":{" type":"60 capsules"},"EAN number":"5060200681237","Pot weight (in grams)":72,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`60 capsules per pot

Each capsule provides:       %NRV*
Vitamin C - 125mg        156%

*NRV = Nutrient Reference Value

Also provides:
Acerola Cherry** - 500mg
Blackberry** - 108mg
Rosehip** - 108mg
Parsley Leaf - 50mg
Elderberry** - 42mg

** = Equivalent weight from extract

INGREDIENTS: Acerola Cherry Extract ((Malphigia glabra) (25% Vitamin C)), Capsule Shell: Hydroxypropyl Methylcellulose (HPMC), Stoneground Brown Rice Flour (Oryza Sativa), Parsley Leaf Powder (Petroselinum Crispum), Blackberry Extract (Rubus Fruticosus L.), Elderberry Extract (Sambucus Nigra L.), Rosehip Extract (Rosa Canina).`,Suitability:`Suitable for vegetarians and vegans
Kosher approved`,"Usage guidelines":"Take 1 capsule, 1 to 3 times per day or as required.","Basic product description (add to and adapt for unique content and better rankings)":`A food form vitamin C supplement from fruits and herbs:
 
This gentle, non-acidic vitamin C supplement is derived from fruits and herbs: Acerola cherry, rosehip, blackcurrant, parsley leaf and elderberry. 

These food form ingredients are more readily absorbed and utilised by the body than synthetic vitamin C (ascorbic acid). 

Immunity
Vitamin C contributes to maintain the normal function of the immune system. 

It also contributes to normal collagen formation for the normal function of blood vessels, bones, cartilage, gums, skin and teeth. It contributes to normal energy-yielding metabolism, normal functioning of the nervous system, normal psychological function, protection of cells from oxidative stress, the reduction of tiredness and fatigue, the regeneration of the reduced form of vitamin E and increases iron absorption.`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"6.15","RRP (£) inc VAT":11.59,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/SS360_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/SS360_back.png"},FIELD18:""},{"Product Name":"Omega 3-6-9 Oils","Product code":"SNC60","Quantity ":{" type":"60 gelatin capsules"},"EAN number":"5060200681244","Pot weight (in grams)":108,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`60 gelatin capsules per pot

Each 1000mg capsule provides:    %NRV*
Vitamin E - 6.7mg α-TE (10iu)    56%

*NRV = Nutrient Reference Value

FISH Oil - 400mg
Organic Flaxseed Oil - 300mg
Sunflower Seed Oil - 290mg

Providing:

Omega 3 - 250mg
Eicosapentaenoic Acid (EPA) - 60mg  
Docosahexaenoic Acid (DHA) - 35mg
Alpha-Linolenic Acid (ALA) - 135mg

Omega 6 - 225mg
Linoleic Acid (LA) - 165mg

Omega 9 - 150mg
Oleic Acid (OA) - 100mg

Ingredients: FISH (Piscis) Oil Concentrate; Organic Cold Pressed Flax Seed (Linum usitatissimum) Oil; Sunflower Seed (Helianthus annuus) Oil; Gelatin Capsule; Glycerol; Water; Vitamin E: D-Alpha Tocopherol. 

ALLERGY ADVICE: for allergens, see ingredients in BOLD.

People with epilepsy should consult their doctor before taking this food supplement or changing their diet.`,Suitability:"NOT suitable for vegetarians and vegans","Usage guidelines":"Take 1 capsule, 1 to 3 times per day. Take with meals or as advised. ","Basic product description (add to and adapt for unique content and better rankings)":`A balanced blend of omega oils:
 
This omega oil food supplement provides an all-in-one blend of omega 3, 6 and 9 oils in balanced proportions, along with vitamin E - ideal for optimum absorption and use by the body.

In easy-to-swallow capsules, these oils are derived from sunflower seed oil, flaxseed oil and fish oil - the best source.

These Omega oil capsules are a source of Eicosapentaenoic Acid (EPA), Docosahexaenoic Acid (DHA), Alpha-Linolenic Acid (ALA), Linoleic Acid (LA), Oleic Acid (OA) and vitamin E.
 
EPA and DHA contribute to the normal function of the heart (with a daily intake of 250mg).

DHA and EPA contribute to the maintenance of normal blood pressure (with a daily intake of 3g of EPA and DHA)*.

DHA contributes to the maintenance of normal blood triglyceride levels (with a daily intake of 2g of DHA and when taken in combination with EPA)*.

DHA contributes to maintenance of normal brain function (with a daily intake of 250mg of DHA).

DHA contributes to maintenance of normal vision (with a daily intake of 250mg of DHA).

Maternal intake of DHA contributes to the normal brain and eye development of the foetus and breastfed infants (a daily intake of at least 200mg). 

ALA contributes to the maintenance of normal blood cholesterol levels (with a daily intake of 2g).

LA contributes to the maintenance of normal blood cholesterol levels (with a daily intake of 10g).

Replacing saturated fats in the diet with unsaturated fats contributes to the maintenance of normal blood cholesterol levels. OA is an unsaturated fat.

Vitamin E contributes to the protection of cells from oxidative stress.

Essential fatty acids are needed for normal growth and development of children (this beneficial effect is obtained with a daily intake of 2 g of ALA and a daily intake of 10g of LA).

*Users should not exceed a supplemental daily intake of 5g of EPA and DHA combined.`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"4.1","RRP (£) inc VAT":7.1,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/SNC60_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/SNC60_back.png"},FIELD18:""},{"Product Name":"Oxy-Klenz","Product code":"SN100","Quantity ":{" type":"100 capsules"},"EAN number":"5060200681374","Pot weight (in grams)":112,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`100 capsules per pot

A proprietary blend. Each serving (2 capsules) provides:    %NRV*
Magnesium - 498mg              132%
Sugar Beet Fibre - 110mg            -
Vitamin C - 50mg              62%

*NRV = Nutrient Reference Value

Also provides:
Citrus Bioflavonoids
Apple Cider Vinegar 
Dietary Fibre 364mg (21.5%)
Of which: Capsule Shell - 240mg, Sugar Beet Fibre - 110mg, Fructoligosaccharides - 14mg

INGREDIENTS: Magnesium Oxide, Magnesium Hydroxide, Capsule Shell: Hydroxypropyl Methylcellulose (HPMC), Magnesium Sulphate Heptahydrate, Magnesium Citrate, Sugar Beet Fibre Powder (Beta Vulgaris), Brown Rice Flour (Oryza Sativa), Vitamin C (as Ascorbic Acid), Fructo-oligosaccharides Powder, Citric Acid, Citrus Bioflavonoids Complex, Apple Cider Vinegar Powder (Malus Sylvestris).

Warning: 450mg of magnesium may cause mild stomach upset in sensitive individuals.`,Suitability:`Suitable for vegetarians and vegans
Kosher approved`,"Usage guidelines":"Take 2 capsules (1 serving) on an empty stomach, 1 to 4 times per day. Follow with a glass of grapefruit juice, orange juice or freshly-squeezed lemon juice in water (or just water). Adjust intake to suit your requirements or as advised. Follow with a glass of grapefruit juice, orange juice or freshly-squeezed lemon juice in water (or just water).","Basic product description (add to and adapt for unique content and better rankings)":`A magnesium based bowel formula, with sugar beet fibre which contributes to an increase in faecal bulk:

This food supplement contains: magnesium sulphate, magnesium citrate, magnesium oxide, magnesium hydroxide, sugar beet fibre, ascorbic acid (Vitamin C), citric acid, citrus bioflavonoids, apple cider vinegar powder and fructo-oligosaccharides (FOS).

Sugar beet fibre (a source of both soluble and insoluble dietary fibre) has been included in this formulation, because it contributes to an increase in faecal bulk. 

Magnesium contributes to a reduction of tiredness and fatigue, electrolyte balance, normal energy-yielding metabolism, normal functioning of the nervous system, normal muscle function, normal protein synthesis, normal psychological function, the maintenance of normal bones and teeth, and it has a role in the process of cell division. 

Vitamin C contributes to maintaining the normal function of the immune system. It also contributes to normal collagen formation for the normal function of blood vessels, bones, cartilage, gums, skin and teeth, normal energy-yielding metabolism, normal functioning of the nervous system, normal psychological function, protection of cells from oxidative stress, the reduction of tiredness and fatigue, the regeneration of the reduced form of vitamin E and increases iron absorption. 

This bowel hydrating formula is ideal used as part of a cleanse and detox programme.`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"10.34","RRP (£) inc VAT":18.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/SN100_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/SN100_back.png"},FIELD18:""},{"Product Name":"P-Cleanse","Product code":"SN076","Quantity ":{" type":"90 capsules"},"EAN number":"5060200681251","Pot weight (in grams)":104,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`90 capsules per pot

Each capsule provides:
Pumpkin Seed* - 200mg
Chicory Root - 120mg
Black Garlic* - 100mg
Cayenne Pepper* - 100mg
Ceylon Cinnamon Bark* - 100mg
Olive Leaf* (Providing : 1.00mg of Oleuropeins) - 133mg
Clove Bud - 80mg
Grapefruit Seed* - 75mg
Fenugreek Seed* - 50mg
Aniseed Powder - 25mg 
Oregano Leaf* - 25mg
Shiitake Mushroom Fruiting Body - 25mg
Konjac Powder - 20mg
Lapacho Bark (Pau D'Arco) - 15mg
Thyme Leaf - 10mg

* = Equivalent weight from extract

INGREDIENTS: Chicory Root (Cichorium Intybus), Capsule Shell: Hydroxypropyl Methylcellulose (HPMC), Clove Bud Powder (Syzygium Aromaticum), Stoneground Brown Rice Flour (Gluten Free) (Oryza Sativa), Shiitake Mushroom Fruiting Body Powder (Lentinula edodes), Aniseed Powder (Pimpinella anisum l.), Konjac Powder (Amorphophallus Konjac), Pumpkin Seed Extract (Curcubita Maxima), Lapacho Inner Bark Powder, Grapefruit Seed Extract (Citrus Paradisi), Fenugreek Seed Extract (Trigonella Foenum-Graecum), Cayenne Pepper Fruit Extract (Capsicum Annuum), Thyme Leaf Powder (Thymus Vulgaris), Bamboo Silica Extract (Bambusa Vulgaris), Olive Leaf Extract (Olea Europaea), Oregano Leaf Extract (Origanum Vulgare), Ceylon Cinnamon Bark Extract (Cinnamomum Zeylanicum), Black Garlic Extract (Allium Sativum).`,Suitability:`Suitable for vegetarians and vegans
Kosher approved
`,"Usage guidelines":"Take 1 or 2 capsules, 1 to 3 times per day or as advised.","Basic product description (add to and adapt for unique content and better rankings)":`Herbal gastrointestinal care:

An inner purity blend of active herbal ingredients for gastrointestinal support, including pumpkin seed, clove bud, konjac, lapacho bark (Pau D'Arco), olive leaf, shiitake mushroom and more.

Popular with naturopaths, colon hydrotherapists and herbalists for use during detox and cleansing programmes.`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"6.3","RRP (£) inc VAT":13.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/SN076_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/SN076_back.png"},FIELD18:""},{"Product Name":"PeaNourish","Product code":"PP500","Quantity ":{" type":"500g powder"},"EAN number":"5060200681268","Pot weight (in grams)":608,"Pot type":"Round pot (1500ml round barrel type (white))","Pot dimensions":"Pot base diameter = 123mm; pot height = 170mm","Label size (see Own Label FAQs page for dimensions)":"Label 1",Ingredients:`500g powder per pot

NOTE: Contains 20 servings. Reference intake of an average adult (8400kJ / 2000kcal) (%RI* = Reference Intake).

Ingredients: Pea Protein (Pisum sativum) Isolate, Fibre (Chicory Root (Cichorium intybus) Extract), Green Tea Leaf (Camellia Sinensis) Extract, Dandelion Root (Taraxacum officinale) Powder, Spirulina Powder (Arthrospira platensis), Acai Berry (Euterpe Oleracae Martius) Extract, Stabiliser (Xanthan Gum), Sweetener: Stevia Leaf Extract (Steviol glycosides).

Manufactured in the United Kingdom under UK GMP and ISO 22000 standards in an Informed Sports Factory.`,Suitability:"Suitable for vegetarians and vegans","Usage guidelines":"For best results add 1 scoop or 4 heaped teaspoons (25g) into a glass. Add water, fruit juice, soya milk or other liquid of your choice for a delicious high protein shake. Be adventurous with this powder - add it to yoghurt, mix with berries etc.","Basic product description (add to and adapt for unique content and better rankings)":`High protein, high fibre peHigh-protein, high-fibre pea powder, with added foods and herbs:

A high-quality pea protein powder (from snap peas), blended with a range of other nutrient-dense foods and herbs for added fibre and phyto-nutrients.

The protein
This unique formula contains a concentrated level of pea protein – from the 6% found in fresh peas up to around 80%, providing 72.2g of protein per 100g.

It is high in complete protein (with an excellent amino acid profile), naturally low in carbohydrates and calories and contains no added sugar, salt or other ‘nasties’. It contains only naturally-occurring sugars and sweetener from stevia leaf.

Protein contributes to a growth in muscle mass, the maintenance of muscle mass and the maintenance of normal bones.

The dietary fibre
A hypo-allergenic, bioavailable and easy to digest formula (no bloating), it is high in fibre from chicory root extract. This plant protein powder is there an ideal source of protein for those with certain food intolerances / allergies.

What’s more, unlike many other pea protein powders on the market, this powder contains no hexane or other toxic chemicals, which are often used during the pea protein extraction process. Our pea protein is extracted using only water, pressure and then flocculation.

The added herbs
As well as the nutritious pea protein, this formula also contains a number of foods and herbs, including:

- green tea leaf, dandelion root, spirulina and acai berry.

This powder can be used as part of a high-protein vegan diet plan.a powder with added foods and herbs:

A high quality pea protein powder (from snap peas), blended with a range of other nutrient-dense foods and herbs for added fibre and phyto-nutrients.

High in protein and dietary fibre.

This unique formula contains a concentrated level of pea protein - from the 6% found in fresh peas up to around 80%, providing 72.2g of protein per 100g. It is high in complete protein (with an excellent amino acid profile), naturally low in carbohydrates and calories and contains no added sugar, salt or other 'nasties'.

A hypo-allergenic, bioavailable and easy to digest formula (no bloating!), it is high in fibre from chicory root extract. An ideal source of protein for those with certain food intolerances / allergies.

What's more, unlike many other pea protein powders on the market, this pea protein powder contains no hexane or other toxic chemicals, which are often used during the pea protein extraction process. Our pea protein is extracted using only water, pressure and then flocculation.

Protein contributes to a growth in muscle mass, the maintenance of muscle mass and the maintenance of normal bones. 

Free from gluten, dairy, lactose, animal products, soya, hexane and other anti-nutritional factors, this hypoallergenic mix is also an ideal source of protein for those with certain food intolerances / allergies (including coeliacs).

High in protein
HIgh in dietary fibre
No artificial flavours
No artificial sweeteners

`,"Nutritional information":`Nutritional information per 100g

Energy - 1600kJ/382 kcal
Fat - 6.7g
- of which:
- Saturates - 1.7g
- Monounsaturates - 2.8g
- Polyunsaturates - 2.0g
Carbohydrate - 3.1g
- of which sugar - 2.6g
Fibre - 10.5g
Protein - 72.2g
Salt - 1.95g`,"Wholesale price before VAT and discounts (£)":"8","RRP (£) inc VAT":16.5,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/PP500_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/PP500_rght.png"},FIELD18:"https://www.dropshipwebhosting.co.uk/image/data/product/additional/PP500_left.png"},{"Product Name":"Probio MAX","Product code":"PBMAX30","Quantity ":{" type":"30 capsules"},"EAN number":"5060200681275","Pot weight (in grams)":32,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`30 capsules per pot

Each proprietary blend capsule provides:                 
Lactobacillus rhamnosus
Lactobacillus casei
Lactobacillus acidophilus
Bifidobacterium infantis
Streptococcus thermophilus
Bifidobacterium breve
Bifidobacterium longum
Lactobacillus bulgaricus

20 billion viable organisms per capsule.

Capsule Shell: Hydroxypropyl Methylcellulose (HMPC); Brown Rice Flour (Oryza Sativa); Bio-Live Bacteria Blend: Lactobacillus rhamnosus, Lactobacillus casei, Lactobacillus acidophillus, Bifidobacterium infantis, Streptococcus thermophilus, Bifdobacterium breve, Bifidobacterium longum, Lactobacillus bulgaricus.`,Suitability:`Suitable for vegetarians and vegans
Kosher approved`,"Usage guidelines":"Take 1 capsule, 1 to 3 times per day before meals or as advised.","Basic product description (add to and adapt for unique content and better rankings)":`A vegan, multi-strain live culture combination (20 billion strength):
 
A combination of 8 different live cultures, providing 20 billion viable organisms per capsule: 

Lactobacillus rhamnosus, Lactobacillus casei, Lactobacillus acidophilus, Bifidobacterium infantis, Streptococcus thermophilus, Bifidobacterium breve, Bifidobacterium longum and Lactobacillus bulgaricus.

With no added dairy, sugars, artificial flavourings or colourings, this food supplement provides an alternative to sugary, dairy-based yoghurts and yoghurt drinks containing live cultures.

Contains human compatible bacteria strains which are bile and acid tolerant with high adherence ability.

No need to refrigerate.`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"9.98","RRP (£) inc VAT":19.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/PBMAX30_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/PBMAX30_back.png"},FIELD18:""},{"Product Name":"PyjamaTime","Product code":"NTB-60","Quantity ":{" type":"60 capsules"},"EAN number":"5060200681732","Pot weight (in grams)":65,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`60 capsules per pot

Each capsule provides:        %NRV*
Niacin - 12mg          75%
Pantothenic Acid - 50mg        833%
Vitamin B6 - 2mg         143%
Biotin - 73.3µg          147%
Magnesium - 50mg         13%

*NRV = Nutrient Reference Value

Also provides:
Montmorency Tart Cherry** - 350mg
Ashwagandha KSM66** - 250mg
Passion Flower - 100mg
German Chamomile** - 50mg
Lemon Balm - 50mg
L-Taurine - 50mg
L-Theanine - 50mg
Lavender - 25mg

** = Equivalent weight from extract 

INGREDIENTS: Passion Flower Powder (Passiflora incarnata); Capsule Shell: Hydroxypropyl Methylcellulose (HPMC); Magnesium (Magnesium Oxide); Pantothenic Acid (D-calcium Pantothenate); Lemon Balm Leaves Powder (Melissa officinalis); L-Taurine (Vegan); L-Theanine (Vegan); Montmorency Tart Cherry Extract (Prunus cerasus montmorency); Ashwagandha Root Extract KSM66 (Withania somnifera); Lavender Herb Powder (Lavandula angustifolia); German Chamomile Flower Extract (Matricaria Recuitita); Niacin (Nicotinamide); Bamboo Leaf Extract (Bambusa Vulgaris); Vitamin B6 (Pyridoxine Hydrochloride); Biotin (D-Biotin).`,Suitability:`Suitable for vegetarians and vegans
Kosher approved`,"Usage guidelines":"Take 1 or 2 capsules with water in the evening.","Basic product description (add to and adapt for unique content and better rankings)":`Night time formula:
 
A combination night time blend, with specially selected herbal, amino acid, vitamin and mineral ingredients. Ideal support for winding down in the evenings and waking up feeling refreshed and energised in the mornings - a must in these hectic times!

This food supplement combines:

- Montmorency tart cherry, ashwagandha, passion flower, German chamomile, lemon balm leaves and lavender 
- with L-Taurine and L-Theanine
- and niacin, pantothenic acid, vitamin B6, biotin and magnesium.

Niacin contributes to normal psychological function, normal energy-yielding metabolism, normal functioning of the nervous system, the maintenance of normal mucous membranes, the maintenance of normal skin and the reduction of tiredness and fatigue. 

Pantothenic acid contributes to normal energy-yielding metabolism, normal mental performance, normal synthesis and metabolism of steroid hormones, vitamin D and some neurotransmitters, and the reduction of tiredness and fatigue. 

Vitamin B6 contributes to the normal function of the immune system, the regulation of hormonal activity, normal cysteine synthesis, normal energy-yielding metabolism, normal homocysteine metabolism, normal protein and glycogen metabolism and the reduction of tiredness and fatigue.

Biotin contributes to normal energy-yielding metabolism, normal functioning of the nervous system, normal macronutrient metabolism, normal psychological function, normal hair and skin and the maintenance of normal mucous membranes.

Magnesium contributes to a reduction of tiredness and fatigue, electrolyte balance, normal energy-yielding metabolism, normal functioning of the nervous system, normal muscle function, normal protein synthesis, normal psychological function, the maintenance of normal bones and teeth, and it has a role in the process of cell division.`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"5.75","RRP (£) inc VAT":16.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/NTB-60_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/NTB-60_back.png"},FIELD18:""},{"Product Name":"RiceNourish (Chocolate Flavour)","Product code":"RICE-CHOC-500","Quantity ":{" type":"500g powder"},"EAN number":"5060200681428","Pot weight (in grams)":612,"Pot type":"Round pot (1500ml round barrel type (white))","Pot dimensions":"Pot base diameter = 123mm; pot height = 170mm","Label size (see Own Label FAQs page for dimensions)":"Label 1",Ingredients:`500g powder per pot

NOTE: Contains 20 servings. Reference intake of an average adult (8400kJ / 2000kcal) (%RI* = Reference Intake).

Ingredients: Brown Rice (Oryza sativa) Protein Powder, Fibre (Chicory Root (Cichorium intybus) Extract), Cocoa (Theobroma cacao) Powder, Flavouring, Stabiliser (Xanthan Gum), Sweetener (Steviol Glycosides), Green Tea Leaf Extract (Camellia Sinensis), Guarana Seed (Paullinia cupana) Extract (Water extracted).

Manufactured in the United Kingdom under UK GMP and ISO 22000 standards in an Informed Sports Factory.`,Suitability:"Suitable for vegetarians and vegans","Usage guidelines":"For best results stir 2 level scoops (25g serving) into half a large glass of water, fruit juice, rice or almond milk etc. Stir and add more liquid for a delicious and nutritious snack or protein shake.Be adventurous, blend with berries and fruits into a smoothie or sprinkle onto cereals for that extra nutritional boost and sweetness.","Basic product description (add to and adapt for unique content and better rankings)":`Rice protein powder blend (chocolate flavour):

Supplement your balanced daily diet with high levels of complete plant protein from brown rice protein, as well as dietary fibre from chicory root extract and phyto-nutrients from green tea extract and guarana seed extract.

This tasty vegan,  and  chocolate flavour blend provides 16.9g of protein per serving. 

Protein contributes to a growth in muscle mass, the maintenance of muscle mass and the maintenance of normal bones. 

It is also low in saturated fat and easily digestible - it does not cause bloating or flatulence, which many people experience with dairy-based protein powders (making it an ideal alternative to whey).

No artificial sweeteners
No soya or dairy
Complete and balanced plant protein
High in protein and dietary fibre
No added sugar (contains naturally occurring sugars)`,"Nutritional information":`Nutritional information per 100g

Energy - 1470kJ/351 kcal
Fat - 3.7g
- of which saturates 1.4g
Carbohydrate - 6.3g
- of which sugars 0.6g
Fibre - 10.9g
Protein - 67.7g
Salt - 0.04g`,"Wholesale price before VAT and discounts (£)":"8.15","RRP (£) inc VAT":14.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/RICE-CHOC-500_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/RICE-CHOC-500_rght.png"},FIELD18:"https://www.dropshipwebhosting.co.uk/image/data/product/additional/RICE-CHOC-500_left.png"},{"Product Name":"Sea & Soil (ORGANIC)","Product code":"OSS-100","Quantity ":{" type":"100 capsules"},"EAN number":"5060200681299","Pot weight (in grams)":84,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`100 capsules per pot

Each 590mg proprietary blend capsule provides:    %NRV*      
Iodine (from the organic seaweed) - 192µg     128%

*NRV = Nutrient Reference Value

Also provides:

Organic seaweed 
Organic Ascophyllum Nodosum and Organic Fucus Vesiculosus Powders - 300mg

Other ingredients - 290mg
Organic Spirulina
Organic Artichoke
Organic Chlorella
Organic Green Tea
Organic Ashwagandha
Organic Cayenne Pepper

INGREDIENTS: Organic Kelp (Ascophyllum Nodosum) Powder, Capsule Shell: Hydroxypropyl Methylcellulose (HPMC), Organic Fucus Vesiculosus Powder, Organic Spirulina (Spirulina algae) Powder, Organic Artichoke (Cynara scolymus) Leaf Powder, Organic Chlorella (Chlorella vulgaris) Powder, Organic Green Tea (Camellia sinensis) Leaf Powder, Organic Ashwagandha Root (Withania somnifera) Powder, Organic Cayenne Pepper (Capsicum annuum) Powder.`,Suitability:`Suitable for vegetarians and vegans
Organic
Kosher approved`,"Usage guidelines":"Take 1 capsule, 1 to 3 times per day or as advised.","Basic product description (add to and adapt for unique content and better rankings)":`Organic seaweed, vegetable and herbal combination food supplement:

This organic food supplement offers a unique blend of iodine-rich, food-approved seaweeds (Ascophyllum nodosum and Fucus vesiculosus), with a range of vegetables and herbs: artichoke, chlorella, green tea leaf, spirulina, ashwagandha (Withania somnifera) root and cayenne.

Iodine contributes to: normal cognitive function, normal energy-yielding metabolism, normal functioning of the nervous system, the maintenance of normal skin, the normal production of thyroid hormones and normal thyroid function, as well as to the normal growth of children.

The iodine also has the added benefit of being sourced from seaweed that naturally contains all the other minerals and micronutrients needed for its proper transport and metabolism (including selenium, tyrosine, zinc, copper, vitamins A, B2, B3, B6 and C).

As most iodine is from dairy and meat, this is ideal in vegan, vegetarian, allergy and intolerance diets.`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"9.96","RRP (£) inc VAT":18.98,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/OSS-100_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/OSS-100_back.png"},FIELD18:""},{"Product Name":"SPOREgone","Product code":"SN012","Quantity ":{" type":"60 capsules"},"EAN number":"5060200681305","Pot weight (in grams)":56,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`60 capsules per pot

Each capsule provides:         %NRV*
Zinc - 3.1mg             31%

*NRV = Nutrient Reference Value

Also provides:

Aloe Vera Leaf** - 3000mg
Caprylic Acid - 215mg
Rosemary Leaf** - 80mg
Grapefruit Seed** - 50mg
Garlic - 25mg
Beetroot** - 15mg
Cinnamon - 15mg
Quercetin - 15mg
Thyme Leaf - 10mg
Bifidobacterium Bifidus - 10mg
Providing 100.0 million cfu
Lactobacillus Acidophilus - 10mg
Providing 100.0 million cfu 
Clove Bud - 10mg
Glucosamine Hydrochloride - 8mg
Oregano - 5mg

** = Equivalent weight from extract

INGREDIENTS: Magnesium Caprylate Powder, Stoneground Brown Rice Flour (Gluten Free) (Oryza Sativa), Capsule Shell: Hydroxypropyl Methylcellulose (HPMC), Garlic Powder (Alli sativa), Cinnamon Powder (Cinnamomum Zeylanicum), Quercetin Dihydrate, Zinc Citrate, Aloe Vera Leaf Extract (Aloe barbadensis), Clove Bud Powder (Syzygium Aaromaticum), Grapefruit Seed Extract (Citrus paradisi), Thyme Leaf Powder (Thymus vulgaris), Glucosamine Hydrochloride (Vegetable Source) Powder, Rosemary Leaf Extract (Rosmarinus officinalis), Oregano Leaf Powder (Origanum Vulgare), Beetroot Extract (Beta vulgaris), Lactobacillus Acidophilus Powder, Bifidobacterium Bifidum Powder.`,Suitability:`Suitable for vegetarians and vegans
Kosher approved`,"Usage guidelines":"Take 1 capsule, 1 to 3 times per day preferably with food.","Basic product description (add to and adapt for unique content and better rankings)":`Combination gastrointestinal complex with caprylic acid, herbals, bacteria culture and other nutrients:
 
This food supplement contains a combination of food-based, herbal and bacterial culture ingredients.

Glucosamine is an amino sugar that is produced naturally in the body. It is also found in seashells, or it can be made in the laboratory. Glucosamine hydrochloride is one of several forms of glucosamine and the glucosamine HCl contained in this food supplement is derived from a vegetable source.

Lactobacillus acidophilus and Bifidobacterium bifidum are bacterial cultures that provide an additional source of the micro-organisms that are naturally found throughout the digestive system. This product provides 100 million active cultures of each bacteria per capsule.

Zinc contributes to normal DNA synthesis, normal acid-base metabolism, normal carbohydrate metabolism, normal cognitive function, normal fertility and reproduction, normal macronutrient metabolism, normal metabolism of fatty acids, normal metabolism of vitamin A, normal protein synthesis, the maintenance of normal bones and the normal function of the immune system.

Best taken in conjunction with a low-yeast and low-sugar diet.`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"6.16","RRP (£) inc VAT":13.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/SN012_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/SN012_back.png"},FIELD18:""},{"Product Name":"THERMOthin","Product code":"SN085","Quantity ":{" type":"90 capsules"},"EAN number":"5060200681312","Pot weight (in grams)":115,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`90 capsules per pot

Each serving (2 capsules) provides:     %NRV*
Vitamin B6 - 10mg             714%
Choline - 8mg               -
Zinc - 4mg                40%
Chromium - 50μg              125%
Iodine - 40μg               26%

*NRV = Nutrient Reference Value

Also provides:
***Glucomannan (Konjac) Powder - 1000mg
Green Tea** - 1000mg
Raspberry Fruit** - 600mg
Siberian Ginseng** - 350mg
African Mango** - 200mg
Cayenne Pepper** (Chilli) - 80mg
Caffeine - 50mg
L-Tyrosine - 40mg
Guarana Seed** - 40mg
Citrus Aurantium Fruit - 40mg
Piperine** - 3mg

** = Equivalent weight from extract
*** = Beneficial effect is obtained with a daily intake of 3g of glucomannan in three doses of 1g each, together with 1-2 glasses of water, before meals and in the context of an energy-restricted diet.

INGREDIENTS: Glucomannan Powder (Amorphophallus Konjac), Capsule Shell: Hydroxypropyl Methylcellulose (HPMC), Raspberry Fruit Extract (Rubus Idaeus), Caffeine Anhydrous Powder, Bitter Orange Whole Fruit Powder (Citrus Aurantium), L-Tyrosine, Green Tea Extract (Camellia Sinensis), Zinc Gluconate, Choline Bitartrate, African Mango Seed Extract (Irvingia Gabonensis), Siberian Ginseng Extract (Eleutherococcus Senticosus), Pyridoxine Hydrochloride, Guarana Seed Extract (Paullinia Cupana), Cayenne Pepper Fruit Extract (Capsicum Annuum), Kelp Extract (Laminaria Japonica), Bioperine (Black Pepper Extract), Chromium Picolinate.

Contains caffeine. Not recommended for children or pregnant women (50mg per serving).

WARNING: There is a risk of choking for people with swallowing difficulties and when ingested with inadequate fluid intake. Plenty of water should be consumed with this product to ensure it reaches the stomach.`,Suitability:`Suitable for vegetarians and vegans
Kosher approved`,"Usage guidelines":"Take 2 capsules, 2 or 3 times per day with water.","Basic product description (add to and adapt for unique content and better rankings)":`An 'in shape' combination herbal food supplement:

This food supplement has been formulated with a specialist combination of synergistic herbs and nutrients. Each capsule combines herbal ingredients with vitamins and minerals (glucomannan (konjac), green tea, Siberian Ginseng, African mango, bitter orange, cayenne pepper (chilli), raspberry fruit, caffeine, L-Tyrosine, guarana seed and piperine (black pepper extract), plus vitamin B6, choline, zinc, chromium picolinate and iodine). 

This tailored combination offers support for everything from energy levels and thyroid function, to normal blood glucose levels and carbohydrate and fat metabolism. It is therefore ideal for use during any exercise or healthy weight management programme, it is suitable for men and women and it is recommended to be used in conjunction with a sensible exercise regime and balanced, calorie-controlled diet. 

More about the ingredients...

Glucomannan contributes to weight loss in the context of an energy-restricted diet. This beneficial effect is obtained with a daily intake of 3g of glucomannan in three doses of 1g each, together with 1-2 glasses of water, before meals.   

Choline contributes to normal lipid metabolism. 

Zinc contributes to normal carbohydrate metabolism, normal macronutrient metabolism, normal metabolism of fatty acids, normal protein synthesis and the normal function of the immune system. 

Iodine contributes to normal energy-yielding metabolism, the normal production of thyroid hormones and normal thyroid function. 

Chromium contributes to normal macronutrient metabolism and to the maintenance of normal blood glucose levels. 

Vitamin B6 contributes to the regulation of hormonal activity, normal cysteine synthesis, normal energy-yielding metabolism, normal homocysteine metabolism, normal protein and glycogen metabolism and the reduction of tiredness and fatigue.`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"8.1","RRP (£) inc VAT":19.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/SN085_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/SN085_back.png"},FIELD18:""},{"Product Name":"Turbo Brain","Product code":"TBN60","Quantity ":{" type":"60 capsules"},"EAN number":"5060200681398","Pot weight (in grams)":78,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`60 capsules per pot

Each serving (2 capsules) provides:    %NRV*
Korean Panax Ginseng** - 1000mg     -
Guarana** - 400mg        -
Bacopa Monnieri** - 300mg      -
Ginkgo Leaf** - 300mg       -
Cinnamon** - 300mg 
Green Tea Leaf** - 200mg      -
Turmeric Root** - 212mg       -
Caffeine Anhydrous Pure - 100mg     -
L-Theanine - 100mg        -
L-Tyrosine - 100mg        -
N-Acetyl L-Carnitine - 100mg     -
Rosemary Leaf** - 100mg       -
Docosahexaenoic acid (DHA) - 50mg    -
Choline - 37mg         -
Phosphatidylcholine - 12mg      -       -
Black Pepper - 10mg -
Vitamin B3 (Niacin) - 10mg      62%
Phosphatidyl Serine - 8mg      -
Vitamin B5 Pantothenic Acid - 8mg    134%
Zinc - 3mg          30%
Vitamin B12 Pure - 400μg      16000%
Folic Acid - 200μg        100%
Iodine - 45µg     30%

*NRV = Nutrient Reference Value
- = NRV not established | ** = Equivalent weight from extract 

INGREDIENTS: Algae Omega-3 Powder 20% DHA (Schizochytrium), Capsule Shell: Hydroxypropyl Methylcellulose, Brown Rice Flour (Oryza Sativa), L-Tyrosine, L-Theanine, Acetyl Carnitine, Caffeine Powder, Guarana Extract (Paullinia Cupana), Choline Bitartrate, Bamboo Silica Extract (Bambusa Vulgaris), Phosphatidyl Serine (SOY), Phosphatidyl Choline (SOY), Bacopa Monnieri Extract (Bacopa Monnieri), Panax Ginseng Extract, Turmeric Root Extract (Curcuma Longa), Nicotinamide (Vit B3), Zinc Citrate, Black Pepper Powder (Piper Nigrum), Ceylon Cinnamon Bark Extract (Cinnamomum zeylanicum), Rosemary Leaf Extract (Rosmarinus Officinalis), Calcium Pantothenate, Green Tea Leaf Extract (Camellia Sinensis), Ginkgo Biloba Extract, Cyanobobalamin, Folic Acid, Potassium Iodide. ALLERGY ADVICE: see ingredients in BOLD. May contain MILK

ALLERGY ADVICE: see ingredients in BOLD.

Contains caffeine. Not recommended for children or pregnant women (100mg per serving).`,Suitability:`Suitable for vegetarians
Kosher approved`,"Usage guidelines":"Swallow 2 capsules with a glass of water.For best results, take 45 minutes before food or 90 minutes after food. No more than 6 capsules per day. ","Basic product description (add to and adapt for unique content and better rankings)":`Mental performance brain supplement PLUS energy and immunity support:

A super-concentrated food supplement for the brain - and more!

This unique and comprehensive formula contains a special combination of herbs, vitamin and mineral ingredients that support both cognitive function and energy levels, by providing valuable additional nutritional energy to your brain and body – backed by science (see below).

Vitamins and minerals:
Zinc, vitamin B12 (cyanocobalamin), vitamin B3 (niacin), vitamin B5 (pantothenic acid) and folic acid.

Synergistic herbal and other nutritive allies:
Korean Panax ginseng, guarana, Bacopa monnieri, cinnamon, ginkgo leaf, turmeric root (providing curcuminoids), green tea leaf (95% polyphenols), caffeine, L-Theanine, L-Tyrosine, N-Acetyl L-Carnitine, rosemary leaf, DHA, choline, silica (from bamboo), phosphatidylcholine, black pepper and phosphatidyl serine.

This a highly complex formula compared to most other competing products, and yet excellent value!

More about the ingredients...

Zinc contributes to normal DNA synthesis, normal acid-base metabolism, normal carbohydrate metabolism, normal cognitive function, normal fertility and reproduction, normal macronutrient metabolism, normal metabolism of fatty acids, normal metabolism of vitamin A, normal protein synthesis, the maintenance of normal bones, the maintenance of normal hair, nails and skin, the maintenance of normal testosterone levels in the blood, the maintenance of normal vision, the normal function of the immune system, the protection of cells from oxidative stress and it has a role in the process of cell division. Click here and here for EFSA scientific opinions.

Vitamin B12 (cyanocobalamin) contributes to normal energy-yielding metabolism, normal functioning of the nervous system, normal homocysteine metabolism, normal psychological function, normal red blood cell formation, normal function of the immune system, the reduction of tiredness and fatigue and it has a role in the process of cell division. 

Vitamin B3 (niacin) contributes to normal psychological function, normal energy-yielding metabolism, normal functioning of the nervous system, the maintenance of normal mucous membranes, the maintenance of normal skin and the reduction of tiredness and fatigue. 

Vitamin B5 (pantothenic acid) contributes to normal energy-yielding metabolism, normal mental performance, normal synthesis and metabolism of steroid hormones, vitamin D and some neurotransmitters, and the reduction of tiredness and fatigue. 

Folic acid contributes to normal psychological function, the normal function of the immune system, the reduction of tiredness and fatigue, normal homocysteine metabolism, normal amino acid synthesis, normal blood formation, the process of cell division and maternal tissue growth during pregnancy. `,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"8.9","RRP (£) inc VAT":18.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/TBN60_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/TBN60_back.png"},FIELD18:""},{"Product Name":"Turmeric Herbal Combo","Product code":"TURC90","Quantity ":{" type":"90 capsules"},"EAN number":"5060200681367","Pot weight (in grams)":76,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`90 capsules per pot

Each capsule provides:          %NRV*
Zinc – 1.5mg            15%
Vitamin B6 – 0.21mg           15%

*NRV = Nutrient Reference Value

Also provides:
Turmeric Root** (providing 150mg Curcumin) - 7895mg
Organic Turmeric Root - 200mg
Ginger Root** - 200mg
Bamboo Extract** (providing 7.50mg Silica) - 100mg
Cayenne Pepper** - 40mg
Black Pepper - 5mg

** = Equivalent weight from extract

INGREDIENTS: Organic Turmeric Root Powder (Curcuma Longa), Turmeric Root Extract (Curcuma Longa), Capsule Shell: Hydroxypropyl Methylcellulose (HPMC), Stoneground Brown Rice Flour (Oryza Sativa), Bamboo Extract (Bambusa Vulgaris), Ginger Root Extract (Zingiber Officinale), Black Pepper Powder (Piper nigrum), Cayenne Pepper Fruit Extract (Capsicum Frutescens), Zinc Citrate, Pyridoxine Hydrochloride.`,Suitability:`Suitable for vegetarians and vegans
Kosher approved

`,"Usage guidelines":"Take 1 capsule, 1 to 3 times per day with food or as advised. ","Basic product description (add to and adapt for unique content and better rankings)":`Turmeric herbal combination plus immunity support:

A unique combination of organic turmeric powder with synergistic extracts, herbs and nutrients, which together supports bones, immunity, as well as energy levels, cognitive function, hormonal balance, acid-base metabolism, macronutrient metabolism, nails, skin, hair and more.

Each capsule combines organic turmeric powder PLUS high-potency turmeric extract (providing curcumin - the active ingredient) with ginger root, cayenne pepper, piperine (black pepper), zinc citrate and vitamin B6. The piperine has been included to potentiate the absorption and effect of the other herbal actives  - a well-known herbalists' combination.

Ideal immune system support, as well as for use during any exercise programme, by older adults and anyone looking to support normal hormone activity, bone health plus all round well-being. `,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"7.5","RRP (£) inc VAT":16.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/TURC90_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/TURC90_back.png"},FIELD18:""},{"Product Name":"WATERgo","Product code":"SN017","Quantity ":{" type":"90 capsules"},"EAN number":"5060200681329","Pot weight (in grams)":76,"Pot type":"Flat postal friendly pot","Pot dimensions":"Pot base = 22mm x 88mm; pot height = 142mm","Label size (see Own Label FAQs page for dimensions)":"Label 2",Ingredients:`90 capsules per pot

Each serving (2 capsules) provides:     %NRV*
Vitamin B6 - 24mg         1714%
Magnesium - 66mg         18%

*NRV = Nutrient Reference Value

Also provides:
Dandelion Root** - 320mg
Alfalfa - 170mg
Juniper Berry - 100mg
CELERY Seed - 80mg
Kelp - 80mg
Nettle Leaf** - 80mg
Parsley Leaf - 80mg
Radish - 80mg
Watercress** - 80mg

** = Equivalent weight from extract

INGREDIENTS: Stoneground Brown Rice Flour (Oryza Sativa), Capsule Shell: Hydroxypropyl Methylcellulose (HPMC), Alfalfa Herb Powder (Medicago Sativa), Magnesium Oxide, Parsley Leaf Powder (Petroselinum Crispum), Dandelion Root Extract (Taraxacum Officinale), CELERY Seed Powder (Apium graveolens), Horseradish Powder (Armoracia rusticana), Juniper Extract (Juniperus communis), Bamboo Silica Extract (Bambusa Vulgaris), Nettle Leaf Extract (Urtica dioica), Watercress Extract (Nasturtium officinale), Kelp Extract (Fucus Vesiculosus), Pyridoxine Hydrochloride.

ALLERGY ADVICE: for allergens, see ingredients in BOLD. Contains celery, other umbelliferae or products thereof.`,Suitability:`Suitable for vegetarians and vegans
Kosher approved`,"Usage guidelines":"Take 2 capsules (1 serving), 1 to 3 times per day before meals or as advised.","Basic product description (add to and adapt for unique content and better rankings)":`Electrolyte, hormone and fluid maintenance blend:
 
A blend of herbals, vitamins and minerals: alfalfa powder, juniper berry powder, celery powder, dandelion leaf extract, kelp powder, nettle leaf powder, parsley leaf powder, radish powder, watercress powder, magnesium oxide and pyridoxine HCL.

Vitamin B6 contributes to: the regulation of hormonal activity, as well as normal cysteine synthesis, normal energy-yielding metabolism, normal functioning of the nervous system, normal homocysteine metabolism, normal protein and glycogen metabolism, normal psychological function, normal red blood cell formation, normal function of the immune system and the reduction of tiredness and fatigue.

Magnesium contributes to: electrolyte balance, a reduction of tiredness and fatigue, normal energy-yielding metabolism, normal functioning of the nervous system, normal muscle function, normal protein synthesis, normal psychological function, the maintenance of normal bones and teeth, and it has a role in the process of cell division.`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"5.9","RRP (£) inc VAT":12.55,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/SN017_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/SN017_back.png"},FIELD18:""},{"Product Name":"WheyNourish (Chocolate Flavour)","Product code":"WPP600C","Quantity ":{" type":"600g powder"},"EAN number":"5060200681336","Pot weight (in grams)":708,"Pot type":"Round pot (1500ml round barrel type (white))","Pot dimensions":"Pot base diameter = 123mm; pot height = 170mm","Label size (see Own Label FAQs page for dimensions)":"Label 1",Ingredients:`600g powder per pot

NOTE: Contains 20 servings. Reference intake of an average adult (8400kJ / 2000kcal) (%RI* = Reference Intake).

Ingredients: Whey Protein Concentrate (MILK); Whey Protein Isolate (MILK, SOY lecithin); Cocoa (Theobroma cacao) Powder; Flavouring; Stabiliser (Xanthan Gum); Sweetener: Stevia Leaf Extract (Steviol glycosides).

ALLERGY ADVICE: for allergens see ingredients in BOLD. 

Manufactured in the United Kingdom under UK GMP and ISO 22000 standards in an Informed Sports Factory.`,Suitability:"Suitable for vegetarians","Usage guidelines":"Add 1 scoop (30g) to a glass of water (200ml), juice, milk or other liquid of your choice. Stir with a fork, spoon or use a blender for best results. Use 1 to 3 servings (heaped scoops) per day or as required.","Basic product description (add to and adapt for unique content and better rankings)":`Whey protein powder (chocolate flavour):

A delicious chocolate flavoured whey protein supplement, derived from a blend of high quality whey protein concentrate and whey protein isolate.

Only the highest grade hormone-free milk, sourced from EU and British cows, has been used in this formulation - no GMOs or other 'nasties' - and it provides 22g of protein per 30g serving. 

As well as providing an excellent amino acid profile, we have ensured that using this whey powder is a tasty, hassle-free experience - simply add to water, juice, milk or any other liquid of your choice for a tasty protein boost that can be used before or after exercise, or at any time of day as a protein-rich snack.

Protein contributes to a growth in muscle mass, the maintenance of muscle mass and the maintenance of normal bones. `,"Nutritional information":`Nutritional information per 100g

Energy - 1510kJ/361 kcal
Fat - 5.2g
of which saturates 4.0g
Carbohydrate - 4.0g
of which sugars 3.2g
Fibre - 2.2g
Protein - 73.3g
Salt – 0.49g`,"Wholesale price before VAT and discounts (£)":"12.99","RRP (£) inc VAT":21.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/WPP600C_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/WPP600C_rght.png"},FIELD18:"https://www.dropshipwebhosting.co.uk/image/data/product/additional/WPP600C_left.png"},{"Product Name":"WheyNourish (Vanilla Flavour)","Product code":"WPP600V","Quantity ":{" type":"600g powder"},"EAN number":"5060200681343","Pot weight (in grams)":708,"Pot type":"Round pot (1500ml round barrel type (white))","Pot dimensions":"Pot base diameter = 123mm; pot height = 170mm","Label size (see Own Label FAQs page for dimensions)":"Label 1",Ingredients:`600g powder per pot

NOTE: Contains 20 servings. Reference intake of an average adult (8400kJ / 2000kcal) (%RI* = Reference Intake).

Ingredients: Whey Protein Concentrate (MILK), Whey Protein Isolate (MILK, SOY Lecithin), Flavouring, Stabiliser (Xanthan Gum), Sweetener (Steviol Glycosides).

ALLERGY ADVICE: for allergens see ingredients in BOLD. 

Manufactured in the United Kingdom under UK GMP and ISO 22000 standards in an Informed Sports Factory.`,Suitability:"Suitable for vegetarians","Usage guidelines":"Add 1 scoop (30g) to a glass of water (200ml), juice, milk or other liquid of your choice. Stir with a fork, spoon or use a blender for best results. Use 1 to 3 servings (heaped scoops) per day or as required.","Basic product description (add to and adapt for unique content and better rankings)":`Whey protein powder (vanilla flavour):

A delicious vanilla flavoured whey protein supplement, derived from a blend of high quality whey protein concentrate and whey protein isolate.

Only the highest grade hormone-free milk, sourced from EU and British cows, has been used in this formulation - no GMOs or other 'nasties' - and it provides 23.2g of protein per 30g serving. 

As well as providing an excellent amino acid profile, we have ensured that using this whey powder is a tasty, hassle-free experience - simply add to water, juice, milk or any other liquid of your choice for a tasty protein boost that can be used before or after exercise, or at any time of day as a protein-rich snack.

Protein contributes to a growth in muscle mass, the maintenance of muscle mass and the maintenance of normal bones. `,"Nutritional information":`Nutritional information per 100g

Energy - 1533kJ/366 kcal
Fat – 4.8g
of which saturates 3.9g
Carbohydrate – 3.4g
of which sugars 3.4g
Fibre - 0.0g
Protein – 77.3g
Salt – 0.53g`,"Wholesale price before VAT and discounts (£)":"12.99","RRP (£) inc VAT":21.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/WPP600V_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/WPP600V_rght.png"},FIELD18:"https://www.dropshipwebhosting.co.uk/image/data/product/additional/WPP600V_left.png"},{"Product Name":"BCAA","Product code":"BCAA-340","Quantity ":{" type":"340g powder"},"EAN number":"5060200681886","Pot weight (in grams)":435,"Pot type":"Round pot (Pont 1000ml)  - silver lid","Pot dimensions":"Pot base diameter = 115mm; pot height = 145mm","Label size (see Own Label FAQs page for dimensions)":"Label 1",Ingredients:`340g powder per pot

Contains 42 servings. 

Ingredients: L-Leucine, L-Isoleucine, L-Valine, L-Citrulline Malate, Dextrose, Flavouring, Natural Colour (Turmeric Extract), Sweetener (Sucralose), Vitamin C, Acidity Regulator (Citric Acid), Vitamin B6.

Vitamins and minerals per 100g:

Vitamin C - 470mg
Vitamin B6 - 12mg

Amino Acids per 100g:

Leucine - 35g
Isoleucine - 17.6g
Valine - 17.6g

Other ingredient per 100g:

Citrulline Malate - 11.8g

A total of 5.6g BCAA per serving. 
Manufactured in the United Kingdom under UK GMP and ISO 22000 standards in an Informed Sports Factory.`,Suitability:`Suitable for vegetarians and vegans
Halal approved`,"Usage guidelines":`Mix 1 flat scoop powder (8g) to 250ml of water or juice during or after exercise.
Consume once daily. Powder settles over time, so we recommend weighing the serving for the most accurate measure.`,"Basic product description (add to and adapt for unique content and better rankings)":`Branched chain amino acids drink mix for muscle mass and performance (lemon and lime flavour):

A delicious lemon and lime flavour drink mix providing essential branched chain amino acids - leucine, isoleucine and valine PLUS... 

- Vitamin B6 and vitamin C, both of which contribute to the normal function of the immune system, reduction of tiredness and fatigue, normal energy-yielding metabolism and normal functioning of the nervous system.

- L-Citrulline malate, which is a direct precursor to nitric oxide.

Suitable for use during or immediately after exercise. 

Vitamin B6 contributes to normal cysteine synthesis, normal energy-yielding metabolism, normal functioning of the nervous system, normal homocysteine metabolism, normal protein and glycogen metabolism, normal psychological function, normal red blood cell formation, normal function of the immune system, the reduction of tiredness and fatigue and the regulation of hormonal activity. 

Vitamin C contributes to maintaining the normal function of the immune system. It also contributes to normal collagen formation for the normal function of blood vessels, bones, cartilage, gums, skin and teeth, normal energy-yielding metabolism, normal functioning of the nervous system, normal psychological function, protection of cells from oxidative stress, the reduction of tiredness and fatigue, the regeneration of the reduced form of vitamin E and increases iron absorption. `,"Nutritional information":`Nutritional information per 100g

Energy - 179kJ/43 kcal
Fat - 0.0g
Carbohydrate - 10.7g
of which sugars 10.7g
Fibre - 0.0g
Protein - 0.0g
Salt – 0.0g`,"Wholesale price before VAT and discounts (£)":"12.10 [SPECIAL OFFERS RANGE - NO FURTHER DISCOUNTS APPLY]","RRP (£) inc VAT":21.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/BCAA-340_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/BCAA-340_rght.png"},FIELD18:"https://www.dropshipwebhosting.co.uk/image/data/product/additional/BCAA-340_left.png"},{"Product Name":"Creatine","Product code":"CMH500","Quantity ":{" type":"500g powder"},"EAN number":"5060200681893","Pot weight (in grams)":605,"Pot type":"Round pot (Pont 1250ml)  - silver lid","Pot dimensions":"Pot base diameter = 100mm; pot height = 172mm","Label size (see Own Label FAQs page for dimensions)":"Label 1",Ingredients:`500g powder per pot

Contains 100 servings. 

Ingredients: Creatine Monohydrate powder.

A total of 5g Creatine Monohydrate per serving (of which Creatine 4.4g). 
Made by an Informed Manufacturer in an Informed Manufacturer Facility.`,Suitability:`Suitable for vegetarians and vegans
Halal approved`,"Usage guidelines":`Mix 1 slightly heaped scoop powder (5g) with 150ml of water, juice or a sports drink. 
Best consumed after exercise. 
Consume once or twice daily. Powder settles over time, so we recommend weighing the serving for the most accurate measure.`,"Basic product description (add to and adapt for unique content and better rankings)":`Creatine monohydrate drink for increased physical performance (unflavoured):

This creatine formula is an unflavoured, easy-to-mix drink, which contains creatine monohydrate for increased physical performance in terms of speed, power and strength.

Suitable for use after exercise.

It mixes well with water, juice or your chosen sports drink.


Why use creatine?

Muscles use creatine to produce energy.

As a nutrient, creatine has been extensively researched and remains one of the most popular supplements available to modern athletes.

Creatine increases physical performance in successive bursts of short-term, high intensity exercise, making it a favourite with not only athletes, but also those undertaking regular exercise.`,"Nutritional information":"","Wholesale price before VAT and discounts (£)":"15.50 [SPECIAL OFFERS RANGE - NO FURTHER DISCOUNTS APPLY]","RRP (£) inc VAT":25.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/CMH500_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/CMH500_rght.png"},FIELD18:"https://www.dropshipwebhosting.co.uk/image/data/product/additional/CMH500_left.png"},{"Product Name":"Hydrate","Product code":"HYDRA-540","Quantity ":{" type":"540g powder"},"EAN number":"5060200681909","Pot weight (in grams)":645,"Pot type":"Round pot (Pont 1250ml)  - silver lid","Pot dimensions":"Pot base diameter = 100mm; pot height = 172mm","Label size (see Own Label FAQs page for dimensions)":"Label 1",Ingredients:`540g powder per pot

Contains 45 servings. 

Ingredients: Maltodextrin, Acidity Regulator (Citric Acid), Electrolyte Blend (Trisodium Citrate, Sodium Chloride, Potassium Chloride), Flavouring, Natural Colour (Grapeskin Extract Powder), Sweetener (Sucralose).

Vitamins and minerals per 100g:

Potassium - 467mg
Chloride - 1454mg
Sodium - 1788mg
 
Manufactured in the United Kingdom under UK GMP and ISO 22000 standards in an Informed Sports Factory.`,Suitability:`Suitable for vegetarians and vegans
Halal approved`,"Usage guidelines":`Mix 1 flat scoop powder (12g) with 500ml of water, or mix based on required taste.
Powder settles over time, so we recommend weighing the serving for the most accurate measure.
Ideal for use before, during and after exercise.`,"Basic product description (add to and adapt for unique content and better rankings)":`Electrolyte and carbohydrate drink mix for rapid hydration (berry flavour):

A berry flavoured drink mix, which contains an electrolyte and carbohydrate blend designed for rapid hydration. 

It is suitable for use before, during or after exercise.

It tastes great, is easy to mix and is also gentle on the stomach.


Why hydrate?

Maintaining hydration, especially during long periods of exercise, can be difficult.

Ensuring you stay hydrated is not only necessary for your body to function correctly, it is also fundamental for endurance, performance and focus - in fact, a loss in hydration of just 2% equates to a 10% loss in performance.

When exercising, our bodies lose fluids through perspiration. We not only lose water when we exercise, we also lose important minerals (also known as electrolytes) such as potassium, chloride and sodium.

This hydrating drink mix contains an electrolyte blend that includes these minerals. Taking this will help to replenish the body's water and electrolyte levels following the dehydration caused by exercise.`,"Nutritional information":`Nutritional information per 100g

Energy - 1294kJ/309 kcal
Fat - 0.0g
Carbohydrate - 77.3g
of which sugars 4.1g
Fibre - 0.0g
Protein - 0.0g
Salt – 4.5g`,"Wholesale price before VAT and discounts (£)":"5.60 [SPECIAL OFFERS RANGE - NO FURTHER DISCOUNTS APPLY]","RRP (£) inc VAT":12.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/HYDRA-540_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/HYDRA-540_rght.png"},FIELD18:"https://www.dropshipwebhosting.co.uk/image/data/product/additional/HYDRA-540_left.png"},{"Product Name":"Post Workout","Product code":"PW1800","Quantity ":{" type":"1800g powder"},"EAN number":"5060200681923","Pot weight (in grams)":1996,"Pot type":"Round pot (Pont 4000ml)  - silver lid","Pot dimensions":"Pot base diameter = 150mm; pot height = 245mm","Label size (see Own Label FAQs page for dimensions)":"Label 4",Ingredients:`1800g powder per pot

Contains 20 servings. 

Ingredients: Incremental Release Carbohydrate Blend (Maltodextrin, Dextrose, Hydrolysed Waxy Maize Starch); Protein Mix (Micellar Casein (MILK), Hydrolysed Whey Protein (MILK, SOY), Whey Protein Concentrate (MILK, SOY), Milk Protein Concentrate (MILK), Calcium Caseinate (MILK, SOY)); Flexy Combination (Hydrolysed Collagen, Glucosamine Hydrochloride, Vitamin C); Glutamine Blend (Glutamine Peptides (GLUTEN), L-Glutamine); Cocoa Powder; Creatine Monohydrate; BCAA 2:1:1 (L-Leucine, L-Isoleucine, L-Valine); Vitamin and Mineral Mix (Magnesium Carbonate, Potassium Phosphate, Sodium Chloride, Tri-Calcium Phosphate, Ferrous Citrate, Vitamin E, Vitamin B3, Vitamin B5, Vitamin A Acetate, Vitamin B12, Vitamin B2, Vitamin D3, Vitamin B6, Vitamin B1, Folic Acid, Biotin); Flavouring, Stabiliser (Xanthan Gum), Sweetener (Sucralose).

Vitamins and minerals per 100g:

Vitamin A - 178.8µg
Vitamin D - 1.4µg
Vitamin E - 30mg
Vitamin C - 21.9mg
Thiamin - 0.4mg
Riboflavin - 0.4mg
Niacin - 4.7mg
Vitamin B6 - 0.4mg
Folic Acid - 51.8µg
Vitamin B12 - 0.7µg
Biotin - 11.3µg
Pantothenic Acid - 1.1mg
Potassium - 466.6mg
Chloride - 192.3mg
Calcium - 362.6mg
Phosphorus - 397.1mg
Magnesium - 95.5mg
Iron - 4.1mg
Sodium - 127.6mg

Branch Chain Amino Acids (BCAA) per 100g:

Leucine - 3.3g
Isoleucine - 1.7g
Valine - 1.7g

Other Ingredients per 100g:

Hydrolysed Collagen - 5.6g
Creatine Monohydrate - 3.3g
Glutamine Peptides - 3.3g
Glucosamine HCl - 0.5g

Made by an Informed Manufacturer in an Informed Manufacturer Facility.`,Suitability:`Not suitable for vegetarians and vegans
Halal approved`,"Usage guidelines":`Mix 2 scoops (90g) powder in 200ml of water.
Powder settles over time, so we recommend weighing the serving for the most accurate measure.
Best consumed immediately after training / exercise.`,"Basic product description (add to and adapt for unique content and better rankings)":`Post workout formula for improved recovery, phased energy replenishment and rehydration (chocolate flavour):

A delicious chocolate flavour drink mix, specifically formulated for this crucial point of exercise and designed to promote improved recovery, phased energy replenishment and rehydration. 

It includes...

- an incremental release carbohydrate blend (hydrolysed waxy maize starch, dextrose and maltodextrin)
- a protein mix (micellar casein, hydrolysed whey protein, whey protein concentrate, milk protein concentrate and calcium caseinate)
- a flexy combination (hydrolysed collagen, glucosamine hydrochloride and vitamin C)
- a glutamine blend (glutamine peptides and L-Glutamine)
- creatine monohydrate
- BCAA 2:1:1 (L-Leucine, L-Isoleucine and L-Valine)
- vitamins, minerals and electrolytes.

Protein contributes to a growth in muscle mass, the maintenance of muscle mass and the maintenance of normal bones. Click here and here for EFSA scientific opinions.

Vitamin A contributes to normal iron metabolism, the maintenance of normal mucous membranes, the maintenance of normal skin, the maintenance of normal vision, the normal function of the immune system and has a role in the process of cell specialisation. 

Vitamin B1 (thiamin) contributes to normal energy-yielding metabolism, normal functioning of the nervous system, normal psychological function and the normal function of the heart. 

Vitamin B2 (riboflavin) contributes to normal energy-yielding metabolism, normal functioning of the nervous system, the maintenance of normal mucous membranes, the maintenance of normal red blood cells, the maintenance of normal skin, the maintenance of normal vision, the normal metabolism of iron, the protection of cells from oxidative stress and the reduction of tiredness and fatigue.

Vitamin B3 (niacin) contributes to normal psychological function, normal energy-yielding metabolism, normal functioning of the nervous system, the maintenance of normal mucous membranes, the maintenance of normal skin and the reduction of tiredness and fatigue. 

Supplemental folic acid intake increases maternal folate status. Low maternal folate status is a risk factor in the development of neural tube defects in the developing foetus. The target population is women of child-bearing age and the beneficial effect is obtained with a supplemental folic acid daily intake of 400 μg for at least one month before and up to three months after conception. 

Vitamin B5 (pantothenic acid) contributes to normal energy-yielding metabolism, normal mental performance, normal synthesis and metabolism of steroid hormones, vitamin D and some neurotransmitters, and the reduction of tiredness and fatigue.

Vitamin B6 contributes to the normal function of the immune system, the regulation of hormonal activity, normal cysteine synthesis, normal energy-yielding metabolism, normal homocysteine metabolism, normal protein and glycogen metabolism and the reduction of tiredness and fatigue.

Vitamin B7 (biotin) contributes to normal energy-yielding metabolism, normal functioning of the nervous system, normal macronutrient metabolism, normal psychological function, normal hair and skin and the maintenance of normal mucous membranes. 

Folic acid contributes to normal psychological function, the normal function of the immune system, the reduction of tiredness and fatigue, normal homocysteine metabolism, normal amino acid synthesis, normal blood formation, the process of cell division and maternal tissue growth during pregnancy.

Vitamin B12 contributes to normal energy-yielding metabolism, normal functioning of the nervous system, normal homocysteine metabolism, normal psychological function, normal red blood cell formation, normal function of the immune system, the reduction of tiredness and fatigue and it has a role in the process of cell division. 

Vitamin C contributes to maintaining the normal function of the immune system. It also contributes to normal collagen formation for the normal function of blood vessels, bones, cartilage, gums, skin and teeth, normal energy-yielding metabolism, normal functioning of the nervous system, normal psychological function, protection of cells from oxidative stress, the reduction of tiredness and fatigue, the regeneration of the reduced form of vitamin E and increases iron absorption. 

Vitamin D contributes to the normal function of the immune system and healthy inflammatory response, normal absorption/utilisation of calcium and phosphorus, normal blood calcium levels, the maintenance of normal bones, the maintenance of normal muscle function, the maintenance of normal teeth, it has a role in the process of cell division and is needed for normal growth and development of bone in children. 

Vitamin E contributes to the protection of cells from oxidative stress. 

Potassium contributes to normal functioning of the nervous system, normal muscle function and to the maintenance of normal blood pressure. 

Chloride contributes to normal digestion by production of hydrochloric acid in the stomach. 
​
Calcium contributes to normal energy-yielding metabolism, normal muscle function, normal neurotransmission, normal function of digestive enzymes and the maintenance of normal bones. 

Phosphorus contributes to normal energy-yielding metabolism, normal function of cell membranes, the maintenance of normal bones and the maintenance of normal teeth. 

Magnesium contributes to a reduction of tiredness and fatigue, electrolyte balance, normal energy-yielding metabolism, normal functioning of the nervous system, normal muscle function, normal protein synthesis, normal psychological function, the maintenance of normal bones and teeth, and it has a role in the process of cell division. 

Iron contributes to normal cognitive function, normal energy-yielding metabolism, normal formation of red blood cells and haemoglobin, normal oxygen transport in the body, normal function of the immune system, the reduction of tiredness and fatigue, the process of cell division and to the normal cognitive development of children. `,"Nutritional information":`Nutritional information per 100g

Energy - 1476kJ/353 kcal
Fat - 1.3g
of which saturates - 0.5g
Monounsaturates - 0.0g
Polyunsaturates - 0.0g
Carbohydrate - 51.8g
of which sugars 24.3g
Fibre - 0.0g
Protein - 33.3g
Salt – 0.35g`,"Wholesale price before VAT and discounts (£)":"22.00 [SPECIAL OFFERS RANGE - NO FURTHER DISCOUNTS APPLY]","RRP (£) inc VAT":34.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/PW1800_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/PW1800_rght.png"},FIELD18:"https://www.dropshipwebhosting.co.uk/image/data/product/additional/PW1800_left.png"},{"Product Name":"Workout","Product code":"PWT-440","Quantity ":{" type":"440g powder"},"EAN number":"5060200681916","Pot weight (in grams)":530,"Pot type":"Round pot (Pont 750ml)  - silver lid","Pot dimensions":"Pot base diameter = 100mm; pot height = 110mm","Label size (see Own Label FAQs page for dimensions)":"Label 3",Ingredients:`440g powder per pot

Contains 20 - 80 servings. 

Ingredients: Nitric Oxide Combination: (L-Arginine Aspartate, L-Citrulline Malate, Alpha Lipoic Acid, Beetroot Nitrate , Vitamin C, Vitamin E); Carbohydrate Combination: (Maltodextrine, Dextrose); Alertness & Vitality Blend: (Beta Alanine, L-Taurine, L-Tyrosine, Caffeine Anhydrous Powder, Vitamin B3, Biotin, Vitamin B12); Creatine Blend: (Creatine Monohydrate, Creatine Hydrochloride); Magnesium Phosphate, Sodium Bicarbonate, Flavouring, Sweetener (Sucralose), Natural Colour (Beta Carotene).

Vitamins and minerals per 100g:

Vitamin E - 30mg
Vitamin C - 200mg
Niacin - 40mg
Vitamin B12 - 6.3μg
Biotin - 125μg
Phosphorus - 614mg
Magnesium - 382mg
Sodium - 387mg

Other ingredients per 100g:

L-Arginine Aspartate - 750mg
L-Citrulline Malate - 750mg
L-Taurine - 600mg
Beetroot Nitrate (Extract 0.8%) - 500mg
Creatine (Monohydrate and Hydrochloride) - 500mg
Beta Alanine - 400mg
L-Tyrosine - 63mg
Alpha Lipoic Acid - 40mg
Caffeine Anhydrous Powder - 40mg
 
Made by an Informed Manufacturer in an Informed Manufacturer Facility.`,Suitability:`Suitable for vegetarians and vegans
Halal approved`,"Usage guidelines":`For endurance training take 5.5g (one scoop) mixed with 100ml water, 30 minutes before exercise or a race.

For strength and weight training take 5.5g - 22g (one to four scoops) mixed with 100ml - 400ml water, 30 minutes before exercise or competition.

For hydration and performance during exercise mix 5.5g to 11g (one or two scoops) with 100ml - 200ml water and sip during exercise.`,"Basic product description (add to and adapt for unique content and better rankings)":`Nitric oxide, amino acid and creatine blend plus caffeine, vitamins and minerals (orange flavour):

A pre-workout formula that incorporates... 

- a Nitric Oxide (NO) combination: L-Arginine aspartate, L-Citrulline malate, Alpha Lipoic Acid, beetroot nitrate, vitamin C and vitamin E
- a carbohydrate combination: maltodextrin and dextrose
- an alertness and vitality blend: Beta alanine, L-Taurine, L-Tyrosine, caffeine anhydrous powder, vitamin B3, biotin and vitamin B12
- a creatine blend: creatine monohydrate and creatine hydrochloride.

Vitamin B6 contributes to normal cysteine synthesis, normal energy-yielding metabolism, normal functioning of the nervous system, normal homocysteine metabolism, normal protein and glycogen metabolism, normal psychological function, normal red blood cell formation, normal function of the immune system, the reduction of tiredness and fatigue and the regulation of hormonal activity. 

Vitamin B12: Vitamin B12 contributes to normal energy-yielding metabolism, normal functioning of the nervous system, normal homocysteine metabolism, normal psychological function, normal red blood cell formation, normal function of the immune system, the reduction of tiredness and fatigue and it has a role in the process of cell division. 

Vitamin C contributes to maintaining the normal function of the immune system. It also contributes to normal collagen formation for the normal function of blood vessels, bones, cartilage, gums, skin and teeth, normal energy-yielding metabolism, normal functioning of the nervous system, normal psychological function, protection of cells from oxidative stress, the reduction of tiredness and fatigue, the regeneration of the reduced form of vitamin E and increases iron absorption. 

Vitamin E contributes to the protection of cells from oxidative stress. 

Biotin contributes to normal energy-yielding metabolism, normal functioning of the nervous system, normal macronutrient metabolism, normal psychological function, normal hair and skin and the maintenance of normal mucous membranes. 

Creatine increases physical performance in successive bursts of short-term, high intensity exercise, and daily creatine consumption can enhance the effect of resistance training on muscle strength in adults over the age of 55. 

Magnesium contributes to a reduction of tiredness and fatigue, electrolyte balance, normal energy-yielding metabolism, normal functioning of the nervous system, normal muscle function, normal protein synthesis, normal psychological function, the maintenance of normal bones and teeth, and it has a role in the process of cell division. 

Niacin contributes to normal psychological function, normal energy-yielding metabolism, normal functioning of the nervous system, the maintenance of normal mucous membranes, the maintenance of normal skin and the reduction of tiredness and fatigue. 

Phosphorus contributes to normal energy-yielding metabolism, normal function of cell membranes, the maintenance of normal bones and the maintenance of normal teeth. `,"Nutritional information":`Nutritional information per 100g

Energy - 434kJ/104 kcal
Fat - 0.0g
Carbohydrate - 25.9g
of which sugars 10.4g
Protein - 0.0g
Salt – 0.97g`,"Wholesale price before VAT and discounts (£)":"14.10 [SPECIAL OFFERS RANGE - NO FURTHER DISCOUNTS APPLY]","RRP (£) inc VAT":25.99,"Product image front":"https://www.dropshipwebhosting.co.uk/image/data/product/main/PWT-440_front.png","Product image back ":{" sides":"https://www.dropshipwebhosting.co.uk/image/data/product/additional/PWT-440_rght.png"},FIELD18:"https://www.dropshipwebhosting.co.uk/image/data/product/additional/PWT-440_left.png"}],sy=JSON.stringify(ly),Qr=JSON.parse(sy);console.log(Qr);function uy(){return console.log(Qr),console.log(Qr[0]),b.jsx("main",{className:"max-w-7xl mx-auto px-4 pb-12 pt-32",children:b.jsx("div",{className:"grid gap-y-8 gap-x-6 grid-cols-[repeat(auto-fit,minmax(250px,1fr))]",children:Qr.map(i=>b.jsx(oy,{product:i},i["EAN Number"]))})})}var um="basil",cy=function(a){return a===3?"v3":a},cm="https://js.stripe.com",dy="".concat(cm,"/").concat(um,"/stripe.js"),my=/^https:\/\/js\.stripe\.com\/v3\/?(\?.*)?$/,fy=/^https:\/\/js\.stripe\.com\/(v3|[a-z]+)\/stripe\.js(\?.*)?$/;var py=function(a){return my.test(a)||fy.test(a)},hy=function(){for(var a=document.querySelectorAll('script[src^="'.concat(cm,'"]')),s=0;s<a.length;s++){var u=a[s];if(py(u.src))return u}return null},Rd=function(a){var s="",u=document.createElement("script");u.src="".concat(dy).concat(s);var c=document.head||document.body;if(!c)throw new Error("Expected document.body not to be null. Stripe.js requires a <body> element.");return c.appendChild(u),u},gy=function(a,s){!a||!a._registerWrapper||a._registerWrapper({name:"stripe-js",version:"7.3.1",startTime:s})},Ur=null,po=null,ho=null,yy=function(a){return function(s){a(new Error("Failed to load Stripe.js",{cause:s}))}},vy=function(a,s){return function(){window.Stripe?a(window.Stripe):s(new Error("Stripe.js not available"))}},wy=function(a){return Ur!==null?Ur:(Ur=new Promise(function(s,u){if(typeof window>"u"||typeof document>"u"){s(null);return}if(window.Stripe){s(window.Stripe);return}try{var c=hy();if(!(c&&a)){if(!c)c=Rd(a);else if(c&&ho!==null&&po!==null){var m;c.removeEventListener("load",ho),c.removeEventListener("error",po),(m=c.parentNode)===null||m===void 0||m.removeChild(c),c=Rd(a)}}ho=vy(s,u),po=yy(u),c.addEventListener("load",ho),c.addEventListener("error",po)}catch(h){u(h);return}}),Ur.catch(function(s){return Ur=null,Promise.reject(s)}))},by=function(a,s,u){if(a===null)return null;var c=s[0],m=c.match(/^pk_test/),h=cy(a.version),y=um;m&&h!==y&&console.warn("Stripe.js@".concat(h," was loaded on the page, but @stripe/stripe-js@").concat("7.3.1"," expected Stripe.js@").concat(y,". This may result in unexpected behavior. For more information, see https://docs.stripe.com/sdks/stripejs-versioning"));var p=a.apply(void 0,s);return gy(p,u),p},Gr,dm=!1,mm=function(){return Gr||(Gr=wy(null).catch(function(a){return Gr=null,Promise.reject(a)}),Gr)};Promise.resolve().then(function(){return mm()}).catch(function(i){dm||console.warn(i)});var Py=function(){for(var a=arguments.length,s=new Array(a),u=0;u<a;u++)s[u]=arguments[u];dm=!0;var c=Date.now();return mm().then(function(m){return by(m,s,c)})};const xy=Py("pk_test_51RaNMw2MY0KaCQMzRrW5nWQQmb6Y1xyNG1q1t7Aan1s8y7kFxtMvmcUOCjz4MXwaw4Mzj4xIRSWxjREnmPM870uL00D5R92rjf");async function ky(){(await xy).redirectToCheckout({lineItems:[{price:"price_1RaNon2MY0KaCQMzxghyDyOk",quantity:1}],mode:"payment",successUrl:"http://localhost:5173/success",cancelUrl:"http://localhost:5173/cart"}).then(a=>{a.error&&console.log(a.error)}).catch(a=>{console.error(a)})}function Sy(){const i=bo(u=>u.cartState.cartList),a=bo(u=>u.cartState.total),s=i.length===0;return b.jsxs("main",{className:"font-sans bg-secondary min-h-screen max-w-5xl mx-auto px-4 pb-12 pt-40",children:[b.jsxs("div",{className:"mb-10 flex items-center gap-4",children:[b.jsx($d,{className:"w-8 h-8 text-primary"}),b.jsxs("div",{children:[b.jsx("h1",{className:"font-heading text-3xl font-medium text-primary mb-1",children:"Your Shopping Cart"}),b.jsx("p",{className:"text-gray-600 text-base",children:"Secure your wellness essentials in just a few clicks."})]})]}),s?b.jsxs("div",{className:"bg-white p-6 rounded-xl text-center shadow",children:[b.jsx("p",{className:"text-lg text-gray-600 mb-2",children:"Your cart is currently empty."}),b.jsx("p",{className:"text-sm text-gray-500",children:"Explore our products and start adding items!"})]}):b.jsxs(b.Fragment,{children:[b.jsx("div",{className:"space-y-6",children:i.map(u=>b.jsx(ay,{product:u},u["EAN number"]))}),b.jsxs("div",{className:"mt-10 bg-white rounded-xl p-6 shadow flex flex-col md:flex-row justify-between items-center gap-4",children:[b.jsxs("div",{className:"text-center md:text-left",children:[b.jsx("h2",{className:"font-heading text-xl font-semibold text-gray-800",children:"Total:"}),b.jsxs("p",{className:"text-2xl font-bold text-primary mt-1",children:["£",a.toFixed(2)]})]}),b.jsx("button",{className:"bg-primary hover:bg-teal-800 text-white px-6 py-3 rounded-md font-semibold shadow-md transition",onClick:ky,children:"Proceed to Checkout"})]})]})]})}const Wr=["https://www.dropshipwebhosting.co.uk/image/data/product/main/SN099B_front.png","https://www.dropshipwebhosting.co.uk/image/data/product/main/KO60_front.png","https://www.dropshipwebhosting.co.uk/image/data/product/main/052L-00_front.png","https://www.dropshipwebhosting.co.uk/image/data/product/main/DF120_front.png","https://www.dropshipwebhosting.co.uk/image/data/product/main/DM8871_front.png"];function Ey(){const[i,a]=C.useState(0);C.useEffect(()=>{const c=setInterval(()=>{a(m=>(m+1)%Wr.length)},4e3);return()=>clearInterval(c)},[]);const s=()=>{a((i-1+Wr.length)%Wr.length)},u=()=>{a((i+1)%Wr.length)};return b.jsxs("div",{className:"relative w-screen h-[400px] md:h-[500px] overflow-hidden",children:[Wr.map((c,m)=>b.jsxs("div",{className:`absolute inset-0 transition-opacity duration-1000 ${m===i?"opacity-100":"opacity-0"}`,children:[b.jsx("div",{className:"w-full h-full flex items-center justify-center bg-white p-8 md:p-12",children:b.jsx("img",{src:c,alt:`Slide ${m+1}`,className:"max-h-full max-w-full object-contain"})}),b.jsxs("div",{className:"absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-transparent  flex flex-col items-center justify-center text-center text-white p-4",children:[b.jsx("h2",{className:"text-3xl md:text-5xl font-heading mb-2 drop-shadow-lg",children:"Premium Supplements"}),b.jsx("p",{className:"text-lg md:text-xl mb-4 max-w-xl drop-shadow-md",children:"Support your health & well-being naturally with VitaEssence."}),b.jsx("a",{href:"/products",className:"bg-primary hover:bg-teal-800 text-white font-semibold px-5 py-2 rounded transition drop-shadow",children:"Shop Now"})]})]},m)),b.jsx("button",{onClick:s,className:"absolute top-1/2 left-4 -translate-y-1/2 bg-black/50 text-white px-3 py-1 rounded hover:bg-black/70 transition",children:"←"}),b.jsx("button",{onClick:u,className:"absolute top-1/2 right-4 -translate-y-1/2 bg-black/50 text-white px-3 py-1 rounded hover:bg-black/70 transition",children:"→"})]})}function Cy(){const i=[{title:"Free UK Delivery",text:"We offer free, fast delivery anywhere in the UK, with no hidden fees and no minimum spend. Shopping made simple and affordable.",icon:b.jsx(yg,{className:"w-12 h-12 text-primary mb-4"})},{title:"Premium Quality",text:"All our supplements are produced using top-grade ingredients and rigorous quality control, ensuring you get the very best for your health.",icon:b.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"w-12 h-12 text-primary mb-4",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:2,children:b.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M12 6l3.09 6.26L22 13l-5 4.87L18.18 22 12 18.27 5.82 22 7 17.87 2 13l6.91-1.74L12 6z"})})},{title:"Dedicated Support",text:"Our friendly customer support team is here 7 days a week to assist you with any questions, from orders to advice about our products.",icon:b.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"w-12 h-12 text-primary mb-4",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:2,children:b.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M18.364 5.636a9 9 0 11-12.728 0M12 7v5l3 3"})})}];return b.jsx("section",{className:"max-w-7xl mx-auto px-4 py-16 grid gap-8 md:grid-cols-3",children:i.map((a,s)=>b.jsxs("div",{className:"bg-white border border-gray-200 rounded-2xl shadow hover:shadow-lg p-8 text-center transition",children:[a.icon,b.jsx("h3",{className:"font-heading text-xl font-semibold text-primary mb-3",children:a.title}),b.jsx("p",{className:"text-gray-700 leading-relaxed",children:a.text})]},s))})}function Ny(){return b.jsxs("main",{className:"font-sans bg-secondary min-h-screen pt-44 px-4 flex flex-col items-center text-center",children:[b.jsx("h1",{className:"font-heading text-4xl md:text-5xl text-primary mb-4",children:"Welcome to VitaEssence"}),b.jsx("p",{className:"text-lg md:text-xl text-gray-700 mb-8 max-w-xl",children:"Discover our premium supplements for a healthier, more vibrant you."}),b.jsx(Ey,{}),b.jsx("div",{children:b.jsx(Cy,{})})]})}function Ay(){var p,w;const{id:i}=Up(),a=es(),[s,u]=C.useState(0),c=Qr.find(S=>S["EAN number"]===i);if(!c)return b.jsxs("main",{className:"font-sans bg-secondary min-h-screen max-w-5xl mx-auto pt-32 pb-12 px-4 text-center",children:[b.jsx("h1",{className:"font-heading text-3xl md:text-4xl text-primary mb-4",children:"Product Not Found"}),b.jsx("p",{className:"text-gray-700 mb-8",children:"Oops! We couldn’t find the product you’re looking for."}),b.jsx(bn,{to:"/products",className:"inline-block bg-primary hover:bg-teal-800 text-white px-6 py-3 rounded-md font-semibold transition",children:"Back to Products"})]});const m=[c["Product image front"],(p=c["Product image back "])==null?void 0:p[" sides"]].filter(Boolean),h=()=>u(S=>S===0?m.length-1:S-1),y=()=>u(S=>S===m.length-1?0:S+1);return b.jsxs("main",{className:"font-sans bg-secondary min-h-screen max-w-6xl mx-auto pt-44 pb-12 px-4",children:[b.jsxs("div",{className:"flex flex-col md:flex-row md:items-start gap-10",children:[b.jsxs("div",{className:"relative w-full md:w-1/2 max-w-md mx-auto border border-gray-200 rounded-xl shadow overflow-hidden",children:[b.jsx("img",{src:m[s],alt:c["Product Name"],className:"w-full object-contain"}),m.length>1&&b.jsxs(b.Fragment,{children:[b.jsx("button",{onClick:h,className:"absolute left-2 top-1/2 -translate-y-1/2 bg-gray-700/50 text-white p-2 rounded-full hover:bg-gray-800 transition",children:"←"}),b.jsx("button",{onClick:y,className:"absolute right-2 top-1/2 -translate-y-1/2 bg-gray-700/50 text-white p-2 rounded-full hover:bg-gray-800 transition",children:"→"})]})]}),b.jsxs("div",{className:"flex-1 bg-white border border-gray-200 rounded-2xl shadow p-8",children:[b.jsx("h1",{className:"font-heading text-3xl md:text-4xl text-primary mb-4",children:c["Product Name"]}),b.jsxs("p",{className:"text-lg text-gray-800 mb-2",children:[b.jsx("span",{className:"font-semibold",children:"Product Code:"})," ",c["Product code"]]}),b.jsxs("p",{className:"text-lg text-gray-800 mb-2",children:[b.jsx("span",{className:"font-semibold",children:"Quantity:"})," ",(w=c["Quantity "])==null?void 0:w[" type"]]}),b.jsxs("p",{className:"text-lg text-gray-800 mb-2",children:[b.jsx("span",{className:"font-semibold",children:"Pot Weight:"})," ",c["Pot weight (in grams)"],"g"]}),b.jsxs("p",{className:"text-lg text-gray-800 mb-2",children:[b.jsx("span",{className:"font-semibold",children:"Pot Type:"})," ",c["Pot type"]]}),b.jsxs("p",{className:"text-lg text-gray-800 mb-2",children:[b.jsx("span",{className:"font-semibold",children:"Pot Dimensions:"})," ",c["Pot dimensions"]]}),b.jsxs("p",{className:"text-2xl font-bold text-gray-900 my-4",children:["£",c["RRP (£) inc VAT"].toFixed(2)]}),b.jsxs("div",{className:"flex gap-4",children:[b.jsx("button",{onClick:()=>a(sm(c)),className:"bg-primary hover:bg-teal-800 text-white px-6 py-3 rounded-md font-semibold transition",children:"Add to Cart"}),b.jsx("button",{onClick:()=>a(os(c)),className:"bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-md font-semibold transition",children:"Remove"})]})]})]}),b.jsxs("div",{className:"mt-10 bg-white border border-gray-200 rounded-2xl shadow p-8",children:[b.jsx("h2",{className:"font-heading text-2xl text-primary mb-4",children:"Description"}),b.jsx("p",{className:"text-gray-700 mb-4 whitespace-pre-line",children:c["Basic product description (add to and adapt for unique content and better rankings)"]}),b.jsx("h2",{className:"font-heading text-2xl text-primary mb-4",children:"Suitability"}),b.jsx("p",{className:"text-gray-700 mb-4 whitespace-pre-line",children:c.Suitability}),b.jsx("h2",{className:"font-heading text-2xl text-primary mb-4",children:"Usage Guidelines"}),b.jsx("p",{className:"text-gray-700 mb-4 whitespace-pre-line",children:c["Usage guidelines"]}),b.jsx("h2",{className:"font-heading text-2xl text-primary mb-4",children:"Ingredients"}),b.jsx("div",{className:"bg-gray-100 p-4 rounded-lg overflow-x-auto",children:b.jsx("pre",{className:"text-gray-700 whitespace-pre-wrap",children:c.Ingredients})})]})]})}function Ry(){return b.jsxs("main",{className:"font-sans bg-secondary min-h-screen flex flex-col items-center justify-center px-4 py-20",children:[b.jsx(pg,{className:"w-16 h-16 text-green-500 mb-6"}),b.jsx("h1",{className:"font-heading text-3xl font-bold text-primary mb-4",children:"Thank you for your order!"}),b.jsx("p",{className:"text-gray-700 mb-8 max-w-xl text-center",children:"Your payment has been processed successfully. A confirmation email will be sent shortly. We appreciate your trust in VitaEssence!"}),b.jsx(bn,{to:"/products",className:"bg-primary hover:bg-teal-800 text-white px-6 py-3 rounded-md font-semibold shadow transition",children:"Continue Shopping"})]})}function Ly(){return b.jsxs(ih,{children:[b.jsx(Zt,{path:"/",element:b.jsx(Ny,{})}),b.jsx(Zt,{path:"/products",element:b.jsx(uy,{})}),b.jsx(Zt,{path:"/products/:id",element:b.jsx(Ay,{})}),b.jsx(Zt,{path:"/cart",element:b.jsx(Sy,{})}),b.jsx(Zt,{path:"/success",element:b.jsx(Ry,{})})]})}function Ty(){return b.jsxs("footer",{className:"bg-primary text-white font-sans",children:[b.jsxs("div",{className:"max-w-7xl mx-auto px-4 py-5 grid gap-6 md:grid-cols-3 ",children:[b.jsxs("div",{children:[b.jsx(bn,{to:"/",className:"flex items-center mb-4",children:b.jsx("img",{src:Wd,alt:"VitaEssence Logo",className:"w-36"})}),b.jsx("p",{className:"text-sm leading-relaxed",children:"VitaEssence — Your trusted source for premium supplements delivered with care and quality."})]}),b.jsxs("div",{children:[b.jsx("h3",{className:"font-heading text-lg font-semibold mb-4",children:"Quick Links"}),b.jsxs("ul",{className:"space-y-2",children:[b.jsx("li",{children:b.jsx(bn,{to:"/",className:"hover:underline",children:"Home"})}),b.jsx("li",{children:b.jsx(bn,{to:"/products",className:"hover:underline",children:"Products"})}),b.jsx("li",{children:b.jsx(bn,{to:"/cart",className:"hover:underline",children:"Cart"})})]})]}),b.jsxs("div",{children:[b.jsx("h3",{className:"font-heading text-lg font-semibold mb-4",children:"Follow Us"}),b.jsxs("div",{className:"flex space-x-4",children:[b.jsx("a",{href:"#",className:"hover:text-accent","aria-label":"Facebook",children:b.jsx("svg",{className:"w-6 h-6 fill-current",viewBox:"0 0 24 24",children:b.jsx("path",{d:"M22 12a10 10 0 10-11.5 9.9v-7H8v-3h2.5V9.5c0-2.5 1.5-3.9 3.7-3.9 1.1 0 2.3.2 2.3.2v2.5h-1.3c-1.3 0-1.7.8-1.7 1.6V12H17l-.5 3h-2.5v7A10 10 0 0022 12z"})})}),b.jsx("a",{href:"#",className:"hover:text-accent","aria-label":"Twitter",children:b.jsx("svg",{className:"w-6 h-6 fill-current",viewBox:"0 0 24 24",children:b.jsx("path",{d:"M22.46 6c-.77.35-1.6.58-2.46.69a4.27 4.27 0 001.88-2.35 8.59 8.59 0 01-2.72 1.04 4.26 4.26 0 00-7.32 3.89 12.1 12.1 0 01-8.8-4.46 4.25 4.25 0 001.32 5.68 4.25 4.25 0 01-1.93-.54v.05a4.27 4.27 0 003.42 4.18 4.31 4.31 0 01-1.92.07 4.27 4.27 0 003.98 2.97A8.55 8.55 0 012 19.54a12.09 12.09 0 006.56 1.92c7.87 0 12.17-6.52 12.17-12.17 0-.19-.01-.39-.02-.58A8.7 8.7 0 0022.46 6z"})})}),b.jsx("a",{href:"#",className:"hover:text-accent","aria-label":"Instagram",children:b.jsx("svg",{className:"w-6 h-6 fill-current",viewBox:"0 0 24 24",children:b.jsx("path",{d:"M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 2a3 3 0 013 3v10a3 3 0 01-3 3H7a3 3 0 01-3-3V7a3 3 0 013-3h10zm-5 3a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6zm4.5-.5a1 1 0 110 2 1 1 0 010-2z"})})})]})]})]}),b.jsxs("div",{className:"border-t border-white/30 text-center text-sm py-4",children:["© ",new Date().getFullYear()," VitaEssence. All rights reserved."]})]})}function By(){return b.jsxs("div",{className:"App",children:[b.jsx(vg,{}),b.jsx(Ly,{}),b.jsx(Ty,{})]})}const Fy=Ug({reducer:{cartState:iy}});Hh.createRoot(document.getElementById("root")).render(b.jsx(C.StrictMode,{children:b.jsx(Ah,{children:b.jsx(rg,{store:Fy,children:b.jsx(By,{})})})}));
