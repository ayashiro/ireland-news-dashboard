(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&o(a)}).observe(document,{childList:!0,subtree:!0});function r(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(i){if(i.ep)return;i.ep=!0;const s=r(i);fetch(i.href,s)}})();function m(e,t,r,o){var i=arguments.length,s=i<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,r):o,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(e,t,r,o);else for(var n=e.length-1;n>=0;n--)(a=e[n])&&(s=(i<3?a(s):i>3?a(t,r,s):a(t,r))||s);return i>3&&s&&Object.defineProperty(t,r,s),s}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const A=e=>(t,r)=>{r!==void 0?r.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const nt=globalThis,Lt=nt.ShadowRoot&&(nt.ShadyCSS===void 0||nt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ot=Symbol(),Xt=new WeakMap;let we=class{constructor(t,r,o){if(this._$cssResult$=!0,o!==Ot)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=r}get styleSheet(){let t=this.o;const r=this.t;if(Lt&&t===void 0){const o=r!==void 0&&r.length===1;o&&(t=Xt.get(r)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),o&&Xt.set(r,t))}return t}toString(){return this.cssText}};const rt=e=>new we(typeof e=="string"?e:e+"",void 0,Ot),k=(e,...t)=>{const r=e.length===1?e[0]:t.reduce((o,i,s)=>o+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[s+1],e[0]);return new we(r,e,Ot)},Qe=(e,t)=>{if(Lt)e.adoptedStyleSheets=t.map(r=>r instanceof CSSStyleSheet?r:r.styleSheet);else for(const r of t){const o=document.createElement("style"),i=nt.litNonce;i!==void 0&&o.setAttribute("nonce",i),o.textContent=r.cssText,e.appendChild(o)}},Zt=Lt?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let r="";for(const o of t.cssRules)r+=o.cssText;return rt(r)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:tr,defineProperty:er,getOwnPropertyDescriptor:rr,getOwnPropertyNames:ir,getOwnPropertySymbols:or,getPrototypeOf:sr}=Object,D=globalThis,Jt=D.trustedTypes,ar=Jt?Jt.emptyScript:"",ft=D.reactiveElementPolyfillSupport,K=(e,t)=>e,ct={toAttribute(e,t){switch(t){case Boolean:e=e?ar:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let r=e;switch(t){case Boolean:r=e!==null;break;case Number:r=e===null?null:Number(e);break;case Object:case Array:try{r=JSON.parse(e)}catch{r=null}}return r}},Nt=(e,t)=>!tr(e,t),Qt={attribute:!0,type:String,converter:ct,reflect:!1,useDefault:!1,hasChanged:Nt};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),D.litPropertyMetadata??(D.litPropertyMetadata=new WeakMap);let H=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,r=Qt){if(r.state&&(r.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((r=Object.create(r)).wrapped=!0),this.elementProperties.set(t,r),!r.noAccessor){const o=Symbol(),i=this.getPropertyDescriptor(t,o,r);i!==void 0&&er(this.prototype,t,i)}}static getPropertyDescriptor(t,r,o){const{get:i,set:s}=rr(this.prototype,t)??{get(){return this[r]},set(a){this[r]=a}};return{get:i,set(a){const n=i==null?void 0:i.call(this);s==null||s.call(this,a),this.requestUpdate(t,n,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Qt}static _$Ei(){if(this.hasOwnProperty(K("elementProperties")))return;const t=sr(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(K("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(K("properties"))){const r=this.properties,o=[...ir(r),...or(r)];for(const i of o)this.createProperty(i,r[i])}const t=this[Symbol.metadata];if(t!==null){const r=litPropertyMetadata.get(t);if(r!==void 0)for(const[o,i]of r)this.elementProperties.set(o,i)}this._$Eh=new Map;for(const[r,o]of this.elementProperties){const i=this._$Eu(r,o);i!==void 0&&this._$Eh.set(i,r)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const r=[];if(Array.isArray(t)){const o=new Set(t.flat(1/0).reverse());for(const i of o)r.unshift(Zt(i))}else t!==void 0&&r.push(Zt(t));return r}static _$Eu(t,r){const o=r.attribute;return o===!1?void 0:typeof o=="string"?o:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var t;this._$ES=new Promise(r=>this.enableUpdating=r),this._$AL=new Map,this._$E_(),this.requestUpdate(),(t=this.constructor.l)==null||t.forEach(r=>r(this))}addController(t){var r;(this._$EO??(this._$EO=new Set)).add(t),this.renderRoot!==void 0&&this.isConnected&&((r=t.hostConnected)==null||r.call(t))}removeController(t){var r;(r=this._$EO)==null||r.delete(t)}_$E_(){const t=new Map,r=this.constructor.elementProperties;for(const o of r.keys())this.hasOwnProperty(o)&&(t.set(o,this[o]),delete this[o]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Qe(t,this.constructor.elementStyles),t}connectedCallback(){var t;this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(t=this._$EO)==null||t.forEach(r=>{var o;return(o=r.hostConnected)==null?void 0:o.call(r)})}enableUpdating(t){}disconnectedCallback(){var t;(t=this._$EO)==null||t.forEach(r=>{var o;return(o=r.hostDisconnected)==null?void 0:o.call(r)})}attributeChangedCallback(t,r,o){this._$AK(t,o)}_$ET(t,r){var s;const o=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,o);if(i!==void 0&&o.reflect===!0){const a=(((s=o.converter)==null?void 0:s.toAttribute)!==void 0?o.converter:ct).toAttribute(r,o.type);this._$Em=t,a==null?this.removeAttribute(i):this.setAttribute(i,a),this._$Em=null}}_$AK(t,r){var s,a;const o=this.constructor,i=o._$Eh.get(t);if(i!==void 0&&this._$Em!==i){const n=o.getPropertyOptions(i),l=typeof n.converter=="function"?{fromAttribute:n.converter}:((s=n.converter)==null?void 0:s.fromAttribute)!==void 0?n.converter:ct;this._$Em=i;const d=l.fromAttribute(r,n.type);this[i]=d??((a=this._$Ej)==null?void 0:a.get(i))??d,this._$Em=null}}requestUpdate(t,r,o,i=!1,s){var a;if(t!==void 0){const n=this.constructor;if(i===!1&&(s=this[t]),o??(o=n.getPropertyOptions(t)),!((o.hasChanged??Nt)(s,r)||o.useDefault&&o.reflect&&s===((a=this._$Ej)==null?void 0:a.get(t))&&!this.hasAttribute(n._$Eu(t,o))))return;this.C(t,r,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,r,{useDefault:o,reflect:i,wrapped:s},a){o&&!(this._$Ej??(this._$Ej=new Map)).has(t)&&(this._$Ej.set(t,a??r??this[t]),s!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||o||(r=void 0),this._$AL.set(t,r)),i===!0&&this._$Em!==t&&(this._$Eq??(this._$Eq=new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(r){Promise.reject(r)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var o;if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[s,a]of this._$Ep)this[s]=a;this._$Ep=void 0}const i=this.constructor.elementProperties;if(i.size>0)for(const[s,a]of i){const{wrapped:n}=a,l=this[s];n!==!0||this._$AL.has(s)||l===void 0||this.C(s,void 0,a,l)}}let t=!1;const r=this._$AL;try{t=this.shouldUpdate(r),t?(this.willUpdate(r),(o=this._$EO)==null||o.forEach(i=>{var s;return(s=i.hostUpdate)==null?void 0:s.call(i)}),this.update(r)):this._$EM()}catch(i){throw t=!1,this._$EM(),i}t&&this._$AE(r)}willUpdate(t){}_$AE(t){var r;(r=this._$EO)==null||r.forEach(o=>{var i;return(i=o.hostUpdated)==null?void 0:i.call(o)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(r=>this._$ET(r,this[r]))),this._$EM()}updated(t){}firstUpdated(t){}};H.elementStyles=[],H.shadowRootOptions={mode:"open"},H[K("elementProperties")]=new Map,H[K("finalized")]=new Map,ft==null||ft({ReactiveElement:H}),(D.reactiveElementVersions??(D.reactiveElementVersions=[])).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const nr={attribute:!0,type:String,converter:ct,reflect:!1,hasChanged:Nt},lr=(e=nr,t,r)=>{const{kind:o,metadata:i}=r;let s=globalThis.litPropertyMetadata.get(i);if(s===void 0&&globalThis.litPropertyMetadata.set(i,s=new Map),o==="setter"&&((e=Object.create(e)).wrapped=!0),s.set(r.name,e),o==="accessor"){const{name:a}=r;return{set(n){const l=t.get.call(this);t.set.call(this,n),this.requestUpdate(a,l,e,!0,n)},init(n){return n!==void 0&&this.C(a,void 0,e,n),n}}}if(o==="setter"){const{name:a}=r;return function(n){const l=this[a];t.call(this,n),this.requestUpdate(a,l,e,!0,n)}}throw Error("Unsupported decorator location: "+o)};function f(e){return(t,r)=>typeof r=="object"?lr(e,t,r):((o,i,s)=>{const a=i.hasOwnProperty(s);return i.constructor.createProperty(s,o),a?Object.getOwnPropertyDescriptor(i,s):void 0})(e,t,r)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function g(e){return f({...e,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ae=(e,t,r)=>(r.configurable=!0,r.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,r),r);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Ee(e,t){return(r,o,i)=>{const s=a=>{var n;return((n=a.renderRoot)==null?void 0:n.querySelector(e))??null};return Ae(r,o,{get(){return s(this)}})}}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function dr(e){return(t,r)=>{const{slot:o,selector:i}=e??{},s="slot"+(o?`[name=${o}]`:":not([name])");return Ae(t,r,{get(){var l;const a=(l=this.renderRoot)==null?void 0:l.querySelector(s),n=(a==null?void 0:a.assignedElements(e))??[];return i===void 0?n:n.filter(d=>d.matches(i))}})}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const G=globalThis,te=e=>e,ht=G.trustedTypes,ee=ht?ht.createPolicy("lit-html",{createHTML:e=>e}):void 0,Se="$lit$",T=`lit$${Math.random().toFixed(9).slice(2)}$`,Ce="?"+T,cr=`<${Ce}>`,B=document,J=()=>B.createComment(""),Q=e=>e===null||typeof e!="object"&&typeof e!="function",Bt=Array.isArray,hr=e=>Bt(e)||typeof(e==null?void 0:e[Symbol.iterator])=="function",vt=`[ 	
\f\r]`,W=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,re=/-->/g,ie=/>/g,z=RegExp(`>|${vt}(?:([^\\s"'>=/]+)(${vt}*=${vt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),oe=/'/g,se=/"/g,Ie=/^(?:script|style|textarea|title)$/i,ur=e=>(t,...r)=>({_$litType$:e,strings:t,values:r}),p=ur(1),M=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),ae=new WeakMap,L=B.createTreeWalker(B,129);function ke(e,t){if(!Bt(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return ee!==void 0?ee.createHTML(t):t}const pr=(e,t)=>{const r=e.length-1,o=[];let i,s=t===2?"<svg>":t===3?"<math>":"",a=W;for(let n=0;n<r;n++){const l=e[n];let d,u,c=-1,b=0;for(;b<l.length&&(a.lastIndex=b,u=a.exec(l),u!==null);)b=a.lastIndex,a===W?u[1]==="!--"?a=re:u[1]!==void 0?a=ie:u[2]!==void 0?(Ie.test(u[2])&&(i=RegExp("</"+u[2],"g")),a=z):u[3]!==void 0&&(a=z):a===z?u[0]===">"?(a=i??W,c=-1):u[1]===void 0?c=-2:(c=a.lastIndex-u[2].length,d=u[1],a=u[3]===void 0?z:u[3]==='"'?se:oe):a===se||a===oe?a=z:a===re||a===ie?a=W:(a=z,i=void 0);const v=a===z&&e[n+1].startsWith("/>")?" ":"";s+=a===W?l+cr:c>=0?(o.push(d),l.slice(0,c)+Se+l.slice(c)+T+v):l+T+(c===-2?n:v)}return[ke(e,s+(e[r]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),o]};class tt{constructor({strings:t,_$litType$:r},o){let i;this.parts=[];let s=0,a=0;const n=t.length-1,l=this.parts,[d,u]=pr(t,r);if(this.el=tt.createElement(d,o),L.currentNode=this.el.content,r===2||r===3){const c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(i=L.nextNode())!==null&&l.length<n;){if(i.nodeType===1){if(i.hasAttributes())for(const c of i.getAttributeNames())if(c.endsWith(Se)){const b=u[a++],v=i.getAttribute(c).split(T),y=/([.?@])?(.*)/.exec(b);l.push({type:1,index:s,name:y[2],strings:v,ctor:y[1]==="."?fr:y[1]==="?"?vr:y[1]==="@"?br:ut}),i.removeAttribute(c)}else c.startsWith(T)&&(l.push({type:6,index:s}),i.removeAttribute(c));if(Ie.test(i.tagName)){const c=i.textContent.split(T),b=c.length-1;if(b>0){i.textContent=ht?ht.emptyScript:"";for(let v=0;v<b;v++)i.append(c[v],J()),L.nextNode(),l.push({type:2,index:++s});i.append(c[b],J())}}}else if(i.nodeType===8)if(i.data===Ce)l.push({type:2,index:s});else{let c=-1;for(;(c=i.data.indexOf(T,c+1))!==-1;)l.push({type:7,index:s}),c+=T.length-1}s++}}static createElement(t,r){const o=B.createElement("template");return o.innerHTML=t,o}}function j(e,t,r=e,o){var a,n;if(t===M)return t;let i=o!==void 0?(a=r._$Co)==null?void 0:a[o]:r._$Cl;const s=Q(t)?void 0:t._$litDirective$;return(i==null?void 0:i.constructor)!==s&&((n=i==null?void 0:i._$AO)==null||n.call(i,!1),s===void 0?i=void 0:(i=new s(e),i._$AT(e,r,o)),o!==void 0?(r._$Co??(r._$Co=[]))[o]=i:r._$Cl=i),i!==void 0&&(t=j(e,i._$AS(e,t.values),i,o)),t}class mr{constructor(t,r){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=r}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:r},parts:o}=this._$AD,i=((t==null?void 0:t.creationScope)??B).importNode(r,!0);L.currentNode=i;let s=L.nextNode(),a=0,n=0,l=o[0];for(;l!==void 0;){if(a===l.index){let d;l.type===2?d=new q(s,s.nextSibling,this,t):l.type===1?d=new l.ctor(s,l.name,l.strings,this,t):l.type===6&&(d=new gr(s,this,t)),this._$AV.push(d),l=o[++n]}a!==(l==null?void 0:l.index)&&(s=L.nextNode(),a++)}return L.currentNode=B,i}p(t){let r=0;for(const o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(t,o,r),r+=o.strings.length-2):o._$AI(t[r])),r++}}class q{get _$AU(){var t;return((t=this._$AM)==null?void 0:t._$AU)??this._$Cv}constructor(t,r,o,i){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=t,this._$AB=r,this._$AM=o,this.options=i,this._$Cv=(i==null?void 0:i.isConnected)??!0}get parentNode(){let t=this._$AA.parentNode;const r=this._$AM;return r!==void 0&&(t==null?void 0:t.nodeType)===11&&(t=r.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,r=this){t=j(this,t,r),Q(t)?t===h||t==null||t===""?(this._$AH!==h&&this._$AR(),this._$AH=h):t!==this._$AH&&t!==M&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):hr(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==h&&Q(this._$AH)?this._$AA.nextSibling.data=t:this.T(B.createTextNode(t)),this._$AH=t}$(t){var s;const{values:r,_$litType$:o}=t,i=typeof o=="number"?this._$AC(t):(o.el===void 0&&(o.el=tt.createElement(ke(o.h,o.h[0]),this.options)),o);if(((s=this._$AH)==null?void 0:s._$AD)===i)this._$AH.p(r);else{const a=new mr(i,this),n=a.u(this.options);a.p(r),this.T(n),this._$AH=a}}_$AC(t){let r=ae.get(t.strings);return r===void 0&&ae.set(t.strings,r=new tt(t)),r}k(t){Bt(this._$AH)||(this._$AH=[],this._$AR());const r=this._$AH;let o,i=0;for(const s of t)i===r.length?r.push(o=new q(this.O(J()),this.O(J()),this,this.options)):o=r[i],o._$AI(s),i++;i<r.length&&(this._$AR(o&&o._$AB.nextSibling,i),r.length=i)}_$AR(t=this._$AA.nextSibling,r){var o;for((o=this._$AP)==null?void 0:o.call(this,!1,!0,r);t!==this._$AB;){const i=te(t).nextSibling;te(t).remove(),t=i}}setConnected(t){var r;this._$AM===void 0&&(this._$Cv=t,(r=this._$AP)==null||r.call(this,t))}}class ut{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,r,o,i,s){this.type=1,this._$AH=h,this._$AN=void 0,this.element=t,this.name=r,this._$AM=i,this.options=s,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=h}_$AI(t,r=this,o,i){const s=this.strings;let a=!1;if(s===void 0)t=j(this,t,r,0),a=!Q(t)||t!==this._$AH&&t!==M,a&&(this._$AH=t);else{const n=t;let l,d;for(t=s[0],l=0;l<s.length-1;l++)d=j(this,n[o+l],r,l),d===M&&(d=this._$AH[l]),a||(a=!Q(d)||d!==this._$AH[l]),d===h?t=h:t!==h&&(t+=(d??"")+s[l+1]),this._$AH[l]=d}a&&!i&&this.j(t)}j(t){t===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class fr extends ut{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===h?void 0:t}}class vr extends ut{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==h)}}class br extends ut{constructor(t,r,o,i,s){super(t,r,o,i,s),this.type=5}_$AI(t,r=this){if((t=j(this,t,r,0)??h)===M)return;const o=this._$AH,i=t===h&&o!==h||t.capture!==o.capture||t.once!==o.once||t.passive!==o.passive,s=t!==h&&(o===h||i);i&&this.element.removeEventListener(this.name,this,o),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){var r;typeof this._$AH=="function"?this._$AH.call(((r=this.options)==null?void 0:r.host)??this.element,t):this._$AH.handleEvent(t)}}class gr{constructor(t,r,o){this.element=t,this.type=6,this._$AN=void 0,this._$AM=r,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(t){j(this,t)}}const yr={I:q},bt=G.litHtmlPolyfillSupport;bt==null||bt(tt,q),(G.litHtmlVersions??(G.litHtmlVersions=[])).push("3.3.3");const _r=(e,t,r)=>{const o=(r==null?void 0:r.renderBefore)??t;let i=o._$litPart$;if(i===void 0){const s=(r==null?void 0:r.renderBefore)??null;o._$litPart$=i=new q(t.insertBefore(J(),s),s,void 0,r??{})}return i._$AI(e),i};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const N=globalThis;let w=class extends H{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var r;const t=super.createRenderRoot();return(r=this.renderOptions).renderBefore??(r.renderBefore=t.firstChild),t}update(t){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=_r(r,this.renderRoot,this.renderOptions)}connectedCallback(){var t;super.connectedCallback(),(t=this._$Do)==null||t.setConnected(!0)}disconnectedCallback(){var t;super.disconnectedCallback(),(t=this._$Do)==null||t.setConnected(!1)}render(){return M}};var $e;w._$litElement$=!0,w.finalized=!0,($e=N.litElementHydrateSupport)==null||$e.call(N,{LitElement:w});const gt=N.litElementPolyfillSupport;gt==null||gt({LitElement:w});(N.litElementVersions??(N.litElementVersions=[])).push("4.2.2");/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Me=Symbol("attachableController");let lt;lt=new MutationObserver(e=>{var t;for(const r of e)(t=r.target[Me])==null||t.hostConnected()});class Pe{get htmlFor(){return this.host.getAttribute("for")}set htmlFor(t){t===null?this.host.removeAttribute("for"):this.host.setAttribute("for",t)}get control(){return this.host.hasAttribute("for")?!this.htmlFor||!this.host.isConnected?null:this.host.getRootNode().querySelector(`#${this.htmlFor}`):this.currentControl||this.host.parentElement}set control(t){t?this.attach(t):this.detach()}constructor(t,r){this.host=t,this.onControlChange=r,this.currentControl=null,t.addController(this),t[Me]=this,lt==null||lt.observe(t,{attributeFilter:["for"]})}attach(t){t!==this.currentControl&&(this.setCurrentControl(t),this.host.removeAttribute("for"))}detach(){this.setCurrentControl(null),this.host.setAttribute("for","")}hostConnected(){this.setCurrentControl(this.control)}hostDisconnected(){this.setCurrentControl(null)}setCurrentControl(t){this.onControlChange(this.currentControl,t),this.currentControl=t}}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const xr=["focusin","focusout","pointerdown"];class Ut extends w{constructor(){super(...arguments),this.visible=!1,this.inward=!1,this.attachableController=new Pe(this,this.onControlChange.bind(this))}get htmlFor(){return this.attachableController.htmlFor}set htmlFor(t){this.attachableController.htmlFor=t}get control(){return this.attachableController.control}set control(t){this.attachableController.control=t}attach(t){this.attachableController.attach(t)}detach(){this.attachableController.detach()}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-hidden","true")}handleEvent(t){var r;if(!t[ne]){switch(t.type){default:return;case"focusin":this.visible=((r=this.control)==null?void 0:r.matches(":focus-visible"))??!1;break;case"focusout":case"pointerdown":this.visible=!1;break}t[ne]=!0}}onControlChange(t,r){for(const o of xr)t==null||t.removeEventListener(o,this),r==null||r.addEventListener(o,this)}update(t){t.has("visible")&&this.dispatchEvent(new Event("visibility-changed")),super.update(t)}}m([f({type:Boolean,reflect:!0})],Ut.prototype,"visible",void 0);m([f({type:Boolean,reflect:!0})],Ut.prototype,"inward",void 0);const ne=Symbol("handledByFocusRing");/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Te=k`:host{animation-delay:0s,calc(var(--md-focus-ring-duration, 600ms)*.25);animation-duration:calc(var(--md-focus-ring-duration, 600ms)*.25),calc(var(--md-focus-ring-duration, 600ms)*.75);animation-timing-function:cubic-bezier(0.2, 0, 0, 1);box-sizing:border-box;color:var(--md-focus-ring-color, var(--md-sys-color-secondary, #625b71));display:none;pointer-events:none;position:absolute}:host([visible]){display:flex}:host(:not([inward])){animation-name:outward-grow,outward-shrink;border-end-end-radius:calc(var(--md-focus-ring-shape-end-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));border-end-start-radius:calc(var(--md-focus-ring-shape-end-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));border-start-end-radius:calc(var(--md-focus-ring-shape-start-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));border-start-start-radius:calc(var(--md-focus-ring-shape-start-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));inset:calc(-1*var(--md-focus-ring-outward-offset, 2px));outline:var(--md-focus-ring-width, 3px) solid currentColor}:host([inward]){animation-name:inward-grow,inward-shrink;border-end-end-radius:calc(var(--md-focus-ring-shape-end-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border-end-start-radius:calc(var(--md-focus-ring-shape-end-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border-start-end-radius:calc(var(--md-focus-ring-shape-start-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border-start-start-radius:calc(var(--md-focus-ring-shape-start-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border:var(--md-focus-ring-width, 3px) solid currentColor;inset:var(--md-focus-ring-inward-offset, 0px)}@keyframes outward-grow{from{outline-width:0}to{outline-width:var(--md-focus-ring-active-width, 8px)}}@keyframes outward-shrink{from{outline-width:var(--md-focus-ring-active-width, 8px)}}@keyframes inward-grow{from{border-width:0}to{border-width:var(--md-focus-ring-active-width, 8px)}}@keyframes inward-shrink{from{border-width:var(--md-focus-ring-active-width, 8px)}}@media(prefers-reduced-motion){:host{animation:none}}
`;Te.styleSheet;/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let At=class extends Ut{};At.styles=[Te];At=m([A("md-focus-ring")],At);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ht={ATTRIBUTE:1,CHILD:2},Ft=e=>(...t)=>({_$litDirective$:e,values:t});let jt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,r,o){this._$Ct=t,this._$AM=r,this._$Ci=o}_$AS(t,r){return this.update(t,r)}update(t,r){return this.render(...r)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Vt=Ft(class extends jt{constructor(e){var t;if(super(e),e.type!==Ht.ATTRIBUTE||e.name!=="class"||((t=e.strings)==null?void 0:t.length)>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){var o,i;if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(s=>s!=="")));for(const s in t)t[s]&&!((o=this.nt)!=null&&o.has(s))&&this.st.add(s);return this.render(t)}const r=e.element.classList;for(const s of this.st)s in t||(r.remove(s),this.st.delete(s));for(const s in t){const a=!!t[s];a===this.st.has(s)||(i=this.nt)!=null&&i.has(s)||(a?(r.add(s),this.st.add(s)):(r.remove(s),this.st.delete(s)))}return M}});/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const $r={STANDARD:"cubic-bezier(0.2, 0, 0, 1)"};/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const wr=450,le=225,Ar=.2,Er=10,Sr=75,Cr=.35,Ir="::after",kr="forwards";var $;(function(e){e[e.INACTIVE=0]="INACTIVE",e[e.TOUCH_DELAY=1]="TOUCH_DELAY",e[e.HOLDING=2]="HOLDING",e[e.WAITING_FOR_CLICK=3]="WAITING_FOR_CLICK"})($||($={}));const Mr=["click","contextmenu","pointercancel","pointerdown","pointerenter","pointerleave","pointerup"],Pr=150,yt=window.matchMedia("(forced-colors: active)");class it extends w{constructor(){super(...arguments),this.disabled=!1,this.hovered=!1,this.pressed=!1,this.rippleSize="",this.rippleScale="",this.initialSize=0,this.state=$.INACTIVE,this.attachableController=new Pe(this,this.onControlChange.bind(this))}get htmlFor(){return this.attachableController.htmlFor}set htmlFor(t){this.attachableController.htmlFor=t}get control(){return this.attachableController.control}set control(t){this.attachableController.control=t}attach(t){this.attachableController.attach(t)}detach(){this.attachableController.detach()}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-hidden","true")}render(){const t={hovered:this.hovered,pressed:this.pressed};return p`<div class="surface ${Vt(t)}"></div>`}update(t){t.has("disabled")&&this.disabled&&(this.hovered=!1,this.pressed=!1),super.update(t)}handlePointerenter(t){this.shouldReactToEvent(t)&&(this.hovered=!0)}handlePointerleave(t){this.shouldReactToEvent(t)&&(this.hovered=!1,this.state!==$.INACTIVE&&this.endPressAnimation())}handlePointerup(t){if(this.shouldReactToEvent(t)){if(this.state===$.HOLDING){this.state=$.WAITING_FOR_CLICK;return}if(this.state===$.TOUCH_DELAY){this.state=$.WAITING_FOR_CLICK,this.startPressAnimation(this.rippleStartEvent);return}}}async handlePointerdown(t){if(this.shouldReactToEvent(t)){if(this.rippleStartEvent=t,!this.isTouch(t)){this.state=$.WAITING_FOR_CLICK,this.startPressAnimation(t);return}this.state=$.TOUCH_DELAY,await new Promise(r=>{setTimeout(r,Pr)}),this.state===$.TOUCH_DELAY&&(this.state=$.HOLDING,this.startPressAnimation(t))}}handleClick(){if(!this.disabled){if(this.state===$.WAITING_FOR_CLICK){this.endPressAnimation();return}this.state===$.INACTIVE&&(this.startPressAnimation(),this.endPressAnimation())}}handlePointercancel(t){this.shouldReactToEvent(t)&&this.endPressAnimation()}handleContextmenu(){this.disabled||this.endPressAnimation()}determineRippleSize(){const{height:t,width:r}=this.getBoundingClientRect(),o=Math.max(t,r),i=Math.max(Cr*o,Sr),s=this.currentCSSZoom??1,a=Math.floor(o*Ar/s),l=Math.sqrt(r**2+t**2)+Er;this.initialSize=a;const d=(l+i)/a;this.rippleScale=`${d/s}`,this.rippleSize=`${a}px`}getNormalizedPointerEventCoords(t){const{scrollX:r,scrollY:o}=window,{left:i,top:s}=this.getBoundingClientRect(),a=r+i,n=o+s,{pageX:l,pageY:d}=t,u=this.currentCSSZoom??1;return{x:(l-a)/u,y:(d-n)/u}}getTranslationCoordinates(t){const{height:r,width:o}=this.getBoundingClientRect(),i=this.currentCSSZoom??1,s={x:(o/i-this.initialSize)/2,y:(r/i-this.initialSize)/2};let a;return t instanceof PointerEvent?a=this.getNormalizedPointerEventCoords(t):a={x:o/i/2,y:r/i/2},a={x:a.x-this.initialSize/2,y:a.y-this.initialSize/2},{startPoint:a,endPoint:s}}startPressAnimation(t){var a;if(!this.mdRoot)return;this.pressed=!0,(a=this.growAnimation)==null||a.cancel(),this.determineRippleSize();const{startPoint:r,endPoint:o}=this.getTranslationCoordinates(t),i=`${r.x}px, ${r.y}px`,s=`${o.x}px, ${o.y}px`;this.growAnimation=this.mdRoot.animate({top:[0,0],left:[0,0],height:[this.rippleSize,this.rippleSize],width:[this.rippleSize,this.rippleSize],transform:[`translate(${i}) scale(1)`,`translate(${s}) scale(${this.rippleScale})`]},{pseudoElement:Ir,duration:wr,easing:$r.STANDARD,fill:kr})}async endPressAnimation(){this.rippleStartEvent=void 0,this.state=$.INACTIVE;const t=this.growAnimation;let r=1/0;if(typeof(t==null?void 0:t.currentTime)=="number"?r=t.currentTime:t!=null&&t.currentTime&&(r=t.currentTime.to("ms").value),r>=le){this.pressed=!1;return}await new Promise(o=>{setTimeout(o,le-r)}),this.growAnimation===t&&(this.pressed=!1)}shouldReactToEvent(t){if(this.disabled||!t.isPrimary||this.rippleStartEvent&&this.rippleStartEvent.pointerId!==t.pointerId)return!1;if(t.type==="pointerenter"||t.type==="pointerleave")return!this.isTouch(t);const r=t.buttons===1;return this.isTouch(t)||r}isTouch({pointerType:t}){return t==="touch"}async handleEvent(t){if(!(yt!=null&&yt.matches))switch(t.type){case"click":this.handleClick();break;case"contextmenu":this.handleContextmenu();break;case"pointercancel":this.handlePointercancel(t);break;case"pointerdown":await this.handlePointerdown(t);break;case"pointerenter":this.handlePointerenter(t);break;case"pointerleave":this.handlePointerleave(t);break;case"pointerup":this.handlePointerup(t);break}}onControlChange(t,r){for(const o of Mr)t==null||t.removeEventListener(o,this),r==null||r.addEventListener(o,this)}}m([f({type:Boolean,reflect:!0})],it.prototype,"disabled",void 0);m([g()],it.prototype,"hovered",void 0);m([g()],it.prototype,"pressed",void 0);m([Ee(".surface")],it.prototype,"mdRoot",void 0);/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const De=k`:host{display:flex;margin:auto;pointer-events:none}:host([disabled]){display:none}@media(forced-colors: active){:host{display:none}}:host,.surface{border-radius:inherit;position:absolute;inset:0;overflow:hidden}.surface{-webkit-tap-highlight-color:rgba(0,0,0,0)}.surface::before,.surface::after{content:"";opacity:0;position:absolute}.surface::before{background-color:var(--md-ripple-hover-color, var(--md-sys-color-on-surface, #1d1b20));inset:0;transition:opacity 15ms linear,background-color 15ms linear}.surface::after{background:radial-gradient(closest-side, var(--md-ripple-pressed-color, var(--md-sys-color-on-surface, #1d1b20)) max(100% - 70px, 65%), transparent 100%);transform-origin:center center;transition:opacity 375ms linear}.hovered::before{background-color:var(--md-ripple-hover-color, var(--md-sys-color-on-surface, #1d1b20));opacity:var(--md-ripple-hover-opacity, 0.08)}.pressed::after{opacity:var(--md-ripple-pressed-opacity, 0.12);transition-duration:105ms}
`;De.styleSheet;/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let Et=class extends it{};Et.styles=[De];Et=m([A("md-ripple")],Et);/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const ze=["role","ariaAtomic","ariaAutoComplete","ariaBusy","ariaChecked","ariaColCount","ariaColIndex","ariaColSpan","ariaCurrent","ariaDisabled","ariaExpanded","ariaHasPopup","ariaHidden","ariaInvalid","ariaKeyShortcuts","ariaLabel","ariaLevel","ariaLive","ariaModal","ariaMultiLine","ariaMultiSelectable","ariaOrientation","ariaPlaceholder","ariaPosInSet","ariaPressed","ariaReadOnly","ariaRequired","ariaRoleDescription","ariaRowCount","ariaRowIndex","ariaRowSpan","ariaSelected","ariaSetSize","ariaSort","ariaValueMax","ariaValueMin","ariaValueNow","ariaValueText"],Tr=ze.map(Re);function _t(e){return Tr.includes(e)}function Re(e){return e.replace("aria","aria-").replace(/Elements?/g,"").toLowerCase()}/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const st=Symbol("privateIgnoreAttributeChangesFor");function qt(e){var t;class r extends e{constructor(){super(...arguments),this[t]=new Set}attributeChangedCallback(i,s,a){if(!_t(i)){super.attributeChangedCallback(i,s,a);return}if(this[st].has(i))return;this[st].add(i),this.removeAttribute(i),this[st].delete(i);const n=Ct(i);a===null?delete this.dataset[n]:this.dataset[n]=a,this.requestUpdate(Ct(i),s)}getAttribute(i){return _t(i)?super.getAttribute(St(i)):super.getAttribute(i)}removeAttribute(i){super.removeAttribute(i),_t(i)&&(super.removeAttribute(St(i)),this.requestUpdate())}}return t=st,Dr(r),r}function Dr(e){for(const t of ze){const r=Re(t),o=St(r),i=Ct(r);e.createProperty(t,{attribute:r,noAccessor:!0}),e.createProperty(Symbol(o),{attribute:o,noAccessor:!0}),Object.defineProperty(e.prototype,t,{configurable:!0,enumerable:!0,get(){return this.dataset[i]??null},set(s){const a=this.dataset[i]??null;s!==a&&(s===null?delete this.dataset[i]:this.dataset[i]=s,this.requestUpdate(t,a))}})}}function St(e){return`data-${e}`}function Ct(e){return e.replace(/-\w/,t=>t[1].toUpperCase())}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */function zr(e){const t=new MouseEvent("click",{bubbles:!0});return e.dispatchEvent(t),t}function Rr(e){return e.currentTarget!==e.target||e.composedPath()[0]!==e.target||e.target.disabled?!1:!Lr(e)}function Lr(e){const t=It;return t&&(e.preventDefault(),e.stopImmediatePropagation()),Or(),t}let It=!1;async function Or(){It=!0,await null,It=!1}/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const X=Symbol("internals"),xt=Symbol("privateInternals");function Le(e){class t extends e{get[X](){return this[xt]||(this[xt]=this.attachInternals()),this[xt]}}return t}/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const $t=Symbol("getFormValue"),de=Symbol("getFormState");function Oe(e){class t extends e{get form(){return this[X].form}get labels(){return this[X].labels}get name(){return this.getAttribute("name")??""}set name(o){this.setAttribute("name",o)}get disabled(){return this.hasAttribute("disabled")}set disabled(o){this.toggleAttribute("disabled",!!o)}attributeChangedCallback(o,i,s){if(o==="name"||o==="disabled"){const a=o==="disabled"?i!==null:i;this.requestUpdate(o,a);return}super.attributeChangedCallback(o,i,s)}requestUpdate(o,i,s){super.requestUpdate(o,i,s),this[X].setFormValue(this[$t](),this[de]())}[$t](){return this.getAttribute("value")}[de](){return this[$t]()}formDisabledCallback(o){this.disabled=o}}return t.formAssociated=!0,m([f({noAccessor:!0})],t.prototype,"name",null),m([f({type:Boolean,noAccessor:!0})],t.prototype,"disabled",null),t}/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Ne=Symbol("dispatchHooks");function Be(e,t){const r=e[Ne];if(!r)throw new Error(`'${e.type}' event needs setupDispatchHooks().`);r.addEventListener("after",t,{once:!0})}const ce=new WeakMap;function Ue(e,...t){let r=ce.get(e);r||(r=new Set,ce.set(e,r));for(const o of t)r.has(o)||(e.addEventListener(o,i=>{const s=new EventTarget;i[Ne]=s;const a=new AbortController,n=()=>{a.abort(),s.dispatchEvent(new Event("after"))},l=c=>function(){c.call(this),n()};i.stopPropagation=l(i.stopPropagation),i.stopImmediatePropagation=l(i.stopImmediatePropagation);const d=i.composedPath();let u;i.composed&&i.bubbles?u=d[d.length-1]:i.bubbles?u=d[0].getRootNode():u=d[0],u.addEventListener(o,()=>{n()},{once:!0,signal:a.signal})},{capture:!0}),r.add(o))}/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */function He(e){class t extends e{get name(){return this.getAttribute("name")??""}set name(o){this.setAttribute("name",o)}constructor(...o){super(...o),this.type="submit",this.value="",Ue(this,"click"),this.addEventListener("click",async i=>{const s=this.type==="reset",a=this.type==="submit",n=this[X],{form:l}=n;!l||!(a||s)||Be(i,()=>{if(!i.defaultPrevented){if(s){l.reset();return}l.addEventListener("submit",d=>{Object.defineProperty(d,"submitter",{configurable:!0,enumerable:!0,get:()=>this})},{capture:!0,once:!0}),n.setFormValue(this.value),l.requestSubmit()}})})}}return m([f()],t.prototype,"type",void 0),m([f({reflect:!0})],t.prototype,"value",void 0),t}/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Nr=qt(He(Oe(Le(w))));class C extends Nr{constructor(){super(),this.softDisabled=!1,this.href="",this.download="",this.target="",this.trailingIcon=!1,this.hasIcon=!1,this.addEventListener("click",this.handleClick.bind(this))}focus(){var t;(t=this.buttonElement)==null||t.focus()}blur(){var t;(t=this.buttonElement)==null||t.blur()}render(){var i;const t=this.disabled||this.softDisabled,r=this.href?this.renderLink():this.renderButton(),o=this.href?"link":"button";return p`
      ${(i=this.renderElevationOrOutline)==null?void 0:i.call(this)}
      <div class="background"></div>
      <md-focus-ring part="focus-ring" for=${o}></md-focus-ring>
      <md-ripple
        part="ripple"
        for=${o}
        ?disabled="${t}"></md-ripple>
      ${r}
    `}renderButton(){const{ariaLabel:t,ariaHasPopup:r,ariaExpanded:o}=this;return p`<button
      id="button"
      class="button"
      ?disabled=${this.disabled}
      aria-disabled=${this.softDisabled||h}
      aria-label="${t||h}"
      aria-haspopup="${r||h}"
      aria-expanded="${o||h}">
      ${this.renderContent()}
    </button>`}renderLink(){const{ariaLabel:t,ariaHasPopup:r,ariaExpanded:o}=this;return p`<a
      id="link"
      class="button"
      aria-label="${t||h}"
      aria-haspopup="${r||h}"
      aria-expanded="${o||h}"
      aria-disabled=${this.disabled||this.softDisabled||h}
      tabindex="${this.disabled&&!this.softDisabled?-1:h}"
      href=${this.href}
      download=${this.download||h}
      target=${this.target||h}
      >${this.renderContent()}
    </a>`}renderContent(){const t=p`<slot
      name="icon"
      @slotchange="${this.handleSlotChange}"></slot>`;return p`
      <span class="touch"></span>
      ${this.trailingIcon?h:t}
      <span class="label"><slot></slot></span>
      ${this.trailingIcon?t:h}
    `}handleClick(t){if(this.softDisabled||this.disabled&&this.href){t.stopImmediatePropagation(),t.preventDefault();return}!Rr(t)||!this.buttonElement||(this.focus(),zr(this.buttonElement))}handleSlotChange(){this.hasIcon=this.assignedIcons.length>0}}C.shadowRootOptions={mode:"open",delegatesFocus:!0};m([f({type:Boolean,attribute:"soft-disabled",reflect:!0})],C.prototype,"softDisabled",void 0);m([f()],C.prototype,"href",void 0);m([f()],C.prototype,"download",void 0);m([f()],C.prototype,"target",void 0);m([f({type:Boolean,attribute:"trailing-icon",reflect:!0})],C.prototype,"trailingIcon",void 0);m([f({type:Boolean,attribute:"has-icon",reflect:!0})],C.prototype,"hasIcon",void 0);m([Ee(".button")],C.prototype,"buttonElement",void 0);m([dr({slot:"icon",flatten:!0})],C.prototype,"assignedIcons",void 0);/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class Br extends C{renderElevationOrOutline(){return p`<div class="outline"></div>`}}/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Fe=k`:host{--_container-height: var(--md-outlined-button-container-height, 40px);--_disabled-label-text-color: var(--md-outlined-button-disabled-label-text-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-label-text-opacity: var(--md-outlined-button-disabled-label-text-opacity, 0.38);--_disabled-outline-color: var(--md-outlined-button-disabled-outline-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-outline-opacity: var(--md-outlined-button-disabled-outline-opacity, 0.12);--_focus-label-text-color: var(--md-outlined-button-focus-label-text-color, var(--md-sys-color-primary, #6750a4));--_hover-label-text-color: var(--md-outlined-button-hover-label-text-color, var(--md-sys-color-primary, #6750a4));--_hover-state-layer-color: var(--md-outlined-button-hover-state-layer-color, var(--md-sys-color-primary, #6750a4));--_hover-state-layer-opacity: var(--md-outlined-button-hover-state-layer-opacity, 0.08);--_label-text-color: var(--md-outlined-button-label-text-color, var(--md-sys-color-primary, #6750a4));--_label-text-font: var(--md-outlined-button-label-text-font, var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto)));--_label-text-line-height: var(--md-outlined-button-label-text-line-height, var(--md-sys-typescale-label-large-line-height, 1.25rem));--_label-text-size: var(--md-outlined-button-label-text-size, var(--md-sys-typescale-label-large-size, 0.875rem));--_label-text-weight: var(--md-outlined-button-label-text-weight, var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500)));--_outline-color: var(--md-outlined-button-outline-color, var(--md-sys-color-outline, #79747e));--_outline-width: var(--md-outlined-button-outline-width, 1px);--_pressed-label-text-color: var(--md-outlined-button-pressed-label-text-color, var(--md-sys-color-primary, #6750a4));--_pressed-outline-color: var(--md-outlined-button-pressed-outline-color, var(--md-sys-color-outline, #79747e));--_pressed-state-layer-color: var(--md-outlined-button-pressed-state-layer-color, var(--md-sys-color-primary, #6750a4));--_pressed-state-layer-opacity: var(--md-outlined-button-pressed-state-layer-opacity, 0.12);--_disabled-icon-color: var(--md-outlined-button-disabled-icon-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-icon-opacity: var(--md-outlined-button-disabled-icon-opacity, 0.38);--_focus-icon-color: var(--md-outlined-button-focus-icon-color, var(--md-sys-color-primary, #6750a4));--_hover-icon-color: var(--md-outlined-button-hover-icon-color, var(--md-sys-color-primary, #6750a4));--_icon-color: var(--md-outlined-button-icon-color, var(--md-sys-color-primary, #6750a4));--_icon-size: var(--md-outlined-button-icon-size, 18px);--_pressed-icon-color: var(--md-outlined-button-pressed-icon-color, var(--md-sys-color-primary, #6750a4));--_container-shape-start-start: var(--md-outlined-button-container-shape-start-start, var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-start-end: var(--md-outlined-button-container-shape-start-end, var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-end: var(--md-outlined-button-container-shape-end-end, var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-start: var(--md-outlined-button-container-shape-end-start, var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_leading-space: var(--md-outlined-button-leading-space, 24px);--_trailing-space: var(--md-outlined-button-trailing-space, 24px);--_with-leading-icon-leading-space: var(--md-outlined-button-with-leading-icon-leading-space, 16px);--_with-leading-icon-trailing-space: var(--md-outlined-button-with-leading-icon-trailing-space, 24px);--_with-trailing-icon-leading-space: var(--md-outlined-button-with-trailing-icon-leading-space, 24px);--_with-trailing-icon-trailing-space: var(--md-outlined-button-with-trailing-icon-trailing-space, 16px);--_container-color: none;--_disabled-container-color: none;--_disabled-container-opacity: 0}.outline{inset:0;border-style:solid;position:absolute;box-sizing:border-box;border-color:var(--_outline-color);border-start-start-radius:var(--_container-shape-start-start);border-start-end-radius:var(--_container-shape-start-end);border-end-start-radius:var(--_container-shape-end-start);border-end-end-radius:var(--_container-shape-end-end)}:host(:active) .outline{border-color:var(--_pressed-outline-color)}:host(:is([disabled],[soft-disabled])) .outline{border-color:var(--_disabled-outline-color);opacity:var(--_disabled-outline-opacity)}@media(forced-colors: active){:host(:is([disabled],[soft-disabled])) .background{border-color:GrayText}:host(:is([disabled],[soft-disabled])) .outline{opacity:1}}.outline,md-ripple{border-width:var(--_outline-width)}md-ripple{inline-size:calc(100% - 2*var(--_outline-width));block-size:calc(100% - 2*var(--_outline-width));border-style:solid;border-color:rgba(0,0,0,0)}
`;Fe.styleSheet;/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Wt=k`:host{border-start-start-radius:var(--_container-shape-start-start);border-start-end-radius:var(--_container-shape-start-end);border-end-start-radius:var(--_container-shape-end-start);border-end-end-radius:var(--_container-shape-end-end);box-sizing:border-box;cursor:pointer;display:inline-flex;gap:8px;min-height:var(--_container-height);outline:none;padding-block:calc((var(--_container-height) - max(var(--_label-text-line-height),var(--_icon-size)))/2);padding-inline-start:var(--_leading-space);padding-inline-end:var(--_trailing-space);place-content:center;place-items:center;position:relative;font-family:var(--_label-text-font);font-size:var(--_label-text-size);line-height:var(--_label-text-line-height);font-weight:var(--_label-text-weight);text-overflow:ellipsis;text-wrap:nowrap;user-select:none;-webkit-tap-highlight-color:rgba(0,0,0,0);vertical-align:top;--md-ripple-hover-color: var(--_hover-state-layer-color);--md-ripple-pressed-color: var(--_pressed-state-layer-color);--md-ripple-hover-opacity: var(--_hover-state-layer-opacity);--md-ripple-pressed-opacity: var(--_pressed-state-layer-opacity)}md-focus-ring{--md-focus-ring-shape-start-start: var(--_container-shape-start-start);--md-focus-ring-shape-start-end: var(--_container-shape-start-end);--md-focus-ring-shape-end-end: var(--_container-shape-end-end);--md-focus-ring-shape-end-start: var(--_container-shape-end-start)}:host(:is([disabled],[soft-disabled])){cursor:default;pointer-events:none}.button{border-radius:inherit;cursor:inherit;display:inline-flex;align-items:center;justify-content:center;border:none;outline:none;-webkit-appearance:none;vertical-align:middle;background:rgba(0,0,0,0);text-decoration:none;min-width:calc(64px - var(--_leading-space) - var(--_trailing-space));width:100%;z-index:0;height:100%;font:inherit;color:var(--_label-text-color);padding:0;gap:inherit;text-transform:inherit}.button::-moz-focus-inner{padding:0;border:0}:host(:hover) .button{color:var(--_hover-label-text-color)}:host(:focus-within) .button{color:var(--_focus-label-text-color)}:host(:active) .button{color:var(--_pressed-label-text-color)}.background{background:var(--_container-color);border-radius:inherit;inset:0;position:absolute}.label{overflow:hidden}:is(.button,.label,.label slot),.label ::slotted(*){text-overflow:inherit}:host(:is([disabled],[soft-disabled])) .label{color:var(--_disabled-label-text-color);opacity:var(--_disabled-label-text-opacity)}:host(:is([disabled],[soft-disabled])) .background{background:var(--_disabled-container-color);opacity:var(--_disabled-container-opacity)}@media(forced-colors: active){.background{border:1px solid CanvasText}:host(:is([disabled],[soft-disabled])){--_disabled-icon-color: GrayText;--_disabled-icon-opacity: 1;--_disabled-container-opacity: 1;--_disabled-label-text-color: GrayText;--_disabled-label-text-opacity: 1}}:host([has-icon]:not([trailing-icon])){padding-inline-start:var(--_with-leading-icon-leading-space);padding-inline-end:var(--_with-leading-icon-trailing-space)}:host([has-icon][trailing-icon]){padding-inline-start:var(--_with-trailing-icon-leading-space);padding-inline-end:var(--_with-trailing-icon-trailing-space)}::slotted([slot=icon]){display:inline-flex;position:relative;writing-mode:horizontal-tb;fill:currentColor;flex-shrink:0;color:var(--_icon-color);font-size:var(--_icon-size);inline-size:var(--_icon-size);block-size:var(--_icon-size)}:host(:hover) ::slotted([slot=icon]){color:var(--_hover-icon-color)}:host(:focus-within) ::slotted([slot=icon]){color:var(--_focus-icon-color)}:host(:active) ::slotted([slot=icon]){color:var(--_pressed-icon-color)}:host(:is([disabled],[soft-disabled])) ::slotted([slot=icon]){color:var(--_disabled-icon-color);opacity:var(--_disabled-icon-opacity)}.touch{position:absolute;top:50%;height:max(48px,100%);left:0;right:0;transform:translateY(-50%)}:host([touch-target=wrapper]){margin:max(0px,(48px - var(--_container-height))/2) 0}:host([touch-target=none]) .touch{display:none}
`;Wt.styleSheet;/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let kt=class extends Br{};kt.styles=[Wt,Fe];kt=m([A("md-outlined-button")],kt);/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const je="important",Ur=" !"+je,he=Ft(class extends jt{constructor(e){var t;if(super(e),e.type!==Ht.ATTRIBUTE||e.name!=="style"||((t=e.strings)==null?void 0:t.length)>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,r)=>{const o=e[r];return o==null?t:t+`${r=r.includes("-")?r:r.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${o};`},"")}update(e,[t]){const{style:r}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(const o of this.ft)t[o]==null&&(this.ft.delete(o),o.includes("-")?r.removeProperty(o):r[o]=null);for(const o in t){const i=t[o];if(i!=null){this.ft.add(o);const s=typeof i=="string"&&i.endsWith(Ur);o.includes("-")||s?r.setProperty(o,s?i.slice(0,-11):i,s?je:""):r[o]=i}}return M}});/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Hr=qt(w);class ot extends Hr{constructor(){super(...arguments),this.value=0,this.max=1,this.indeterminate=!1,this.fourColor=!1}render(){const{ariaLabel:t}=this;return p`
      <div
        class="progress ${Vt(this.getRenderClasses())}"
        role="progressbar"
        aria-label="${t||h}"
        aria-valuemin="0"
        aria-valuemax=${this.max}
        aria-valuenow=${this.indeterminate?h:this.value}
        >${this.renderIndicator()}</div
      >
    `}getRenderClasses(){return{indeterminate:this.indeterminate,"four-color":this.fourColor}}}m([f({type:Number})],ot.prototype,"value",void 0);m([f({type:Number})],ot.prototype,"max",void 0);m([f({type:Boolean})],ot.prototype,"indeterminate",void 0);m([f({type:Boolean,attribute:"four-color"})],ot.prototype,"fourColor",void 0);/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class Ve extends ot{constructor(){super(...arguments),this.buffer=0}renderIndicator(){const t={transform:`scaleX(${(this.indeterminate?1:this.value/this.max)*100}%)`},r=this.buffer??0,o=r>0,s={transform:`scaleX(${(this.indeterminate||!o?1:r/this.max)*100}%)`},a=this.indeterminate||!o||r>=this.max||this.value>=this.max;return p`
      <div class="dots" ?hidden=${a}></div>
      <div class="inactive-track" style=${he(s)}></div>
      <div class="bar primary-bar" style=${he(t)}>
        <div class="bar-inner"></div>
      </div>
      <div class="bar secondary-bar">
        <div class="bar-inner"></div>
      </div>
    `}}m([f({type:Number})],Ve.prototype,"buffer",void 0);/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const qe=k`:host{--_active-indicator-color: var(--md-linear-progress-active-indicator-color, var(--md-sys-color-primary, #6750a4));--_active-indicator-height: var(--md-linear-progress-active-indicator-height, 4px);--_four-color-active-indicator-four-color: var(--md-linear-progress-four-color-active-indicator-four-color, var(--md-sys-color-tertiary-container, #ffd8e4));--_four-color-active-indicator-one-color: var(--md-linear-progress-four-color-active-indicator-one-color, var(--md-sys-color-primary, #6750a4));--_four-color-active-indicator-three-color: var(--md-linear-progress-four-color-active-indicator-three-color, var(--md-sys-color-tertiary, #7d5260));--_four-color-active-indicator-two-color: var(--md-linear-progress-four-color-active-indicator-two-color, var(--md-sys-color-primary-container, #eaddff));--_track-color: var(--md-linear-progress-track-color, var(--md-sys-color-surface-container-highest, #e6e0e9));--_track-height: var(--md-linear-progress-track-height, 4px);--_track-shape: var(--md-linear-progress-track-shape, var(--md-sys-shape-corner-none, 0px));border-radius:var(--_track-shape);display:flex;position:relative;min-width:80px;height:var(--_track-height);content-visibility:auto;contain:strict}.progress,.dots,.inactive-track,.bar,.bar-inner{position:absolute}.progress{direction:ltr;inset:0;border-radius:inherit;overflow:hidden;display:flex;align-items:center}.bar{animation:none;width:100%;height:var(--_active-indicator-height);transform-origin:left center;transition:transform 250ms cubic-bezier(0.4, 0, 0.6, 1)}.secondary-bar{display:none}.bar-inner{inset:0;animation:none;background:var(--_active-indicator-color)}.inactive-track{background:var(--_track-color);inset:0;transition:transform 250ms cubic-bezier(0.4, 0, 0.6, 1);transform-origin:left center}.dots{inset:0;animation:linear infinite 250ms;animation-name:buffering;background-color:var(--_track-color);background-repeat:repeat-x;-webkit-mask-image:url("data:image/svg+xml,%3Csvg version='1.1' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 5 2' preserveAspectRatio='xMinYMin slice'%3E%3Ccircle cx='1' cy='1' r='1'/%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg version='1.1' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 5 2' preserveAspectRatio='xMinYMin slice'%3E%3Ccircle cx='1' cy='1' r='1'/%3E%3C/svg%3E");z-index:-1}.dots[hidden]{display:none}.indeterminate .bar{transition:none}.indeterminate .primary-bar{inset-inline-start:-145.167%}.indeterminate .secondary-bar{inset-inline-start:-54.8889%;display:block}.indeterminate .primary-bar{animation:linear infinite 2s;animation-name:primary-indeterminate-translate}.indeterminate .primary-bar>.bar-inner{animation:linear infinite 2s primary-indeterminate-scale}.indeterminate.four-color .primary-bar>.bar-inner{animation-name:primary-indeterminate-scale,four-color;animation-duration:2s,4s}.indeterminate .secondary-bar{animation:linear infinite 2s;animation-name:secondary-indeterminate-translate}.indeterminate .secondary-bar>.bar-inner{animation:linear infinite 2s secondary-indeterminate-scale}.indeterminate.four-color .secondary-bar>.bar-inner{animation-name:secondary-indeterminate-scale,four-color;animation-duration:2s,4s}:host(:dir(rtl)){transform:scale(-1)}@keyframes primary-indeterminate-scale{0%{transform:scaleX(0.08)}36.65%{animation-timing-function:cubic-bezier(0.334731, 0.12482, 0.785844, 1);transform:scaleX(0.08)}69.15%{animation-timing-function:cubic-bezier(0.06, 0.11, 0.6, 1);transform:scaleX(0.661479)}100%{transform:scaleX(0.08)}}@keyframes secondary-indeterminate-scale{0%{animation-timing-function:cubic-bezier(0.205028, 0.057051, 0.57661, 0.453971);transform:scaleX(0.08)}19.15%{animation-timing-function:cubic-bezier(0.152313, 0.196432, 0.648374, 1.00432);transform:scaleX(0.457104)}44.15%{animation-timing-function:cubic-bezier(0.257759, -0.003163, 0.211762, 1.38179);transform:scaleX(0.72796)}100%{transform:scaleX(0.08)}}@keyframes buffering{0%{transform:translateX(calc(var(--_track-height) / 2 * 5))}}@keyframes primary-indeterminate-translate{0%{transform:translateX(0px)}20%{animation-timing-function:cubic-bezier(0.5, 0, 0.701732, 0.495819);transform:translateX(0px)}59.15%{animation-timing-function:cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);transform:translateX(83.6714%)}100%{transform:translateX(200.611%)}}@keyframes secondary-indeterminate-translate{0%{animation-timing-function:cubic-bezier(0.15, 0, 0.515058, 0.409685);transform:translateX(0px)}25%{animation-timing-function:cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);transform:translateX(37.6519%)}48.35%{animation-timing-function:cubic-bezier(0.4, 0.627035, 0.6, 0.902026);transform:translateX(84.3862%)}100%{transform:translateX(160.278%)}}@keyframes four-color{0%{background:var(--_four-color-active-indicator-one-color)}15%{background:var(--_four-color-active-indicator-one-color)}25%{background:var(--_four-color-active-indicator-two-color)}40%{background:var(--_four-color-active-indicator-two-color)}50%{background:var(--_four-color-active-indicator-three-color)}65%{background:var(--_four-color-active-indicator-three-color)}75%{background:var(--_four-color-active-indicator-four-color)}90%{background:var(--_four-color-active-indicator-four-color)}100%{background:var(--_four-color-active-indicator-one-color)}}@media(forced-colors: active){:host{outline:1px solid CanvasText}.bar-inner,.dots{background-color:CanvasText}}
`;qe.styleSheet;/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let Mt=class extends Ve{};Mt.styles=[qe];Mt=m([A("md-linear-progress")],Mt);/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class Fr extends C{}/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const We=k`:host{--_container-height: var(--md-text-button-container-height, 40px);--_disabled-label-text-color: var(--md-text-button-disabled-label-text-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-label-text-opacity: var(--md-text-button-disabled-label-text-opacity, 0.38);--_focus-label-text-color: var(--md-text-button-focus-label-text-color, var(--md-sys-color-primary, #6750a4));--_hover-label-text-color: var(--md-text-button-hover-label-text-color, var(--md-sys-color-primary, #6750a4));--_hover-state-layer-color: var(--md-text-button-hover-state-layer-color, var(--md-sys-color-primary, #6750a4));--_hover-state-layer-opacity: var(--md-text-button-hover-state-layer-opacity, 0.08);--_label-text-color: var(--md-text-button-label-text-color, var(--md-sys-color-primary, #6750a4));--_label-text-font: var(--md-text-button-label-text-font, var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto)));--_label-text-line-height: var(--md-text-button-label-text-line-height, var(--md-sys-typescale-label-large-line-height, 1.25rem));--_label-text-size: var(--md-text-button-label-text-size, var(--md-sys-typescale-label-large-size, 0.875rem));--_label-text-weight: var(--md-text-button-label-text-weight, var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500)));--_pressed-label-text-color: var(--md-text-button-pressed-label-text-color, var(--md-sys-color-primary, #6750a4));--_pressed-state-layer-color: var(--md-text-button-pressed-state-layer-color, var(--md-sys-color-primary, #6750a4));--_pressed-state-layer-opacity: var(--md-text-button-pressed-state-layer-opacity, 0.12);--_disabled-icon-color: var(--md-text-button-disabled-icon-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-icon-opacity: var(--md-text-button-disabled-icon-opacity, 0.38);--_focus-icon-color: var(--md-text-button-focus-icon-color, var(--md-sys-color-primary, #6750a4));--_hover-icon-color: var(--md-text-button-hover-icon-color, var(--md-sys-color-primary, #6750a4));--_icon-color: var(--md-text-button-icon-color, var(--md-sys-color-primary, #6750a4));--_icon-size: var(--md-text-button-icon-size, 18px);--_pressed-icon-color: var(--md-text-button-pressed-icon-color, var(--md-sys-color-primary, #6750a4));--_container-shape-start-start: var(--md-text-button-container-shape-start-start, var(--md-text-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-start-end: var(--md-text-button-container-shape-start-end, var(--md-text-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-end: var(--md-text-button-container-shape-end-end, var(--md-text-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-start: var(--md-text-button-container-shape-end-start, var(--md-text-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_leading-space: var(--md-text-button-leading-space, 12px);--_trailing-space: var(--md-text-button-trailing-space, 12px);--_with-leading-icon-leading-space: var(--md-text-button-with-leading-icon-leading-space, 12px);--_with-leading-icon-trailing-space: var(--md-text-button-with-leading-icon-trailing-space, 16px);--_with-trailing-icon-leading-space: var(--md-text-button-with-trailing-icon-leading-space, 16px);--_with-trailing-icon-trailing-space: var(--md-text-button-with-trailing-icon-trailing-space, 12px);--_container-color: none;--_disabled-container-color: none;--_disabled-container-opacity: 0}
`;We.styleSheet;/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let Pt=class extends Fr{};Pt.styles=[Wt,We];Pt=m([A("md-text-button")],Pt);/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class jr extends w{connectedCallback(){super.connectedCallback(),this.setAttribute("aria-hidden","true")}render(){return p`<span class="shadow"></span>`}}/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Ye=k`:host,.shadow,.shadow::before,.shadow::after{border-radius:inherit;inset:0;position:absolute;transition-duration:inherit;transition-property:inherit;transition-timing-function:inherit}:host{display:flex;pointer-events:none;transition-property:box-shadow,opacity}.shadow::before,.shadow::after{content:"";transition-property:box-shadow,opacity;--_level: var(--md-elevation-level, 0);--_shadow-color: var(--md-elevation-shadow-color, var(--md-sys-color-shadow, #000))}.shadow::before{box-shadow:0px calc(1px*(clamp(0,var(--_level),1) + clamp(0,var(--_level) - 3,1) + 2*clamp(0,var(--_level) - 4,1))) calc(1px*(2*clamp(0,var(--_level),1) + clamp(0,var(--_level) - 2,1) + clamp(0,var(--_level) - 4,1))) 0px var(--_shadow-color);opacity:.3}.shadow::after{box-shadow:0px calc(1px*(clamp(0,var(--_level),1) + clamp(0,var(--_level) - 1,1) + 2*clamp(0,var(--_level) - 2,3))) calc(1px*(3*clamp(0,var(--_level),2) + 2*clamp(0,var(--_level) - 2,3))) calc(1px*(clamp(0,var(--_level),4) + 2*clamp(0,var(--_level) - 4,1))) var(--_shadow-color);opacity:.15}
`;Ye.styleSheet;/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let Tt=class extends jr{};Tt.styles=[Ye];Tt=m([A("md-elevation")],Tt);/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class Vr extends w{render(){return p`<slot></slot>`}connectedCallback(){if(super.connectedCallback(),this.getAttribute("aria-hidden")==="false"){this.removeAttribute("aria-hidden");return}this.setAttribute("aria-hidden","true")}}/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Ke=k`:host{font-size:var(--md-icon-size, 24px);width:var(--md-icon-size, 24px);height:var(--md-icon-size, 24px);color:inherit;font-variation-settings:inherit;font-weight:400;font-family:var(--md-icon-font, Material Symbols Outlined);display:inline-flex;font-style:normal;place-items:center;place-content:center;line-height:1;overflow:hidden;letter-spacing:normal;text-transform:none;user-select:none;white-space:nowrap;word-wrap:normal;flex-shrink:0;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;-moz-osx-font-smoothing:grayscale}::slotted(svg){fill:currentColor}::slotted(*){height:100%;width:100%}
`;Ke.styleSheet;/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let Dt=class extends Vr{};Dt.styles=[Ke];Dt=m([A("md-icon")],Dt);/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ge=Symbol.for(""),qr=e=>{if((e==null?void 0:e.r)===Ge)return e==null?void 0:e._$litStatic$},ue=(e,...t)=>({_$litStatic$:t.reduce((r,o,i)=>r+(s=>{if(s._$litStatic$!==void 0)return s._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${s}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(o)+e[i+1],e[0]),r:Ge}),pe=new Map,Wr=e=>(t,...r)=>{const o=r.length;let i,s;const a=[],n=[];let l,d=0,u=!1;for(;d<o;){for(l=t[d];d<o&&(s=r[d],(i=qr(s))!==void 0);)l+=i+t[++d],u=!0;d!==o&&n.push(s),a.push(l),d++}if(d===o&&a.push(t[o]),u){const c=a.join("$$lit$$");(t=pe.get(c))===void 0&&(a.raw=a,pe.set(c,t=a)),r=n}return e(t,...r)},Yr=Wr(p);/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */function me(e,t=!0){return t&&getComputedStyle(e).getPropertyValue("direction").trim()==="rtl"}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Kr=qt(He(Oe(Le(w))));class I extends Kr{constructor(){super(),this.softDisabled=!1,this.flipIconInRtl=!1,this.href="",this.download="",this.target="",this.ariaLabelSelected="",this.toggle=!1,this.selected=!1,this.flipIcon=me(this,this.flipIconInRtl),Ue(this,"click"),this.addEventListener("click",t=>{if(this.softDisabled||this.disabled&&this.href){t.stopImmediatePropagation(),t.preventDefault();return}const r=this.selected;Be(t,()=>{!this.toggle||this.disabled||t.defaultPrevented||(this.selected=!r,this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0})))})})}willUpdate(){this.href&&(this.disabled=!1,this.softDisabled=!1)}render(){const t=this.href?ue`div`:ue`button`,{ariaLabel:r,ariaHasPopup:o,ariaExpanded:i}=this,s=r&&this.ariaLabelSelected,a=this.toggle?this.selected:h;let n=h;return this.href||(n=s&&this.selected?this.ariaLabelSelected:r),Yr`<${t}
        class="icon-button ${Vt(this.getRenderClasses())}"
        id="button"
        aria-label="${n||h}"
        aria-haspopup="${!this.href&&o||h}"
        aria-expanded="${!this.href&&i||h}"
        aria-pressed="${a}"
        aria-disabled=${!this.href&&this.softDisabled||h}
        ?disabled="${!this.href&&this.disabled}">
        ${this.renderFocusRing()}
        ${this.renderRipple()}
        ${this.selected?h:this.renderIcon()}
        ${this.selected?this.renderSelectedIcon():h}
        ${this.href?this.renderLink():this.renderTouchTarget()}
  </${t}>`}renderLink(){const{ariaLabel:t}=this;return p`
      <a
        class="link"
        id="link"
        href="${this.href}"
        download="${this.download||h}"
        target="${this.target||h}"
        aria-label="${t||h}">
        ${this.renderTouchTarget()}
      </a>
    `}getRenderClasses(){return{"flip-icon":this.flipIcon,selected:this.toggle&&this.selected}}renderIcon(){return p`<span class="icon"><slot></slot></span>`}renderSelectedIcon(){return p`<span class="icon icon--selected"
      ><slot name="selected"><slot></slot></slot
    ></span>`}renderTouchTarget(){return p`<span class="touch"></span>`}renderFocusRing(){return p`<md-focus-ring
      part="focus-ring"
      for=${this.href?"link":"button"}></md-focus-ring>`}renderRipple(){const t=!this.href&&(this.disabled||this.softDisabled);return p`<md-ripple
      for=${this.href?"link":h}
      ?disabled="${t}"></md-ripple>`}connectedCallback(){this.flipIcon=me(this,this.flipIconInRtl),super.connectedCallback()}}I.shadowRootOptions={mode:"open",delegatesFocus:!0};m([f({type:Boolean,attribute:"soft-disabled",reflect:!0})],I.prototype,"softDisabled",void 0);m([f({type:Boolean,attribute:"flip-icon-in-rtl"})],I.prototype,"flipIconInRtl",void 0);m([f()],I.prototype,"href",void 0);m([f()],I.prototype,"download",void 0);m([f()],I.prototype,"target",void 0);m([f({attribute:"aria-label-selected"})],I.prototype,"ariaLabelSelected",void 0);m([f({type:Boolean})],I.prototype,"toggle",void 0);m([f({type:Boolean,reflect:!0})],I.prototype,"selected",void 0);m([g()],I.prototype,"flipIcon",void 0);/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Xe=k`:host{display:inline-flex;outline:none;-webkit-tap-highlight-color:rgba(0,0,0,0);height:var(--_container-height);width:var(--_container-width);justify-content:center}:host([touch-target=wrapper]){margin:max(0px,(48px - var(--_container-height))/2) max(0px,(48px - var(--_container-width))/2)}md-focus-ring{--md-focus-ring-shape-start-start: var(--_container-shape-start-start);--md-focus-ring-shape-start-end: var(--_container-shape-start-end);--md-focus-ring-shape-end-end: var(--_container-shape-end-end);--md-focus-ring-shape-end-start: var(--_container-shape-end-start)}:host(:is([disabled],[soft-disabled])){pointer-events:none}.icon-button{place-items:center;background:none;border:none;box-sizing:border-box;cursor:pointer;display:flex;place-content:center;outline:none;padding:0;position:relative;text-decoration:none;user-select:none;z-index:0;flex:1;border-start-start-radius:var(--_container-shape-start-start);border-start-end-radius:var(--_container-shape-start-end);border-end-start-radius:var(--_container-shape-end-start);border-end-end-radius:var(--_container-shape-end-end)}.icon ::slotted(*){font-size:var(--_icon-size);height:var(--_icon-size);width:var(--_icon-size);font-weight:inherit}md-ripple{z-index:-1;border-start-start-radius:var(--_container-shape-start-start);border-start-end-radius:var(--_container-shape-start-end);border-end-start-radius:var(--_container-shape-end-start);border-end-end-radius:var(--_container-shape-end-end)}.flip-icon .icon{transform:scaleX(-1)}.icon{display:inline-flex}.link{display:grid;height:100%;outline:none;place-items:center;position:absolute;width:100%}.touch{position:absolute;height:max(48px,100%);width:max(48px,100%)}:host([touch-target=none]) .touch{display:none}@media(forced-colors: active){:host(:is([disabled],[soft-disabled])){--_disabled-icon-color: GrayText;--_disabled-icon-opacity: 1}}
`;Xe.styleSheet;/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Ze=k`:host{--_disabled-icon-color: var(--md-icon-button-disabled-icon-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-icon-opacity: var(--md-icon-button-disabled-icon-opacity, 0.38);--_icon-size: var(--md-icon-button-icon-size, 24px);--_selected-focus-icon-color: var(--md-icon-button-selected-focus-icon-color, var(--md-sys-color-primary, #6750a4));--_selected-hover-icon-color: var(--md-icon-button-selected-hover-icon-color, var(--md-sys-color-primary, #6750a4));--_selected-hover-state-layer-color: var(--md-icon-button-selected-hover-state-layer-color, var(--md-sys-color-primary, #6750a4));--_selected-hover-state-layer-opacity: var(--md-icon-button-selected-hover-state-layer-opacity, 0.08);--_selected-icon-color: var(--md-icon-button-selected-icon-color, var(--md-sys-color-primary, #6750a4));--_selected-pressed-icon-color: var(--md-icon-button-selected-pressed-icon-color, var(--md-sys-color-primary, #6750a4));--_selected-pressed-state-layer-color: var(--md-icon-button-selected-pressed-state-layer-color, var(--md-sys-color-primary, #6750a4));--_selected-pressed-state-layer-opacity: var(--md-icon-button-selected-pressed-state-layer-opacity, 0.12);--_state-layer-height: var(--md-icon-button-state-layer-height, 40px);--_state-layer-shape: var(--md-icon-button-state-layer-shape, var(--md-sys-shape-corner-full, 9999px));--_state-layer-width: var(--md-icon-button-state-layer-width, 40px);--_focus-icon-color: var(--md-icon-button-focus-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_hover-icon-color: var(--md-icon-button-hover-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_hover-state-layer-color: var(--md-icon-button-hover-state-layer-color, var(--md-sys-color-on-surface-variant, #49454f));--_hover-state-layer-opacity: var(--md-icon-button-hover-state-layer-opacity, 0.08);--_icon-color: var(--md-icon-button-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_pressed-icon-color: var(--md-icon-button-pressed-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_pressed-state-layer-color: var(--md-icon-button-pressed-state-layer-color, var(--md-sys-color-on-surface-variant, #49454f));--_pressed-state-layer-opacity: var(--md-icon-button-pressed-state-layer-opacity, 0.12);--_container-shape-start-start: 0;--_container-shape-start-end: 0;--_container-shape-end-end: 0;--_container-shape-end-start: 0;--_container-height: 0;--_container-width: 0;height:var(--_state-layer-height);width:var(--_state-layer-width)}:host([touch-target=wrapper]){margin:max(0px,(48px - var(--_state-layer-height))/2) max(0px,(48px - var(--_state-layer-width))/2)}md-focus-ring{--md-focus-ring-shape-start-start: var(--_state-layer-shape);--md-focus-ring-shape-start-end: var(--_state-layer-shape);--md-focus-ring-shape-end-end: var(--_state-layer-shape);--md-focus-ring-shape-end-start: var(--_state-layer-shape)}.standard{background-color:rgba(0,0,0,0);color:var(--_icon-color);--md-ripple-hover-color: var(--_hover-state-layer-color);--md-ripple-hover-opacity: var(--_hover-state-layer-opacity);--md-ripple-pressed-color: var(--_pressed-state-layer-color);--md-ripple-pressed-opacity: var(--_pressed-state-layer-opacity)}.standard:hover{color:var(--_hover-icon-color)}.standard:focus{color:var(--_focus-icon-color)}.standard:active{color:var(--_pressed-icon-color)}.standard:is(:disabled,[aria-disabled=true]){color:var(--_disabled-icon-color)}md-ripple{border-radius:var(--_state-layer-shape)}.standard:is(:disabled,[aria-disabled=true]){opacity:var(--_disabled-icon-opacity)}.selected:not(:disabled,[aria-disabled=true]){color:var(--_selected-icon-color)}.selected:not(:disabled,[aria-disabled=true]):hover{color:var(--_selected-hover-icon-color)}.selected:not(:disabled,[aria-disabled=true]):focus{color:var(--_selected-focus-icon-color)}.selected:not(:disabled,[aria-disabled=true]):active{color:var(--_selected-pressed-icon-color)}.selected{--md-ripple-hover-color: var(--_selected-hover-state-layer-color);--md-ripple-hover-opacity: var(--_selected-hover-state-layer-opacity);--md-ripple-pressed-color: var(--_selected-pressed-state-layer-color);--md-ripple-pressed-opacity: var(--_selected-pressed-state-layer-opacity)}
`;Ze.styleSheet;/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let zt=class extends I{getRenderClasses(){return{...super.getRenderClasses(),standard:!0}}};zt.styles=[Xe,Ze];zt=m([A("md-icon-button")],zt);const Gr=/^(\d{4}-\d{2}-\d{2})(?:-|$)/,Xr={am:1,noon:2,pm:3};function Rt(e){const t=Gr.exec(e.editionId);if(t!=null&&t[1])return t[1];if(e.createdAt){const r=new Date(e.createdAt);if(!Number.isNaN(r.getTime())){const o=r.getFullYear(),i=String(r.getMonth()+1).padStart(2,"0"),s=String(r.getDate()).padStart(2,"0");return`${o}-${i}-${s}`}}return null}function Zr(e){return e.endsWith("-am")?"朝":e.endsWith("-noon")?"昼":e.endsWith("-pm")?"夜":e}function fe(e){const t=e.split("-").at(-1)??"";return Xr[t]??99}function Jr(e){const t=new Map;for(const r of e){const o=Rt(r);if(!o)continue;const i=t.get(o)??[];i.push(r),t.set(o,i)}for(const r of t.values())r.sort((o,i)=>fe(o.editionId)-fe(i.editionId));return t}function Qr(e){const t=e.split("-").map(Number),[r,o,i]=t;return r===void 0||o===void 0||i===void 0||Number.isNaN(r)||Number.isNaN(o)||Number.isNaN(i)?null:{year:r,month:o-1,day:i}}function Z(e,t){return`${e}-${String(t+1).padStart(2,"0")}`}function ti(e,t=new Date){var a,n;const r=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Dublin",year:"numeric",month:"2-digit"}).formatToParts(t),o=Number((a=r.find(l=>l.type==="year"))==null?void 0:a.value),i=Number((n=r.find(l=>l.type==="month"))==null?void 0:n.value)-1,s=i===0?Z(o-1,11):Z(o,i-1);return e===Z(o,i)||e===s}function ei(){const e=new Date,t=e.getFullYear(),r=String(e.getMonth()+1).padStart(2,"0"),o=String(e.getDate()).padStart(2,"0");return`${t}-${r}-${o}`}function ri(e,t){const r=new Date(e,t,1).getDay(),o=new Date(e,t+1,0).getDate(),i=[];for(let a=0;a<r;a++)i.push({dateKey:"",day:0,inCurrentMonth:!1});const s=String(t+1).padStart(2,"0");for(let a=1;a<=o;a++){const n=String(a).padStart(2,"0");i.push({dateKey:`${e}-${s}-${n}`,day:a,inCurrentMonth:!0})}return i}const O="__active__",F="__all__",ii={weather_warning:"気象警報",transport:"交通",living:"暮らし",visa:"ビザ・手続き",event:"イベント",other:"その他"},oi={1:"P1 最重要",2:"P2 重要",3:"P3 注目",4:"P4 話題"};function si(e){switch(e){case"weather_warning":case"transport":case"living":case"visa":case"event":case"other":return e;default:return"other"}}function ai(e){return e===1||e===2||e===3||e===4?e:4}function Yt(e){return e?e.endsWith("-am")?`${e.slice(0,-3)} 朝`:e.endsWith("-noon")?`${e.slice(0,-5)} 昼`:e.endsWith("-pm")?`${e.slice(0,-3)} 夜`:e:""}function dt(e,t){if(!e)return"-";const r=new Date(e);return Number.isNaN(r.getTime())?"-":new Intl.DateTimeFormat("ja-JP",{timeZone:t,month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1}).format(r)}const ni="Europe/Dublin",li=new Intl.DateTimeFormat("en-GB",{timeZone:ni,month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});function ve(e){const t=li.formatToParts(e),r=o=>{var i;return Number(((i=t.find(s=>s.type===o))==null?void 0:i.value)??0)};return{month:r("month"),day:r("day"),hour:r("hour"),minute:r("minute"),second:r("second")}}function di(e,t){if(!e)return"";const r=new Date(e);if(Number.isNaN(r.getTime()))return"";const o=ve(r);let i;if(o.hour===0&&o.minute===0&&o.second===0){const s=ve(new Date(r.getTime()-432e5));i=`${s.month}月${s.day}日`}else{const s=String(o.hour).padStart(2,"0"),a=String(o.minute).padStart(2,"0");i=`${o.month}月${o.day}日 ${s}:${a}`}return t==="stated"?`${i}まで`:`${i}ごろまで（目安）`}const ci=":host{display:block;position:relative}.picker-btn{--md-outlined-button-container-shape: 12px;width:100%}.popover{position:absolute;top:calc(100% + 8px);right:0;width:320px;background:var(--md-sys-color-surface-container-lowest);border:1px solid var(--md-sys-color-outline-variant);border-radius:20px;padding:12px 14px 8px;z-index:40;--md-elevation-level: 3}.cal-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px}.cal-month-label{font-size:.94rem;font-weight:600;color:var(--md-sys-color-on-surface)}.cal-weekdays{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font-size:.72rem;font-weight:500;color:var(--md-sys-color-on-surface-variant);margin-bottom:4px}.cal-days{display:grid;grid-template-columns:repeat(7,1fr);gap:2px}.cal-day-spacer{height:38px}.cal-day{position:relative;height:38px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--md-sys-color-on-surface);font-family:inherit;font-size:.82rem;font-weight:500;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;transition:background-color .15s ease,border-color .15s ease}.cal-day:disabled{color:var(--md-sys-color-outline-variant);cursor:default}.cal-day.has-edition:not(.selected):hover{background:var(--md-sys-color-surface-container-high)}.cal-day.today:not(.selected){border-color:var(--md-sys-color-primary);color:var(--md-sys-color-primary)}.cal-day.selected{background:var(--md-sys-color-primary);color:var(--md-sys-color-on-primary)}.cal-day-dot{width:4px;height:4px;border-radius:999px;background:var(--md-sys-color-primary);margin-top:1px}.cal-day.selected .cal-day-dot{background:var(--md-sys-color-on-primary)}.cal-status{margin:8px 0 0;text-align:center;font-size:.76rem;color:var(--md-sys-color-on-surface-variant)}.cal-slots{margin-top:10px;padding-top:10px;border-top:1px solid var(--md-sys-color-outline-variant)}.cal-slots-title{display:block;font-size:.74rem;font-weight:500;color:var(--md-sys-color-on-surface-variant);margin-bottom:8px}.cal-slots-row{display:flex;flex-wrap:wrap;gap:6px}.cal-slot-btn{border:1px solid var(--md-sys-color-outline-variant);background:var(--md-sys-color-surface-container-low);color:var(--md-sys-color-on-surface);border-radius:8px;padding:5px 12px;font-family:inherit;font-size:.8rem;font-weight:500;cursor:pointer;transition:background-color .15s ease,border-color .15s ease}.cal-slot-btn:hover{border-color:var(--md-sys-color-primary)}.cal-slot-btn.active{background:var(--md-sys-color-primary-container);border-color:var(--md-sys-color-primary);color:var(--md-sys-color-on-primary-container)}.cal-footer{margin-top:8px;padding-top:6px;border-top:1px solid var(--md-sys-color-outline-variant);display:flex;justify-content:space-between;align-items:center}@media(max-width:640px){.popover{left:0;right:0;width:auto}}";var hi=Object.defineProperty,ui=Object.getOwnPropertyDescriptor,P=(e,t,r,o)=>{for(var i=o>1?void 0:o?ui(t,r):t,s=e.length-1,a;s>=0;s--)(a=e[s])&&(i=(o?a(t,r,i):a(i))||i);return o&&i&&hi(t,r,i),i};let S=class extends w{constructor(){super(...arguments),this.months=new Map,this.itemCounts=new Map,this.selectedEditionId=null,this.latestEditionId=null,this.failedMonths=new Set,this.open=!1,this.viewYear=new Date().getFullYear(),this.viewMonth=new Date().getMonth(),this.handleDocumentClick=e=>{this.open&&(e.composedPath().includes(this)||(this.open=!1))},this.handleKeyDown=e=>{e.key==="Escape"&&this.open&&(this.open=!1)}}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this.handleDocumentClick),document.addEventListener("keydown",this.handleKeyDown)}disconnectedCallback(){document.removeEventListener("click",this.handleDocumentClick),document.removeEventListener("keydown",this.handleKeyDown),super.disconnectedCallback()}countSuffix(e,t){const r=this.itemCounts.get(e)??(t==="empty"?0:void 0);return r===void 0?"":` (${r})`}getTriggerLabel(){const e=this.selectedEditionId;return e?e===O?"現在有効":e===F?"すべて":`${Yt(e)}${this.countSuffix(e)}`:"エディションなし"}syncMonthToSelected(){const e=this.selectedEditionId===O||this.selectedEditionId===F?this.latestEditionId:this.selectedEditionId;if(!e)return;const t=Rt({editionId:e,createdAt:""});if(!t)return;const r=Qr(t);r&&(this.viewYear=r.year,this.viewMonth=r.month)}emitSelect(e){this.dispatchEvent(new CustomEvent("edition-select",{detail:{editionId:e},bubbles:!0,composed:!0}))}requestViewMonth(){this.dispatchEvent(new CustomEvent("month-request",{detail:{month:Z(this.viewYear,this.viewMonth)},bubbles:!0,composed:!0}))}toggleOpen(){this.open=!this.open,this.open&&(this.syncMonthToSelected(),this.requestViewMonth())}prevMonth(){this.viewMonth===0?(this.viewYear-=1,this.viewMonth=11):this.viewMonth-=1,this.requestViewMonth()}nextMonth(){this.viewMonth===11?(this.viewYear+=1,this.viewMonth=0):this.viewMonth+=1,this.requestViewMonth()}render(){const e=this.selectedEditionId===null,t=Z(this.viewYear,this.viewMonth),r=this.months.get(t),o=this.failedMonths.has(t),i=Jr(r??[]),s=this.selectedEditionId===O||this.selectedEditionId===F?null:this.selectedEditionId,a=s?Rt({editionId:s,createdAt:""}):null,n=ei(),l=ri(this.viewYear,this.viewMonth),d=a?i.get(a)??[]:[];return p`
      <md-outlined-button
        class="picker-btn"
        type="button"
        ?disabled=${e}
        aria-haspopup="dialog"
        aria-expanded=${String(this.open)}
        @click=${this.toggleOpen}
      >
        <md-icon slot="icon">calendar_month</md-icon>
        ${this.getTriggerLabel()}
      </md-outlined-button>

      ${this.open?p`
            <div
              class="popover"
              role="dialog"
              aria-label="エディションカレンダー"
            >
              <md-elevation></md-elevation>
              <div class="cal-header">
                <md-icon-button
                  type="button"
                  aria-label="前の月"
                  @click=${this.prevMonth}
                >
                  <md-icon>chevron_left</md-icon>
                </md-icon-button>
                <span class="cal-month-label">
                  ${this.viewYear}年 ${this.viewMonth+1}月
                </span>
                <md-icon-button
                  type="button"
                  aria-label="次の月"
                  @click=${this.nextMonth}
                >
                  <md-icon>chevron_right</md-icon>
                </md-icon-button>
              </div>

              <div class="cal-weekdays" aria-hidden="true">
                <span>日</span>
                <span>月</span>
                <span>火</span>
                <span>水</span>
                <span>木</span>
                <span>金</span>
                <span>土</span>
              </div>

              <div class="cal-days">
                ${l.map(u=>{if(!u.inCurrentMonth)return p`<span class="cal-day-spacer"></span>`;const c=i.get(u.dateKey),b=!!(c&&c.length>0),v=u.dateKey===a,y=u.dateKey===n,E=["cal-day",b?"has-edition":"",v?"selected":"",y?"today":""].filter(Boolean).join(" ");return p`
                    <button
                      type="button"
                      class=${E}
                      ?disabled=${!b}
                      aria-label=${u.dateKey}
                      @click=${()=>{const U=c==null?void 0:c[c.length-1];U&&(this.emitSelect(U.editionId),c.length===1&&(this.open=!1))}}
                    >
                      <span>${u.day}</span>
                      ${b?p`<span
                            class="cal-day-dot"
                            aria-hidden="true"
                          ></span>`:h}
                    </button>
                  `})}
              </div>

              ${o?p`<p class="cal-status" role="status">
                    この月を読み込めませんでした。
                    <button
                      type="button"
                      class="cal-slot-btn"
                      @click=${this.requestViewMonth}
                    >
                      再試行
                    </button>
                  </p>`:r?h:p`<p class="cal-status" role="status">読み込み中...</p>`}

              ${a&&d.length>0?p`
                    <div class="cal-slots">
                      <span class="cal-slots-title">
                        ${a} のエディション
                      </span>
                      <div class="cal-slots-row">
                        ${d.map(u=>{const c=u.editionId===s;return p`
                            <button
                              type="button"
                              class=${`cal-slot-btn${c?" active":""}`}
                              @click=${()=>{this.emitSelect(u.editionId),this.open=!1}}
                            >
                              ${Zr(u.editionId)}${this.countSuffix(u.editionId,u.status)}
                            </button>
                          `})}
                      </div>
                    </div>
                  `:h}

              <div class="cal-footer">
                <md-text-button
                  type="button"
                  @click=${()=>{this.emitSelect(O),this.open=!1}}
                >
                  現在有効
                </md-text-button>
                <md-text-button
                  type="button"
                  @click=${()=>{this.emitSelect(F),this.open=!1}}
                >
                  すべて表示
                </md-text-button>
                <md-text-button
                  type="button"
                  @click=${()=>{this.open=!1}}
                >
                  閉じる
                </md-text-button>
              </div>
            </div>
          `:h}
    `}};S.styles=rt(ci);P([f({attribute:!1})],S.prototype,"months",2);P([f({attribute:!1})],S.prototype,"itemCounts",2);P([f({type:String})],S.prototype,"selectedEditionId",2);P([f({type:String})],S.prototype,"latestEditionId",2);P([f({attribute:!1})],S.prototype,"failedMonths",2);P([g()],S.prototype,"open",2);P([g()],S.prototype,"viewYear",2);P([g()],S.prototype,"viewMonth",2);S=P([A("edition-calendar")],S);const pi=":host{display:block}.summary{background:var(--md-sys-color-surface-container-low);border:1px solid var(--md-sys-color-outline-variant);border-radius:var(--radius-lg);padding:14px 20px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;font-size:.85rem;color:var(--md-sys-color-on-surface-variant)}.summary-main{display:flex;flex-wrap:wrap;align-items:center;gap:12px}.summary-title{font-weight:600;color:var(--md-sys-color-on-surface);font-size:.95rem}.summary-stats{display:flex;flex-wrap:wrap;gap:12px;font-size:.8rem}";var mi=Object.defineProperty,fi=Object.getOwnPropertyDescriptor,pt=(e,t,r,o)=>{for(var i=o>1?void 0:o?fi(t,r):t,s=e.length-1,a;s>=0;s--)(a=e[s])&&(i=(o?a(t,r,i):a(i))||i);return o&&i&&mi(t,r,i),i};let V=class extends w{constructor(){super(...arguments),this.feed=null,this.activeCount=null}render(){if(this.activeCount!==null)return p`
        <section class="summary" aria-live="polite">
          <div class="summary-main">
            <span class="summary-title">現在有効なニュース</span>
            <span>${this.activeCount} 件の有効な記事</span>
          </div>
        </section>
      `;if(this.feed){if(this.feed.length===0)return h;const o=this.feed.reduce((i,s)=>i+(s.items?s.items.length:0),0);return p`
        <section class="summary" aria-live="polite">
          <div class="summary-main">
            <span class="summary-title">
              全エディション表示（${this.feed.length} 回分を読み込み済み）
            </span>
            <span>${o} 件の記事</span>
          </div>
        </section>
      `}const e=this.edition;if(!e)return h;const t=`${dt(e.windowStart,"Europe/Dublin")} 〜 ${dt(e.windowEnd,"Europe/Dublin")} (Dublin)`,r=`${dt(e.createdAt,"Asia/Tokyo")} (JST)`;return p`
      <section class="summary" aria-live="polite">
        <div class="summary-main">
          <span class="summary-title">${Yt(e.editionId)}</span>
          <span>対象期間: ${t}</span>
          <span>収集: ${r}</span>
        </div>
        <div class="summary-stats">
          <span>Status: ${e.status||"-"}</span>
          <span>
            Tokens: ${e.inputTokens||0} in / ${e.outputTokens||0} out
          </span>
        </div>
      </section>
    `}};V.styles=rt(pi);pt([f({attribute:!1})],V.prototype,"edition",2);pt([f({attribute:!1})],V.prototype,"feed",2);pt([f({attribute:!1})],V.prototype,"activeCount",2);V=pt([A("edition-summary")],V);const vi=":host{display:flex}.card{position:relative;flex:1;background:var(--md-sys-color-surface-container-lowest);border:1px solid var(--md-sys-color-outline-variant);border-radius:var(--radius-lg);padding:18px 20px 12px;display:flex;flex-direction:column;gap:10px;--md-elevation-level: 1;transition:--md-elevation-level .2s ease,transform .15s ease}.card:hover{--md-elevation-level: 3;transform:translateY(-1px)}.card.weather-warning{border-color:var(--warn-border);background:linear-gradient(180deg,var(--warn-bg) 0%,var(--md-sys-color-surface-container-lowest) 45%)}.card-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.badges{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.badge{display:inline-flex;align-items:center;gap:4px;font-size:.74rem;font-weight:500;padding:3px 10px;border-radius:8px}.badge-p1{background:var(--md-sys-color-error-container);color:var(--md-sys-color-on-error-container)}.badge-p2{background:#ffedd5;color:#9a3412}.badge-p3{background:var(--md-sys-color-primary-container);color:var(--md-sys-color-on-primary-container)}.badge-p4{background:var(--md-sys-color-surface-container-high);color:var(--md-sys-color-on-surface-variant)}.badge-cat{background:#eef2ff;color:#3730a3}.badge-cat.cat-weather_warning{background:#fef3c7;color:var(--warn-text)}.badge-cat.cat-transport{background:#e0f2fe;color:#0369a1}.badge-cat.cat-living{background:var(--md-sys-color-secondary-container);color:var(--md-sys-color-on-secondary-container)}.badge-cat.cat-visa{background:#f3e8ff;color:#6b21a8}.badge-cat.cat-event{background:#fce7f3;color:#9d174d}.edition-tag{font-size:.74rem;color:var(--md-sys-color-on-surface-variant)}.card-headline{margin:0;font-size:1.06rem;font-weight:600;line-height:1.45;color:var(--md-sys-color-on-surface)}.card-lead{margin:0;font-size:.9rem;font-weight:500;color:var(--md-sys-color-on-surface)}.card-detail{margin:0;font-size:.85rem;color:var(--md-sys-color-on-surface-variant);flex:1}.card-footer{margin-top:6px;padding-top:8px;border-top:1px solid var(--md-sys-color-outline-variant);display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:.8rem}.source-name{color:var(--md-sys-color-on-surface-variant);font-weight:500}.article-link-btn{--md-text-button-container-height: 32px}.no-link{color:var(--md-sys-color-outline);font-size:.76rem}.valid-until{margin:0;font-size:.78rem;font-weight:500;color:var(--md-sys-color-primary)}";var bi=Object.defineProperty,gi=Object.getOwnPropertyDescriptor,Kt=(e,t,r,o)=>{for(var i=o>1?void 0:o?gi(t,r):t,s=e.length-1,a;s>=0;s--)(a=e[s])&&(i=(o?a(t,r,i):a(i))||i);return o&&i&&bi(t,r,i),i};let et=class extends w{constructor(){super(...arguments),this.showEditionTag=!1}render(){const e=this.item;if(!e)return h;const t=si(e.category),r=t==="weather_warning",o=ai(e.priority),i=di(e.validUntil,e.validityBasis);return p`
      <article class=${`card${r?" weather-warning":""}`}>
        <md-elevation></md-elevation>

        <div class="card-meta">
          <div class="badges">
            <span class=${`badge badge-p${o}`}>
              ${oi[o]}
            </span>
            <span class=${`badge badge-cat cat-${t}`}>
              ${ii[t]}
            </span>
          </div>
          ${this.showEditionTag&&e.editionId?p`<span class="edition-tag">
                ${Yt(e.editionId)}
              </span>`:h}
        </div>

        <h2 class="card-headline">${e.headline||"(無題)"}</h2>
        <p class="card-lead">${e.lead||""}</p>
        <p class="card-detail">${e.detail||""}</p>

        ${i?p`<p class="valid-until">${i}</p>`:h}

        <div class="card-footer">
          <span class="source-name">${e.source||"Unknown source"}</span>
          ${e.url&&e.urlVerified?p`
                <md-text-button
                  class="article-link-btn"
                  href=${e.url}
                  target="_blank"
                  trailing-icon
                >
                  記事を読む
                  <md-icon slot="icon">open_in_new</md-icon>
                </md-text-button>
              `:p`<span class="no-link">リンクなし</span>`}
        </div>
      </article>
    `}};et.styles=rt(vi);Kt([f({attribute:!1})],et.prototype,"item",2);Kt([f({type:Boolean})],et.prototype,"showEditionTag",2);et=Kt([A("news-card")],et);/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{I:yi}=yr,be=e=>e,ge=()=>document.createComment(""),Y=(e,t,r)=>{var s;const o=e._$AA.parentNode,i=t===void 0?e._$AB:t._$AA;if(r===void 0){const a=o.insertBefore(ge(),i),n=o.insertBefore(ge(),i);r=new yi(a,n,e,e.options)}else{const a=r._$AB.nextSibling,n=r._$AM,l=n!==e;if(l){let d;(s=r._$AQ)==null||s.call(r,e),r._$AM=e,r._$AP!==void 0&&(d=e._$AU)!==n._$AU&&r._$AP(d)}if(a!==i||l){let d=r._$AA;for(;d!==a;){const u=be(d).nextSibling;be(o).insertBefore(d,i),d=u}}}return r},R=(e,t,r=e)=>(e._$AI(t,r),e),_i={},xi=(e,t=_i)=>e._$AH=t,$i=e=>e._$AH,wt=e=>{e._$AR(),e._$AA.remove()};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ye=(e,t,r)=>{const o=new Map;for(let i=t;i<=r;i++)o.set(e[i],i);return o},wi=Ft(class extends jt{constructor(e){if(super(e),e.type!==Ht.CHILD)throw Error("repeat() can only be used in text expressions")}dt(e,t,r){let o;r===void 0?r=t:t!==void 0&&(o=t);const i=[],s=[];let a=0;for(const n of e)i[a]=o?o(n,a):a,s[a]=r(n,a),a++;return{values:s,keys:i}}render(e,t,r){return this.dt(e,t,r).values}update(e,[t,r,o]){const i=$i(e),{values:s,keys:a}=this.dt(t,r,o);if(!Array.isArray(i))return this.ut=a,s;const n=this.ut??(this.ut=[]),l=[];let d,u,c=0,b=i.length-1,v=0,y=s.length-1;for(;c<=b&&v<=y;)if(i[c]===null)c++;else if(i[b]===null)b--;else if(n[c]===a[v])l[v]=R(i[c],s[v]),c++,v++;else if(n[b]===a[y])l[y]=R(i[b],s[y]),b--,y--;else if(n[c]===a[y])l[y]=R(i[c],s[y]),Y(e,l[y+1],i[c]),c++,y--;else if(n[b]===a[v])l[v]=R(i[b],s[v]),Y(e,i[c],i[b]),b--,v++;else if(d===void 0&&(d=ye(a,v,y),u=ye(n,c,b)),d.has(n[c]))if(d.has(n[b])){const E=u.get(a[v]),U=E!==void 0?i[E]:null;if(U===null){const Gt=Y(e,i[c]);R(Gt,s[v]),l[v]=Gt}else l[v]=R(U,s[v]),Y(e,i[c],U),i[E]=null;v++}else wt(i[b]),b--;else wt(i[c]),c++;for(;v<=y;){const E=Y(e,l[y+1]);R(E,s[v]),l[v++]=E}for(;c<=b;){const E=i[c++];E!==null&&wt(E)}return this.ut=a,xi(e,l),M}});class Je extends Error{constructor(t,r){super(r),this.status=t,this.name="ApiError"}}async function mt(e){const t=await fetch(e,{cache:"no-store"});if(!t.ok){const r=await t.json().catch(()=>({}));throw new Je(t.status,r.error??`HTTP ${t.status}`)}return await t.json()}function _e(e,t=""){const r=new URLSearchParams({pageSize:String(e)});return t&&r.set("pageToken",t),mt(`/api/editions?${r}`)}function Ai(e){return mt(`/api/editions/${encodeURIComponent(e)}`)}function Ei(e){return mt(`/api/calendar?${new URLSearchParams({month:e})}`)}function Si(){return mt("/api/news/active")}const Ci=":host{display:flex;flex-direction:column;min-height:100vh}.container{max-width:1120px;width:100%;margin:0 auto;padding:0 20px;box-sizing:border-box}.topbar{background:var(--md-sys-color-surface-container-lowest);border-bottom:1px solid var(--md-sys-color-outline-variant);position:sticky;top:0;z-index:20}.topbar-inner{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-top:12px;padding-bottom:12px;flex-wrap:wrap}.loading-bar{width:100%;display:block;--md-linear-progress-track-height: 3px;--md-linear-progress-active-indicator-height: 3px}.brand{display:flex;align-items:center;gap:12px}.brand-mark{width:40px;height:40px;border-radius:var(--radius-md);background:var(--md-sys-color-primary);color:var(--md-sys-color-on-primary);display:grid;place-items:center;font-size:20px;flex-shrink:0}.brand h1{margin:0;font-size:1.2rem;font-weight:600;letter-spacing:-.01em}.subtitle{margin:0;font-size:.8rem;color:var(--md-sys-color-on-surface-variant)}.topbar-actions{display:flex;align-items:center;gap:10px}.main-content{flex:1;padding-top:20px;padding-bottom:48px}.status-banner{margin-top:18px;padding:20px;border-radius:var(--radius-lg);border:1px solid var(--md-sys-color-outline-variant);background:var(--md-sys-color-surface-container-lowest);text-align:center;color:var(--md-sys-color-on-surface-variant)}.status-banner.error{background:var(--md-sys-color-error-container);border-color:var(--md-sys-color-error);color:var(--md-sys-color-on-error-container)}.news-grid{margin-top:20px;display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:16px}.feed-footer{margin-top:24px;text-align:center;font-size:.85rem;color:var(--md-sys-color-on-surface-variant)}.footer{border-top:1px solid var(--md-sys-color-outline-variant);background:var(--md-sys-color-surface-container-lowest);padding:16px 0;font-size:.78rem;color:var(--md-sys-color-on-surface-variant)}.footer-inner{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}@media(max-width:640px){.news-grid{grid-template-columns:1fr}.topbar-actions{width:100%}edition-calendar{width:100%}}";var Ii=Object.defineProperty,ki=Object.getOwnPropertyDescriptor,x=(e,t,r,o)=>{for(var i=o>1?void 0:o?ki(t,r):t,s=e.length-1,a;s>=0;s--)(a=e[s])&&(i=(o?a(t,r,i):a(i))||i);return o&&i&&Ii(t,r,i),i};const xe=5;function at(e){return e instanceof Error?e.message:String(e)}let _=class extends w{constructor(){super(...arguments),this.activeItems=[],this.activeLoaded=!1,this.loadingActive=!1,this.editionsById=new Map,this.feedIds=[],this.nextPageToken="",this.feedLoaded=!1,this.months=new Map,this.failedMonths=new Set,this.selectedEditionId=O,this.loadingEditionId=null,this.loadingMore=!1,this.fetchedAt="",this.errorMessage="",this.moreErrorMessage="",this.pendingMonths=new Set}connectedCallback(){super.connectedCallback(),this.loadActiveNews()}get latestEditionId(){return this.feedIds[0]??null}get showActive(){return this.selectedEditionId===O}get showAll(){return this.selectedEditionId===F}getFeed(){return this.feedIds.flatMap(e=>this.editionsById.get(e)??[])}getSelectedEditions(){if(this.showAll)return this.getFeed();if(this.showActive)return[];const e=this.editionsById.get(this.selectedEditionId);return e?[e]:[]}storeEditions(e){const t=new Map(this.editionsById);for(const r of e)t.set(r.editionId,r);this.editionsById=t}async loadActiveNews(){if(!this.loadingActive){this.loadingActive=!0,this.errorMessage="";try{const e=await Si();this.activeItems=e.items,this.activeLoaded=!0,this.fetchedAt=e.fetchedAt}catch(e){this.showActive&&(this.errorMessage=at(e))}finally{this.loadingActive=!1}}}async loadInitialFeed(){if(!(this.loadingMore||this.feedLoaded)){this.loadingMore=!0,this.errorMessage="",this.moreErrorMessage="";try{const e=await _e(xe);this.storeEditions(e.editions),this.feedIds=e.editions.map(t=>t.editionId),this.nextPageToken=e.nextPageToken,this.feedLoaded=!0,this.fetchedAt=e.fetchedAt}catch(e){this.showAll&&(this.errorMessage=at(e))}finally{this.loadingMore=!1}}}async loadMore(){if(!(this.loadingMore||!this.nextPageToken)){this.loadingMore=!0,this.moreErrorMessage="";try{const e=await _e(xe,this.nextPageToken);this.storeEditions(e.editions),this.feedIds=[...new Set([...this.feedIds,...e.editions.map(t=>t.editionId)])],this.nextPageToken=e.nextPageToken,this.fetchedAt=e.fetchedAt}catch(e){this.moreErrorMessage=at(e)}finally{this.loadingMore=!1}}}async loadEdition(e){if(!this.editionsById.has(e)){this.loadingEditionId=e;try{const t=await Ai(e);this.storeEditions([t.edition]),this.fetchedAt=t.fetchedAt}catch(t){if(this.selectedEditionId!==e)return;this.errorMessage=t instanceof Je&&t.status===404?"このエディションは保存期間が過ぎたため表示できません。":at(t)}finally{this.loadingEditionId===e&&(this.loadingEditionId=null)}}}async loadMonth(e){if(!this.pendingMonths.has(e)&&!(this.months.has(e)&&!ti(e))){this.pendingMonths.add(e),this.failedMonths=new Set([...this.failedMonths].filter(t=>t!==e));try{const t=await Ei(e);this.months=new Map(this.months).set(e,t.editions)}catch{this.months.has(e)||(this.failedMonths=new Set(this.failedMonths).add(e))}finally{this.pendingMonths.delete(e)}}}handleEditionSelect(e){const{editionId:t}=e.detail;if(this.selectedEditionId=t,this.errorMessage="",t===O){this.loadActiveNews();return}if(t===F){this.feedLoaded||this.loadInitialFeed();return}this.loadEdition(t)}handleMonthRequest(e){this.loadMonth(e.detail.month)}get loading(){return this.loadingActive||this.loadingMore||this.loadingEditionId!==null}getBannerState(){if(this.errorMessage)return{message:`読み込みエラー: ${this.errorMessage}`,isError:!0};if(this.showActive)return this.loadingActive&&!this.activeLoaded?{message:"ニュースを読み込み中...",isError:!1}:this.activeLoaded&&this.activeItems.length===0?{message:"現在有効なニュースはありません。カレンダーから過去のエディションを表示できます。",isError:!1}:null;const t=this.getSelectedEditions().some(o=>(o.items??[]).length>0);return(this.showAll?this.loadingMore&&!t:this.loadingEditionId!==null)?{message:"ニュースを読み込み中...",isError:!1}:this.showAll&&this.feedLoaded&&this.feedIds.length===0?{message:"まだニュースエディションが保存されていません。収集ジョブの実行後に表示されます。",isError:!1}:t?null:{message:"表示できるニュースはありません。",isError:!1}}renderFeedFooter(){return!this.showAll||!this.feedLoaded?h:p`
      <div class="feed-footer">
        ${this.moreErrorMessage?p`<p role="alert">読み込みエラー: ${this.moreErrorMessage}</p>`:h}
        ${this.nextPageToken?p`
              <md-outlined-button
                type="button"
                ?disabled=${this.loadingMore}
                @click=${this.loadMore}
              >
                ${this.loadingMore?"読み込み中...":"もっと見る"}
              </md-outlined-button>
            `:p`<p>すべて読み込みました。</p>`}
      </div>
    `}render(){const e=this.getSelectedEditions(),t=this.showActive?[...this.activeItems]:e.flatMap(i=>(i.items??[]).map(s=>({...s,editionId:i.editionId}))),r=this.getBannerState(),o=new Map([...this.editionsById].map(([i,s])=>[i,(s.items??[]).length]));return p`
      <header class="topbar">
        <div class="container topbar-inner">
          <div class="brand">
            <div class="brand-mark" aria-hidden="true">☘</div>
            <div>
              <h1>Ireland News Dashboard</h1>
              <p class="subtitle">アイルランド生活ニュース・エディション一覧</p>
            </div>
          </div>
          <div class="topbar-actions">
            <edition-calendar
              .months=${this.months}
              .failedMonths=${this.failedMonths}
              .itemCounts=${o}
              .latestEditionId=${this.latestEditionId}
              .selectedEditionId=${this.selectedEditionId}
              @edition-select=${this.handleEditionSelect}
              @month-request=${this.handleMonthRequest}
            ></edition-calendar>
          </div>
        </div>
        ${this.loading?p`<md-linear-progress
              indeterminate
              class="loading-bar"
            ></md-linear-progress>`:h}
      </header>

      <main class="container main-content">
        <edition-summary
          .activeCount=${this.showActive&&this.activeLoaded?this.activeItems.length:null}
          .edition=${!this.showActive&&!this.showAll?e[0]:void 0}
          .feed=${this.showAll?e:null}
        ></edition-summary>

        ${r?p`
              <section
                class=${`status-banner${r.isError?" error":""}`}
                role="status"
              >
                ${r.message}
              </section>
            `:h}

        <section class="news-grid" aria-label="ニュース一覧">
          ${wi(t,i=>`${i.editionId}/${i.id}`,i=>p`
              <news-card
                .item=${i}
                ?showEditionTag=${this.showActive||this.showAll}
              ></news-card>
            `)}
        </section>
        ${this.renderFeedFooter()}
      </main>

      <footer class="footer">
        <div class="container footer-inner">
          <span>Ireland News Dashboard</span>
          <span>
            ${this.fetchedAt?`最終取得: ${dt(this.fetchedAt,"Asia/Tokyo")} (JST)`:""}
          </span>
        </div>
      </footer>
    `}};_.styles=rt(Ci);x([g()],_.prototype,"activeItems",2);x([g()],_.prototype,"activeLoaded",2);x([g()],_.prototype,"loadingActive",2);x([g()],_.prototype,"editionsById",2);x([g()],_.prototype,"feedIds",2);x([g()],_.prototype,"nextPageToken",2);x([g()],_.prototype,"feedLoaded",2);x([g()],_.prototype,"months",2);x([g()],_.prototype,"failedMonths",2);x([g()],_.prototype,"selectedEditionId",2);x([g()],_.prototype,"loadingEditionId",2);x([g()],_.prototype,"loadingMore",2);x([g()],_.prototype,"fetchedAt",2);x([g()],_.prototype,"errorMessage",2);x([g()],_.prototype,"moreErrorMessage",2);_=x([A("news-dashboard")],_);
