(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&o(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();function h(r,t,e,o){var i=arguments.length,s=i<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,e):o,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(r,t,e,o);else for(var n=r.length-1;n>=0;n--)(a=r[n])&&(s=(i<3?a(s):i>3?a(t,e,s):a(t,e))||s);return i>3&&s&&Object.defineProperty(t,e,s),s}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const y=r=>(t,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(r,t)}):customElements.define(r,t)};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Q=globalThis,Et=Q.ShadowRoot&&(Q.ShadyCSS===void 0||Q.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,St=Symbol(),Dt=new WeakMap;let oe=class{constructor(t,e,o){if(this._$cssResult$=!0,o!==St)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(Et&&t===void 0){const o=e!==void 0&&e.length===1;o&&(t=Dt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),o&&Dt.set(e,t))}return t}toString(){return this.cssText}};const Re=r=>new oe(typeof r=="string"?r:r+"",void 0,St),g=(r,...t)=>{const e=r.length===1?r[0]:t.reduce((o,i,s)=>o+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+r[s+1],r[0]);return new oe(e,r,St)},De=(r,t)=>{if(Et)r.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const e of t){const o=document.createElement("style"),i=Q.litNonce;i!==void 0&&o.setAttribute("nonce",i),o.textContent=e.cssText,r.appendChild(o)}},Nt=Et?r=>r:r=>r instanceof CSSStyleSheet?(t=>{let e="";for(const o of t.cssRules)e+=o.cssText;return Re(e)})(r):r;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:Ne,defineProperty:Le,getOwnPropertyDescriptor:Ue,getOwnPropertyNames:Be,getOwnPropertySymbols:He,getPrototypeOf:je}=Object,S=globalThis,Lt=S.trustedTypes,Fe=Lt?Lt.emptyScript:"",st=S.reactiveElementPolyfillSupport,B=(r,t)=>r,rt={toAttribute(r,t){switch(t){case Boolean:r=r?Fe:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,t){let e=r;switch(t){case Boolean:e=r!==null;break;case Number:e=r===null?null:Number(r);break;case Object:case Array:try{e=JSON.parse(r)}catch{e=null}}return e}},Ct=(r,t)=>!Ne(r,t),Ut={attribute:!0,type:String,converter:rt,reflect:!1,useDefault:!1,hasChanged:Ct};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),S.litPropertyMetadata??(S.litPropertyMetadata=new WeakMap);let R=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Ut){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const o=Symbol(),i=this.getPropertyDescriptor(t,o,e);i!==void 0&&Le(this.prototype,t,i)}}static getPropertyDescriptor(t,e,o){const{get:i,set:s}=Ue(this.prototype,t)??{get(){return this[e]},set(a){this[e]=a}};return{get:i,set(a){const n=i==null?void 0:i.call(this);s==null||s.call(this,a),this.requestUpdate(t,n,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Ut}static _$Ei(){if(this.hasOwnProperty(B("elementProperties")))return;const t=je(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(B("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(B("properties"))){const e=this.properties,o=[...Be(e),...He(e)];for(const i of o)this.createProperty(i,e[i])}const t=this[Symbol.metadata];if(t!==null){const e=litPropertyMetadata.get(t);if(e!==void 0)for(const[o,i]of e)this.elementProperties.set(o,i)}this._$Eh=new Map;for(const[e,o]of this.elementProperties){const i=this._$Eu(e,o);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const o=new Set(t.flat(1/0).reverse());for(const i of o)e.unshift(Nt(i))}else t!==void 0&&e.push(Nt(t));return e}static _$Eu(t,e){const o=e.attribute;return o===!1?void 0:typeof o=="string"?o:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var t;this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),(t=this.constructor.l)==null||t.forEach(e=>e(this))}addController(t){var e;(this._$EO??(this._$EO=new Set)).add(t),this.renderRoot!==void 0&&this.isConnected&&((e=t.hostConnected)==null||e.call(t))}removeController(t){var e;(e=this._$EO)==null||e.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const o of e.keys())this.hasOwnProperty(o)&&(t.set(o,this[o]),delete this[o]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return De(t,this.constructor.elementStyles),t}connectedCallback(){var t;this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(t=this._$EO)==null||t.forEach(e=>{var o;return(o=e.hostConnected)==null?void 0:o.call(e)})}enableUpdating(t){}disconnectedCallback(){var t;(t=this._$EO)==null||t.forEach(e=>{var o;return(o=e.hostDisconnected)==null?void 0:o.call(e)})}attributeChangedCallback(t,e,o){this._$AK(t,o)}_$ET(t,e){var s;const o=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,o);if(i!==void 0&&o.reflect===!0){const a=(((s=o.converter)==null?void 0:s.toAttribute)!==void 0?o.converter:rt).toAttribute(e,o.type);this._$Em=t,a==null?this.removeAttribute(i):this.setAttribute(i,a),this._$Em=null}}_$AK(t,e){var s,a;const o=this.constructor,i=o._$Eh.get(t);if(i!==void 0&&this._$Em!==i){const n=o.getPropertyOptions(i),l=typeof n.converter=="function"?{fromAttribute:n.converter}:((s=n.converter)==null?void 0:s.fromAttribute)!==void 0?n.converter:rt;this._$Em=i;const c=l.fromAttribute(e,n.type);this[i]=c??((a=this._$Ej)==null?void 0:a.get(i))??c,this._$Em=null}}requestUpdate(t,e,o,i=!1,s){var a;if(t!==void 0){const n=this.constructor;if(i===!1&&(s=this[t]),o??(o=n.getPropertyOptions(t)),!((o.hasChanged??Ct)(s,e)||o.useDefault&&o.reflect&&s===((a=this._$Ej)==null?void 0:a.get(t))&&!this.hasAttribute(n._$Eu(t,o))))return;this.C(t,e,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:o,reflect:i,wrapped:s},a){o&&!(this._$Ej??(this._$Ej=new Map)).has(t)&&(this._$Ej.set(t,a??e??this[t]),s!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||o||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??(this._$Eq=new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var o;if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[s,a]of this._$Ep)this[s]=a;this._$Ep=void 0}const i=this.constructor.elementProperties;if(i.size>0)for(const[s,a]of i){const{wrapped:n}=a,l=this[s];n!==!0||this._$AL.has(s)||l===void 0||this.C(s,void 0,a,l)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),(o=this._$EO)==null||o.forEach(i=>{var s;return(s=i.hostUpdate)==null?void 0:s.call(i)}),this.update(e)):this._$EM()}catch(i){throw t=!1,this._$EM(),i}t&&this._$AE(e)}willUpdate(t){}_$AE(t){var e;(e=this._$EO)==null||e.forEach(o=>{var i;return(i=o.hostUpdated)==null?void 0:i.call(o)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(e=>this._$ET(e,this[e]))),this._$EM()}updated(t){}firstUpdated(t){}};R.elementStyles=[],R.shadowRootOptions={mode:"open"},R[B("elementProperties")]=new Map,R[B("finalized")]=new Map,st==null||st({ReactiveElement:R}),(S.reactiveElementVersions??(S.reactiveElementVersions=[])).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ve={attribute:!0,type:String,converter:rt,reflect:!1,hasChanged:Ct},We=(r=Ve,t,e)=>{const{kind:o,metadata:i}=e;let s=globalThis.litPropertyMetadata.get(i);if(s===void 0&&globalThis.litPropertyMetadata.set(i,s=new Map),o==="setter"&&((r=Object.create(r)).wrapped=!0),s.set(e.name,r),o==="accessor"){const{name:a}=e;return{set(n){const l=t.get.call(this);t.set.call(this,n),this.requestUpdate(a,l,r,!0,n)},init(n){return n!==void 0&&this.C(a,void 0,r,n),n}}}if(o==="setter"){const{name:a}=e;return function(n){const l=this[a];t.call(this,n),this.requestUpdate(a,l,r,!0,n)}}throw Error("Unsupported decorator location: "+o)};function u(r){return(t,e)=>typeof e=="object"?We(r,t,e):((o,i,s)=>{const a=i.hasOwnProperty(s);return i.constructor.createProperty(s,o),a?Object.getOwnPropertyDescriptor(i,s):void 0})(r,t,e)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function $(r){return u({...r,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ie=(r,t,e)=>(e.configurable=!0,e.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(r,t,e),e);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function se(r,t){return(e,o,i)=>{const s=a=>{var n;return((n=a.renderRoot)==null?void 0:n.querySelector(r))??null};return ie(e,o,{get(){return s(this)}})}}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Ke(r){return(t,e)=>{const{slot:o,selector:i}=r??{},s="slot"+(o?`[name=${o}]`:":not([name])");return ie(t,e,{get(){var l;const a=(l=this.renderRoot)==null?void 0:l.querySelector(s),n=(a==null?void 0:a.assignedElements(r))??[];return i===void 0?n:n.filter(c=>c.matches(i))}})}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const H=globalThis,Bt=r=>r,ot=H.trustedTypes,Ht=ot?ot.createPolicy("lit-html",{createHTML:r=>r}):void 0,ae="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,ne="?"+E,Ye=`<${ne}>`,O=document,F=()=>O.createComment(""),V=r=>r===null||typeof r!="object"&&typeof r!="function",kt=Array.isArray,qe=r=>kt(r)||typeof(r==null?void 0:r[Symbol.iterator])=="function",at=`[ 	
\f\r]`,U=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,jt=/-->/g,Ft=/>/g,P=RegExp(`>|${at}(?:([^\\s"'>=/]+)(${at}*=${at}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Vt=/'/g,Wt=/"/g,le=/^(?:script|style|textarea|title)$/i,Xe=r=>(t,...e)=>({_$litType$:r,strings:t,values:e}),p=Xe(1),C=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),Kt=new WeakMap,T=O.createTreeWalker(O,129);function de(r,t){if(!kt(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ht!==void 0?Ht.createHTML(t):t}const Ge=(r,t)=>{const e=r.length-1,o=[];let i,s=t===2?"<svg>":t===3?"<math>":"",a=U;for(let n=0;n<e;n++){const l=r[n];let c,f,m=-1,_=0;for(;_<l.length&&(a.lastIndex=_,f=a.exec(l),f!==null);)_=a.lastIndex,a===U?f[1]==="!--"?a=jt:f[1]!==void 0?a=Ft:f[2]!==void 0?(le.test(f[2])&&(i=RegExp("</"+f[2],"g")),a=P):f[3]!==void 0&&(a=P):a===P?f[0]===">"?(a=i??U,m=-1):f[1]===void 0?m=-2:(m=a.lastIndex-f[2].length,c=f[1],a=f[3]===void 0?P:f[3]==='"'?Wt:Vt):a===Wt||a===Vt?a=P:a===jt||a===Ft?a=U:(a=P,i=void 0);const x=a===P&&r[n+1].startsWith("/>")?" ":"";s+=a===U?l+Ye:m>=0?(o.push(c),l.slice(0,m)+ae+l.slice(m)+E+x):l+E+(m===-2?n:x)}return[de(r,s+(r[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),o]};class W{constructor({strings:t,_$litType$:e},o){let i;this.parts=[];let s=0,a=0;const n=t.length-1,l=this.parts,[c,f]=Ge(t,e);if(this.el=W.createElement(c,o),T.currentNode=this.el.content,e===2||e===3){const m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(i=T.nextNode())!==null&&l.length<n;){if(i.nodeType===1){if(i.hasAttributes())for(const m of i.getAttributeNames())if(m.endsWith(ae)){const _=f[a++],x=i.getAttribute(m).split(E),Z=/([.?@])?(.*)/.exec(_);l.push({type:1,index:s,name:Z[2],strings:x,ctor:Z[1]==="."?Je:Z[1]==="?"?Qe:Z[1]==="@"?tr:it}),i.removeAttribute(m)}else m.startsWith(E)&&(l.push({type:6,index:s}),i.removeAttribute(m));if(le.test(i.tagName)){const m=i.textContent.split(E),_=m.length-1;if(_>0){i.textContent=ot?ot.emptyScript:"";for(let x=0;x<_;x++)i.append(m[x],F()),T.nextNode(),l.push({type:2,index:++s});i.append(m[_],F())}}}else if(i.nodeType===8)if(i.data===ne)l.push({type:2,index:s});else{let m=-1;for(;(m=i.data.indexOf(E,m+1))!==-1;)l.push({type:7,index:s}),m+=E.length-1}s++}}static createElement(t,e){const o=O.createElement("template");return o.innerHTML=t,o}}function D(r,t,e=r,o){var a,n;if(t===C)return t;let i=o!==void 0?(a=e._$Co)==null?void 0:a[o]:e._$Cl;const s=V(t)?void 0:t._$litDirective$;return(i==null?void 0:i.constructor)!==s&&((n=i==null?void 0:i._$AO)==null||n.call(i,!1),s===void 0?i=void 0:(i=new s(r),i._$AT(r,e,o)),o!==void 0?(e._$Co??(e._$Co=[]))[o]=i:e._$Cl=i),i!==void 0&&(t=D(r,i._$AS(r,t.values),i,o)),t}class Ze{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:o}=this._$AD,i=((t==null?void 0:t.creationScope)??O).importNode(e,!0);T.currentNode=i;let s=T.nextNode(),a=0,n=0,l=o[0];for(;l!==void 0;){if(a===l.index){let c;l.type===2?c=new q(s,s.nextSibling,this,t):l.type===1?c=new l.ctor(s,l.name,l.strings,this,t):l.type===6&&(c=new er(s,this,t)),this._$AV.push(c),l=o[++n]}a!==(l==null?void 0:l.index)&&(s=T.nextNode(),a++)}return T.currentNode=O,i}p(t){let e=0;for(const o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(t,o,e),e+=o.strings.length-2):o._$AI(t[e])),e++}}class q{get _$AU(){var t;return((t=this._$AM)==null?void 0:t._$AU)??this._$Cv}constructor(t,e,o,i){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=o,this.options=i,this._$Cv=(i==null?void 0:i.isConnected)??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return e!==void 0&&(t==null?void 0:t.nodeType)===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=D(this,t,e),V(t)?t===d||t==null||t===""?(this._$AH!==d&&this._$AR(),this._$AH=d):t!==this._$AH&&t!==C&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):qe(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==d&&V(this._$AH)?this._$AA.nextSibling.data=t:this.T(O.createTextNode(t)),this._$AH=t}$(t){var s;const{values:e,_$litType$:o}=t,i=typeof o=="number"?this._$AC(t):(o.el===void 0&&(o.el=W.createElement(de(o.h,o.h[0]),this.options)),o);if(((s=this._$AH)==null?void 0:s._$AD)===i)this._$AH.p(e);else{const a=new Ze(i,this),n=a.u(this.options);a.p(e),this.T(n),this._$AH=a}}_$AC(t){let e=Kt.get(t.strings);return e===void 0&&Kt.set(t.strings,e=new W(t)),e}k(t){kt(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let o,i=0;for(const s of t)i===e.length?e.push(o=new q(this.O(F()),this.O(F()),this,this.options)):o=e[i],o._$AI(s),i++;i<e.length&&(this._$AR(o&&o._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){var o;for((o=this._$AP)==null?void 0:o.call(this,!1,!0,e);t!==this._$AB;){const i=Bt(t).nextSibling;Bt(t).remove(),t=i}}setConnected(t){var e;this._$AM===void 0&&(this._$Cv=t,(e=this._$AP)==null||e.call(this,t))}}class it{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,o,i,s){this.type=1,this._$AH=d,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=s,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=d}_$AI(t,e=this,o,i){const s=this.strings;let a=!1;if(s===void 0)t=D(this,t,e,0),a=!V(t)||t!==this._$AH&&t!==C,a&&(this._$AH=t);else{const n=t;let l,c;for(t=s[0],l=0;l<s.length-1;l++)c=D(this,n[o+l],e,l),c===C&&(c=this._$AH[l]),a||(a=!V(c)||c!==this._$AH[l]),c===d?t=d:t!==d&&(t+=(c??"")+s[l+1]),this._$AH[l]=c}a&&!i&&this.j(t)}j(t){t===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class Je extends it{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===d?void 0:t}}class Qe extends it{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==d)}}class tr extends it{constructor(t,e,o,i,s){super(t,e,o,i,s),this.type=5}_$AI(t,e=this){if((t=D(this,t,e,0)??d)===C)return;const o=this._$AH,i=t===d&&o!==d||t.capture!==o.capture||t.once!==o.once||t.passive!==o.passive,s=t!==d&&(o===d||i);i&&this.element.removeEventListener(this.name,this,o),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){var e;typeof this._$AH=="function"?this._$AH.call(((e=this.options)==null?void 0:e.host)??this.element,t):this._$AH.handleEvent(t)}}class er{constructor(t,e,o){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(t){D(this,t)}}const nt=H.litHtmlPolyfillSupport;nt==null||nt(W,q),(H.litHtmlVersions??(H.litHtmlVersions=[])).push("3.3.3");const rr=(r,t,e)=>{const o=(e==null?void 0:e.renderBefore)??t;let i=o._$litPart$;if(i===void 0){const s=(e==null?void 0:e.renderBefore)??null;o._$litPart$=i=new q(t.insertBefore(F(),s),s,void 0,e??{})}return i._$AI(r),i};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const z=globalThis;let v=class extends R{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e;const t=super.createRenderRoot();return(e=this.renderOptions).renderBefore??(e.renderBefore=t.firstChild),t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=rr(e,this.renderRoot,this.renderOptions)}connectedCallback(){var t;super.connectedCallback(),(t=this._$Do)==null||t.setConnected(!0)}disconnectedCallback(){var t;super.disconnectedCallback(),(t=this._$Do)==null||t.setConnected(!1)}render(){return C}};var re;v._$litElement$=!0,v.finalized=!0,(re=z.litElementHydrateSupport)==null||re.call(z,{LitElement:v});const lt=z.litElementPolyfillSupport;lt==null||lt({LitElement:v});(z.litElementVersions??(z.litElementVersions=[])).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ce={ATTRIBUTE:1},he=r=>(...t)=>({_$litDirective$:r,values:t});let pe=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,o){this._$Ct=t,this._$AM=e,this._$Ci=o}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ue="important",or=" !"+ue,Yt=he(class extends pe{constructor(r){var t;if(super(r),r.type!==ce.ATTRIBUTE||r.name!=="style"||((t=r.strings)==null?void 0:t.length)>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(r){return Object.keys(r).reduce((t,e)=>{const o=r[e];return o==null?t:t+`${e=e.includes("-")?e:e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${o};`},"")}update(r,[t]){const{style:e}=r.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(const o of this.ft)t[o]==null&&(this.ft.delete(o),o.includes("-")?e.removeProperty(o):e[o]=null);for(const o in t){const i=t[o];if(i!=null){this.ft.add(o);const s=typeof i=="string"&&i.endsWith(or);o.includes("-")||s?e.setProperty(o,s?i.slice(0,-11):i,s?ue:""):e[o]=i}}return C}});/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const It=he(class extends pe{constructor(r){var t;if(super(r),r.type!==ce.ATTRIBUTE||r.name!=="class"||((t=r.strings)==null?void 0:t.length)>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(r){return" "+Object.keys(r).filter(t=>r[t]).join(" ")+" "}update(r,[t]){var o,i;if(this.st===void 0){this.st=new Set,r.strings!==void 0&&(this.nt=new Set(r.strings.join(" ").split(/\s/).filter(s=>s!=="")));for(const s in t)t[s]&&!((o=this.nt)!=null&&o.has(s))&&this.st.add(s);return this.render(t)}const e=r.element.classList;for(const s of this.st)s in t||(e.remove(s),this.st.delete(s));for(const s in t){const a=!!t[s];a===this.st.has(s)||(i=this.nt)!=null&&i.has(s)||(a?(e.add(s),this.st.add(s)):(e.remove(s),this.st.delete(s)))}return C}});/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const me=["role","ariaAtomic","ariaAutoComplete","ariaBusy","ariaChecked","ariaColCount","ariaColIndex","ariaColSpan","ariaCurrent","ariaDisabled","ariaExpanded","ariaHasPopup","ariaHidden","ariaInvalid","ariaKeyShortcuts","ariaLabel","ariaLevel","ariaLive","ariaModal","ariaMultiLine","ariaMultiSelectable","ariaOrientation","ariaPlaceholder","ariaPosInSet","ariaPressed","ariaReadOnly","ariaRequired","ariaRoleDescription","ariaRowCount","ariaRowIndex","ariaRowSpan","ariaSelected","ariaSetSize","ariaSort","ariaValueMax","ariaValueMin","ariaValueNow","ariaValueText"],ir=me.map(fe);function dt(r){return ir.includes(r)}function fe(r){return r.replace("aria","aria-").replace(/Elements?/g,"").toLowerCase()}/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const J=Symbol("privateIgnoreAttributeChangesFor");function Pt(r){var t;class e extends r{constructor(){super(...arguments),this[t]=new Set}attributeChangedCallback(i,s,a){if(!dt(i)){super.attributeChangedCallback(i,s,a);return}if(this[J].has(i))return;this[J].add(i),this.removeAttribute(i),this[J].delete(i);const n=mt(i);a===null?delete this.dataset[n]:this.dataset[n]=a,this.requestUpdate(mt(i),s)}getAttribute(i){return dt(i)?super.getAttribute(ut(i)):super.getAttribute(i)}removeAttribute(i){super.removeAttribute(i),dt(i)&&(super.removeAttribute(ut(i)),this.requestUpdate())}}return t=J,sr(e),e}function sr(r){for(const t of me){const e=fe(t),o=ut(e),i=mt(e);r.createProperty(t,{attribute:e,noAccessor:!0}),r.createProperty(Symbol(o),{attribute:o,noAccessor:!0}),Object.defineProperty(r.prototype,t,{configurable:!0,enumerable:!0,get(){return this.dataset[i]??null},set(s){const a=this.dataset[i]??null;s!==a&&(s===null?delete this.dataset[i]:this.dataset[i]=s,this.requestUpdate(t,a))}})}}function ut(r){return`data-${r}`}function mt(r){return r.replace(/-\w/,t=>t[1].toUpperCase())}/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const ar=Pt(v);class X extends ar{constructor(){super(...arguments),this.value=0,this.max=1,this.indeterminate=!1,this.fourColor=!1}render(){const{ariaLabel:t}=this;return p`
      <div
        class="progress ${It(this.getRenderClasses())}"
        role="progressbar"
        aria-label="${t||d}"
        aria-valuemin="0"
        aria-valuemax=${this.max}
        aria-valuenow=${this.indeterminate?d:this.value}
        >${this.renderIndicator()}</div
      >
    `}getRenderClasses(){return{indeterminate:this.indeterminate,"four-color":this.fourColor}}}h([u({type:Number})],X.prototype,"value",void 0);h([u({type:Number})],X.prototype,"max",void 0);h([u({type:Boolean})],X.prototype,"indeterminate",void 0);h([u({type:Boolean,attribute:"four-color"})],X.prototype,"fourColor",void 0);/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class be extends X{constructor(){super(...arguments),this.buffer=0}renderIndicator(){const t={transform:`scaleX(${(this.indeterminate?1:this.value/this.max)*100}%)`},e=this.buffer??0,o=e>0,s={transform:`scaleX(${(this.indeterminate||!o?1:e/this.max)*100}%)`},a=this.indeterminate||!o||e>=this.max||this.value>=this.max;return p`
      <div class="dots" ?hidden=${a}></div>
      <div class="inactive-track" style=${Yt(s)}></div>
      <div class="bar primary-bar" style=${Yt(t)}>
        <div class="bar-inner"></div>
      </div>
      <div class="bar secondary-bar">
        <div class="bar-inner"></div>
      </div>
    `}}h([u({type:Number})],be.prototype,"buffer",void 0);/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const ve=g`:host{--_active-indicator-color: var(--md-linear-progress-active-indicator-color, var(--md-sys-color-primary, #6750a4));--_active-indicator-height: var(--md-linear-progress-active-indicator-height, 4px);--_four-color-active-indicator-four-color: var(--md-linear-progress-four-color-active-indicator-four-color, var(--md-sys-color-tertiary-container, #ffd8e4));--_four-color-active-indicator-one-color: var(--md-linear-progress-four-color-active-indicator-one-color, var(--md-sys-color-primary, #6750a4));--_four-color-active-indicator-three-color: var(--md-linear-progress-four-color-active-indicator-three-color, var(--md-sys-color-tertiary, #7d5260));--_four-color-active-indicator-two-color: var(--md-linear-progress-four-color-active-indicator-two-color, var(--md-sys-color-primary-container, #eaddff));--_track-color: var(--md-linear-progress-track-color, var(--md-sys-color-surface-container-highest, #e6e0e9));--_track-height: var(--md-linear-progress-track-height, 4px);--_track-shape: var(--md-linear-progress-track-shape, var(--md-sys-shape-corner-none, 0px));border-radius:var(--_track-shape);display:flex;position:relative;min-width:80px;height:var(--_track-height);content-visibility:auto;contain:strict}.progress,.dots,.inactive-track,.bar,.bar-inner{position:absolute}.progress{direction:ltr;inset:0;border-radius:inherit;overflow:hidden;display:flex;align-items:center}.bar{animation:none;width:100%;height:var(--_active-indicator-height);transform-origin:left center;transition:transform 250ms cubic-bezier(0.4, 0, 0.6, 1)}.secondary-bar{display:none}.bar-inner{inset:0;animation:none;background:var(--_active-indicator-color)}.inactive-track{background:var(--_track-color);inset:0;transition:transform 250ms cubic-bezier(0.4, 0, 0.6, 1);transform-origin:left center}.dots{inset:0;animation:linear infinite 250ms;animation-name:buffering;background-color:var(--_track-color);background-repeat:repeat-x;-webkit-mask-image:url("data:image/svg+xml,%3Csvg version='1.1' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 5 2' preserveAspectRatio='xMinYMin slice'%3E%3Ccircle cx='1' cy='1' r='1'/%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg version='1.1' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 5 2' preserveAspectRatio='xMinYMin slice'%3E%3Ccircle cx='1' cy='1' r='1'/%3E%3C/svg%3E");z-index:-1}.dots[hidden]{display:none}.indeterminate .bar{transition:none}.indeterminate .primary-bar{inset-inline-start:-145.167%}.indeterminate .secondary-bar{inset-inline-start:-54.8889%;display:block}.indeterminate .primary-bar{animation:linear infinite 2s;animation-name:primary-indeterminate-translate}.indeterminate .primary-bar>.bar-inner{animation:linear infinite 2s primary-indeterminate-scale}.indeterminate.four-color .primary-bar>.bar-inner{animation-name:primary-indeterminate-scale,four-color;animation-duration:2s,4s}.indeterminate .secondary-bar{animation:linear infinite 2s;animation-name:secondary-indeterminate-translate}.indeterminate .secondary-bar>.bar-inner{animation:linear infinite 2s secondary-indeterminate-scale}.indeterminate.four-color .secondary-bar>.bar-inner{animation-name:secondary-indeterminate-scale,four-color;animation-duration:2s,4s}:host(:dir(rtl)){transform:scale(-1)}@keyframes primary-indeterminate-scale{0%{transform:scaleX(0.08)}36.65%{animation-timing-function:cubic-bezier(0.334731, 0.12482, 0.785844, 1);transform:scaleX(0.08)}69.15%{animation-timing-function:cubic-bezier(0.06, 0.11, 0.6, 1);transform:scaleX(0.661479)}100%{transform:scaleX(0.08)}}@keyframes secondary-indeterminate-scale{0%{animation-timing-function:cubic-bezier(0.205028, 0.057051, 0.57661, 0.453971);transform:scaleX(0.08)}19.15%{animation-timing-function:cubic-bezier(0.152313, 0.196432, 0.648374, 1.00432);transform:scaleX(0.457104)}44.15%{animation-timing-function:cubic-bezier(0.257759, -0.003163, 0.211762, 1.38179);transform:scaleX(0.72796)}100%{transform:scaleX(0.08)}}@keyframes buffering{0%{transform:translateX(calc(var(--_track-height) / 2 * 5))}}@keyframes primary-indeterminate-translate{0%{transform:translateX(0px)}20%{animation-timing-function:cubic-bezier(0.5, 0, 0.701732, 0.495819);transform:translateX(0px)}59.15%{animation-timing-function:cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);transform:translateX(83.6714%)}100%{transform:translateX(200.611%)}}@keyframes secondary-indeterminate-translate{0%{animation-timing-function:cubic-bezier(0.15, 0, 0.515058, 0.409685);transform:translateX(0px)}25%{animation-timing-function:cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);transform:translateX(37.6519%)}48.35%{animation-timing-function:cubic-bezier(0.4, 0.627035, 0.6, 0.902026);transform:translateX(84.3862%)}100%{transform:translateX(160.278%)}}@keyframes four-color{0%{background:var(--_four-color-active-indicator-one-color)}15%{background:var(--_four-color-active-indicator-one-color)}25%{background:var(--_four-color-active-indicator-two-color)}40%{background:var(--_four-color-active-indicator-two-color)}50%{background:var(--_four-color-active-indicator-three-color)}65%{background:var(--_four-color-active-indicator-three-color)}75%{background:var(--_four-color-active-indicator-four-color)}90%{background:var(--_four-color-active-indicator-four-color)}100%{background:var(--_four-color-active-indicator-one-color)}}@media(forced-colors: active){:host{outline:1px solid CanvasText}.bar-inner,.dots{background-color:CanvasText}}
`;ve.styleSheet;/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let ft=class extends be{};ft.styles=[ve];ft=h([y("md-linear-progress")],ft);/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const ge=Symbol("attachableController");let tt;tt=new MutationObserver(r=>{var t;for(const e of r)(t=e.target[ge])==null||t.hostConnected()});class ye{get htmlFor(){return this.host.getAttribute("for")}set htmlFor(t){t===null?this.host.removeAttribute("for"):this.host.setAttribute("for",t)}get control(){return this.host.hasAttribute("for")?!this.htmlFor||!this.host.isConnected?null:this.host.getRootNode().querySelector(`#${this.htmlFor}`):this.currentControl||this.host.parentElement}set control(t){t?this.attach(t):this.detach()}constructor(t,e){this.host=t,this.onControlChange=e,this.currentControl=null,t.addController(this),t[ge]=this,tt==null||tt.observe(t,{attributeFilter:["for"]})}attach(t){t!==this.currentControl&&(this.setCurrentControl(t),this.host.removeAttribute("for"))}detach(){this.setCurrentControl(null),this.host.setAttribute("for","")}hostConnected(){this.setCurrentControl(this.control)}hostDisconnected(){this.setCurrentControl(null)}setCurrentControl(t){this.onControlChange(this.currentControl,t),this.currentControl=t}}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const nr=["focusin","focusout","pointerdown"];class Tt extends v{constructor(){super(...arguments),this.visible=!1,this.inward=!1,this.attachableController=new ye(this,this.onControlChange.bind(this))}get htmlFor(){return this.attachableController.htmlFor}set htmlFor(t){this.attachableController.htmlFor=t}get control(){return this.attachableController.control}set control(t){this.attachableController.control=t}attach(t){this.attachableController.attach(t)}detach(){this.attachableController.detach()}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-hidden","true")}handleEvent(t){var e;if(!t[qt]){switch(t.type){default:return;case"focusin":this.visible=((e=this.control)==null?void 0:e.matches(":focus-visible"))??!1;break;case"focusout":case"pointerdown":this.visible=!1;break}t[qt]=!0}}onControlChange(t,e){for(const o of nr)t==null||t.removeEventListener(o,this),e==null||e.addEventListener(o,this)}update(t){t.has("visible")&&this.dispatchEvent(new Event("visibility-changed")),super.update(t)}}h([u({type:Boolean,reflect:!0})],Tt.prototype,"visible",void 0);h([u({type:Boolean,reflect:!0})],Tt.prototype,"inward",void 0);const qt=Symbol("handledByFocusRing");/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const _e=g`:host{animation-delay:0s,calc(var(--md-focus-ring-duration, 600ms)*.25);animation-duration:calc(var(--md-focus-ring-duration, 600ms)*.25),calc(var(--md-focus-ring-duration, 600ms)*.75);animation-timing-function:cubic-bezier(0.2, 0, 0, 1);box-sizing:border-box;color:var(--md-focus-ring-color, var(--md-sys-color-secondary, #625b71));display:none;pointer-events:none;position:absolute}:host([visible]){display:flex}:host(:not([inward])){animation-name:outward-grow,outward-shrink;border-end-end-radius:calc(var(--md-focus-ring-shape-end-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));border-end-start-radius:calc(var(--md-focus-ring-shape-end-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));border-start-end-radius:calc(var(--md-focus-ring-shape-start-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));border-start-start-radius:calc(var(--md-focus-ring-shape-start-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));inset:calc(-1*var(--md-focus-ring-outward-offset, 2px));outline:var(--md-focus-ring-width, 3px) solid currentColor}:host([inward]){animation-name:inward-grow,inward-shrink;border-end-end-radius:calc(var(--md-focus-ring-shape-end-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border-end-start-radius:calc(var(--md-focus-ring-shape-end-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border-start-end-radius:calc(var(--md-focus-ring-shape-start-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border-start-start-radius:calc(var(--md-focus-ring-shape-start-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border:var(--md-focus-ring-width, 3px) solid currentColor;inset:var(--md-focus-ring-inward-offset, 0px)}@keyframes outward-grow{from{outline-width:0}to{outline-width:var(--md-focus-ring-active-width, 8px)}}@keyframes outward-shrink{from{outline-width:var(--md-focus-ring-active-width, 8px)}}@keyframes inward-grow{from{border-width:0}to{border-width:var(--md-focus-ring-active-width, 8px)}}@keyframes inward-shrink{from{border-width:var(--md-focus-ring-active-width, 8px)}}@media(prefers-reduced-motion){:host{animation:none}}
`;_e.styleSheet;/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let bt=class extends Tt{};bt.styles=[_e];bt=h([y("md-focus-ring")],bt);/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const lr={STANDARD:"cubic-bezier(0.2, 0, 0, 1)"};/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const dr=450,Xt=225,cr=.2,hr=10,pr=75,ur=.35,mr="::after",fr="forwards";var b;(function(r){r[r.INACTIVE=0]="INACTIVE",r[r.TOUCH_DELAY=1]="TOUCH_DELAY",r[r.HOLDING=2]="HOLDING",r[r.WAITING_FOR_CLICK=3]="WAITING_FOR_CLICK"})(b||(b={}));const br=["click","contextmenu","pointercancel","pointerdown","pointerenter","pointerleave","pointerup"],vr=150,ct=window.matchMedia("(forced-colors: active)");class G extends v{constructor(){super(...arguments),this.disabled=!1,this.hovered=!1,this.pressed=!1,this.rippleSize="",this.rippleScale="",this.initialSize=0,this.state=b.INACTIVE,this.attachableController=new ye(this,this.onControlChange.bind(this))}get htmlFor(){return this.attachableController.htmlFor}set htmlFor(t){this.attachableController.htmlFor=t}get control(){return this.attachableController.control}set control(t){this.attachableController.control=t}attach(t){this.attachableController.attach(t)}detach(){this.attachableController.detach()}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-hidden","true")}render(){const t={hovered:this.hovered,pressed:this.pressed};return p`<div class="surface ${It(t)}"></div>`}update(t){t.has("disabled")&&this.disabled&&(this.hovered=!1,this.pressed=!1),super.update(t)}handlePointerenter(t){this.shouldReactToEvent(t)&&(this.hovered=!0)}handlePointerleave(t){this.shouldReactToEvent(t)&&(this.hovered=!1,this.state!==b.INACTIVE&&this.endPressAnimation())}handlePointerup(t){if(this.shouldReactToEvent(t)){if(this.state===b.HOLDING){this.state=b.WAITING_FOR_CLICK;return}if(this.state===b.TOUCH_DELAY){this.state=b.WAITING_FOR_CLICK,this.startPressAnimation(this.rippleStartEvent);return}}}async handlePointerdown(t){if(this.shouldReactToEvent(t)){if(this.rippleStartEvent=t,!this.isTouch(t)){this.state=b.WAITING_FOR_CLICK,this.startPressAnimation(t);return}this.state=b.TOUCH_DELAY,await new Promise(e=>{setTimeout(e,vr)}),this.state===b.TOUCH_DELAY&&(this.state=b.HOLDING,this.startPressAnimation(t))}}handleClick(){if(!this.disabled){if(this.state===b.WAITING_FOR_CLICK){this.endPressAnimation();return}this.state===b.INACTIVE&&(this.startPressAnimation(),this.endPressAnimation())}}handlePointercancel(t){this.shouldReactToEvent(t)&&this.endPressAnimation()}handleContextmenu(){this.disabled||this.endPressAnimation()}determineRippleSize(){const{height:t,width:e}=this.getBoundingClientRect(),o=Math.max(t,e),i=Math.max(ur*o,pr),s=this.currentCSSZoom??1,a=Math.floor(o*cr/s),l=Math.sqrt(e**2+t**2)+hr;this.initialSize=a;const c=(l+i)/a;this.rippleScale=`${c/s}`,this.rippleSize=`${a}px`}getNormalizedPointerEventCoords(t){const{scrollX:e,scrollY:o}=window,{left:i,top:s}=this.getBoundingClientRect(),a=e+i,n=o+s,{pageX:l,pageY:c}=t,f=this.currentCSSZoom??1;return{x:(l-a)/f,y:(c-n)/f}}getTranslationCoordinates(t){const{height:e,width:o}=this.getBoundingClientRect(),i=this.currentCSSZoom??1,s={x:(o/i-this.initialSize)/2,y:(e/i-this.initialSize)/2};let a;return t instanceof PointerEvent?a=this.getNormalizedPointerEventCoords(t):a={x:o/i/2,y:e/i/2},a={x:a.x-this.initialSize/2,y:a.y-this.initialSize/2},{startPoint:a,endPoint:s}}startPressAnimation(t){var a;if(!this.mdRoot)return;this.pressed=!0,(a=this.growAnimation)==null||a.cancel(),this.determineRippleSize();const{startPoint:e,endPoint:o}=this.getTranslationCoordinates(t),i=`${e.x}px, ${e.y}px`,s=`${o.x}px, ${o.y}px`;this.growAnimation=this.mdRoot.animate({top:[0,0],left:[0,0],height:[this.rippleSize,this.rippleSize],width:[this.rippleSize,this.rippleSize],transform:[`translate(${i}) scale(1)`,`translate(${s}) scale(${this.rippleScale})`]},{pseudoElement:mr,duration:dr,easing:lr.STANDARD,fill:fr})}async endPressAnimation(){this.rippleStartEvent=void 0,this.state=b.INACTIVE;const t=this.growAnimation;let e=1/0;if(typeof(t==null?void 0:t.currentTime)=="number"?e=t.currentTime:t!=null&&t.currentTime&&(e=t.currentTime.to("ms").value),e>=Xt){this.pressed=!1;return}await new Promise(o=>{setTimeout(o,Xt-e)}),this.growAnimation===t&&(this.pressed=!1)}shouldReactToEvent(t){if(this.disabled||!t.isPrimary||this.rippleStartEvent&&this.rippleStartEvent.pointerId!==t.pointerId)return!1;if(t.type==="pointerenter"||t.type==="pointerleave")return!this.isTouch(t);const e=t.buttons===1;return this.isTouch(t)||e}isTouch({pointerType:t}){return t==="touch"}async handleEvent(t){if(!(ct!=null&&ct.matches))switch(t.type){case"click":this.handleClick();break;case"contextmenu":this.handleContextmenu();break;case"pointercancel":this.handlePointercancel(t);break;case"pointerdown":await this.handlePointerdown(t);break;case"pointerenter":this.handlePointerenter(t);break;case"pointerleave":this.handlePointerleave(t);break;case"pointerup":this.handlePointerup(t);break}}onControlChange(t,e){for(const o of br)t==null||t.removeEventListener(o,this),e==null||e.addEventListener(o,this)}}h([u({type:Boolean,reflect:!0})],G.prototype,"disabled",void 0);h([$()],G.prototype,"hovered",void 0);h([$()],G.prototype,"pressed",void 0);h([se(".surface")],G.prototype,"mdRoot",void 0);/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const xe=g`:host{display:flex;margin:auto;pointer-events:none}:host([disabled]){display:none}@media(forced-colors: active){:host{display:none}}:host,.surface{border-radius:inherit;position:absolute;inset:0;overflow:hidden}.surface{-webkit-tap-highlight-color:rgba(0,0,0,0)}.surface::before,.surface::after{content:"";opacity:0;position:absolute}.surface::before{background-color:var(--md-ripple-hover-color, var(--md-sys-color-on-surface, #1d1b20));inset:0;transition:opacity 15ms linear,background-color 15ms linear}.surface::after{background:radial-gradient(closest-side, var(--md-ripple-pressed-color, var(--md-sys-color-on-surface, #1d1b20)) max(100% - 70px, 65%), transparent 100%);transform-origin:center center;transition:opacity 375ms linear}.hovered::before{background-color:var(--md-ripple-hover-color, var(--md-sys-color-on-surface, #1d1b20));opacity:var(--md-ripple-hover-opacity, 0.08)}.pressed::after{opacity:var(--md-ripple-pressed-opacity, 0.12);transition-duration:105ms}
`;xe.styleSheet;/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let vt=class extends G{};vt.styles=[xe];vt=h([y("md-ripple")],vt);/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */function gr(r){const t=new MouseEvent("click",{bubbles:!0});return r.dispatchEvent(t),t}function yr(r){return r.currentTarget!==r.target||r.composedPath()[0]!==r.target||r.target.disabled?!1:!_r(r)}function _r(r){const t=gt;return t&&(r.preventDefault(),r.stopImmediatePropagation()),xr(),t}let gt=!1;async function xr(){gt=!0,await null,gt=!1}/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const j=Symbol("internals"),ht=Symbol("privateInternals");function $e(r){class t extends r{get[j](){return this[ht]||(this[ht]=this.attachInternals()),this[ht]}}return t}/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const pt=Symbol("getFormValue"),Gt=Symbol("getFormState");function we(r){class t extends r{get form(){return this[j].form}get labels(){return this[j].labels}get name(){return this.getAttribute("name")??""}set name(o){this.setAttribute("name",o)}get disabled(){return this.hasAttribute("disabled")}set disabled(o){this.toggleAttribute("disabled",!!o)}attributeChangedCallback(o,i,s){if(o==="name"||o==="disabled"){const a=o==="disabled"?i!==null:i;this.requestUpdate(o,a);return}super.attributeChangedCallback(o,i,s)}requestUpdate(o,i,s){super.requestUpdate(o,i,s),this[j].setFormValue(this[pt](),this[Gt]())}[pt](){return this.getAttribute("value")}[Gt](){return this[pt]()}formDisabledCallback(o){this.disabled=o}}return t.formAssociated=!0,h([u({noAccessor:!0})],t.prototype,"name",null),h([u({type:Boolean,noAccessor:!0})],t.prototype,"disabled",null),t}/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Ae=Symbol("dispatchHooks");function Ee(r,t){const e=r[Ae];if(!e)throw new Error(`'${r.type}' event needs setupDispatchHooks().`);e.addEventListener("after",t,{once:!0})}const Zt=new WeakMap;function Se(r,...t){let e=Zt.get(r);e||(e=new Set,Zt.set(r,e));for(const o of t)e.has(o)||(r.addEventListener(o,i=>{const s=new EventTarget;i[Ae]=s;const a=new AbortController,n=()=>{a.abort(),s.dispatchEvent(new Event("after"))},l=m=>function(){m.call(this),n()};i.stopPropagation=l(i.stopPropagation),i.stopImmediatePropagation=l(i.stopImmediatePropagation);const c=i.composedPath();let f;i.composed&&i.bubbles?f=c[c.length-1]:i.bubbles?f=c[0].getRootNode():f=c[0],f.addEventListener(o,()=>{n()},{once:!0,signal:a.signal})},{capture:!0}),e.add(o))}/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */function Ce(r){class t extends r{get name(){return this.getAttribute("name")??""}set name(o){this.setAttribute("name",o)}constructor(...o){super(...o),this.type="submit",this.value="",Se(this,"click"),this.addEventListener("click",async i=>{const s=this.type==="reset",a=this.type==="submit",n=this[j],{form:l}=n;!l||!(a||s)||Ee(i,()=>{if(!i.defaultPrevented){if(s){l.reset();return}l.addEventListener("submit",c=>{Object.defineProperty(c,"submitter",{configurable:!0,enumerable:!0,get:()=>this})},{capture:!0,once:!0}),n.setFormValue(this.value),l.requestSubmit()}})})}}return h([u()],t.prototype,"type",void 0),h([u({reflect:!0})],t.prototype,"value",void 0),t}/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const $r=Pt(Ce(we($e(v))));class w extends $r{constructor(){super(),this.softDisabled=!1,this.href="",this.download="",this.target="",this.trailingIcon=!1,this.hasIcon=!1,this.addEventListener("click",this.handleClick.bind(this))}focus(){var t;(t=this.buttonElement)==null||t.focus()}blur(){var t;(t=this.buttonElement)==null||t.blur()}render(){var i;const t=this.disabled||this.softDisabled,e=this.href?this.renderLink():this.renderButton(),o=this.href?"link":"button";return p`
      ${(i=this.renderElevationOrOutline)==null?void 0:i.call(this)}
      <div class="background"></div>
      <md-focus-ring part="focus-ring" for=${o}></md-focus-ring>
      <md-ripple
        part="ripple"
        for=${o}
        ?disabled="${t}"></md-ripple>
      ${e}
    `}renderButton(){const{ariaLabel:t,ariaHasPopup:e,ariaExpanded:o}=this;return p`<button
      id="button"
      class="button"
      ?disabled=${this.disabled}
      aria-disabled=${this.softDisabled||d}
      aria-label="${t||d}"
      aria-haspopup="${e||d}"
      aria-expanded="${o||d}">
      ${this.renderContent()}
    </button>`}renderLink(){const{ariaLabel:t,ariaHasPopup:e,ariaExpanded:o}=this;return p`<a
      id="link"
      class="button"
      aria-label="${t||d}"
      aria-haspopup="${e||d}"
      aria-expanded="${o||d}"
      aria-disabled=${this.disabled||this.softDisabled||d}
      tabindex="${this.disabled&&!this.softDisabled?-1:d}"
      href=${this.href}
      download=${this.download||d}
      target=${this.target||d}
      >${this.renderContent()}
    </a>`}renderContent(){const t=p`<slot
      name="icon"
      @slotchange="${this.handleSlotChange}"></slot>`;return p`
      <span class="touch"></span>
      ${this.trailingIcon?d:t}
      <span class="label"><slot></slot></span>
      ${this.trailingIcon?t:d}
    `}handleClick(t){if(this.softDisabled||this.disabled&&this.href){t.stopImmediatePropagation(),t.preventDefault();return}!yr(t)||!this.buttonElement||(this.focus(),gr(this.buttonElement))}handleSlotChange(){this.hasIcon=this.assignedIcons.length>0}}w.shadowRootOptions={mode:"open",delegatesFocus:!0};h([u({type:Boolean,attribute:"soft-disabled",reflect:!0})],w.prototype,"softDisabled",void 0);h([u()],w.prototype,"href",void 0);h([u()],w.prototype,"download",void 0);h([u()],w.prototype,"target",void 0);h([u({type:Boolean,attribute:"trailing-icon",reflect:!0})],w.prototype,"trailingIcon",void 0);h([u({type:Boolean,attribute:"has-icon",reflect:!0})],w.prototype,"hasIcon",void 0);h([se(".button")],w.prototype,"buttonElement",void 0);h([Ke({slot:"icon",flatten:!0})],w.prototype,"assignedIcons",void 0);/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class wr extends w{renderElevationOrOutline(){return p`<div class="outline"></div>`}}/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const ke=g`:host{--_container-height: var(--md-outlined-button-container-height, 40px);--_disabled-label-text-color: var(--md-outlined-button-disabled-label-text-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-label-text-opacity: var(--md-outlined-button-disabled-label-text-opacity, 0.38);--_disabled-outline-color: var(--md-outlined-button-disabled-outline-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-outline-opacity: var(--md-outlined-button-disabled-outline-opacity, 0.12);--_focus-label-text-color: var(--md-outlined-button-focus-label-text-color, var(--md-sys-color-primary, #6750a4));--_hover-label-text-color: var(--md-outlined-button-hover-label-text-color, var(--md-sys-color-primary, #6750a4));--_hover-state-layer-color: var(--md-outlined-button-hover-state-layer-color, var(--md-sys-color-primary, #6750a4));--_hover-state-layer-opacity: var(--md-outlined-button-hover-state-layer-opacity, 0.08);--_label-text-color: var(--md-outlined-button-label-text-color, var(--md-sys-color-primary, #6750a4));--_label-text-font: var(--md-outlined-button-label-text-font, var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto)));--_label-text-line-height: var(--md-outlined-button-label-text-line-height, var(--md-sys-typescale-label-large-line-height, 1.25rem));--_label-text-size: var(--md-outlined-button-label-text-size, var(--md-sys-typescale-label-large-size, 0.875rem));--_label-text-weight: var(--md-outlined-button-label-text-weight, var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500)));--_outline-color: var(--md-outlined-button-outline-color, var(--md-sys-color-outline, #79747e));--_outline-width: var(--md-outlined-button-outline-width, 1px);--_pressed-label-text-color: var(--md-outlined-button-pressed-label-text-color, var(--md-sys-color-primary, #6750a4));--_pressed-outline-color: var(--md-outlined-button-pressed-outline-color, var(--md-sys-color-outline, #79747e));--_pressed-state-layer-color: var(--md-outlined-button-pressed-state-layer-color, var(--md-sys-color-primary, #6750a4));--_pressed-state-layer-opacity: var(--md-outlined-button-pressed-state-layer-opacity, 0.12);--_disabled-icon-color: var(--md-outlined-button-disabled-icon-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-icon-opacity: var(--md-outlined-button-disabled-icon-opacity, 0.38);--_focus-icon-color: var(--md-outlined-button-focus-icon-color, var(--md-sys-color-primary, #6750a4));--_hover-icon-color: var(--md-outlined-button-hover-icon-color, var(--md-sys-color-primary, #6750a4));--_icon-color: var(--md-outlined-button-icon-color, var(--md-sys-color-primary, #6750a4));--_icon-size: var(--md-outlined-button-icon-size, 18px);--_pressed-icon-color: var(--md-outlined-button-pressed-icon-color, var(--md-sys-color-primary, #6750a4));--_container-shape-start-start: var(--md-outlined-button-container-shape-start-start, var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-start-end: var(--md-outlined-button-container-shape-start-end, var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-end: var(--md-outlined-button-container-shape-end-end, var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-start: var(--md-outlined-button-container-shape-end-start, var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_leading-space: var(--md-outlined-button-leading-space, 24px);--_trailing-space: var(--md-outlined-button-trailing-space, 24px);--_with-leading-icon-leading-space: var(--md-outlined-button-with-leading-icon-leading-space, 16px);--_with-leading-icon-trailing-space: var(--md-outlined-button-with-leading-icon-trailing-space, 24px);--_with-trailing-icon-leading-space: var(--md-outlined-button-with-trailing-icon-leading-space, 24px);--_with-trailing-icon-trailing-space: var(--md-outlined-button-with-trailing-icon-trailing-space, 16px);--_container-color: none;--_disabled-container-color: none;--_disabled-container-opacity: 0}.outline{inset:0;border-style:solid;position:absolute;box-sizing:border-box;border-color:var(--_outline-color);border-start-start-radius:var(--_container-shape-start-start);border-start-end-radius:var(--_container-shape-start-end);border-end-start-radius:var(--_container-shape-end-start);border-end-end-radius:var(--_container-shape-end-end)}:host(:active) .outline{border-color:var(--_pressed-outline-color)}:host(:is([disabled],[soft-disabled])) .outline{border-color:var(--_disabled-outline-color);opacity:var(--_disabled-outline-opacity)}@media(forced-colors: active){:host(:is([disabled],[soft-disabled])) .background{border-color:GrayText}:host(:is([disabled],[soft-disabled])) .outline{opacity:1}}.outline,md-ripple{border-width:var(--_outline-width)}md-ripple{inline-size:calc(100% - 2*var(--_outline-width));block-size:calc(100% - 2*var(--_outline-width));border-style:solid;border-color:rgba(0,0,0,0)}
`;ke.styleSheet;/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const zt=g`:host{border-start-start-radius:var(--_container-shape-start-start);border-start-end-radius:var(--_container-shape-start-end);border-end-start-radius:var(--_container-shape-end-start);border-end-end-radius:var(--_container-shape-end-end);box-sizing:border-box;cursor:pointer;display:inline-flex;gap:8px;min-height:var(--_container-height);outline:none;padding-block:calc((var(--_container-height) - max(var(--_label-text-line-height),var(--_icon-size)))/2);padding-inline-start:var(--_leading-space);padding-inline-end:var(--_trailing-space);place-content:center;place-items:center;position:relative;font-family:var(--_label-text-font);font-size:var(--_label-text-size);line-height:var(--_label-text-line-height);font-weight:var(--_label-text-weight);text-overflow:ellipsis;text-wrap:nowrap;user-select:none;-webkit-tap-highlight-color:rgba(0,0,0,0);vertical-align:top;--md-ripple-hover-color: var(--_hover-state-layer-color);--md-ripple-pressed-color: var(--_pressed-state-layer-color);--md-ripple-hover-opacity: var(--_hover-state-layer-opacity);--md-ripple-pressed-opacity: var(--_pressed-state-layer-opacity)}md-focus-ring{--md-focus-ring-shape-start-start: var(--_container-shape-start-start);--md-focus-ring-shape-start-end: var(--_container-shape-start-end);--md-focus-ring-shape-end-end: var(--_container-shape-end-end);--md-focus-ring-shape-end-start: var(--_container-shape-end-start)}:host(:is([disabled],[soft-disabled])){cursor:default;pointer-events:none}.button{border-radius:inherit;cursor:inherit;display:inline-flex;align-items:center;justify-content:center;border:none;outline:none;-webkit-appearance:none;vertical-align:middle;background:rgba(0,0,0,0);text-decoration:none;min-width:calc(64px - var(--_leading-space) - var(--_trailing-space));width:100%;z-index:0;height:100%;font:inherit;color:var(--_label-text-color);padding:0;gap:inherit;text-transform:inherit}.button::-moz-focus-inner{padding:0;border:0}:host(:hover) .button{color:var(--_hover-label-text-color)}:host(:focus-within) .button{color:var(--_focus-label-text-color)}:host(:active) .button{color:var(--_pressed-label-text-color)}.background{background:var(--_container-color);border-radius:inherit;inset:0;position:absolute}.label{overflow:hidden}:is(.button,.label,.label slot),.label ::slotted(*){text-overflow:inherit}:host(:is([disabled],[soft-disabled])) .label{color:var(--_disabled-label-text-color);opacity:var(--_disabled-label-text-opacity)}:host(:is([disabled],[soft-disabled])) .background{background:var(--_disabled-container-color);opacity:var(--_disabled-container-opacity)}@media(forced-colors: active){.background{border:1px solid CanvasText}:host(:is([disabled],[soft-disabled])){--_disabled-icon-color: GrayText;--_disabled-icon-opacity: 1;--_disabled-container-opacity: 1;--_disabled-label-text-color: GrayText;--_disabled-label-text-opacity: 1}}:host([has-icon]:not([trailing-icon])){padding-inline-start:var(--_with-leading-icon-leading-space);padding-inline-end:var(--_with-leading-icon-trailing-space)}:host([has-icon][trailing-icon]){padding-inline-start:var(--_with-trailing-icon-leading-space);padding-inline-end:var(--_with-trailing-icon-trailing-space)}::slotted([slot=icon]){display:inline-flex;position:relative;writing-mode:horizontal-tb;fill:currentColor;flex-shrink:0;color:var(--_icon-color);font-size:var(--_icon-size);inline-size:var(--_icon-size);block-size:var(--_icon-size)}:host(:hover) ::slotted([slot=icon]){color:var(--_hover-icon-color)}:host(:focus-within) ::slotted([slot=icon]){color:var(--_focus-icon-color)}:host(:active) ::slotted([slot=icon]){color:var(--_pressed-icon-color)}:host(:is([disabled],[soft-disabled])) ::slotted([slot=icon]){color:var(--_disabled-icon-color);opacity:var(--_disabled-icon-opacity)}.touch{position:absolute;top:50%;height:max(48px,100%);left:0;right:0;transform:translateY(-50%)}:host([touch-target=wrapper]){margin:max(0px,(48px - var(--_container-height))/2) 0}:host([touch-target=none]) .touch{display:none}
`;zt.styleSheet;/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let yt=class extends wr{};yt.styles=[zt,ke];yt=h([y("md-outlined-button")],yt);/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class Ar extends w{}/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Ie=g`:host{--_container-height: var(--md-text-button-container-height, 40px);--_disabled-label-text-color: var(--md-text-button-disabled-label-text-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-label-text-opacity: var(--md-text-button-disabled-label-text-opacity, 0.38);--_focus-label-text-color: var(--md-text-button-focus-label-text-color, var(--md-sys-color-primary, #6750a4));--_hover-label-text-color: var(--md-text-button-hover-label-text-color, var(--md-sys-color-primary, #6750a4));--_hover-state-layer-color: var(--md-text-button-hover-state-layer-color, var(--md-sys-color-primary, #6750a4));--_hover-state-layer-opacity: var(--md-text-button-hover-state-layer-opacity, 0.08);--_label-text-color: var(--md-text-button-label-text-color, var(--md-sys-color-primary, #6750a4));--_label-text-font: var(--md-text-button-label-text-font, var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto)));--_label-text-line-height: var(--md-text-button-label-text-line-height, var(--md-sys-typescale-label-large-line-height, 1.25rem));--_label-text-size: var(--md-text-button-label-text-size, var(--md-sys-typescale-label-large-size, 0.875rem));--_label-text-weight: var(--md-text-button-label-text-weight, var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500)));--_pressed-label-text-color: var(--md-text-button-pressed-label-text-color, var(--md-sys-color-primary, #6750a4));--_pressed-state-layer-color: var(--md-text-button-pressed-state-layer-color, var(--md-sys-color-primary, #6750a4));--_pressed-state-layer-opacity: var(--md-text-button-pressed-state-layer-opacity, 0.12);--_disabled-icon-color: var(--md-text-button-disabled-icon-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-icon-opacity: var(--md-text-button-disabled-icon-opacity, 0.38);--_focus-icon-color: var(--md-text-button-focus-icon-color, var(--md-sys-color-primary, #6750a4));--_hover-icon-color: var(--md-text-button-hover-icon-color, var(--md-sys-color-primary, #6750a4));--_icon-color: var(--md-text-button-icon-color, var(--md-sys-color-primary, #6750a4));--_icon-size: var(--md-text-button-icon-size, 18px);--_pressed-icon-color: var(--md-text-button-pressed-icon-color, var(--md-sys-color-primary, #6750a4));--_container-shape-start-start: var(--md-text-button-container-shape-start-start, var(--md-text-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-start-end: var(--md-text-button-container-shape-start-end, var(--md-text-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-end: var(--md-text-button-container-shape-end-end, var(--md-text-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-start: var(--md-text-button-container-shape-end-start, var(--md-text-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_leading-space: var(--md-text-button-leading-space, 12px);--_trailing-space: var(--md-text-button-trailing-space, 12px);--_with-leading-icon-leading-space: var(--md-text-button-with-leading-icon-leading-space, 12px);--_with-leading-icon-trailing-space: var(--md-text-button-with-leading-icon-trailing-space, 16px);--_with-trailing-icon-leading-space: var(--md-text-button-with-trailing-icon-leading-space, 16px);--_with-trailing-icon-trailing-space: var(--md-text-button-with-trailing-icon-trailing-space, 12px);--_container-color: none;--_disabled-container-color: none;--_disabled-container-opacity: 0}
`;Ie.styleSheet;/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let _t=class extends Ar{};_t.styles=[zt,Ie];_t=h([y("md-text-button")],_t);/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class Er extends v{connectedCallback(){super.connectedCallback(),this.setAttribute("aria-hidden","true")}render(){return p`<span class="shadow"></span>`}}/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Pe=g`:host,.shadow,.shadow::before,.shadow::after{border-radius:inherit;inset:0;position:absolute;transition-duration:inherit;transition-property:inherit;transition-timing-function:inherit}:host{display:flex;pointer-events:none;transition-property:box-shadow,opacity}.shadow::before,.shadow::after{content:"";transition-property:box-shadow,opacity;--_level: var(--md-elevation-level, 0);--_shadow-color: var(--md-elevation-shadow-color, var(--md-sys-color-shadow, #000))}.shadow::before{box-shadow:0px calc(1px*(clamp(0,var(--_level),1) + clamp(0,var(--_level) - 3,1) + 2*clamp(0,var(--_level) - 4,1))) calc(1px*(2*clamp(0,var(--_level),1) + clamp(0,var(--_level) - 2,1) + clamp(0,var(--_level) - 4,1))) 0px var(--_shadow-color);opacity:.3}.shadow::after{box-shadow:0px calc(1px*(clamp(0,var(--_level),1) + clamp(0,var(--_level) - 1,1) + 2*clamp(0,var(--_level) - 2,3))) calc(1px*(3*clamp(0,var(--_level),2) + 2*clamp(0,var(--_level) - 2,3))) calc(1px*(clamp(0,var(--_level),4) + 2*clamp(0,var(--_level) - 4,1))) var(--_shadow-color);opacity:.15}
`;Pe.styleSheet;/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let xt=class extends Er{};xt.styles=[Pe];xt=h([y("md-elevation")],xt);/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class Sr extends v{render(){return p`<slot></slot>`}connectedCallback(){if(super.connectedCallback(),this.getAttribute("aria-hidden")==="false"){this.removeAttribute("aria-hidden");return}this.setAttribute("aria-hidden","true")}}/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Te=g`:host{font-size:var(--md-icon-size, 24px);width:var(--md-icon-size, 24px);height:var(--md-icon-size, 24px);color:inherit;font-variation-settings:inherit;font-weight:400;font-family:var(--md-icon-font, Material Symbols Outlined);display:inline-flex;font-style:normal;place-items:center;place-content:center;line-height:1;overflow:hidden;letter-spacing:normal;text-transform:none;user-select:none;white-space:nowrap;word-wrap:normal;flex-shrink:0;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;-moz-osx-font-smoothing:grayscale}::slotted(svg){fill:currentColor}::slotted(*){height:100%;width:100%}
`;Te.styleSheet;/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let $t=class extends Sr{};$t.styles=[Te];$t=h([y("md-icon")],$t);/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ze=Symbol.for(""),Cr=r=>{if((r==null?void 0:r.r)===ze)return r==null?void 0:r._$litStatic$},Jt=(r,...t)=>({_$litStatic$:t.reduce((e,o,i)=>e+(s=>{if(s._$litStatic$!==void 0)return s._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${s}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(o)+r[i+1],r[0]),r:ze}),Qt=new Map,kr=r=>(t,...e)=>{const o=e.length;let i,s;const a=[],n=[];let l,c=0,f=!1;for(;c<o;){for(l=t[c];c<o&&(s=e[c],(i=Cr(s))!==void 0);)l+=i+t[++c],f=!0;c!==o&&n.push(s),a.push(l),c++}if(c===o&&a.push(t[o]),f){const m=a.join("$$lit$$");(t=Qt.get(m))===void 0&&(a.raw=a,Qt.set(m,t=a)),e=n}return r(t,...e)},Ir=kr(p);/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */function te(r,t=!0){return t&&getComputedStyle(r).getPropertyValue("direction").trim()==="rtl"}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Pr=Pt(Ce(we($e(v))));class A extends Pr{constructor(){super(),this.softDisabled=!1,this.flipIconInRtl=!1,this.href="",this.download="",this.target="",this.ariaLabelSelected="",this.toggle=!1,this.selected=!1,this.flipIcon=te(this,this.flipIconInRtl),Se(this,"click"),this.addEventListener("click",t=>{if(this.softDisabled||this.disabled&&this.href){t.stopImmediatePropagation(),t.preventDefault();return}const e=this.selected;Ee(t,()=>{!this.toggle||this.disabled||t.defaultPrevented||(this.selected=!e,this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0})))})})}willUpdate(){this.href&&(this.disabled=!1,this.softDisabled=!1)}render(){const t=this.href?Jt`div`:Jt`button`,{ariaLabel:e,ariaHasPopup:o,ariaExpanded:i}=this,s=e&&this.ariaLabelSelected,a=this.toggle?this.selected:d;let n=d;return this.href||(n=s&&this.selected?this.ariaLabelSelected:e),Ir`<${t}
        class="icon-button ${It(this.getRenderClasses())}"
        id="button"
        aria-label="${n||d}"
        aria-haspopup="${!this.href&&o||d}"
        aria-expanded="${!this.href&&i||d}"
        aria-pressed="${a}"
        aria-disabled=${!this.href&&this.softDisabled||d}
        ?disabled="${!this.href&&this.disabled}">
        ${this.renderFocusRing()}
        ${this.renderRipple()}
        ${this.selected?d:this.renderIcon()}
        ${this.selected?this.renderSelectedIcon():d}
        ${this.href?this.renderLink():this.renderTouchTarget()}
  </${t}>`}renderLink(){const{ariaLabel:t}=this;return p`
      <a
        class="link"
        id="link"
        href="${this.href}"
        download="${this.download||d}"
        target="${this.target||d}"
        aria-label="${t||d}">
        ${this.renderTouchTarget()}
      </a>
    `}getRenderClasses(){return{"flip-icon":this.flipIcon,selected:this.toggle&&this.selected}}renderIcon(){return p`<span class="icon"><slot></slot></span>`}renderSelectedIcon(){return p`<span class="icon icon--selected"
      ><slot name="selected"><slot></slot></slot
    ></span>`}renderTouchTarget(){return p`<span class="touch"></span>`}renderFocusRing(){return p`<md-focus-ring
      part="focus-ring"
      for=${this.href?"link":"button"}></md-focus-ring>`}renderRipple(){const t=!this.href&&(this.disabled||this.softDisabled);return p`<md-ripple
      for=${this.href?"link":d}
      ?disabled="${t}"></md-ripple>`}connectedCallback(){this.flipIcon=te(this,this.flipIconInRtl),super.connectedCallback()}}A.shadowRootOptions={mode:"open",delegatesFocus:!0};h([u({type:Boolean,attribute:"soft-disabled",reflect:!0})],A.prototype,"softDisabled",void 0);h([u({type:Boolean,attribute:"flip-icon-in-rtl"})],A.prototype,"flipIconInRtl",void 0);h([u()],A.prototype,"href",void 0);h([u()],A.prototype,"download",void 0);h([u()],A.prototype,"target",void 0);h([u({attribute:"aria-label-selected"})],A.prototype,"ariaLabelSelected",void 0);h([u({type:Boolean})],A.prototype,"toggle",void 0);h([u({type:Boolean,reflect:!0})],A.prototype,"selected",void 0);h([$()],A.prototype,"flipIcon",void 0);/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Me=g`:host{display:inline-flex;outline:none;-webkit-tap-highlight-color:rgba(0,0,0,0);height:var(--_container-height);width:var(--_container-width);justify-content:center}:host([touch-target=wrapper]){margin:max(0px,(48px - var(--_container-height))/2) max(0px,(48px - var(--_container-width))/2)}md-focus-ring{--md-focus-ring-shape-start-start: var(--_container-shape-start-start);--md-focus-ring-shape-start-end: var(--_container-shape-start-end);--md-focus-ring-shape-end-end: var(--_container-shape-end-end);--md-focus-ring-shape-end-start: var(--_container-shape-end-start)}:host(:is([disabled],[soft-disabled])){pointer-events:none}.icon-button{place-items:center;background:none;border:none;box-sizing:border-box;cursor:pointer;display:flex;place-content:center;outline:none;padding:0;position:relative;text-decoration:none;user-select:none;z-index:0;flex:1;border-start-start-radius:var(--_container-shape-start-start);border-start-end-radius:var(--_container-shape-start-end);border-end-start-radius:var(--_container-shape-end-start);border-end-end-radius:var(--_container-shape-end-end)}.icon ::slotted(*){font-size:var(--_icon-size);height:var(--_icon-size);width:var(--_icon-size);font-weight:inherit}md-ripple{z-index:-1;border-start-start-radius:var(--_container-shape-start-start);border-start-end-radius:var(--_container-shape-start-end);border-end-start-radius:var(--_container-shape-end-start);border-end-end-radius:var(--_container-shape-end-end)}.flip-icon .icon{transform:scaleX(-1)}.icon{display:inline-flex}.link{display:grid;height:100%;outline:none;place-items:center;position:absolute;width:100%}.touch{position:absolute;height:max(48px,100%);width:max(48px,100%)}:host([touch-target=none]) .touch{display:none}@media(forced-colors: active){:host(:is([disabled],[soft-disabled])){--_disabled-icon-color: GrayText;--_disabled-icon-opacity: 1}}
`;Me.styleSheet;/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Oe=g`:host{--_disabled-icon-color: var(--md-icon-button-disabled-icon-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-icon-opacity: var(--md-icon-button-disabled-icon-opacity, 0.38);--_icon-size: var(--md-icon-button-icon-size, 24px);--_selected-focus-icon-color: var(--md-icon-button-selected-focus-icon-color, var(--md-sys-color-primary, #6750a4));--_selected-hover-icon-color: var(--md-icon-button-selected-hover-icon-color, var(--md-sys-color-primary, #6750a4));--_selected-hover-state-layer-color: var(--md-icon-button-selected-hover-state-layer-color, var(--md-sys-color-primary, #6750a4));--_selected-hover-state-layer-opacity: var(--md-icon-button-selected-hover-state-layer-opacity, 0.08);--_selected-icon-color: var(--md-icon-button-selected-icon-color, var(--md-sys-color-primary, #6750a4));--_selected-pressed-icon-color: var(--md-icon-button-selected-pressed-icon-color, var(--md-sys-color-primary, #6750a4));--_selected-pressed-state-layer-color: var(--md-icon-button-selected-pressed-state-layer-color, var(--md-sys-color-primary, #6750a4));--_selected-pressed-state-layer-opacity: var(--md-icon-button-selected-pressed-state-layer-opacity, 0.12);--_state-layer-height: var(--md-icon-button-state-layer-height, 40px);--_state-layer-shape: var(--md-icon-button-state-layer-shape, var(--md-sys-shape-corner-full, 9999px));--_state-layer-width: var(--md-icon-button-state-layer-width, 40px);--_focus-icon-color: var(--md-icon-button-focus-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_hover-icon-color: var(--md-icon-button-hover-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_hover-state-layer-color: var(--md-icon-button-hover-state-layer-color, var(--md-sys-color-on-surface-variant, #49454f));--_hover-state-layer-opacity: var(--md-icon-button-hover-state-layer-opacity, 0.08);--_icon-color: var(--md-icon-button-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_pressed-icon-color: var(--md-icon-button-pressed-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_pressed-state-layer-color: var(--md-icon-button-pressed-state-layer-color, var(--md-sys-color-on-surface-variant, #49454f));--_pressed-state-layer-opacity: var(--md-icon-button-pressed-state-layer-opacity, 0.12);--_container-shape-start-start: 0;--_container-shape-start-end: 0;--_container-shape-end-end: 0;--_container-shape-end-start: 0;--_container-height: 0;--_container-width: 0;height:var(--_state-layer-height);width:var(--_state-layer-width)}:host([touch-target=wrapper]){margin:max(0px,(48px - var(--_state-layer-height))/2) max(0px,(48px - var(--_state-layer-width))/2)}md-focus-ring{--md-focus-ring-shape-start-start: var(--_state-layer-shape);--md-focus-ring-shape-start-end: var(--_state-layer-shape);--md-focus-ring-shape-end-end: var(--_state-layer-shape);--md-focus-ring-shape-end-start: var(--_state-layer-shape)}.standard{background-color:rgba(0,0,0,0);color:var(--_icon-color);--md-ripple-hover-color: var(--_hover-state-layer-color);--md-ripple-hover-opacity: var(--_hover-state-layer-opacity);--md-ripple-pressed-color: var(--_pressed-state-layer-color);--md-ripple-pressed-opacity: var(--_pressed-state-layer-opacity)}.standard:hover{color:var(--_hover-icon-color)}.standard:focus{color:var(--_focus-icon-color)}.standard:active{color:var(--_pressed-icon-color)}.standard:is(:disabled,[aria-disabled=true]){color:var(--_disabled-icon-color)}md-ripple{border-radius:var(--_state-layer-shape)}.standard:is(:disabled,[aria-disabled=true]){opacity:var(--_disabled-icon-opacity)}.selected:not(:disabled,[aria-disabled=true]){color:var(--_selected-icon-color)}.selected:not(:disabled,[aria-disabled=true]):hover{color:var(--_selected-hover-icon-color)}.selected:not(:disabled,[aria-disabled=true]):focus{color:var(--_selected-focus-icon-color)}.selected:not(:disabled,[aria-disabled=true]):active{color:var(--_selected-pressed-icon-color)}.selected{--md-ripple-hover-color: var(--_selected-hover-state-layer-color);--md-ripple-hover-opacity: var(--_selected-hover-state-layer-opacity);--md-ripple-pressed-color: var(--_selected-pressed-state-layer-color);--md-ripple-pressed-opacity: var(--_selected-pressed-state-layer-opacity)}
`;Oe.styleSheet;/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let wt=class extends A{getRenderClasses(){return{...super.getRenderClasses(),standard:!0}}};wt.styles=[Me,Oe];wt=h([y("md-icon-button")],wt);const Tr=/^(\d{4}-\d{2}-\d{2})(?:-|$)/,zr={am:1,noon:2,pm:3};function At(r){const t=Tr.exec(r.editionId);if(t!=null&&t[1])return t[1];if(r.createdAt){const e=new Date(r.createdAt);if(!Number.isNaN(e.getTime())){const o=e.getFullYear(),i=String(e.getMonth()+1).padStart(2,"0"),s=String(e.getDate()).padStart(2,"0");return`${o}-${i}-${s}`}}return null}function Mr(r){return r.endsWith("-am")?"朝":r.endsWith("-noon")?"昼":r.endsWith("-pm")?"夜":r}function ee(r){const t=r.split("-").at(-1)??"";return zr[t]??99}function Or(r){const t=new Map;for(const e of r){const o=At(e);if(!o)continue;const i=t.get(o)??[];i.push(e),t.set(o,i)}for(const e of t.values())e.sort((o,i)=>ee(o.editionId)-ee(i.editionId));return t}function Rr(r){const t=r.split("-").map(Number),[e,o,i]=t;return e===void 0||o===void 0||i===void 0||Number.isNaN(e)||Number.isNaN(o)||Number.isNaN(i)?null:{year:e,month:o-1,day:i}}function Dr(){const r=new Date,t=r.getFullYear(),e=String(r.getMonth()+1).padStart(2,"0"),o=String(r.getDate()).padStart(2,"0");return`${t}-${e}-${o}`}function Nr(r,t){const e=new Date(r,t,1).getDay(),o=new Date(r,t+1,0).getDate(),i=[];for(let a=0;a<e;a++)i.push({dateKey:"",day:0,inCurrentMonth:!1});const s=String(t+1).padStart(2,"0");for(let a=1;a<=o;a++){const n=String(a).padStart(2,"0");i.push({dateKey:`${r}-${s}-${n}`,day:a,inCurrentMonth:!0})}return i}const M="__all__",Lr={weather_warning:"気象警報",transport:"交通",living:"暮らし",visa:"ビザ・手続き",event:"イベント",other:"その他"},Ur={1:"P1 最重要",2:"P2 重要",3:"P3 注目",4:"P4 話題"};function Br(r){switch(r){case"weather_warning":case"transport":case"living":case"visa":case"event":case"other":return r;default:return"other"}}function Hr(r){return r===1||r===2||r===3||r===4?r:4}function Mt(r){return r?r.endsWith("-am")?`${r.slice(0,-3)} 朝`:r.endsWith("-noon")?`${r.slice(0,-5)} 昼`:r.endsWith("-pm")?`${r.slice(0,-3)} 夜`:r:""}function et(r,t){if(!r)return"-";const e=new Date(r);return Number.isNaN(e.getTime())?"-":new Intl.DateTimeFormat("ja-JP",{timeZone:t,month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1}).format(e)}var jr=Object.defineProperty,Fr=Object.getOwnPropertyDescriptor,N=(r,t,e,o)=>{for(var i=o>1?void 0:o?Fr(t,e):t,s=r.length-1,a;s>=0;s--)(a=r[s])&&(i=(o?a(t,e,i):a(i))||i);return o&&i&&jr(t,e,i),i};let k=class extends v{constructor(){super(...arguments),this.editions=[],this.selectedEditionId=null,this.open=!1,this.viewYear=new Date().getFullYear(),this.viewMonth=new Date().getMonth(),this.handleDocumentClick=r=>{this.open&&(r.composedPath().includes(this)||(this.open=!1))},this.handleKeyDown=r=>{r.key==="Escape"&&this.open&&(this.open=!1)}}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this.handleDocumentClick),document.addEventListener("keydown",this.handleKeyDown)}disconnectedCallback(){document.removeEventListener("click",this.handleDocumentClick),document.removeEventListener("keydown",this.handleKeyDown),super.disconnectedCallback()}getSelectedEdition(){if(this.editions.length!==0)return this.editions.find(r=>r.editionId===this.selectedEditionId)??this.editions[0]}getTriggerLabel(){if(this.editions.length===0)return"エディションなし";if(this.selectedEditionId===M)return`すべて (${this.editions.reduce((o,i)=>o+(i.items?i.items.length:0),0)})`;const r=this.getSelectedEdition();if(!r)return"エディションなし";const t=r.items?r.items.length:0;return`${Mt(r.editionId)} (${t})`}syncMonthToSelected(){const r=this.getSelectedEdition();if(!r)return;const t=At(r);if(!t)return;const e=Rr(t);e&&(this.viewYear=e.year,this.viewMonth=e.month)}emitSelect(r){this.dispatchEvent(new CustomEvent("edition-select",{detail:{editionId:r},bubbles:!0,composed:!0}))}toggleOpen(){this.open||this.syncMonthToSelected(),this.open=!this.open}prevMonth(){this.viewMonth===0?(this.viewYear-=1,this.viewMonth=11):this.viewMonth-=1}nextMonth(){this.viewMonth===11?(this.viewYear+=1,this.viewMonth=0):this.viewMonth+=1}render(){const r=this.editions.length===0,t=Or(this.editions),e=this.selectedEditionId===M?void 0:this.getSelectedEdition(),o=e?At(e):null,i=Dr(),s=Nr(this.viewYear,this.viewMonth),a=o?t.get(o)??[]:[];return p`
      <md-outlined-button
        class="picker-btn"
        type="button"
        ?disabled=${r}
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
                ${s.map(n=>{if(!n.inCurrentMonth)return p`<span class="cal-day-spacer"></span>`;const l=t.get(n.dateKey),c=!!(l&&l.length>0),f=n.dateKey===o,m=n.dateKey===i,_=["cal-day",c?"has-edition":"",f?"selected":"",m?"today":""].filter(Boolean).join(" ");return p`
                    <button
                      type="button"
                      class=${_}
                      ?disabled=${!c}
                      aria-label=${n.dateKey}
                      @click=${()=>{const x=l==null?void 0:l[l.length-1];x&&(this.emitSelect(x.editionId),l.length===1&&(this.open=!1))}}
                    >
                      <span>${n.day}</span>
                      ${c?p`<span
                            class="cal-day-dot"
                            aria-hidden="true"
                          ></span>`:d}
                    </button>
                  `})}
              </div>

              ${o&&a.length>0?p`
                    <div class="cal-slots">
                      <span class="cal-slots-title">
                        ${o} のエディション
                      </span>
                      <div class="cal-slots-row">
                        ${a.map(n=>{const l=n.editionId===(e==null?void 0:e.editionId),c=n.items?n.items.length:0;return p`
                            <button
                              type="button"
                              class=${`cal-slot-btn${l?" active":""}`}
                              @click=${()=>{this.emitSelect(n.editionId),this.open=!1}}
                            >
                              ${Mr(n.editionId)} (${c})
                            </button>
                          `})}
                      </div>
                    </div>
                  `:d}

              <div class="cal-footer">
                <md-text-button
                  type="button"
                  @click=${()=>{this.emitSelect(M),this.open=!1}}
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
          `:d}
    `}};k.styles=g`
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
  `;N([u({attribute:!1})],k.prototype,"editions",2);N([u({type:String})],k.prototype,"selectedEditionId",2);N([$()],k.prototype,"open",2);N([$()],k.prototype,"viewYear",2);N([$()],k.prototype,"viewMonth",2);k=N([y("edition-calendar")],k);var Vr=Object.defineProperty,Wr=Object.getOwnPropertyDescriptor,Ot=(r,t,e,o)=>{for(var i=o>1?void 0:o?Wr(t,e):t,s=r.length-1,a;s>=0;s--)(a=r[s])&&(i=(o?a(t,e,i):a(i))||i);return o&&i&&Vr(t,e,i),i};let K=class extends v{constructor(){super(...arguments),this.editions=[],this.selectedEditionId=null}render(){if(this.editions.length===0)return d;if(this.selectedEditionId===M){const o=this.editions.reduce((i,s)=>i+(s.items?s.items.length:0),0);return p`
        <section class="summary" aria-live="polite">
          <div class="summary-main">
            <span class="summary-title">
              全エディション表示（直近 ${this.editions.length} 回）
            </span>
            <span>合計 ${o} 件の記事</span>
          </div>
        </section>
      `}const r=this.editions.find(o=>o.editionId===this.selectedEditionId)??this.editions[0];if(!r)return d;const t=`${et(r.windowStart,"Europe/Dublin")} 〜 ${et(r.windowEnd,"Europe/Dublin")} (Dublin)`,e=`${et(r.createdAt,"Asia/Tokyo")} (JST)`;return p`
      <section class="summary" aria-live="polite">
        <div class="summary-main">
          <span class="summary-title">${Mt(r.editionId)}</span>
          <span>対象期間: ${t}</span>
          <span>収集: ${e}</span>
        </div>
        <div class="summary-stats">
          <span>Status: ${r.status||"-"}</span>
          <span>
            Tokens: ${r.inputTokens||0} in / ${r.outputTokens||0} out
          </span>
        </div>
      </section>
    `}};K.styles=g`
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
  `;Ot([u({attribute:!1})],K.prototype,"editions",2);Ot([u({type:String})],K.prototype,"selectedEditionId",2);K=Ot([y("edition-summary")],K);var Kr=Object.defineProperty,Yr=Object.getOwnPropertyDescriptor,Rt=(r,t,e,o)=>{for(var i=o>1?void 0:o?Yr(t,e):t,s=r.length-1,a;s>=0;s--)(a=r[s])&&(i=(o?a(t,e,i):a(i))||i);return o&&i&&Kr(t,e,i),i};let Y=class extends v{constructor(){super(...arguments),this.showEditionTag=!1}render(){const r=this.item;if(!r)return d;const t=Br(r.category),e=t==="weather_warning",o=Hr(r.priority);return p`
      <article class=${`card${e?" weather-warning":""}`}>
        <md-elevation></md-elevation>

        <div class="card-meta">
          <div class="badges">
            <span class=${`badge badge-p${o}`}>
              ${Ur[o]}
            </span>
            <span class=${`badge badge-cat cat-${t}`}>
              ${Lr[t]}
            </span>
          </div>
          ${this.showEditionTag&&r.editionId?p`<span class="edition-tag">
                ${Mt(r.editionId)}
              </span>`:d}
        </div>

        <h2 class="card-headline">${r.headline||"(無題)"}</h2>
        <p class="card-lead">${r.lead||""}</p>
        <p class="card-detail">${r.detail||""}</p>

        <div class="card-footer">
          <span class="source-name">${r.source||"Unknown source"}</span>
          ${r.url&&r.urlVerified?p`
                <md-text-button
                  class="article-link-btn"
                  href=${r.url}
                  target="_blank"
                  trailing-icon
                >
                  記事を読む
                  <md-icon slot="icon">open_in_new</md-icon>
                </md-text-button>
              `:p`<span class="no-link">リンクなし</span>`}
        </div>
      </article>
    `}};Y.styles=g`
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
  `;Rt([u({attribute:!1})],Y.prototype,"item",2);Rt([u({type:Boolean})],Y.prototype,"showEditionTag",2);Y=Rt([y("news-card")],Y);var qr=Object.defineProperty,Xr=Object.getOwnPropertyDescriptor,L=(r,t,e,o)=>{for(var i=o>1?void 0:o?Xr(t,e):t,s=r.length-1,a;s>=0;s--)(a=r[s])&&(i=(o?a(t,e,i):a(i))||i);return o&&i&&qr(t,e,i),i};let I=class extends v{constructor(){super(...arguments),this.editions=[],this.selectedEditionId=null,this.loading=!1,this.fetchedAt="",this.errorMessage=""}connectedCallback(){super.connectedCallback(),this.fetchEditions()}getActiveItems(){if(this.editions.length===0)return[];if(this.selectedEditionId===M)return this.editions.flatMap(t=>(t.items??[]).map(e=>({...e,editionId:t.editionId})));const r=this.editions.find(t=>t.editionId===this.selectedEditionId)??this.editions[0];return r?(r.items??[]).map(t=>({...t,editionId:r.editionId})):[]}handleEditionSelect(r){this.selectedEditionId=r.detail.editionId}async fetchEditions(){var r;this.loading=!0,this.errorMessage="";try{const t=await fetch("/api/editions",{cache:"no-store"}),e=await t.json();if(!t.ok)throw new Error(e.error??`HTTP ${t.status}`);this.editions=Array.isArray(e.editions)?e.editions:[],this.selectedEditionId!==null&&this.selectedEditionId!==M&&!this.editions.some(o=>o.editionId===this.selectedEditionId)&&(this.selectedEditionId=((r=this.editions[0])==null?void 0:r.editionId)??null),this.fetchedAt=e.fetchedAt}catch(t){this.errorMessage=t instanceof Error?t.message:String(t)}finally{this.loading=!1}}getBannerState(){return this.errorMessage?{message:`読み込みエラー: ${this.errorMessage}`,isError:!0}:this.loading&&this.editions.length===0?{message:"ニュースを読み込み中...",isError:!1}:!this.loading&&this.editions.length===0?{message:"まだニュースエディションが保存されていません。収集ジョブの実行後に表示されます。",isError:!1}:this.getActiveItems().length===0?{message:"表示できるニュースはありません。",isError:!1}:null}render(){const r=this.getActiveItems(),t=this.getBannerState(),e=this.selectedEditionId===M;return p`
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
              .editions=${this.editions}
              .selectedEditionId=${this.selectedEditionId}
              @edition-select=${this.handleEditionSelect}
            ></edition-calendar>
          </div>
        </div>
        ${this.loading?p`<md-linear-progress
              indeterminate
              class="loading-bar"
            ></md-linear-progress>`:d}
      </header>

      <main class="container main-content">
        <edition-summary
          .editions=${this.editions}
          .selectedEditionId=${this.selectedEditionId}
        ></edition-summary>

        ${t?p`
              <section
                class=${`status-banner${t.isError?" error":""}`}
                role="status"
              >
                ${t.message}
              </section>
            `:d}

        <section class="news-grid" aria-label="ニュース一覧">
          ${r.map(o=>p`
              <news-card
                .item=${o}
                ?showEditionTag=${e}
              ></news-card>
            `)}
        </section>
      </main>

      <footer class="footer">
        <div class="container footer-inner">
          <span>Ireland News Dashboard</span>
          <span>
            ${this.fetchedAt?`最終取得: ${et(this.fetchedAt,"Asia/Tokyo")} (JST)`:""}
          </span>
        </div>
      </footer>
    `}};I.styles=g`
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
  `;L([$()],I.prototype,"editions",2);L([$()],I.prototype,"selectedEditionId",2);L([$()],I.prototype,"loading",2);L([$()],I.prototype,"fetchedAt",2);L([$()],I.prototype,"errorMessage",2);I=L([y("news-dashboard")],I);
