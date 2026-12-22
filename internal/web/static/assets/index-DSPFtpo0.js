(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function r(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(o){if(o.ep)return;o.ep=!0;const s=r(o);fetch(o.href,s)}})();function m(e,t,r,i){var o=arguments.length,s=o<3?t:i===null?i=Object.getOwnPropertyDescriptor(t,r):i,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(e,t,r,i);else for(var n=e.length-1;n>=0;n--)(a=e[n])&&(s=(o<3?a(s):o>3?a(t,r,s):a(t,r))||s);return o>3&&s&&Object.defineProperty(t,r,s),s}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const E=e=>(t,r)=>{r!==void 0?r.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const it=globalThis,Tt=it.ShadowRoot&&(it.ShadyCSS===void 0||it.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Rt=Symbol(),Wt=new WeakMap;let _e=class{constructor(t,r,i){if(this._$cssResult$=!0,i!==Rt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=r}get styleSheet(){let t=this.o;const r=this.t;if(Tt&&t===void 0){const i=r!==void 0&&r.length===1;i&&(t=Wt.get(r)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&Wt.set(r,t))}return t}toString(){return this.cssText}};const Xe=e=>new _e(typeof e=="string"?e:e+"",void 0,Rt),w=(e,...t)=>{const r=e.length===1?e[0]:t.reduce((i,o,s)=>i+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+e[s+1],e[0]);return new _e(r,e,Rt)},Ze=(e,t)=>{if(Tt)e.adoptedStyleSheets=t.map(r=>r instanceof CSSStyleSheet?r:r.styleSheet);else for(const r of t){const i=document.createElement("style"),o=it.litNonce;o!==void 0&&i.setAttribute("nonce",o),i.textContent=r.cssText,e.appendChild(i)}},Gt=Tt?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let r="";for(const i of t.cssRules)r+=i.cssText;return Xe(r)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:Je,defineProperty:Qe,getOwnPropertyDescriptor:tr,getOwnPropertyNames:er,getOwnPropertySymbols:rr,getPrototypeOf:or}=Object,R=globalThis,Xt=R.trustedTypes,ir=Xt?Xt.emptyScript:"",ct=R.reactiveElementPolyfillSupport,Y=(e,t)=>e,nt={toAttribute(e,t){switch(t){case Boolean:e=e?ir:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let r=e;switch(t){case Boolean:r=e!==null;break;case Number:r=e===null?null:Number(e);break;case Object:case Array:try{r=JSON.parse(e)}catch{r=null}}return r}},zt=(e,t)=>!Je(e,t),Zt={attribute:!0,type:String,converter:nt,reflect:!1,useDefault:!1,hasChanged:zt};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),R.litPropertyMetadata??(R.litPropertyMetadata=new WeakMap);let B=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,r=Zt){if(r.state&&(r.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((r=Object.create(r)).wrapped=!0),this.elementProperties.set(t,r),!r.noAccessor){const i=Symbol(),o=this.getPropertyDescriptor(t,i,r);o!==void 0&&Qe(this.prototype,t,o)}}static getPropertyDescriptor(t,r,i){const{get:o,set:s}=tr(this.prototype,t)??{get(){return this[r]},set(a){this[r]=a}};return{get:o,set(a){const n=o==null?void 0:o.call(this);s==null||s.call(this,a),this.requestUpdate(t,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Zt}static _$Ei(){if(this.hasOwnProperty(Y("elementProperties")))return;const t=or(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Y("properties"))){const r=this.properties,i=[...er(r),...rr(r)];for(const o of i)this.createProperty(o,r[o])}const t=this[Symbol.metadata];if(t!==null){const r=litPropertyMetadata.get(t);if(r!==void 0)for(const[i,o]of r)this.elementProperties.set(i,o)}this._$Eh=new Map;for(const[r,i]of this.elementProperties){const o=this._$Eu(r,i);o!==void 0&&this._$Eh.set(o,r)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const r=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const o of i)r.unshift(Gt(o))}else t!==void 0&&r.push(Gt(t));return r}static _$Eu(t,r){const i=r.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var t;this._$ES=new Promise(r=>this.enableUpdating=r),this._$AL=new Map,this._$E_(),this.requestUpdate(),(t=this.constructor.l)==null||t.forEach(r=>r(this))}addController(t){var r;(this._$EO??(this._$EO=new Set)).add(t),this.renderRoot!==void 0&&this.isConnected&&((r=t.hostConnected)==null||r.call(t))}removeController(t){var r;(r=this._$EO)==null||r.delete(t)}_$E_(){const t=new Map,r=this.constructor.elementProperties;for(const i of r.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ze(t,this.constructor.elementStyles),t}connectedCallback(){var t;this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(t=this._$EO)==null||t.forEach(r=>{var i;return(i=r.hostConnected)==null?void 0:i.call(r)})}enableUpdating(t){}disconnectedCallback(){var t;(t=this._$EO)==null||t.forEach(r=>{var i;return(i=r.hostDisconnected)==null?void 0:i.call(r)})}attributeChangedCallback(t,r,i){this._$AK(t,i)}_$ET(t,r){var s;const i=this.constructor.elementProperties.get(t),o=this.constructor._$Eu(t,i);if(o!==void 0&&i.reflect===!0){const a=(((s=i.converter)==null?void 0:s.toAttribute)!==void 0?i.converter:nt).toAttribute(r,i.type);this._$Em=t,a==null?this.removeAttribute(o):this.setAttribute(o,a),this._$Em=null}}_$AK(t,r){var s,a;const i=this.constructor,o=i._$Eh.get(t);if(o!==void 0&&this._$Em!==o){const n=i.getPropertyOptions(o),l=typeof n.converter=="function"?{fromAttribute:n.converter}:((s=n.converter)==null?void 0:s.fromAttribute)!==void 0?n.converter:nt;this._$Em=o;const d=l.fromAttribute(r,n.type);this[o]=d??((a=this._$Ej)==null?void 0:a.get(o))??d,this._$Em=null}}requestUpdate(t,r,i,o=!1,s){var a;if(t!==void 0){const n=this.constructor;if(o===!1&&(s=this[t]),i??(i=n.getPropertyOptions(t)),!((i.hasChanged??zt)(s,r)||i.useDefault&&i.reflect&&s===((a=this._$Ej)==null?void 0:a.get(t))&&!this.hasAttribute(n._$Eu(t,i))))return;this.C(t,r,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,r,{useDefault:i,reflect:o,wrapped:s},a){i&&!(this._$Ej??(this._$Ej=new Map)).has(t)&&(this._$Ej.set(t,a??r??this[t]),s!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||i||(r=void 0),this._$AL.set(t,r)),o===!0&&this._$Em!==t&&(this._$Eq??(this._$Eq=new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(r){Promise.reject(r)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var i;if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[s,a]of this._$Ep)this[s]=a;this._$Ep=void 0}const o=this.constructor.elementProperties;if(o.size>0)for(const[s,a]of o){const{wrapped:n}=a,l=this[s];n!==!0||this._$AL.has(s)||l===void 0||this.C(s,void 0,a,l)}}let t=!1;const r=this._$AL;try{t=this.shouldUpdate(r),t?(this.willUpdate(r),(i=this._$EO)==null||i.forEach(o=>{var s;return(s=o.hostUpdate)==null?void 0:s.call(o)}),this.update(r)):this._$EM()}catch(o){throw t=!1,this._$EM(),o}t&&this._$AE(r)}willUpdate(t){}_$AE(t){var r;(r=this._$EO)==null||r.forEach(i=>{var o;return(o=i.hostUpdated)==null?void 0:o.call(i)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(r=>this._$ET(r,this[r]))),this._$EM()}updated(t){}firstUpdated(t){}};B.elementStyles=[],B.shadowRootOptions={mode:"open"},B[Y("elementProperties")]=new Map,B[Y("finalized")]=new Map,ct==null||ct({ReactiveElement:B}),(R.reactiveElementVersions??(R.reactiveElementVersions=[])).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const sr={attribute:!0,type:String,converter:nt,reflect:!1,hasChanged:zt},ar=(e=sr,t,r)=>{const{kind:i,metadata:o}=r;let s=globalThis.litPropertyMetadata.get(o);if(s===void 0&&globalThis.litPropertyMetadata.set(o,s=new Map),i==="setter"&&((e=Object.create(e)).wrapped=!0),s.set(r.name,e),i==="accessor"){const{name:a}=r;return{set(n){const l=t.get.call(this);t.set.call(this,n),this.requestUpdate(a,l,e,!0,n)},init(n){return n!==void 0&&this.C(a,void 0,e,n),n}}}if(i==="setter"){const{name:a}=r;return function(n){const l=this[a];t.call(this,n),this.requestUpdate(a,l,e,!0,n)}}throw Error("Unsupported decorator location: "+i)};function f(e){return(t,r)=>typeof r=="object"?ar(e,t,r):((i,o,s)=>{const a=o.hasOwnProperty(s);return o.constructor.createProperty(s,i),a?Object.getOwnPropertyDescriptor(o,s):void 0})(e,t,r)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function y(e){return f({...e,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const xe=(e,t,r)=>(r.configurable=!0,r.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,r),r);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function $e(e,t){return(r,i,o)=>{const s=a=>{var n;return((n=a.renderRoot)==null?void 0:n.querySelector(e))??null};return xe(r,i,{get(){return s(this)}})}}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function nr(e){return(t,r)=>{const{slot:i,selector:o}=e??{},s="slot"+(i?`[name=${i}]`:":not([name])");return xe(t,r,{get(){var l;const a=(l=this.renderRoot)==null?void 0:l.querySelector(s),n=(a==null?void 0:a.assignedElements(e))??[];return o===void 0?n:n.filter(d=>d.matches(o))}})}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const K=globalThis,Jt=e=>e,lt=K.trustedTypes,Qt=lt?lt.createPolicy("lit-html",{createHTML:e=>e}):void 0,we="$lit$",T=`lit$${Math.random().toFixed(9).slice(2)}$`,Ae="?"+T,lr=`<${Ae}>`,N=document,X=()=>N.createComment(""),Z=e=>e===null||typeof e!="object"&&typeof e!="function",Dt=Array.isArray,dr=e=>Dt(e)||typeof(e==null?void 0:e[Symbol.iterator])=="function",ht=`[ 	
\f\r]`,q=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,te=/-->/g,ee=/>/g,z=RegExp(`>|${ht}(?:([^\\s"'>=/]+)(${ht}*=${ht}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),re=/'/g,oe=/"/g,Ee=/^(?:script|style|textarea|title)$/i,cr=e=>(t,...r)=>({_$litType$:e,strings:t,values:r}),p=cr(1),M=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),ie=new WeakMap,O=N.createTreeWalker(N,129);function Se(e,t){if(!Dt(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Qt!==void 0?Qt.createHTML(t):t}const hr=(e,t)=>{const r=e.length-1,i=[];let o,s=t===2?"<svg>":t===3?"<math>":"",a=q;for(let n=0;n<r;n++){const l=e[n];let d,u,c=-1,b=0;for(;b<l.length&&(a.lastIndex=b,u=a.exec(l),u!==null);)b=a.lastIndex,a===q?u[1]==="!--"?a=te:u[1]!==void 0?a=ee:u[2]!==void 0?(Ee.test(u[2])&&(o=RegExp("</"+u[2],"g")),a=z):u[3]!==void 0&&(a=z):a===z?u[0]===">"?(a=o??q,c=-1):u[1]===void 0?c=-2:(c=a.lastIndex-u[2].length,d=u[1],a=u[3]===void 0?z:u[3]==='"'?oe:re):a===oe||a===re?a=z:a===te||a===ee?a=q:(a=z,o=void 0);const v=a===z&&e[n+1].startsWith("/>")?" ":"";s+=a===q?l+lr:c>=0?(i.push(d),l.slice(0,c)+we+l.slice(c)+T+v):l+T+(c===-2?n:v)}return[Se(e,s+(e[r]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),i]};class J{constructor({strings:t,_$litType$:r},i){let o;this.parts=[];let s=0,a=0;const n=t.length-1,l=this.parts,[d,u]=hr(t,r);if(this.el=J.createElement(d,i),O.currentNode=this.el.content,r===2||r===3){const c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(o=O.nextNode())!==null&&l.length<n;){if(o.nodeType===1){if(o.hasAttributes())for(const c of o.getAttributeNames())if(c.endsWith(we)){const b=u[a++],v=o.getAttribute(c).split(T),g=/([.?@])?(.*)/.exec(b);l.push({type:1,index:s,name:g[2],strings:v,ctor:g[1]==="."?pr:g[1]==="?"?mr:g[1]==="@"?fr:dt}),o.removeAttribute(c)}else c.startsWith(T)&&(l.push({type:6,index:s}),o.removeAttribute(c));if(Ee.test(o.tagName)){const c=o.textContent.split(T),b=c.length-1;if(b>0){o.textContent=lt?lt.emptyScript:"";for(let v=0;v<b;v++)o.append(c[v],X()),O.nextNode(),l.push({type:2,index:++s});o.append(c[b],X())}}}else if(o.nodeType===8)if(o.data===Ae)l.push({type:2,index:s});else{let c=-1;for(;(c=o.data.indexOf(T,c+1))!==-1;)l.push({type:7,index:s}),c+=T.length-1}s++}}static createElement(t,r){const i=N.createElement("template");return i.innerHTML=t,i}}function F(e,t,r=e,i){var a,n;if(t===M)return t;let o=i!==void 0?(a=r._$Co)==null?void 0:a[i]:r._$Cl;const s=Z(t)?void 0:t._$litDirective$;return(o==null?void 0:o.constructor)!==s&&((n=o==null?void 0:o._$AO)==null||n.call(o,!1),s===void 0?o=void 0:(o=new s(e),o._$AT(e,r,i)),i!==void 0?(r._$Co??(r._$Co=[]))[i]=o:r._$Cl=o),o!==void 0&&(t=F(e,o._$AS(e,t.values),o,i)),t}class ur{constructor(t,r){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=r}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:r},parts:i}=this._$AD,o=((t==null?void 0:t.creationScope)??N).importNode(r,!0);O.currentNode=o;let s=O.nextNode(),a=0,n=0,l=i[0];for(;l!==void 0;){if(a===l.index){let d;l.type===2?d=new j(s,s.nextSibling,this,t):l.type===1?d=new l.ctor(s,l.name,l.strings,this,t):l.type===6&&(d=new vr(s,this,t)),this._$AV.push(d),l=i[++n]}a!==(l==null?void 0:l.index)&&(s=O.nextNode(),a++)}return O.currentNode=N,o}p(t){let r=0;for(const i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(t,i,r),r+=i.strings.length-2):i._$AI(t[r])),r++}}class j{get _$AU(){var t;return((t=this._$AM)==null?void 0:t._$AU)??this._$Cv}constructor(t,r,i,o){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=t,this._$AB=r,this._$AM=i,this.options=o,this._$Cv=(o==null?void 0:o.isConnected)??!0}get parentNode(){let t=this._$AA.parentNode;const r=this._$AM;return r!==void 0&&(t==null?void 0:t.nodeType)===11&&(t=r.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,r=this){t=F(this,t,r),Z(t)?t===h||t==null||t===""?(this._$AH!==h&&this._$AR(),this._$AH=h):t!==this._$AH&&t!==M&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):dr(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==h&&Z(this._$AH)?this._$AA.nextSibling.data=t:this.T(N.createTextNode(t)),this._$AH=t}$(t){var s;const{values:r,_$litType$:i}=t,o=typeof i=="number"?this._$AC(t):(i.el===void 0&&(i.el=J.createElement(Se(i.h,i.h[0]),this.options)),i);if(((s=this._$AH)==null?void 0:s._$AD)===o)this._$AH.p(r);else{const a=new ur(o,this),n=a.u(this.options);a.p(r),this.T(n),this._$AH=a}}_$AC(t){let r=ie.get(t.strings);return r===void 0&&ie.set(t.strings,r=new J(t)),r}k(t){Dt(this._$AH)||(this._$AH=[],this._$AR());const r=this._$AH;let i,o=0;for(const s of t)o===r.length?r.push(i=new j(this.O(X()),this.O(X()),this,this.options)):i=r[o],i._$AI(s),o++;o<r.length&&(this._$AR(i&&i._$AB.nextSibling,o),r.length=o)}_$AR(t=this._$AA.nextSibling,r){var i;for((i=this._$AP)==null?void 0:i.call(this,!1,!0,r);t!==this._$AB;){const o=Jt(t).nextSibling;Jt(t).remove(),t=o}}setConnected(t){var r;this._$AM===void 0&&(this._$Cv=t,(r=this._$AP)==null||r.call(this,t))}}class dt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,r,i,o,s){this.type=1,this._$AH=h,this._$AN=void 0,this.element=t,this.name=r,this._$AM=o,this.options=s,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=h}_$AI(t,r=this,i,o){const s=this.strings;let a=!1;if(s===void 0)t=F(this,t,r,0),a=!Z(t)||t!==this._$AH&&t!==M,a&&(this._$AH=t);else{const n=t;let l,d;for(t=s[0],l=0;l<s.length-1;l++)d=F(this,n[i+l],r,l),d===M&&(d=this._$AH[l]),a||(a=!Z(d)||d!==this._$AH[l]),d===h?t=h:t!==h&&(t+=(d??"")+s[l+1]),this._$AH[l]=d}a&&!o&&this.j(t)}j(t){t===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class pr extends dt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===h?void 0:t}}class mr extends dt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==h)}}class fr extends dt{constructor(t,r,i,o,s){super(t,r,i,o,s),this.type=5}_$AI(t,r=this){if((t=F(this,t,r,0)??h)===M)return;const i=this._$AH,o=t===h&&i!==h||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,s=t!==h&&(i===h||o);o&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){var r;typeof this._$AH=="function"?this._$AH.call(((r=this.options)==null?void 0:r.host)??this.element,t):this._$AH.handleEvent(t)}}class vr{constructor(t,r,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=r,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){F(this,t)}}const br={I:j},ut=K.litHtmlPolyfillSupport;ut==null||ut(J,j),(K.litHtmlVersions??(K.litHtmlVersions=[])).push("3.3.3");const gr=(e,t,r)=>{const i=(r==null?void 0:r.renderBefore)??t;let o=i._$litPart$;if(o===void 0){const s=(r==null?void 0:r.renderBefore)??null;i._$litPart$=o=new j(t.insertBefore(X(),s),s,void 0,r??{})}return o._$AI(e),o};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const L=globalThis;let x=class extends B{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var r;const t=super.createRenderRoot();return(r=this.renderOptions).renderBefore??(r.renderBefore=t.firstChild),t}update(t){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=gr(r,this.renderRoot,this.renderOptions)}connectedCallback(){var t;super.connectedCallback(),(t=this._$Do)==null||t.setConnected(!0)}disconnectedCallback(){var t;super.disconnectedCallback(),(t=this._$Do)==null||t.setConnected(!1)}render(){return M}};var ye;x._$litElement$=!0,x.finalized=!0,(ye=L.litElementHydrateSupport)==null||ye.call(L,{LitElement:x});const pt=L.litElementPolyfillSupport;pt==null||pt({LitElement:x});(L.litElementVersions??(L.litElementVersions=[])).push("4.2.2");/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Ce=Symbol("attachableController");let st;st=new MutationObserver(e=>{var t;for(const r of e)(t=r.target[Ce])==null||t.hostConnected()});class ke{get htmlFor(){return this.host.getAttribute("for")}set htmlFor(t){t===null?this.host.removeAttribute("for"):this.host.setAttribute("for",t)}get control(){return this.host.hasAttribute("for")?!this.htmlFor||!this.host.isConnected?null:this.host.getRootNode().querySelector(`#${this.htmlFor}`):this.currentControl||this.host.parentElement}set control(t){t?this.attach(t):this.detach()}constructor(t,r){this.host=t,this.onControlChange=r,this.currentControl=null,t.addController(this),t[Ce]=this,st==null||st.observe(t,{attributeFilter:["for"]})}attach(t){t!==this.currentControl&&(this.setCurrentControl(t),this.host.removeAttribute("for"))}detach(){this.setCurrentControl(null),this.host.setAttribute("for","")}hostConnected(){this.setCurrentControl(this.control)}hostDisconnected(){this.setCurrentControl(null)}setCurrentControl(t){this.onControlChange(this.currentControl,t),this.currentControl=t}}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const yr=["focusin","focusout","pointerdown"];class Ot extends x{constructor(){super(...arguments),this.visible=!1,this.inward=!1,this.attachableController=new ke(this,this.onControlChange.bind(this))}get htmlFor(){return this.attachableController.htmlFor}set htmlFor(t){this.attachableController.htmlFor=t}get control(){return this.attachableController.control}set control(t){this.attachableController.control=t}attach(t){this.attachableController.attach(t)}detach(){this.attachableController.detach()}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-hidden","true")}handleEvent(t){var r;if(!t[se]){switch(t.type){default:return;case"focusin":this.visible=((r=this.control)==null?void 0:r.matches(":focus-visible"))??!1;break;case"focusout":case"pointerdown":this.visible=!1;break}t[se]=!0}}onControlChange(t,r){for(const i of yr)t==null||t.removeEventListener(i,this),r==null||r.addEventListener(i,this)}update(t){t.has("visible")&&this.dispatchEvent(new Event("visibility-changed")),super.update(t)}}m([f({type:Boolean,reflect:!0})],Ot.prototype,"visible",void 0);m([f({type:Boolean,reflect:!0})],Ot.prototype,"inward",void 0);const se=Symbol("handledByFocusRing");/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Ie=w`:host{animation-delay:0s,calc(var(--md-focus-ring-duration, 600ms)*.25);animation-duration:calc(var(--md-focus-ring-duration, 600ms)*.25),calc(var(--md-focus-ring-duration, 600ms)*.75);animation-timing-function:cubic-bezier(0.2, 0, 0, 1);box-sizing:border-box;color:var(--md-focus-ring-color, var(--md-sys-color-secondary, #625b71));display:none;pointer-events:none;position:absolute}:host([visible]){display:flex}:host(:not([inward])){animation-name:outward-grow,outward-shrink;border-end-end-radius:calc(var(--md-focus-ring-shape-end-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));border-end-start-radius:calc(var(--md-focus-ring-shape-end-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));border-start-end-radius:calc(var(--md-focus-ring-shape-start-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));border-start-start-radius:calc(var(--md-focus-ring-shape-start-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));inset:calc(-1*var(--md-focus-ring-outward-offset, 2px));outline:var(--md-focus-ring-width, 3px) solid currentColor}:host([inward]){animation-name:inward-grow,inward-shrink;border-end-end-radius:calc(var(--md-focus-ring-shape-end-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border-end-start-radius:calc(var(--md-focus-ring-shape-end-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border-start-end-radius:calc(var(--md-focus-ring-shape-start-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border-start-start-radius:calc(var(--md-focus-ring-shape-start-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border:var(--md-focus-ring-width, 3px) solid currentColor;inset:var(--md-focus-ring-inward-offset, 0px)}@keyframes outward-grow{from{outline-width:0}to{outline-width:var(--md-focus-ring-active-width, 8px)}}@keyframes outward-shrink{from{outline-width:var(--md-focus-ring-active-width, 8px)}}@keyframes inward-grow{from{border-width:0}to{border-width:var(--md-focus-ring-active-width, 8px)}}@keyframes inward-shrink{from{border-width:var(--md-focus-ring-active-width, 8px)}}@media(prefers-reduced-motion){:host{animation:none}}
`;Ie.styleSheet;/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let _t=class extends Ot{};_t.styles=[Ie];_t=m([E("md-focus-ring")],_t);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Lt={ATTRIBUTE:1,CHILD:2},Nt=e=>(...t)=>({_$litDirective$:e,values:t});let Ut=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,r,i){this._$Ct=t,this._$AM=r,this._$Ci=i}_$AS(t,r){return this.update(t,r)}update(t,r){return this.render(...r)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Bt=Nt(class extends Ut{constructor(e){var t;if(super(e),e.type!==Lt.ATTRIBUTE||e.name!=="class"||((t=e.strings)==null?void 0:t.length)>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){var i,o;if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(s=>s!=="")));for(const s in t)t[s]&&!((i=this.nt)!=null&&i.has(s))&&this.st.add(s);return this.render(t)}const r=e.element.classList;for(const s of this.st)s in t||(r.remove(s),this.st.delete(s));for(const s in t){const a=!!t[s];a===this.st.has(s)||(o=this.nt)!=null&&o.has(s)||(a?(r.add(s),this.st.add(s)):(r.remove(s),this.st.delete(s)))}return M}});/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const _r={STANDARD:"cubic-bezier(0.2, 0, 0, 1)"};/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const xr=450,ae=225,$r=.2,wr=10,Ar=75,Er=.35,Sr="::after",Cr="forwards";var _;(function(e){e[e.INACTIVE=0]="INACTIVE",e[e.TOUCH_DELAY=1]="TOUCH_DELAY",e[e.HOLDING=2]="HOLDING",e[e.WAITING_FOR_CLICK=3]="WAITING_FOR_CLICK"})(_||(_={}));const kr=["click","contextmenu","pointercancel","pointerdown","pointerenter","pointerleave","pointerup"],Ir=150,mt=window.matchMedia("(forced-colors: active)");class et extends x{constructor(){super(...arguments),this.disabled=!1,this.hovered=!1,this.pressed=!1,this.rippleSize="",this.rippleScale="",this.initialSize=0,this.state=_.INACTIVE,this.attachableController=new ke(this,this.onControlChange.bind(this))}get htmlFor(){return this.attachableController.htmlFor}set htmlFor(t){this.attachableController.htmlFor=t}get control(){return this.attachableController.control}set control(t){this.attachableController.control=t}attach(t){this.attachableController.attach(t)}detach(){this.attachableController.detach()}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-hidden","true")}render(){const t={hovered:this.hovered,pressed:this.pressed};return p`<div class="surface ${Bt(t)}"></div>`}update(t){t.has("disabled")&&this.disabled&&(this.hovered=!1,this.pressed=!1),super.update(t)}handlePointerenter(t){this.shouldReactToEvent(t)&&(this.hovered=!0)}handlePointerleave(t){this.shouldReactToEvent(t)&&(this.hovered=!1,this.state!==_.INACTIVE&&this.endPressAnimation())}handlePointerup(t){if(this.shouldReactToEvent(t)){if(this.state===_.HOLDING){this.state=_.WAITING_FOR_CLICK;return}if(this.state===_.TOUCH_DELAY){this.state=_.WAITING_FOR_CLICK,this.startPressAnimation(this.rippleStartEvent);return}}}async handlePointerdown(t){if(this.shouldReactToEvent(t)){if(this.rippleStartEvent=t,!this.isTouch(t)){this.state=_.WAITING_FOR_CLICK,this.startPressAnimation(t);return}this.state=_.TOUCH_DELAY,await new Promise(r=>{setTimeout(r,Ir)}),this.state===_.TOUCH_DELAY&&(this.state=_.HOLDING,this.startPressAnimation(t))}}handleClick(){if(!this.disabled){if(this.state===_.WAITING_FOR_CLICK){this.endPressAnimation();return}this.state===_.INACTIVE&&(this.startPressAnimation(),this.endPressAnimation())}}handlePointercancel(t){this.shouldReactToEvent(t)&&this.endPressAnimation()}handleContextmenu(){this.disabled||this.endPressAnimation()}determineRippleSize(){const{height:t,width:r}=this.getBoundingClientRect(),i=Math.max(t,r),o=Math.max(Er*i,Ar),s=this.currentCSSZoom??1,a=Math.floor(i*$r/s),l=Math.sqrt(r**2+t**2)+wr;this.initialSize=a;const d=(l+o)/a;this.rippleScale=`${d/s}`,this.rippleSize=`${a}px`}getNormalizedPointerEventCoords(t){const{scrollX:r,scrollY:i}=window,{left:o,top:s}=this.getBoundingClientRect(),a=r+o,n=i+s,{pageX:l,pageY:d}=t,u=this.currentCSSZoom??1;return{x:(l-a)/u,y:(d-n)/u}}getTranslationCoordinates(t){const{height:r,width:i}=this.getBoundingClientRect(),o=this.currentCSSZoom??1,s={x:(i/o-this.initialSize)/2,y:(r/o-this.initialSize)/2};let a;return t instanceof PointerEvent?a=this.getNormalizedPointerEventCoords(t):a={x:i/o/2,y:r/o/2},a={x:a.x-this.initialSize/2,y:a.y-this.initialSize/2},{startPoint:a,endPoint:s}}startPressAnimation(t){var a;if(!this.mdRoot)return;this.pressed=!0,(a=this.growAnimation)==null||a.cancel(),this.determineRippleSize();const{startPoint:r,endPoint:i}=this.getTranslationCoordinates(t),o=`${r.x}px, ${r.y}px`,s=`${i.x}px, ${i.y}px`;this.growAnimation=this.mdRoot.animate({top:[0,0],left:[0,0],height:[this.rippleSize,this.rippleSize],width:[this.rippleSize,this.rippleSize],transform:[`translate(${o}) scale(1)`,`translate(${s}) scale(${this.rippleScale})`]},{pseudoElement:Sr,duration:xr,easing:_r.STANDARD,fill:Cr})}async endPressAnimation(){this.rippleStartEvent=void 0,this.state=_.INACTIVE;const t=this.growAnimation;let r=1/0;if(typeof(t==null?void 0:t.currentTime)=="number"?r=t.currentTime:t!=null&&t.currentTime&&(r=t.currentTime.to("ms").value),r>=ae){this.pressed=!1;return}await new Promise(i=>{setTimeout(i,ae-r)}),this.growAnimation===t&&(this.pressed=!1)}shouldReactToEvent(t){if(this.disabled||!t.isPrimary||this.rippleStartEvent&&this.rippleStartEvent.pointerId!==t.pointerId)return!1;if(t.type==="pointerenter"||t.type==="pointerleave")return!this.isTouch(t);const r=t.buttons===1;return this.isTouch(t)||r}isTouch({pointerType:t}){return t==="touch"}async handleEvent(t){if(!(mt!=null&&mt.matches))switch(t.type){case"click":this.handleClick();break;case"contextmenu":this.handleContextmenu();break;case"pointercancel":this.handlePointercancel(t);break;case"pointerdown":await this.handlePointerdown(t);break;case"pointerenter":this.handlePointerenter(t);break;case"pointerleave":this.handlePointerleave(t);break;case"pointerup":this.handlePointerup(t);break}}onControlChange(t,r){for(const i of kr)t==null||t.removeEventListener(i,this),r==null||r.addEventListener(i,this)}}m([f({type:Boolean,reflect:!0})],et.prototype,"disabled",void 0);m([y()],et.prototype,"hovered",void 0);m([y()],et.prototype,"pressed",void 0);m([$e(".surface")],et.prototype,"mdRoot",void 0);/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Me=w`:host{display:flex;margin:auto;pointer-events:none}:host([disabled]){display:none}@media(forced-colors: active){:host{display:none}}:host,.surface{border-radius:inherit;position:absolute;inset:0;overflow:hidden}.surface{-webkit-tap-highlight-color:rgba(0,0,0,0)}.surface::before,.surface::after{content:"";opacity:0;position:absolute}.surface::before{background-color:var(--md-ripple-hover-color, var(--md-sys-color-on-surface, #1d1b20));inset:0;transition:opacity 15ms linear,background-color 15ms linear}.surface::after{background:radial-gradient(closest-side, var(--md-ripple-pressed-color, var(--md-sys-color-on-surface, #1d1b20)) max(100% - 70px, 65%), transparent 100%);transform-origin:center center;transition:opacity 375ms linear}.hovered::before{background-color:var(--md-ripple-hover-color, var(--md-sys-color-on-surface, #1d1b20));opacity:var(--md-ripple-hover-opacity, 0.08)}.pressed::after{opacity:var(--md-ripple-pressed-opacity, 0.12);transition-duration:105ms}
`;Me.styleSheet;/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let xt=class extends et{};xt.styles=[Me];xt=m([E("md-ripple")],xt);/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Pe=["role","ariaAtomic","ariaAutoComplete","ariaBusy","ariaChecked","ariaColCount","ariaColIndex","ariaColSpan","ariaCurrent","ariaDisabled","ariaExpanded","ariaHasPopup","ariaHidden","ariaInvalid","ariaKeyShortcuts","ariaLabel","ariaLevel","ariaLive","ariaModal","ariaMultiLine","ariaMultiSelectable","ariaOrientation","ariaPlaceholder","ariaPosInSet","ariaPressed","ariaReadOnly","ariaRequired","ariaRoleDescription","ariaRowCount","ariaRowIndex","ariaRowSpan","ariaSelected","ariaSetSize","ariaSort","ariaValueMax","ariaValueMin","ariaValueNow","ariaValueText"],Mr=Pe.map(Te);function ft(e){return Mr.includes(e)}function Te(e){return e.replace("aria","aria-").replace(/Elements?/g,"").toLowerCase()}/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const ot=Symbol("privateIgnoreAttributeChangesFor");function Ht(e){var t;class r extends e{constructor(){super(...arguments),this[t]=new Set}attributeChangedCallback(o,s,a){if(!ft(o)){super.attributeChangedCallback(o,s,a);return}if(this[ot].has(o))return;this[ot].add(o),this.removeAttribute(o),this[ot].delete(o);const n=wt(o);a===null?delete this.dataset[n]:this.dataset[n]=a,this.requestUpdate(wt(o),s)}getAttribute(o){return ft(o)?super.getAttribute($t(o)):super.getAttribute(o)}removeAttribute(o){super.removeAttribute(o),ft(o)&&(super.removeAttribute($t(o)),this.requestUpdate())}}return t=ot,Pr(r),r}function Pr(e){for(const t of Pe){const r=Te(t),i=$t(r),o=wt(r);e.createProperty(t,{attribute:r,noAccessor:!0}),e.createProperty(Symbol(i),{attribute:i,noAccessor:!0}),Object.defineProperty(e.prototype,t,{configurable:!0,enumerable:!0,get(){return this.dataset[o]??null},set(s){const a=this.dataset[o]??null;s!==a&&(s===null?delete this.dataset[o]:this.dataset[o]=s,this.requestUpdate(t,a))}})}}function $t(e){return`data-${e}`}function wt(e){return e.replace(/-\w/,t=>t[1].toUpperCase())}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */function Tr(e){const t=new MouseEvent("click",{bubbles:!0});return e.dispatchEvent(t),t}function Rr(e){return e.currentTarget!==e.target||e.composedPath()[0]!==e.target||e.target.disabled?!1:!zr(e)}function zr(e){const t=At;return t&&(e.preventDefault(),e.stopImmediatePropagation()),Dr(),t}let At=!1;async function Dr(){At=!0,await null,At=!1}/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const W=Symbol("internals"),vt=Symbol("privateInternals");function Re(e){class t extends e{get[W](){return this[vt]||(this[vt]=this.attachInternals()),this[vt]}}return t}/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const bt=Symbol("getFormValue"),ne=Symbol("getFormState");function ze(e){class t extends e{get form(){return this[W].form}get labels(){return this[W].labels}get name(){return this.getAttribute("name")??""}set name(i){this.setAttribute("name",i)}get disabled(){return this.hasAttribute("disabled")}set disabled(i){this.toggleAttribute("disabled",!!i)}attributeChangedCallback(i,o,s){if(i==="name"||i==="disabled"){const a=i==="disabled"?o!==null:o;this.requestUpdate(i,a);return}super.attributeChangedCallback(i,o,s)}requestUpdate(i,o,s){super.requestUpdate(i,o,s),this[W].setFormValue(this[bt](),this[ne]())}[bt](){return this.getAttribute("value")}[ne](){return this[bt]()}formDisabledCallback(i){this.disabled=i}}return t.formAssociated=!0,m([f({noAccessor:!0})],t.prototype,"name",null),m([f({type:Boolean,noAccessor:!0})],t.prototype,"disabled",null),t}/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const De=Symbol("dispatchHooks");function Oe(e,t){const r=e[De];if(!r)throw new Error(`'${e.type}' event needs setupDispatchHooks().`);r.addEventListener("after",t,{once:!0})}const le=new WeakMap;function Le(e,...t){let r=le.get(e);r||(r=new Set,le.set(e,r));for(const i of t)r.has(i)||(e.addEventListener(i,o=>{const s=new EventTarget;o[De]=s;const a=new AbortController,n=()=>{a.abort(),s.dispatchEvent(new Event("after"))},l=c=>function(){c.call(this),n()};o.stopPropagation=l(o.stopPropagation),o.stopImmediatePropagation=l(o.stopImmediatePropagation);const d=o.composedPath();let u;o.composed&&o.bubbles?u=d[d.length-1]:o.bubbles?u=d[0].getRootNode():u=d[0],u.addEventListener(i,()=>{n()},{once:!0,signal:a.signal})},{capture:!0}),r.add(i))}/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */function Ne(e){class t extends e{get name(){return this.getAttribute("name")??""}set name(i){this.setAttribute("name",i)}constructor(...i){super(...i),this.type="submit",this.value="",Le(this,"click"),this.addEventListener("click",async o=>{const s=this.type==="reset",a=this.type==="submit",n=this[W],{form:l}=n;!l||!(a||s)||Oe(o,()=>{if(!o.defaultPrevented){if(s){l.reset();return}l.addEventListener("submit",d=>{Object.defineProperty(d,"submitter",{configurable:!0,enumerable:!0,get:()=>this})},{capture:!0,once:!0}),n.setFormValue(this.value),l.requestSubmit()}})})}}return m([f()],t.prototype,"type",void 0),m([f({reflect:!0})],t.prototype,"value",void 0),t}/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Or=Ht(Ne(ze(Re(x))));class k extends Or{constructor(){super(),this.softDisabled=!1,this.href="",this.download="",this.target="",this.trailingIcon=!1,this.hasIcon=!1,this.addEventListener("click",this.handleClick.bind(this))}focus(){var t;(t=this.buttonElement)==null||t.focus()}blur(){var t;(t=this.buttonElement)==null||t.blur()}render(){var o;const t=this.disabled||this.softDisabled,r=this.href?this.renderLink():this.renderButton(),i=this.href?"link":"button";return p`
      ${(o=this.renderElevationOrOutline)==null?void 0:o.call(this)}
      <div class="background"></div>
      <md-focus-ring part="focus-ring" for=${i}></md-focus-ring>
      <md-ripple
        part="ripple"
        for=${i}
        ?disabled="${t}"></md-ripple>
      ${r}
    `}renderButton(){const{ariaLabel:t,ariaHasPopup:r,ariaExpanded:i}=this;return p`<button
      id="button"
      class="button"
      ?disabled=${this.disabled}
      aria-disabled=${this.softDisabled||h}
      aria-label="${t||h}"
      aria-haspopup="${r||h}"
      aria-expanded="${i||h}">
      ${this.renderContent()}
    </button>`}renderLink(){const{ariaLabel:t,ariaHasPopup:r,ariaExpanded:i}=this;return p`<a
      id="link"
      class="button"
      aria-label="${t||h}"
      aria-haspopup="${r||h}"
      aria-expanded="${i||h}"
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
    `}handleClick(t){if(this.softDisabled||this.disabled&&this.href){t.stopImmediatePropagation(),t.preventDefault();return}!Rr(t)||!this.buttonElement||(this.focus(),Tr(this.buttonElement))}handleSlotChange(){this.hasIcon=this.assignedIcons.length>0}}k.shadowRootOptions={mode:"open",delegatesFocus:!0};m([f({type:Boolean,attribute:"soft-disabled",reflect:!0})],k.prototype,"softDisabled",void 0);m([f()],k.prototype,"href",void 0);m([f()],k.prototype,"download",void 0);m([f()],k.prototype,"target",void 0);m([f({type:Boolean,attribute:"trailing-icon",reflect:!0})],k.prototype,"trailingIcon",void 0);m([f({type:Boolean,attribute:"has-icon",reflect:!0})],k.prototype,"hasIcon",void 0);m([$e(".button")],k.prototype,"buttonElement",void 0);m([nr({slot:"icon",flatten:!0})],k.prototype,"assignedIcons",void 0);/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class Lr extends k{renderElevationOrOutline(){return p`<div class="outline"></div>`}}/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Ue=w`:host{--_container-height: var(--md-outlined-button-container-height, 40px);--_disabled-label-text-color: var(--md-outlined-button-disabled-label-text-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-label-text-opacity: var(--md-outlined-button-disabled-label-text-opacity, 0.38);--_disabled-outline-color: var(--md-outlined-button-disabled-outline-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-outline-opacity: var(--md-outlined-button-disabled-outline-opacity, 0.12);--_focus-label-text-color: var(--md-outlined-button-focus-label-text-color, var(--md-sys-color-primary, #6750a4));--_hover-label-text-color: var(--md-outlined-button-hover-label-text-color, var(--md-sys-color-primary, #6750a4));--_hover-state-layer-color: var(--md-outlined-button-hover-state-layer-color, var(--md-sys-color-primary, #6750a4));--_hover-state-layer-opacity: var(--md-outlined-button-hover-state-layer-opacity, 0.08);--_label-text-color: var(--md-outlined-button-label-text-color, var(--md-sys-color-primary, #6750a4));--_label-text-font: var(--md-outlined-button-label-text-font, var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto)));--_label-text-line-height: var(--md-outlined-button-label-text-line-height, var(--md-sys-typescale-label-large-line-height, 1.25rem));--_label-text-size: var(--md-outlined-button-label-text-size, var(--md-sys-typescale-label-large-size, 0.875rem));--_label-text-weight: var(--md-outlined-button-label-text-weight, var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500)));--_outline-color: var(--md-outlined-button-outline-color, var(--md-sys-color-outline, #79747e));--_outline-width: var(--md-outlined-button-outline-width, 1px);--_pressed-label-text-color: var(--md-outlined-button-pressed-label-text-color, var(--md-sys-color-primary, #6750a4));--_pressed-outline-color: var(--md-outlined-button-pressed-outline-color, var(--md-sys-color-outline, #79747e));--_pressed-state-layer-color: var(--md-outlined-button-pressed-state-layer-color, var(--md-sys-color-primary, #6750a4));--_pressed-state-layer-opacity: var(--md-outlined-button-pressed-state-layer-opacity, 0.12);--_disabled-icon-color: var(--md-outlined-button-disabled-icon-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-icon-opacity: var(--md-outlined-button-disabled-icon-opacity, 0.38);--_focus-icon-color: var(--md-outlined-button-focus-icon-color, var(--md-sys-color-primary, #6750a4));--_hover-icon-color: var(--md-outlined-button-hover-icon-color, var(--md-sys-color-primary, #6750a4));--_icon-color: var(--md-outlined-button-icon-color, var(--md-sys-color-primary, #6750a4));--_icon-size: var(--md-outlined-button-icon-size, 18px);--_pressed-icon-color: var(--md-outlined-button-pressed-icon-color, var(--md-sys-color-primary, #6750a4));--_container-shape-start-start: var(--md-outlined-button-container-shape-start-start, var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-start-end: var(--md-outlined-button-container-shape-start-end, var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-end: var(--md-outlined-button-container-shape-end-end, var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-start: var(--md-outlined-button-container-shape-end-start, var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_leading-space: var(--md-outlined-button-leading-space, 24px);--_trailing-space: var(--md-outlined-button-trailing-space, 24px);--_with-leading-icon-leading-space: var(--md-outlined-button-with-leading-icon-leading-space, 16px);--_with-leading-icon-trailing-space: var(--md-outlined-button-with-leading-icon-trailing-space, 24px);--_with-trailing-icon-leading-space: var(--md-outlined-button-with-trailing-icon-leading-space, 24px);--_with-trailing-icon-trailing-space: var(--md-outlined-button-with-trailing-icon-trailing-space, 16px);--_container-color: none;--_disabled-container-color: none;--_disabled-container-opacity: 0}.outline{inset:0;border-style:solid;position:absolute;box-sizing:border-box;border-color:var(--_outline-color);border-start-start-radius:var(--_container-shape-start-start);border-start-end-radius:var(--_container-shape-start-end);border-end-start-radius:var(--_container-shape-end-start);border-end-end-radius:var(--_container-shape-end-end)}:host(:active) .outline{border-color:var(--_pressed-outline-color)}:host(:is([disabled],[soft-disabled])) .outline{border-color:var(--_disabled-outline-color);opacity:var(--_disabled-outline-opacity)}@media(forced-colors: active){:host(:is([disabled],[soft-disabled])) .background{border-color:GrayText}:host(:is([disabled],[soft-disabled])) .outline{opacity:1}}.outline,md-ripple{border-width:var(--_outline-width)}md-ripple{inline-size:calc(100% - 2*var(--_outline-width));block-size:calc(100% - 2*var(--_outline-width));border-style:solid;border-color:rgba(0,0,0,0)}
`;Ue.styleSheet;/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Ft=w`:host{border-start-start-radius:var(--_container-shape-start-start);border-start-end-radius:var(--_container-shape-start-end);border-end-start-radius:var(--_container-shape-end-start);border-end-end-radius:var(--_container-shape-end-end);box-sizing:border-box;cursor:pointer;display:inline-flex;gap:8px;min-height:var(--_container-height);outline:none;padding-block:calc((var(--_container-height) - max(var(--_label-text-line-height),var(--_icon-size)))/2);padding-inline-start:var(--_leading-space);padding-inline-end:var(--_trailing-space);place-content:center;place-items:center;position:relative;font-family:var(--_label-text-font);font-size:var(--_label-text-size);line-height:var(--_label-text-line-height);font-weight:var(--_label-text-weight);text-overflow:ellipsis;text-wrap:nowrap;user-select:none;-webkit-tap-highlight-color:rgba(0,0,0,0);vertical-align:top;--md-ripple-hover-color: var(--_hover-state-layer-color);--md-ripple-pressed-color: var(--_pressed-state-layer-color);--md-ripple-hover-opacity: var(--_hover-state-layer-opacity);--md-ripple-pressed-opacity: var(--_pressed-state-layer-opacity)}md-focus-ring{--md-focus-ring-shape-start-start: var(--_container-shape-start-start);--md-focus-ring-shape-start-end: var(--_container-shape-start-end);--md-focus-ring-shape-end-end: var(--_container-shape-end-end);--md-focus-ring-shape-end-start: var(--_container-shape-end-start)}:host(:is([disabled],[soft-disabled])){cursor:default;pointer-events:none}.button{border-radius:inherit;cursor:inherit;display:inline-flex;align-items:center;justify-content:center;border:none;outline:none;-webkit-appearance:none;vertical-align:middle;background:rgba(0,0,0,0);text-decoration:none;min-width:calc(64px - var(--_leading-space) - var(--_trailing-space));width:100%;z-index:0;height:100%;font:inherit;color:var(--_label-text-color);padding:0;gap:inherit;text-transform:inherit}.button::-moz-focus-inner{padding:0;border:0}:host(:hover) .button{color:var(--_hover-label-text-color)}:host(:focus-within) .button{color:var(--_focus-label-text-color)}:host(:active) .button{color:var(--_pressed-label-text-color)}.background{background:var(--_container-color);border-radius:inherit;inset:0;position:absolute}.label{overflow:hidden}:is(.button,.label,.label slot),.label ::slotted(*){text-overflow:inherit}:host(:is([disabled],[soft-disabled])) .label{color:var(--_disabled-label-text-color);opacity:var(--_disabled-label-text-opacity)}:host(:is([disabled],[soft-disabled])) .background{background:var(--_disabled-container-color);opacity:var(--_disabled-container-opacity)}@media(forced-colors: active){.background{border:1px solid CanvasText}:host(:is([disabled],[soft-disabled])){--_disabled-icon-color: GrayText;--_disabled-icon-opacity: 1;--_disabled-container-opacity: 1;--_disabled-label-text-color: GrayText;--_disabled-label-text-opacity: 1}}:host([has-icon]:not([trailing-icon])){padding-inline-start:var(--_with-leading-icon-leading-space);padding-inline-end:var(--_with-leading-icon-trailing-space)}:host([has-icon][trailing-icon]){padding-inline-start:var(--_with-trailing-icon-leading-space);padding-inline-end:var(--_with-trailing-icon-trailing-space)}::slotted([slot=icon]){display:inline-flex;position:relative;writing-mode:horizontal-tb;fill:currentColor;flex-shrink:0;color:var(--_icon-color);font-size:var(--_icon-size);inline-size:var(--_icon-size);block-size:var(--_icon-size)}:host(:hover) ::slotted([slot=icon]){color:var(--_hover-icon-color)}:host(:focus-within) ::slotted([slot=icon]){color:var(--_focus-icon-color)}:host(:active) ::slotted([slot=icon]){color:var(--_pressed-icon-color)}:host(:is([disabled],[soft-disabled])) ::slotted([slot=icon]){color:var(--_disabled-icon-color);opacity:var(--_disabled-icon-opacity)}.touch{position:absolute;top:50%;height:max(48px,100%);left:0;right:0;transform:translateY(-50%)}:host([touch-target=wrapper]){margin:max(0px,(48px - var(--_container-height))/2) 0}:host([touch-target=none]) .touch{display:none}
`;Ft.styleSheet;/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let Et=class extends Lr{};Et.styles=[Ft,Ue];Et=m([E("md-outlined-button")],Et);/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Be="important",Nr=" !"+Be,de=Nt(class extends Ut{constructor(e){var t;if(super(e),e.type!==Lt.ATTRIBUTE||e.name!=="style"||((t=e.strings)==null?void 0:t.length)>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,r)=>{const i=e[r];return i==null?t:t+`${r=r.includes("-")?r:r.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${i};`},"")}update(e,[t]){const{style:r}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(const i of this.ft)t[i]==null&&(this.ft.delete(i),i.includes("-")?r.removeProperty(i):r[i]=null);for(const i in t){const o=t[i];if(o!=null){this.ft.add(i);const s=typeof o=="string"&&o.endsWith(Nr);i.includes("-")||s?r.setProperty(i,s?o.slice(0,-11):o,s?Be:""):r[i]=o}}return M}});/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Ur=Ht(x);class rt extends Ur{constructor(){super(...arguments),this.value=0,this.max=1,this.indeterminate=!1,this.fourColor=!1}render(){const{ariaLabel:t}=this;return p`
      <div
        class="progress ${Bt(this.getRenderClasses())}"
        role="progressbar"
        aria-label="${t||h}"
        aria-valuemin="0"
        aria-valuemax=${this.max}
        aria-valuenow=${this.indeterminate?h:this.value}
        >${this.renderIndicator()}</div
      >
    `}getRenderClasses(){return{indeterminate:this.indeterminate,"four-color":this.fourColor}}}m([f({type:Number})],rt.prototype,"value",void 0);m([f({type:Number})],rt.prototype,"max",void 0);m([f({type:Boolean})],rt.prototype,"indeterminate",void 0);m([f({type:Boolean,attribute:"four-color"})],rt.prototype,"fourColor",void 0);/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class He extends rt{constructor(){super(...arguments),this.buffer=0}renderIndicator(){const t={transform:`scaleX(${(this.indeterminate?1:this.value/this.max)*100}%)`},r=this.buffer??0,i=r>0,s={transform:`scaleX(${(this.indeterminate||!i?1:r/this.max)*100}%)`},a=this.indeterminate||!i||r>=this.max||this.value>=this.max;return p`
      <div class="dots" ?hidden=${a}></div>
      <div class="inactive-track" style=${de(s)}></div>
      <div class="bar primary-bar" style=${de(t)}>
        <div class="bar-inner"></div>
      </div>
      <div class="bar secondary-bar">
        <div class="bar-inner"></div>
      </div>
    `}}m([f({type:Number})],He.prototype,"buffer",void 0);/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Fe=w`:host{--_active-indicator-color: var(--md-linear-progress-active-indicator-color, var(--md-sys-color-primary, #6750a4));--_active-indicator-height: var(--md-linear-progress-active-indicator-height, 4px);--_four-color-active-indicator-four-color: var(--md-linear-progress-four-color-active-indicator-four-color, var(--md-sys-color-tertiary-container, #ffd8e4));--_four-color-active-indicator-one-color: var(--md-linear-progress-four-color-active-indicator-one-color, var(--md-sys-color-primary, #6750a4));--_four-color-active-indicator-three-color: var(--md-linear-progress-four-color-active-indicator-three-color, var(--md-sys-color-tertiary, #7d5260));--_four-color-active-indicator-two-color: var(--md-linear-progress-four-color-active-indicator-two-color, var(--md-sys-color-primary-container, #eaddff));--_track-color: var(--md-linear-progress-track-color, var(--md-sys-color-surface-container-highest, #e6e0e9));--_track-height: var(--md-linear-progress-track-height, 4px);--_track-shape: var(--md-linear-progress-track-shape, var(--md-sys-shape-corner-none, 0px));border-radius:var(--_track-shape);display:flex;position:relative;min-width:80px;height:var(--_track-height);content-visibility:auto;contain:strict}.progress,.dots,.inactive-track,.bar,.bar-inner{position:absolute}.progress{direction:ltr;inset:0;border-radius:inherit;overflow:hidden;display:flex;align-items:center}.bar{animation:none;width:100%;height:var(--_active-indicator-height);transform-origin:left center;transition:transform 250ms cubic-bezier(0.4, 0, 0.6, 1)}.secondary-bar{display:none}.bar-inner{inset:0;animation:none;background:var(--_active-indicator-color)}.inactive-track{background:var(--_track-color);inset:0;transition:transform 250ms cubic-bezier(0.4, 0, 0.6, 1);transform-origin:left center}.dots{inset:0;animation:linear infinite 250ms;animation-name:buffering;background-color:var(--_track-color);background-repeat:repeat-x;-webkit-mask-image:url("data:image/svg+xml,%3Csvg version='1.1' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 5 2' preserveAspectRatio='xMinYMin slice'%3E%3Ccircle cx='1' cy='1' r='1'/%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg version='1.1' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 5 2' preserveAspectRatio='xMinYMin slice'%3E%3Ccircle cx='1' cy='1' r='1'/%3E%3C/svg%3E");z-index:-1}.dots[hidden]{display:none}.indeterminate .bar{transition:none}.indeterminate .primary-bar{inset-inline-start:-145.167%}.indeterminate .secondary-bar{inset-inline-start:-54.8889%;display:block}.indeterminate .primary-bar{animation:linear infinite 2s;animation-name:primary-indeterminate-translate}.indeterminate .primary-bar>.bar-inner{animation:linear infinite 2s primary-indeterminate-scale}.indeterminate.four-color .primary-bar>.bar-inner{animation-name:primary-indeterminate-scale,four-color;animation-duration:2s,4s}.indeterminate .secondary-bar{animation:linear infinite 2s;animation-name:secondary-indeterminate-translate}.indeterminate .secondary-bar>.bar-inner{animation:linear infinite 2s secondary-indeterminate-scale}.indeterminate.four-color .secondary-bar>.bar-inner{animation-name:secondary-indeterminate-scale,four-color;animation-duration:2s,4s}:host(:dir(rtl)){transform:scale(-1)}@keyframes primary-indeterminate-scale{0%{transform:scaleX(0.08)}36.65%{animation-timing-function:cubic-bezier(0.334731, 0.12482, 0.785844, 1);transform:scaleX(0.08)}69.15%{animation-timing-function:cubic-bezier(0.06, 0.11, 0.6, 1);transform:scaleX(0.661479)}100%{transform:scaleX(0.08)}}@keyframes secondary-indeterminate-scale{0%{animation-timing-function:cubic-bezier(0.205028, 0.057051, 0.57661, 0.453971);transform:scaleX(0.08)}19.15%{animation-timing-function:cubic-bezier(0.152313, 0.196432, 0.648374, 1.00432);transform:scaleX(0.457104)}44.15%{animation-timing-function:cubic-bezier(0.257759, -0.003163, 0.211762, 1.38179);transform:scaleX(0.72796)}100%{transform:scaleX(0.08)}}@keyframes buffering{0%{transform:translateX(calc(var(--_track-height) / 2 * 5))}}@keyframes primary-indeterminate-translate{0%{transform:translateX(0px)}20%{animation-timing-function:cubic-bezier(0.5, 0, 0.701732, 0.495819);transform:translateX(0px)}59.15%{animation-timing-function:cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);transform:translateX(83.6714%)}100%{transform:translateX(200.611%)}}@keyframes secondary-indeterminate-translate{0%{animation-timing-function:cubic-bezier(0.15, 0, 0.515058, 0.409685);transform:translateX(0px)}25%{animation-timing-function:cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);transform:translateX(37.6519%)}48.35%{animation-timing-function:cubic-bezier(0.4, 0.627035, 0.6, 0.902026);transform:translateX(84.3862%)}100%{transform:translateX(160.278%)}}@keyframes four-color{0%{background:var(--_four-color-active-indicator-one-color)}15%{background:var(--_four-color-active-indicator-one-color)}25%{background:var(--_four-color-active-indicator-two-color)}40%{background:var(--_four-color-active-indicator-two-color)}50%{background:var(--_four-color-active-indicator-three-color)}65%{background:var(--_four-color-active-indicator-three-color)}75%{background:var(--_four-color-active-indicator-four-color)}90%{background:var(--_four-color-active-indicator-four-color)}100%{background:var(--_four-color-active-indicator-one-color)}}@media(forced-colors: active){:host{outline:1px solid CanvasText}.bar-inner,.dots{background-color:CanvasText}}
`;Fe.styleSheet;/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let St=class extends He{};St.styles=[Fe];St=m([E("md-linear-progress")],St);/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class Br extends k{}/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const je=w`:host{--_container-height: var(--md-text-button-container-height, 40px);--_disabled-label-text-color: var(--md-text-button-disabled-label-text-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-label-text-opacity: var(--md-text-button-disabled-label-text-opacity, 0.38);--_focus-label-text-color: var(--md-text-button-focus-label-text-color, var(--md-sys-color-primary, #6750a4));--_hover-label-text-color: var(--md-text-button-hover-label-text-color, var(--md-sys-color-primary, #6750a4));--_hover-state-layer-color: var(--md-text-button-hover-state-layer-color, var(--md-sys-color-primary, #6750a4));--_hover-state-layer-opacity: var(--md-text-button-hover-state-layer-opacity, 0.08);--_label-text-color: var(--md-text-button-label-text-color, var(--md-sys-color-primary, #6750a4));--_label-text-font: var(--md-text-button-label-text-font, var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto)));--_label-text-line-height: var(--md-text-button-label-text-line-height, var(--md-sys-typescale-label-large-line-height, 1.25rem));--_label-text-size: var(--md-text-button-label-text-size, var(--md-sys-typescale-label-large-size, 0.875rem));--_label-text-weight: var(--md-text-button-label-text-weight, var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500)));--_pressed-label-text-color: var(--md-text-button-pressed-label-text-color, var(--md-sys-color-primary, #6750a4));--_pressed-state-layer-color: var(--md-text-button-pressed-state-layer-color, var(--md-sys-color-primary, #6750a4));--_pressed-state-layer-opacity: var(--md-text-button-pressed-state-layer-opacity, 0.12);--_disabled-icon-color: var(--md-text-button-disabled-icon-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-icon-opacity: var(--md-text-button-disabled-icon-opacity, 0.38);--_focus-icon-color: var(--md-text-button-focus-icon-color, var(--md-sys-color-primary, #6750a4));--_hover-icon-color: var(--md-text-button-hover-icon-color, var(--md-sys-color-primary, #6750a4));--_icon-color: var(--md-text-button-icon-color, var(--md-sys-color-primary, #6750a4));--_icon-size: var(--md-text-button-icon-size, 18px);--_pressed-icon-color: var(--md-text-button-pressed-icon-color, var(--md-sys-color-primary, #6750a4));--_container-shape-start-start: var(--md-text-button-container-shape-start-start, var(--md-text-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-start-end: var(--md-text-button-container-shape-start-end, var(--md-text-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-end: var(--md-text-button-container-shape-end-end, var(--md-text-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-start: var(--md-text-button-container-shape-end-start, var(--md-text-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_leading-space: var(--md-text-button-leading-space, 12px);--_trailing-space: var(--md-text-button-trailing-space, 12px);--_with-leading-icon-leading-space: var(--md-text-button-with-leading-icon-leading-space, 12px);--_with-leading-icon-trailing-space: var(--md-text-button-with-leading-icon-trailing-space, 16px);--_with-trailing-icon-leading-space: var(--md-text-button-with-trailing-icon-leading-space, 16px);--_with-trailing-icon-trailing-space: var(--md-text-button-with-trailing-icon-trailing-space, 12px);--_container-color: none;--_disabled-container-color: none;--_disabled-container-opacity: 0}
`;je.styleSheet;/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let Ct=class extends Br{};Ct.styles=[Ft,je];Ct=m([E("md-text-button")],Ct);/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class Hr extends x{connectedCallback(){super.connectedCallback(),this.setAttribute("aria-hidden","true")}render(){return p`<span class="shadow"></span>`}}/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const qe=w`:host,.shadow,.shadow::before,.shadow::after{border-radius:inherit;inset:0;position:absolute;transition-duration:inherit;transition-property:inherit;transition-timing-function:inherit}:host{display:flex;pointer-events:none;transition-property:box-shadow,opacity}.shadow::before,.shadow::after{content:"";transition-property:box-shadow,opacity;--_level: var(--md-elevation-level, 0);--_shadow-color: var(--md-elevation-shadow-color, var(--md-sys-color-shadow, #000))}.shadow::before{box-shadow:0px calc(1px*(clamp(0,var(--_level),1) + clamp(0,var(--_level) - 3,1) + 2*clamp(0,var(--_level) - 4,1))) calc(1px*(2*clamp(0,var(--_level),1) + clamp(0,var(--_level) - 2,1) + clamp(0,var(--_level) - 4,1))) 0px var(--_shadow-color);opacity:.3}.shadow::after{box-shadow:0px calc(1px*(clamp(0,var(--_level),1) + clamp(0,var(--_level) - 1,1) + 2*clamp(0,var(--_level) - 2,3))) calc(1px*(3*clamp(0,var(--_level),2) + 2*clamp(0,var(--_level) - 2,3))) calc(1px*(clamp(0,var(--_level),4) + 2*clamp(0,var(--_level) - 4,1))) var(--_shadow-color);opacity:.15}
`;qe.styleSheet;/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let kt=class extends Hr{};kt.styles=[qe];kt=m([E("md-elevation")],kt);/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class Fr extends x{render(){return p`<slot></slot>`}connectedCallback(){if(super.connectedCallback(),this.getAttribute("aria-hidden")==="false"){this.removeAttribute("aria-hidden");return}this.setAttribute("aria-hidden","true")}}/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Ve=w`:host{font-size:var(--md-icon-size, 24px);width:var(--md-icon-size, 24px);height:var(--md-icon-size, 24px);color:inherit;font-variation-settings:inherit;font-weight:400;font-family:var(--md-icon-font, Material Symbols Outlined);display:inline-flex;font-style:normal;place-items:center;place-content:center;line-height:1;overflow:hidden;letter-spacing:normal;text-transform:none;user-select:none;white-space:nowrap;word-wrap:normal;flex-shrink:0;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;-moz-osx-font-smoothing:grayscale}::slotted(svg){fill:currentColor}::slotted(*){height:100%;width:100%}
`;Ve.styleSheet;/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let It=class extends Fr{};It.styles=[Ve];It=m([E("md-icon")],It);/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ye=Symbol.for(""),jr=e=>{if((e==null?void 0:e.r)===Ye)return e==null?void 0:e._$litStatic$},ce=(e,...t)=>({_$litStatic$:t.reduce((r,i,o)=>r+(s=>{if(s._$litStatic$!==void 0)return s._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${s}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(i)+e[o+1],e[0]),r:Ye}),he=new Map,qr=e=>(t,...r)=>{const i=r.length;let o,s;const a=[],n=[];let l,d=0,u=!1;for(;d<i;){for(l=t[d];d<i&&(s=r[d],(o=jr(s))!==void 0);)l+=o+t[++d],u=!0;d!==i&&n.push(s),a.push(l),d++}if(d===i&&a.push(t[i]),u){const c=a.join("$$lit$$");(t=he.get(c))===void 0&&(a.raw=a,he.set(c,t=a)),r=n}return e(t,...r)},Vr=qr(p);/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */function ue(e,t=!0){return t&&getComputedStyle(e).getPropertyValue("direction").trim()==="rtl"}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Yr=Ht(Ne(ze(Re(x))));class I extends Yr{constructor(){super(),this.softDisabled=!1,this.flipIconInRtl=!1,this.href="",this.download="",this.target="",this.ariaLabelSelected="",this.toggle=!1,this.selected=!1,this.flipIcon=ue(this,this.flipIconInRtl),Le(this,"click"),this.addEventListener("click",t=>{if(this.softDisabled||this.disabled&&this.href){t.stopImmediatePropagation(),t.preventDefault();return}const r=this.selected;Oe(t,()=>{!this.toggle||this.disabled||t.defaultPrevented||(this.selected=!r,this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0})))})})}willUpdate(){this.href&&(this.disabled=!1,this.softDisabled=!1)}render(){const t=this.href?ce`div`:ce`button`,{ariaLabel:r,ariaHasPopup:i,ariaExpanded:o}=this,s=r&&this.ariaLabelSelected,a=this.toggle?this.selected:h;let n=h;return this.href||(n=s&&this.selected?this.ariaLabelSelected:r),Vr`<${t}
        class="icon-button ${Bt(this.getRenderClasses())}"
        id="button"
        aria-label="${n||h}"
        aria-haspopup="${!this.href&&i||h}"
        aria-expanded="${!this.href&&o||h}"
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
      ?disabled="${t}"></md-ripple>`}connectedCallback(){this.flipIcon=ue(this,this.flipIconInRtl),super.connectedCallback()}}I.shadowRootOptions={mode:"open",delegatesFocus:!0};m([f({type:Boolean,attribute:"soft-disabled",reflect:!0})],I.prototype,"softDisabled",void 0);m([f({type:Boolean,attribute:"flip-icon-in-rtl"})],I.prototype,"flipIconInRtl",void 0);m([f()],I.prototype,"href",void 0);m([f()],I.prototype,"download",void 0);m([f()],I.prototype,"target",void 0);m([f({attribute:"aria-label-selected"})],I.prototype,"ariaLabelSelected",void 0);m([f({type:Boolean})],I.prototype,"toggle",void 0);m([f({type:Boolean,reflect:!0})],I.prototype,"selected",void 0);m([y()],I.prototype,"flipIcon",void 0);/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Ke=w`:host{display:inline-flex;outline:none;-webkit-tap-highlight-color:rgba(0,0,0,0);height:var(--_container-height);width:var(--_container-width);justify-content:center}:host([touch-target=wrapper]){margin:max(0px,(48px - var(--_container-height))/2) max(0px,(48px - var(--_container-width))/2)}md-focus-ring{--md-focus-ring-shape-start-start: var(--_container-shape-start-start);--md-focus-ring-shape-start-end: var(--_container-shape-start-end);--md-focus-ring-shape-end-end: var(--_container-shape-end-end);--md-focus-ring-shape-end-start: var(--_container-shape-end-start)}:host(:is([disabled],[soft-disabled])){pointer-events:none}.icon-button{place-items:center;background:none;border:none;box-sizing:border-box;cursor:pointer;display:flex;place-content:center;outline:none;padding:0;position:relative;text-decoration:none;user-select:none;z-index:0;flex:1;border-start-start-radius:var(--_container-shape-start-start);border-start-end-radius:var(--_container-shape-start-end);border-end-start-radius:var(--_container-shape-end-start);border-end-end-radius:var(--_container-shape-end-end)}.icon ::slotted(*){font-size:var(--_icon-size);height:var(--_icon-size);width:var(--_icon-size);font-weight:inherit}md-ripple{z-index:-1;border-start-start-radius:var(--_container-shape-start-start);border-start-end-radius:var(--_container-shape-start-end);border-end-start-radius:var(--_container-shape-end-start);border-end-end-radius:var(--_container-shape-end-end)}.flip-icon .icon{transform:scaleX(-1)}.icon{display:inline-flex}.link{display:grid;height:100%;outline:none;place-items:center;position:absolute;width:100%}.touch{position:absolute;height:max(48px,100%);width:max(48px,100%)}:host([touch-target=none]) .touch{display:none}@media(forced-colors: active){:host(:is([disabled],[soft-disabled])){--_disabled-icon-color: GrayText;--_disabled-icon-opacity: 1}}
`;Ke.styleSheet;/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const We=w`:host{--_disabled-icon-color: var(--md-icon-button-disabled-icon-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-icon-opacity: var(--md-icon-button-disabled-icon-opacity, 0.38);--_icon-size: var(--md-icon-button-icon-size, 24px);--_selected-focus-icon-color: var(--md-icon-button-selected-focus-icon-color, var(--md-sys-color-primary, #6750a4));--_selected-hover-icon-color: var(--md-icon-button-selected-hover-icon-color, var(--md-sys-color-primary, #6750a4));--_selected-hover-state-layer-color: var(--md-icon-button-selected-hover-state-layer-color, var(--md-sys-color-primary, #6750a4));--_selected-hover-state-layer-opacity: var(--md-icon-button-selected-hover-state-layer-opacity, 0.08);--_selected-icon-color: var(--md-icon-button-selected-icon-color, var(--md-sys-color-primary, #6750a4));--_selected-pressed-icon-color: var(--md-icon-button-selected-pressed-icon-color, var(--md-sys-color-primary, #6750a4));--_selected-pressed-state-layer-color: var(--md-icon-button-selected-pressed-state-layer-color, var(--md-sys-color-primary, #6750a4));--_selected-pressed-state-layer-opacity: var(--md-icon-button-selected-pressed-state-layer-opacity, 0.12);--_state-layer-height: var(--md-icon-button-state-layer-height, 40px);--_state-layer-shape: var(--md-icon-button-state-layer-shape, var(--md-sys-shape-corner-full, 9999px));--_state-layer-width: var(--md-icon-button-state-layer-width, 40px);--_focus-icon-color: var(--md-icon-button-focus-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_hover-icon-color: var(--md-icon-button-hover-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_hover-state-layer-color: var(--md-icon-button-hover-state-layer-color, var(--md-sys-color-on-surface-variant, #49454f));--_hover-state-layer-opacity: var(--md-icon-button-hover-state-layer-opacity, 0.08);--_icon-color: var(--md-icon-button-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_pressed-icon-color: var(--md-icon-button-pressed-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_pressed-state-layer-color: var(--md-icon-button-pressed-state-layer-color, var(--md-sys-color-on-surface-variant, #49454f));--_pressed-state-layer-opacity: var(--md-icon-button-pressed-state-layer-opacity, 0.12);--_container-shape-start-start: 0;--_container-shape-start-end: 0;--_container-shape-end-end: 0;--_container-shape-end-start: 0;--_container-height: 0;--_container-width: 0;height:var(--_state-layer-height);width:var(--_state-layer-width)}:host([touch-target=wrapper]){margin:max(0px,(48px - var(--_state-layer-height))/2) max(0px,(48px - var(--_state-layer-width))/2)}md-focus-ring{--md-focus-ring-shape-start-start: var(--_state-layer-shape);--md-focus-ring-shape-start-end: var(--_state-layer-shape);--md-focus-ring-shape-end-end: var(--_state-layer-shape);--md-focus-ring-shape-end-start: var(--_state-layer-shape)}.standard{background-color:rgba(0,0,0,0);color:var(--_icon-color);--md-ripple-hover-color: var(--_hover-state-layer-color);--md-ripple-hover-opacity: var(--_hover-state-layer-opacity);--md-ripple-pressed-color: var(--_pressed-state-layer-color);--md-ripple-pressed-opacity: var(--_pressed-state-layer-opacity)}.standard:hover{color:var(--_hover-icon-color)}.standard:focus{color:var(--_focus-icon-color)}.standard:active{color:var(--_pressed-icon-color)}.standard:is(:disabled,[aria-disabled=true]){color:var(--_disabled-icon-color)}md-ripple{border-radius:var(--_state-layer-shape)}.standard:is(:disabled,[aria-disabled=true]){opacity:var(--_disabled-icon-opacity)}.selected:not(:disabled,[aria-disabled=true]){color:var(--_selected-icon-color)}.selected:not(:disabled,[aria-disabled=true]):hover{color:var(--_selected-hover-icon-color)}.selected:not(:disabled,[aria-disabled=true]):focus{color:var(--_selected-focus-icon-color)}.selected:not(:disabled,[aria-disabled=true]):active{color:var(--_selected-pressed-icon-color)}.selected{--md-ripple-hover-color: var(--_selected-hover-state-layer-color);--md-ripple-hover-opacity: var(--_selected-hover-state-layer-opacity);--md-ripple-pressed-color: var(--_selected-pressed-state-layer-color);--md-ripple-pressed-opacity: var(--_selected-pressed-state-layer-opacity)}
`;We.styleSheet;/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let Mt=class extends I{getRenderClasses(){return{...super.getRenderClasses(),standard:!0}}};Mt.styles=[Ke,We];Mt=m([E("md-icon-button")],Mt);const Kr=/^(\d{4}-\d{2}-\d{2})(?:-|$)/,Wr={am:1,noon:2,pm:3};function Pt(e){const t=Kr.exec(e.editionId);if(t!=null&&t[1])return t[1];if(e.createdAt){const r=new Date(e.createdAt);if(!Number.isNaN(r.getTime())){const i=r.getFullYear(),o=String(r.getMonth()+1).padStart(2,"0"),s=String(r.getDate()).padStart(2,"0");return`${i}-${o}-${s}`}}return null}function Gr(e){return e.endsWith("-am")?"朝":e.endsWith("-noon")?"昼":e.endsWith("-pm")?"夜":e}function pe(e){const t=e.split("-").at(-1)??"";return Wr[t]??99}function Xr(e){const t=new Map;for(const r of e){const i=Pt(r);if(!i)continue;const o=t.get(i)??[];o.push(r),t.set(i,o)}for(const r of t.values())r.sort((i,o)=>pe(i.editionId)-pe(o.editionId));return t}function Zr(e){const t=e.split("-").map(Number),[r,i,o]=t;return r===void 0||i===void 0||o===void 0||Number.isNaN(r)||Number.isNaN(i)||Number.isNaN(o)?null:{year:r,month:i-1,day:o}}function G(e,t){return`${e}-${String(t+1).padStart(2,"0")}`}function Jr(e,t=new Date){var a,n;const r=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Dublin",year:"numeric",month:"2-digit"}).formatToParts(t),i=Number((a=r.find(l=>l.type==="year"))==null?void 0:a.value),o=Number((n=r.find(l=>l.type==="month"))==null?void 0:n.value)-1,s=o===0?G(i-1,11):G(i,o-1);return e===G(i,o)||e===s}function Qr(){const e=new Date,t=e.getFullYear(),r=String(e.getMonth()+1).padStart(2,"0"),i=String(e.getDate()).padStart(2,"0");return`${t}-${r}-${i}`}function to(e,t){const r=new Date(e,t,1).getDay(),i=new Date(e,t+1,0).getDate(),o=[];for(let a=0;a<r;a++)o.push({dateKey:"",day:0,inCurrentMonth:!1});const s=String(t+1).padStart(2,"0");for(let a=1;a<=i;a++){const n=String(a).padStart(2,"0");o.push({dateKey:`${e}-${s}-${n}`,day:a,inCurrentMonth:!0})}return o}const H="__all__",eo={weather_warning:"気象警報",transport:"交通",living:"暮らし",visa:"ビザ・手続き",event:"イベント",other:"その他"},ro={1:"P1 最重要",2:"P2 重要",3:"P3 注目",4:"P4 話題"};function oo(e){switch(e){case"weather_warning":case"transport":case"living":case"visa":case"event":case"other":return e;default:return"other"}}function io(e){return e===1||e===2||e===3||e===4?e:4}function jt(e){return e?e.endsWith("-am")?`${e.slice(0,-3)} 朝`:e.endsWith("-noon")?`${e.slice(0,-5)} 昼`:e.endsWith("-pm")?`${e.slice(0,-3)} 夜`:e:""}function at(e,t){if(!e)return"-";const r=new Date(e);return Number.isNaN(r.getTime())?"-":new Intl.DateTimeFormat("ja-JP",{timeZone:t,month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1}).format(r)}var so=Object.defineProperty,ao=Object.getOwnPropertyDescriptor,P=(e,t,r,i)=>{for(var o=i>1?void 0:i?ao(t,r):t,s=e.length-1,a;s>=0;s--)(a=e[s])&&(o=(i?a(t,r,o):a(o))||o);return i&&o&&so(t,r,o),o};let C=class extends x{constructor(){super(...arguments),this.months=new Map,this.itemCounts=new Map,this.selectedEditionId=null,this.latestEditionId=null,this.failedMonths=new Set,this.open=!1,this.viewYear=new Date().getFullYear(),this.viewMonth=new Date().getMonth(),this.handleDocumentClick=e=>{this.open&&(e.composedPath().includes(this)||(this.open=!1))},this.handleKeyDown=e=>{e.key==="Escape"&&this.open&&(this.open=!1)}}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this.handleDocumentClick),document.addEventListener("keydown",this.handleKeyDown)}disconnectedCallback(){document.removeEventListener("click",this.handleDocumentClick),document.removeEventListener("keydown",this.handleKeyDown),super.disconnectedCallback()}countSuffix(e,t){const r=this.itemCounts.get(e)??(t==="empty"?0:void 0);return r===void 0?"":` (${r})`}getTriggerLabel(){const e=this.selectedEditionId;return e?e===H?"すべて":`${jt(e)}${this.countSuffix(e)}`:"エディションなし"}syncMonthToSelected(){const e=this.selectedEditionId===H?this.latestEditionId:this.selectedEditionId;if(!e)return;const t=Pt({editionId:e,createdAt:""});if(!t)return;const r=Zr(t);r&&(this.viewYear=r.year,this.viewMonth=r.month)}emitSelect(e){this.dispatchEvent(new CustomEvent("edition-select",{detail:{editionId:e},bubbles:!0,composed:!0}))}requestViewMonth(){this.dispatchEvent(new CustomEvent("month-request",{detail:{month:G(this.viewYear,this.viewMonth)},bubbles:!0,composed:!0}))}toggleOpen(){this.open=!this.open,this.open&&(this.syncMonthToSelected(),this.requestViewMonth())}prevMonth(){this.viewMonth===0?(this.viewYear-=1,this.viewMonth=11):this.viewMonth-=1,this.requestViewMonth()}nextMonth(){this.viewMonth===11?(this.viewYear+=1,this.viewMonth=0):this.viewMonth+=1,this.requestViewMonth()}render(){const e=this.selectedEditionId===null,t=G(this.viewYear,this.viewMonth),r=this.months.get(t),i=this.failedMonths.has(t),o=Xr(r??[]),s=this.selectedEditionId===H?null:this.selectedEditionId,a=s?Pt({editionId:s,createdAt:""}):null,n=Qr(),l=to(this.viewYear,this.viewMonth),d=a?o.get(a)??[]:[];return p`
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
                ${l.map(u=>{if(!u.inCurrentMonth)return p`<span class="cal-day-spacer"></span>`;const c=o.get(u.dateKey),b=!!(c&&c.length>0),v=u.dateKey===a,g=u.dateKey===n,S=["cal-day",b?"has-edition":"",v?"selected":"",g?"today":""].filter(Boolean).join(" ");return p`
                    <button
                      type="button"
                      class=${S}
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

              ${i?p`<p class="cal-status" role="status">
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
                              ${Gr(u.editionId)}${this.countSuffix(u.editionId,u.status)}
                            </button>
                          `})}
                      </div>
                    </div>
                  `:h}

              <div class="cal-footer">
                <md-text-button
                  type="button"
                  @click=${()=>{this.emitSelect(H),this.open=!1}}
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
    `}};C.styles=w`
    :host {
      display: block;
      position: relative;
    }

    .picker-btn {
      --md-outlined-button-container-shape: 12px;
      width: 100%;
    }

    .popover {
      position: absolute;
      top: calc(100% + 8px);
      right: 0;
      width: 320px;
      background: var(--md-sys-color-surface-container-lowest);
      border: 1px solid var(--md-sys-color-outline-variant);
      border-radius: 20px;
      padding: 12px 14px 8px;
      z-index: 40;
      --md-elevation-level: 3;
    }

    .cal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 6px;
    }

    .cal-month-label {
      font-size: 0.94rem;
      font-weight: 600;
      color: var(--md-sys-color-on-surface);
    }

    .cal-weekdays {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      text-align: center;
      font-size: 0.72rem;
      font-weight: 500;
      color: var(--md-sys-color-on-surface-variant);
      margin-bottom: 4px;
    }

    .cal-days {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 2px;
    }

    .cal-day-spacer {
      height: 38px;
    }

    .cal-day {
      position: relative;
      height: 38px;
      border: 1px solid transparent;
      border-radius: 999px;
      background: transparent;
      color: var(--md-sys-color-on-surface);
      font-family: inherit;
      font-size: 0.82rem;
      font-weight: 500;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background-color 0.15s ease, border-color 0.15s ease;
    }

    .cal-day:disabled {
      color: var(--md-sys-color-outline-variant);
      cursor: default;
    }

    .cal-day.has-edition:not(.selected):hover {
      background: var(--md-sys-color-surface-container-high);
    }

    .cal-day.today:not(.selected) {
      border-color: var(--md-sys-color-primary);
      color: var(--md-sys-color-primary);
    }

    .cal-day.selected {
      background: var(--md-sys-color-primary);
      color: var(--md-sys-color-on-primary);
    }

    .cal-day-dot {
      width: 4px;
      height: 4px;
      border-radius: 999px;
      background: var(--md-sys-color-primary);
      margin-top: 1px;
    }

    .cal-day.selected .cal-day-dot {
      background: var(--md-sys-color-on-primary);
    }

    .cal-status {
      margin: 8px 0 0;
      text-align: center;
      font-size: 0.76rem;
      color: var(--md-sys-color-on-surface-variant);
    }

    .cal-slots {
      margin-top: 10px;
      padding-top: 10px;
      border-top: 1px solid var(--md-sys-color-outline-variant);
    }

    .cal-slots-title {
      display: block;
      font-size: 0.74rem;
      font-weight: 500;
      color: var(--md-sys-color-on-surface-variant);
      margin-bottom: 8px;
    }

    .cal-slots-row {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .cal-slot-btn {
      border: 1px solid var(--md-sys-color-outline-variant);
      background: var(--md-sys-color-surface-container-low);
      color: var(--md-sys-color-on-surface);
      border-radius: 8px;
      padding: 5px 12px;
      font-family: inherit;
      font-size: 0.8rem;
      font-weight: 500;
      cursor: pointer;
      transition: background-color 0.15s ease, border-color 0.15s ease;
    }

    .cal-slot-btn:hover {
      border-color: var(--md-sys-color-primary);
    }

    .cal-slot-btn.active {
      background: var(--md-sys-color-primary-container);
      border-color: var(--md-sys-color-primary);
      color: var(--md-sys-color-on-primary-container);
    }

    .cal-footer {
      margin-top: 8px;
      padding-top: 6px;
      border-top: 1px solid var(--md-sys-color-outline-variant);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    @media (max-width: 640px) {
      .popover {
        left: 0;
        right: 0;
        width: auto;
      }
    }
  `;P([f({attribute:!1})],C.prototype,"months",2);P([f({attribute:!1})],C.prototype,"itemCounts",2);P([f({type:String})],C.prototype,"selectedEditionId",2);P([f({type:String})],C.prototype,"latestEditionId",2);P([f({attribute:!1})],C.prototype,"failedMonths",2);P([y()],C.prototype,"open",2);P([y()],C.prototype,"viewYear",2);P([y()],C.prototype,"viewMonth",2);C=P([E("edition-calendar")],C);var no=Object.defineProperty,lo=Object.getOwnPropertyDescriptor,qt=(e,t,r,i)=>{for(var o=i>1?void 0:i?lo(t,r):t,s=e.length-1,a;s>=0;s--)(a=e[s])&&(o=(i?a(t,r,o):a(o))||o);return i&&o&&no(t,r,o),o};let Q=class extends x{constructor(){super(...arguments),this.feed=null}render(){if(this.feed){if(this.feed.length===0)return h;const i=this.feed.reduce((o,s)=>o+(s.items?s.items.length:0),0);return p`
        <section class="summary" aria-live="polite">
          <div class="summary-main">
            <span class="summary-title">
              全エディション表示（${this.feed.length} 回分を読み込み済み）
            </span>
            <span>${i} 件の記事</span>
          </div>
        </section>
      `}const e=this.edition;if(!e)return h;const t=`${at(e.windowStart,"Europe/Dublin")} 〜 ${at(e.windowEnd,"Europe/Dublin")} (Dublin)`,r=`${at(e.createdAt,"Asia/Tokyo")} (JST)`;return p`
      <section class="summary" aria-live="polite">
        <div class="summary-main">
          <span class="summary-title">${jt(e.editionId)}</span>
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
    `}};Q.styles=w`
    :host {
      display: block;
    }

    .summary {
      background: var(--md-sys-color-surface-container-low);
      border: 1px solid var(--md-sys-color-outline-variant);
      border-radius: var(--radius-lg);
      padding: 14px 20px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      font-size: 0.85rem;
      color: var(--md-sys-color-on-surface-variant);
    }

    .summary-main {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;
    }

    .summary-title {
      font-weight: 600;
      color: var(--md-sys-color-on-surface);
      font-size: 0.95rem;
    }

    .summary-stats {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      font-size: 0.8rem;
    }
  `;qt([f({attribute:!1})],Q.prototype,"edition",2);qt([f({attribute:!1})],Q.prototype,"feed",2);Q=qt([E("edition-summary")],Q);var co=Object.defineProperty,ho=Object.getOwnPropertyDescriptor,Vt=(e,t,r,i)=>{for(var o=i>1?void 0:i?ho(t,r):t,s=e.length-1,a;s>=0;s--)(a=e[s])&&(o=(i?a(t,r,o):a(o))||o);return i&&o&&co(t,r,o),o};let tt=class extends x{constructor(){super(...arguments),this.showEditionTag=!1}render(){const e=this.item;if(!e)return h;const t=oo(e.category),r=t==="weather_warning",i=io(e.priority);return p`
      <article class=${`card${r?" weather-warning":""}`}>
        <md-elevation></md-elevation>

        <div class="card-meta">
          <div class="badges">
            <span class=${`badge badge-p${i}`}>
              ${ro[i]}
            </span>
            <span class=${`badge badge-cat cat-${t}`}>
              ${eo[t]}
            </span>
          </div>
          ${this.showEditionTag&&e.editionId?p`<span class="edition-tag">
                ${jt(e.editionId)}
              </span>`:h}
        </div>

        <h2 class="card-headline">${e.headline||"(無題)"}</h2>
        <p class="card-lead">${e.lead||""}</p>
        <p class="card-detail">${e.detail||""}</p>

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
    `}};tt.styles=w`
    :host {
      display: flex;
    }

    .card {
      position: relative;
      flex: 1;
      background: var(--md-sys-color-surface-container-lowest);
      border: 1px solid var(--md-sys-color-outline-variant);
      border-radius: var(--radius-lg);
      padding: 18px 20px 12px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      --md-elevation-level: 1;
      transition: --md-elevation-level 0.2s ease, transform 0.15s ease;
    }

    .card:hover {
      --md-elevation-level: 3;
      transform: translateY(-1px);
    }

    .card.weather-warning {
      border-color: var(--warn-border);
      background: linear-gradient(
        180deg,
        var(--warn-bg) 0%,
        var(--md-sys-color-surface-container-lowest) 45%
      );
    }

    .card-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
    }

    .badges {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 0.74rem;
      font-weight: 500;
      padding: 3px 10px;
      border-radius: 8px;
    }

    .badge-p1 {
      background: var(--md-sys-color-error-container);
      color: var(--md-sys-color-on-error-container);
    }

    .badge-p2 {
      background: #ffedd5;
      color: #9a3412;
    }

    .badge-p3 {
      background: var(--md-sys-color-primary-container);
      color: var(--md-sys-color-on-primary-container);
    }

    .badge-p4 {
      background: var(--md-sys-color-surface-container-high);
      color: var(--md-sys-color-on-surface-variant);
    }

    .badge-cat {
      background: #eef2ff;
      color: #3730a3;
    }

    .badge-cat.cat-weather_warning {
      background: #fef3c7;
      color: var(--warn-text);
    }

    .badge-cat.cat-transport {
      background: #e0f2fe;
      color: #0369a1;
    }

    .badge-cat.cat-living {
      background: var(--md-sys-color-secondary-container);
      color: var(--md-sys-color-on-secondary-container);
    }

    .badge-cat.cat-visa {
      background: #f3e8ff;
      color: #6b21a8;
    }

    .badge-cat.cat-event {
      background: #fce7f3;
      color: #9d174d;
    }

    .edition-tag {
      font-size: 0.74rem;
      color: var(--md-sys-color-on-surface-variant);
    }

    .card-headline {
      margin: 0;
      font-size: 1.06rem;
      font-weight: 600;
      line-height: 1.45;
      color: var(--md-sys-color-on-surface);
    }

    .card-lead {
      margin: 0;
      font-size: 0.9rem;
      font-weight: 500;
      color: var(--md-sys-color-on-surface);
    }

    .card-detail {
      margin: 0;
      font-size: 0.85rem;
      color: var(--md-sys-color-on-surface-variant);
      flex: 1;
    }

    .card-footer {
      margin-top: 6px;
      padding-top: 8px;
      border-top: 1px solid var(--md-sys-color-outline-variant);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      font-size: 0.8rem;
    }

    .source-name {
      color: var(--md-sys-color-on-surface-variant);
      font-weight: 500;
    }

    .article-link-btn {
      --md-text-button-container-height: 32px;
    }

    .no-link {
      color: var(--md-sys-color-outline);
      font-size: 0.76rem;
    }
  `;Vt([f({attribute:!1})],tt.prototype,"item",2);Vt([f({type:Boolean})],tt.prototype,"showEditionTag",2);tt=Vt([E("news-card")],tt);/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{I:uo}=br,me=e=>e,fe=()=>document.createComment(""),V=(e,t,r)=>{var s;const i=e._$AA.parentNode,o=t===void 0?e._$AB:t._$AA;if(r===void 0){const a=i.insertBefore(fe(),o),n=i.insertBefore(fe(),o);r=new uo(a,n,e,e.options)}else{const a=r._$AB.nextSibling,n=r._$AM,l=n!==e;if(l){let d;(s=r._$AQ)==null||s.call(r,e),r._$AM=e,r._$AP!==void 0&&(d=e._$AU)!==n._$AU&&r._$AP(d)}if(a!==o||l){let d=r._$AA;for(;d!==a;){const u=me(d).nextSibling;me(i).insertBefore(d,o),d=u}}}return r},D=(e,t,r=e)=>(e._$AI(t,r),e),po={},mo=(e,t=po)=>e._$AH=t,fo=e=>e._$AH,gt=e=>{e._$AR(),e._$AA.remove()};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ve=(e,t,r)=>{const i=new Map;for(let o=t;o<=r;o++)i.set(e[o],o);return i},vo=Nt(class extends Ut{constructor(e){if(super(e),e.type!==Lt.CHILD)throw Error("repeat() can only be used in text expressions")}dt(e,t,r){let i;r===void 0?r=t:t!==void 0&&(i=t);const o=[],s=[];let a=0;for(const n of e)o[a]=i?i(n,a):a,s[a]=r(n,a),a++;return{values:s,keys:o}}render(e,t,r){return this.dt(e,t,r).values}update(e,[t,r,i]){const o=fo(e),{values:s,keys:a}=this.dt(t,r,i);if(!Array.isArray(o))return this.ut=a,s;const n=this.ut??(this.ut=[]),l=[];let d,u,c=0,b=o.length-1,v=0,g=s.length-1;for(;c<=b&&v<=g;)if(o[c]===null)c++;else if(o[b]===null)b--;else if(n[c]===a[v])l[v]=D(o[c],s[v]),c++,v++;else if(n[b]===a[g])l[g]=D(o[b],s[g]),b--,g--;else if(n[c]===a[g])l[g]=D(o[c],s[g]),V(e,l[g+1],o[c]),c++,g--;else if(n[b]===a[v])l[v]=D(o[b],s[v]),V(e,o[c],o[b]),b--,v++;else if(d===void 0&&(d=ve(a,v,g),u=ve(n,c,b)),d.has(n[c]))if(d.has(n[b])){const S=u.get(a[v]),U=S!==void 0?o[S]:null;if(U===null){const Kt=V(e,o[c]);D(Kt,s[v]),l[v]=Kt}else l[v]=D(U,s[v]),V(e,o[c],U),o[S]=null;v++}else gt(o[b]),b--;else gt(o[c]),c++;for(;v<=g;){const S=V(e,l[g+1]);D(S,s[v]),l[v++]=S}for(;c<=b;){const S=o[c++];S!==null&&gt(S)}return this.ut=a,mo(e,l),M}});class Ge extends Error{constructor(t,r){super(r),this.status=t,this.name="ApiError"}}async function Yt(e){const t=await fetch(e,{cache:"no-store"});if(!t.ok){const r=await t.json().catch(()=>({}));throw new Ge(t.status,r.error??`HTTP ${t.status}`)}return await t.json()}function be(e,t=""){const r=new URLSearchParams({pageSize:String(e)});return t&&r.set("pageToken",t),Yt(`/api/editions?${r}`)}function bo(e){return Yt(`/api/editions/${encodeURIComponent(e)}`)}function go(e){return Yt(`/api/calendar?${new URLSearchParams({month:e})}`)}var yo=Object.defineProperty,_o=Object.getOwnPropertyDescriptor,A=(e,t,r,i)=>{for(var o=i>1?void 0:i?_o(t,r):t,s=e.length-1,a;s>=0;s--)(a=e[s])&&(o=(i?a(t,r,o):a(o))||o);return i&&o&&yo(t,r,o),o};const ge=1,xo=5;function yt(e){return e instanceof Error?e.message:String(e)}let $=class extends x{constructor(){super(...arguments),this.editionsById=new Map,this.feedIds=[],this.nextPageToken="",this.months=new Map,this.failedMonths=new Set,this.selectedEditionId=null,this.initialLoading=!1,this.loadingEditionId=null,this.loadingMore=!1,this.fetchedAt="",this.errorMessage="",this.moreErrorMessage="",this.pendingMonths=new Set}connectedCallback(){super.connectedCallback(),this.loadLatest()}get latestEditionId(){return this.feedIds[0]??null}get showAll(){return this.selectedEditionId===H}getFeed(){return this.feedIds.flatMap(e=>this.editionsById.get(e)??[])}getActiveEditions(){if(this.showAll)return this.getFeed();const e=this.selectedEditionId??this.latestEditionId,t=e?this.editionsById.get(e):void 0;return t?[t]:[]}storeEditions(e){const t=new Map(this.editionsById);for(const r of e)t.set(r.editionId,r);this.editionsById=t}async loadLatest(){this.initialLoading=!0,this.errorMessage="";try{const e=await be(ge);this.storeEditions(e.editions),this.feedIds=e.editions.map(t=>t.editionId),this.nextPageToken=e.nextPageToken,this.fetchedAt=e.fetchedAt}catch(e){this.errorMessage=yt(e)}finally{this.initialLoading=!1}}async loadMore(){if(!(this.loadingMore||!this.nextPageToken)){this.loadingMore=!0,this.moreErrorMessage="";try{const e=await be(xo,this.nextPageToken);this.storeEditions(e.editions),this.feedIds=[...new Set([...this.feedIds,...e.editions.map(t=>t.editionId)])],this.nextPageToken=e.nextPageToken,this.fetchedAt=e.fetchedAt}catch(e){this.moreErrorMessage=yt(e)}finally{this.loadingMore=!1}}}async loadEdition(e){if(!this.editionsById.has(e)){this.loadingEditionId=e;try{const t=await bo(e);this.storeEditions([t.edition]),this.fetchedAt=t.fetchedAt}catch(t){if(this.selectedEditionId!==e)return;this.errorMessage=t instanceof Ge&&t.status===404?"このエディションは保存期間が過ぎたため表示できません。":yt(t)}finally{this.loadingEditionId===e&&(this.loadingEditionId=null)}}}async loadMonth(e){if(!this.pendingMonths.has(e)&&!(this.months.has(e)&&!Jr(e))){this.pendingMonths.add(e),this.failedMonths=new Set([...this.failedMonths].filter(t=>t!==e));try{const t=await go(e);this.months=new Map(this.months).set(e,t.editions)}catch{this.months.has(e)||(this.failedMonths=new Set(this.failedMonths).add(e))}finally{this.pendingMonths.delete(e)}}}handleEditionSelect(e){const{editionId:t}=e.detail;if(this.selectedEditionId=t,this.errorMessage="",t===H){this.feedIds.length<=ge&&this.loadMore();return}this.loadEdition(t)}handleMonthRequest(e){this.loadMonth(e.detail.month)}get loading(){return this.initialLoading||this.loadingMore||this.loadingEditionId!==null}getBannerState(){if(this.errorMessage)return{message:`読み込みエラー: ${this.errorMessage}`,isError:!0};const e=this.getActiveEditions().some(r=>(r.items??[]).length>0);return(this.showAll?this.loadingMore&&!e:this.initialLoading||this.loadingEditionId!==null)?{message:"ニュースを読み込み中...",isError:!1}:this.feedIds.length===0?{message:"まだニュースエディションが保存されていません。収集ジョブの実行後に表示されます。",isError:!1}:e?null:{message:"表示できるニュースはありません。",isError:!1}}renderFeedFooter(){return this.showAll?p`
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
    `:h}render(){const e=this.getActiveEditions(),t=e.flatMap(o=>(o.items??[]).map(s=>({...s,editionId:o.editionId}))),r=this.getBannerState(),i=new Map([...this.editionsById].map(([o,s])=>[o,(s.items??[]).length]));return p`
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
              .itemCounts=${i}
              .latestEditionId=${this.latestEditionId}
              .selectedEditionId=${this.selectedEditionId??this.latestEditionId}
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
          .edition=${this.showAll?void 0:e[0]}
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
          ${vo(t,o=>`${o.editionId}/${o.id}`,o=>p`
              <news-card
                .item=${o}
                ?showEditionTag=${this.showAll}
              ></news-card>
            `)}
        </section>
        ${this.renderFeedFooter()}
      </main>

      <footer class="footer">
        <div class="container footer-inner">
          <span>Ireland News Dashboard</span>
          <span>
            ${this.fetchedAt?`最終取得: ${at(this.fetchedAt,"Asia/Tokyo")} (JST)`:""}
          </span>
        </div>
      </footer>
    `}};$.styles=w`
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }

    .container {
      max-width: 1120px;
      width: 100%;
      margin: 0 auto;
      padding: 0 20px;
      box-sizing: border-box;
    }

    .topbar {
      background: var(--md-sys-color-surface-container-lowest);
      border-bottom: 1px solid var(--md-sys-color-outline-variant);
      position: sticky;
      top: 0;
      z-index: 20;
    }

    .topbar-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding-top: 12px;
      padding-bottom: 12px;
      flex-wrap: wrap;
    }

    .loading-bar {
      width: 100%;
      display: block;
      --md-linear-progress-track-height: 3px;
      --md-linear-progress-active-indicator-height: 3px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .brand-mark {
      width: 40px;
      height: 40px;
      border-radius: var(--radius-md);
      background: var(--md-sys-color-primary);
      color: var(--md-sys-color-on-primary);
      display: grid;
      place-items: center;
      font-size: 20px;
      flex-shrink: 0;
    }

    .brand h1 {
      margin: 0;
      font-size: 1.2rem;
      font-weight: 600;
      letter-spacing: -0.01em;
    }

    .subtitle {
      margin: 0;
      font-size: 0.8rem;
      color: var(--md-sys-color-on-surface-variant);
    }

    .topbar-actions {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .main-content {
      flex: 1;
      padding-top: 20px;
      padding-bottom: 48px;
    }

    .status-banner {
      margin-top: 18px;
      padding: 20px;
      border-radius: var(--radius-lg);
      border: 1px solid var(--md-sys-color-outline-variant);
      background: var(--md-sys-color-surface-container-lowest);
      text-align: center;
      color: var(--md-sys-color-on-surface-variant);
    }

    .status-banner.error {
      background: var(--md-sys-color-error-container);
      border-color: var(--md-sys-color-error);
      color: var(--md-sys-color-on-error-container);
    }

    .news-grid {
      margin-top: 20px;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 16px;
    }

    .feed-footer {
      margin-top: 24px;
      text-align: center;
      font-size: 0.85rem;
      color: var(--md-sys-color-on-surface-variant);
    }

    .footer {
      border-top: 1px solid var(--md-sys-color-outline-variant);
      background: var(--md-sys-color-surface-container-lowest);
      padding: 16px 0;
      font-size: 0.78rem;
      color: var(--md-sys-color-on-surface-variant);
    }

    .footer-inner {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }

    @media (max-width: 640px) {
      .news-grid {
        grid-template-columns: 1fr;
      }
      .topbar-actions {
        width: 100%;
      }
      edition-calendar {
        width: 100%;
      }
    }
  `;A([y()],$.prototype,"editionsById",2);A([y()],$.prototype,"feedIds",2);A([y()],$.prototype,"nextPageToken",2);A([y()],$.prototype,"months",2);A([y()],$.prototype,"failedMonths",2);A([y()],$.prototype,"selectedEditionId",2);A([y()],$.prototype,"initialLoading",2);A([y()],$.prototype,"loadingEditionId",2);A([y()],$.prototype,"loadingMore",2);A([y()],$.prototype,"fetchedAt",2);A([y()],$.prototype,"errorMessage",2);A([y()],$.prototype,"moreErrorMessage",2);$=A([E("news-dashboard")],$);
