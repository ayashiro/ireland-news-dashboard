(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();function e(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}var t=e=>(t,n)=>{n===void 0?customElements.define(e,t):n.addInitializer(()=>{customElements.define(e,t)})},n=globalThis,r=n.ShadowRoot&&(n.ShadyCSS===void 0||n.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,i=Symbol(),a=new WeakMap,o=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(r&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=a.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&a.set(t,e))}return e}toString(){return this.cssText}},s=e=>new o(typeof e==`string`?e:e+``,void 0,i),c=(e,...t)=>new o(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,i),l=(e,t)=>{if(r)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let r of t){let t=document.createElement(`style`),i=n.litNonce;i!==void 0&&t.setAttribute(`nonce`,i),t.textContent=r.cssText,e.appendChild(t)}},u=r?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return s(t)})(e):e,{is:d,defineProperty:f,getOwnPropertyDescriptor:p,getOwnPropertyNames:m,getOwnPropertySymbols:h,getPrototypeOf:ee}=Object,g=globalThis,te=g.trustedTypes,ne=te?te.emptyScript:``,re=g.reactiveElementPolyfillSupport,_=(e,t)=>e,v={toAttribute(e,t){switch(t){case Boolean:e=e?ne:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},ie=(e,t)=>!d(e,t),ae={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:ie};Symbol.metadata??=Symbol(`metadata`),g.litPropertyMetadata??=new WeakMap;var y=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=ae){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&f(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=p(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ae}static _$Ei(){if(this.hasOwnProperty(_(`elementProperties`)))return;let e=ee(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(_(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(_(`properties`))){let e=this.properties,t=[...m(e),...h(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(u(e))}else e!==void 0&&t.push(u(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return l(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?v:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?v:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??ie)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};y.elementStyles=[],y.shadowRootOptions={mode:`open`},y[_(`elementProperties`)]=new Map,y[_(`finalized`)]=new Map,re?.({ReactiveElement:y}),(g.reactiveElementVersions??=[]).push(`2.1.2`);var oe={attribute:!0,type:String,converter:v,reflect:!1,hasChanged:ie},se=(e=oe,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function b(e){return(t,n)=>typeof n==`object`?se(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function x(e){return b({...e,state:!0,attribute:!1})}var ce=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function le(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return ce(n,r,{get(){let n=e.call(this);return n===void 0&&((n=a(this))!==null||this.hasUpdated)&&t.call(this,n),n}})}return ce(n,r,{get(){return a(this)}})}}var ue=globalThis,de=e=>e,S=ue.trustedTypes,et=S?S.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,tt=`$lit$`,C=`lit$${Math.random().toFixed(9).slice(2)}$`,nt=`?`+C,rt=`<${nt}>`,w=document,T=()=>w.createComment(``),E=e=>e===null||typeof e!=`object`&&typeof e!=`function`,it=Array.isArray,at=e=>it(e)||typeof e?.[Symbol.iterator]==`function`,ot=`[ 	
\f\r]`,D=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,st=/-->/g,ct=/>/g,O=RegExp(`>|${ot}(?:([^\\s"'>=/]+)(${ot}*=${ot}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`,`g`),lt=/'/g,ut=/"/g,dt=/^(?:script|style|textarea|title)$/i,en=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),k=en(1),A=en(2),j=Symbol.for(`lit-noChange`),M=Symbol.for(`lit-nothing`),tn=new WeakMap,N=w.createTreeWalker(w,129);function nn(e,t){if(!it(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return et===void 0?t:et.createHTML(t)}var rn=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=D;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===D?c[1]===`!--`?o=st:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=O):(dt.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=O):o=ct:o===O?c[0]===`>`?(o=i??D,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?O:c[3]===`"`?ut:lt):o===ut||o===lt?o=O:o===st||o===ct?o=D:(o=O,i=void 0);let d=o===O&&e[t+1].startsWith(`/>`)?` `:``;a+=o===D?n+rt:l>=0?(r.push(s),n.slice(0,l)+tt+n.slice(l)+C+d):n+C+(l===-2?t:d)}return[nn(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},an=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=rn(t,n);if(this.el=e.createElement(l,r),N.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=N.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(tt)){let t=u[o++],n=i.getAttribute(e).split(C),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?sn:r[1]===`?`?cn:r[1]===`@`?ln:I}),i.removeAttribute(e)}else e.startsWith(C)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(dt.test(i.tagName)){let e=i.textContent.split(C),t=e.length-1;if(t>0){i.textContent=S?S.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],T()),N.nextNode(),c.push({type:2,index:++a});i.append(e[t],T())}}}else if(i.nodeType===8){if(i.data===nt)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(C,e+1))!==-1;)c.push({type:7,index:a}),e+=C.length-1}}a++}}static createElement(e,t){let n=w.createElement(`template`);return n.innerHTML=e,n}};function P(e,t,n=e,r){if(t===j)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=E(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=P(e,i._$AS(e,t.values),i,r)),t}var on=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??w).importNode(t,!0);N.currentNode=r;let i=N.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new F(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new un(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=N.nextNode(),a++)}return N.currentNode=w,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},F=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=M,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=P(this,e,t),E(e)?e===M||e==null||e===``?(this._$AH!==M&&this._$AR(),this._$AH=M):e!==this._$AH&&e!==j&&this._(e):e._$litType$===void 0?e.nodeType===void 0?at(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==M&&E(this._$AH)?this._$AA.nextSibling.data=e:this.T(w.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=an.createElement(nn(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new on(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=tn.get(e.strings);return t===void 0&&tn.set(e.strings,t=new an(e)),t}k(t){it(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(T()),this.O(T()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=de(e).nextSibling;de(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},I=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=M,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=M}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=P(this,e,t,0),(a=!E(e)||e!==this._$AH&&e!==j)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=P(this,r[n+o],t,o))===j&&(s=this._$AH[o]),a||=!E(s)||s!==this._$AH[o],s===M?e=M:e!==M&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===M?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},sn=class extends I{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===M?void 0:e}},cn=class extends I{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==M)}},ln=class extends I{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=P(this,e,t,0)??M)===j)return;let n=this._$AH,r=e===M&&n!==M||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==M&&(n===M||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},un=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){P(this,e)}},dn={M:tt,P:C,A:nt,C:1,L:rn,R:on,D:at,V:P,I:F,H:I,N:cn,U:ln,B:sn,F:un};(0,ue.litHtmlPolyfillSupport)?.(an,F),(ue.litHtmlVersions??=[]).push(`3.3.3`);var er=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new F(t.insertBefore(T(),e),e,void 0,n??{})}return i._$AI(e),i},tr=globalThis,L=class extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=er(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return j}};L._$litElement$=!0,L.finalized=!0,tr.litElementHydrateSupport?.({LitElement:L}),(0,tr.litElementPolyfillSupport)?.({LitElement:L}),(tr.litElementVersions??=[]).push(`4.2.2`);var nr=Symbol(`attachableController`),rr=new MutationObserver(e=>{for(let t of e)t.target[nr]?.hostConnected()}),ir=class{get htmlFor(){return this.host.getAttribute(`for`)}set htmlFor(e){e===null?this.host.removeAttribute(`for`):this.host.setAttribute(`for`,e)}get control(){return this.host.hasAttribute(`for`)?!this.htmlFor||!this.host.isConnected?null:this.host.getRootNode().querySelector(`#${this.htmlFor}`):this.currentControl||this.host.parentElement}set control(e){e?this.attach(e):this.detach()}constructor(e,t){this.host=e,this.onControlChange=t,this.currentControl=null,e.addController(this),e[nr]=this,rr?.observe(e,{attributeFilter:[`for`]})}attach(e){e!==this.currentControl&&(this.setCurrentControl(e),this.host.removeAttribute(`for`))}detach(){this.setCurrentControl(null),this.host.setAttribute(`for`,``)}hostConnected(){this.setCurrentControl(this.control)}hostDisconnected(){this.setCurrentControl(null)}setCurrentControl(e){this.onControlChange(this.currentControl,e),this.currentControl=e}},ar=[`focusin`,`focusout`,`pointerdown`],or=class extends L{constructor(){super(...arguments),this.visible=!1,this.inward=!1,this.attachableController=new ir(this,this.onControlChange.bind(this))}get htmlFor(){return this.attachableController.htmlFor}set htmlFor(e){this.attachableController.htmlFor=e}get control(){return this.attachableController.control}set control(e){this.attachableController.control=e}attach(e){this.attachableController.attach(e)}detach(){this.attachableController.detach()}connectedCallback(){super.connectedCallback(),this.setAttribute(`aria-hidden`,`true`)}handleEvent(e){if(!e[sr]){switch(e.type){default:return;case`focusin`:this.visible=this.control?.matches(`:focus-visible`)??!1;break;case`focusout`:case`pointerdown`:this.visible=!1}e[sr]=!0}}onControlChange(e,t){for(let n of ar)e?.removeEventListener(n,this),t?.addEventListener(n,this)}update(e){e.has(`visible`)&&this.dispatchEvent(new Event(`visibility-changed`)),super.update(e)}};e([b({type:Boolean,reflect:!0})],or.prototype,`visible`,void 0),e([b({type:Boolean,reflect:!0})],or.prototype,`inward`,void 0);var sr=Symbol(`handledByFocusRing`),cr=c`:host{animation-delay:0s,calc(var(--md-focus-ring-duration, 600ms)*.25);animation-duration:calc(var(--md-focus-ring-duration, 600ms)*.25),calc(var(--md-focus-ring-duration, 600ms)*.75);animation-timing-function:cubic-bezier(0.2, 0, 0, 1);box-sizing:border-box;color:var(--md-focus-ring-color, var(--md-sys-color-secondary, #625b71));display:none;pointer-events:none;position:absolute}:host([visible]){display:flex}:host(:not([inward])){animation-name:outward-grow,outward-shrink;border-end-end-radius:calc(var(--md-focus-ring-shape-end-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));border-end-start-radius:calc(var(--md-focus-ring-shape-end-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));border-start-end-radius:calc(var(--md-focus-ring-shape-start-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));border-start-start-radius:calc(var(--md-focus-ring-shape-start-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));inset:calc(-1*var(--md-focus-ring-outward-offset, 2px));outline:var(--md-focus-ring-width, 3px) solid currentColor}:host([inward]){animation-name:inward-grow,inward-shrink;border-end-end-radius:calc(var(--md-focus-ring-shape-end-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border-end-start-radius:calc(var(--md-focus-ring-shape-end-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border-start-end-radius:calc(var(--md-focus-ring-shape-start-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border-start-start-radius:calc(var(--md-focus-ring-shape-start-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border:var(--md-focus-ring-width, 3px) solid currentColor;inset:var(--md-focus-ring-inward-offset, 0px)}@keyframes outward-grow{from{outline-width:0}to{outline-width:var(--md-focus-ring-active-width, 8px)}}@keyframes outward-shrink{from{outline-width:var(--md-focus-ring-active-width, 8px)}}@keyframes inward-grow{from{border-width:0}to{border-width:var(--md-focus-ring-active-width, 8px)}}@keyframes inward-shrink{from{border-width:var(--md-focus-ring-active-width, 8px)}}@media(prefers-reduced-motion){:host{animation:none}}
`;cr.styleSheet;var lr=class extends or{};lr.styles=[cr],lr=e([t(`md-focus-ring`)],lr);var ur={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},dr=e=>(...t)=>({_$litDirective$:e,values:t}),ei=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},ti=dr(class extends ei{constructor(e){if(super(e),e.type!==ur.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return j}}),ni={STANDARD:`cubic-bezier(0.2, 0, 0, 1)`,STANDARD_ACCELERATE:`cubic-bezier(.3,0,1,1)`,STANDARD_DECELERATE:`cubic-bezier(0,0,0,1)`,EMPHASIZED:`cubic-bezier(.3,0,0,1)`,EMPHASIZED_ACCELERATE:`cubic-bezier(.3,0,.8,.15)`,EMPHASIZED_DECELERATE:`cubic-bezier(.05,.7,.1,1)`},ri=450,ii=225,ai=.2,oi=10,si=75,ci=.35,li=`::after`,ui=`forwards`,R;{let e=R||={};e[e.INACTIVE=0]=`INACTIVE`,e[e.TOUCH_DELAY=1]=`TOUCH_DELAY`,e[e.HOLDING=2]=`HOLDING`,e[e.WAITING_FOR_CLICK=3]=`WAITING_FOR_CLICK`}var di=[`click`,`contextmenu`,`pointercancel`,`pointerdown`,`pointerenter`,`pointerleave`,`pointerup`],ea=150,ta=window.matchMedia(`(forced-colors: active)`),z=class extends L{constructor(){super(...arguments),this.disabled=!1,this.hovered=!1,this.pressed=!1,this.rippleSize=``,this.rippleScale=``,this.initialSize=0,this.state=R.INACTIVE,this.attachableController=new ir(this,this.onControlChange.bind(this))}get htmlFor(){return this.attachableController.htmlFor}set htmlFor(e){this.attachableController.htmlFor=e}get control(){return this.attachableController.control}set control(e){this.attachableController.control=e}attach(e){this.attachableController.attach(e)}detach(){this.attachableController.detach()}connectedCallback(){super.connectedCallback(),this.setAttribute(`aria-hidden`,`true`)}render(){return k`<div class="surface ${ti({hovered:this.hovered,pressed:this.pressed})}"></div>`}update(e){e.has(`disabled`)&&this.disabled&&(this.hovered=!1,this.pressed=!1),super.update(e)}handlePointerenter(e){this.shouldReactToEvent(e)&&(this.hovered=!0)}handlePointerleave(e){this.shouldReactToEvent(e)&&(this.hovered=!1,this.state!==R.INACTIVE&&this.endPressAnimation())}handlePointerup(e){this.shouldReactToEvent(e)&&(this.state===R.HOLDING?this.state=R.WAITING_FOR_CLICK:this.state===R.TOUCH_DELAY&&(this.state=R.WAITING_FOR_CLICK,this.startPressAnimation(this.rippleStartEvent)))}async handlePointerdown(e){this.shouldReactToEvent(e)&&(this.rippleStartEvent=e,this.isTouch(e)?(this.state=R.TOUCH_DELAY,await new Promise(e=>{setTimeout(e,ea)}),this.state===R.TOUCH_DELAY&&(this.state=R.HOLDING,this.startPressAnimation(e))):(this.state=R.WAITING_FOR_CLICK,this.startPressAnimation(e)))}handleClick(){this.disabled||(this.state===R.WAITING_FOR_CLICK?this.endPressAnimation():this.state===R.INACTIVE&&(this.startPressAnimation(),this.endPressAnimation()))}handlePointercancel(e){this.shouldReactToEvent(e)&&this.endPressAnimation()}handleContextmenu(){this.disabled||this.endPressAnimation()}determineRippleSize(){let{height:e,width:t}=this.getBoundingClientRect(),n=Math.max(e,t),r=Math.max(ci*n,si),i=this.currentCSSZoom??1,a=Math.floor(n*ai/i),o=Math.sqrt(t**2+e**2)+oi;this.initialSize=a;let s=(o+r)/a;this.rippleScale=`${s/i}`,this.rippleSize=`${a}px`}getNormalizedPointerEventCoords(e){let{scrollX:t,scrollY:n}=window,{left:r,top:i}=this.getBoundingClientRect(),a=t+r,o=n+i,{pageX:s,pageY:c}=e,l=this.currentCSSZoom??1;return{x:(s-a)/l,y:(c-o)/l}}getTranslationCoordinates(e){let{height:t,width:n}=this.getBoundingClientRect(),r=this.currentCSSZoom??1,i={x:(n/r-this.initialSize)/2,y:(t/r-this.initialSize)/2},a;return a=e instanceof PointerEvent?this.getNormalizedPointerEventCoords(e):{x:n/r/2,y:t/r/2},a={x:a.x-this.initialSize/2,y:a.y-this.initialSize/2},{startPoint:a,endPoint:i}}startPressAnimation(e){if(!this.mdRoot)return;this.pressed=!0,this.growAnimation?.cancel(),this.determineRippleSize();let{startPoint:t,endPoint:n}=this.getTranslationCoordinates(e),r=`${t.x}px, ${t.y}px`,i=`${n.x}px, ${n.y}px`;this.growAnimation=this.mdRoot.animate({top:[0,0],left:[0,0],height:[this.rippleSize,this.rippleSize],width:[this.rippleSize,this.rippleSize],transform:[`translate(${r}) scale(1)`,`translate(${i}) scale(${this.rippleScale})`]},{pseudoElement:li,duration:ri,easing:ni.STANDARD,fill:ui})}async endPressAnimation(){this.rippleStartEvent=void 0,this.state=R.INACTIVE;let e=this.growAnimation,t=1/0;typeof e?.currentTime==`number`?t=e.currentTime:e?.currentTime&&(t=e.currentTime.to(`ms`).value),t>=ii?this.pressed=!1:(await new Promise(e=>{setTimeout(e,ii-t)}),this.growAnimation===e&&(this.pressed=!1))}shouldReactToEvent(e){if(this.disabled||!e.isPrimary||this.rippleStartEvent&&this.rippleStartEvent.pointerId!==e.pointerId)return!1;if(e.type===`pointerenter`||e.type===`pointerleave`)return!this.isTouch(e);let t=e.buttons===1;return this.isTouch(e)||t}isTouch({pointerType:e}){return e===`touch`}async handleEvent(e){if(!ta?.matches)switch(e.type){case`click`:this.handleClick();break;case`contextmenu`:this.handleContextmenu();break;case`pointercancel`:this.handlePointercancel(e);break;case`pointerdown`:await this.handlePointerdown(e);break;case`pointerenter`:this.handlePointerenter(e);break;case`pointerleave`:this.handlePointerleave(e);break;case`pointerup`:this.handlePointerup(e)}}onControlChange(e,t){for(let n of di)e?.removeEventListener(n,this),t?.addEventListener(n,this)}};e([b({type:Boolean,reflect:!0})],z.prototype,`disabled`,void 0),e([x()],z.prototype,`hovered`,void 0),e([x()],z.prototype,`pressed`,void 0),e([le(`.surface`)],z.prototype,`mdRoot`,void 0);var na=c`:host{display:flex;margin:auto;pointer-events:none}:host([disabled]){display:none}@media(forced-colors: active){:host{display:none}}:host,.surface{border-radius:inherit;position:absolute;inset:0;overflow:hidden}.surface{-webkit-tap-highlight-color:rgba(0,0,0,0)}.surface::before,.surface::after{content:"";opacity:0;position:absolute}.surface::before{background-color:var(--md-ripple-hover-color, var(--md-sys-color-on-surface, #1d1b20));inset:0;transition:opacity 15ms linear,background-color 15ms linear}.surface::after{background:radial-gradient(closest-side, var(--md-ripple-pressed-color, var(--md-sys-color-on-surface, #1d1b20)) max(100% - 70px, 65%), transparent 100%);transform-origin:center center;transition:opacity 375ms linear}.hovered::before{background-color:var(--md-ripple-hover-color, var(--md-sys-color-on-surface, #1d1b20));opacity:var(--md-ripple-hover-opacity, 0.08)}.pressed::after{opacity:var(--md-ripple-pressed-opacity, 0.12);transition-duration:105ms}
`;na.styleSheet;var ra=class extends z{};ra.styles=[na],ra=e([t(`md-ripple`)],ra);var ia=`role.ariaAtomic.ariaAutoComplete.ariaBusy.ariaChecked.ariaColCount.ariaColIndex.ariaColSpan.ariaCurrent.ariaDisabled.ariaExpanded.ariaHasPopup.ariaHidden.ariaInvalid.ariaKeyShortcuts.ariaLabel.ariaLevel.ariaLive.ariaModal.ariaMultiLine.ariaMultiSelectable.ariaOrientation.ariaPlaceholder.ariaPosInSet.ariaPressed.ariaReadOnly.ariaRequired.ariaRoleDescription.ariaRowCount.ariaRowIndex.ariaRowSpan.ariaSelected.ariaSetSize.ariaSort.ariaValueMax.ariaValueMin.ariaValueNow.ariaValueText`.split(`.`),aa=ia.map(sa);function oa(e){return aa.includes(e)}function sa(e){return e.replace(`aria`,`aria-`).replace(/Elements?/g,``).toLowerCase()}var B=Symbol(`privateIgnoreAttributeChangesFor`);function ca(e){var t;class n extends e{constructor(){super(...arguments),this[t]=new Set}attributeChangedCallback(e,t,n){if(!oa(e)){super.attributeChangedCallback(e,t,n);return}if(this[B].has(e))return;this[B].add(e),this.removeAttribute(e),this[B].delete(e);let r=da(e);n===null?delete this.dataset[r]:this.dataset[r]=n,this.requestUpdate(da(e),t)}getAttribute(e){return oa(e)?super.getAttribute(ua(e)):super.getAttribute(e)}removeAttribute(e){super.removeAttribute(e),oa(e)&&(super.removeAttribute(ua(e)),this.requestUpdate())}}return t=B,la(n),n}function la(e){for(let t of ia){let n=sa(t),r=ua(n),i=da(n);e.createProperty(t,{attribute:n,noAccessor:!0}),e.createProperty(Symbol(r),{attribute:r,noAccessor:!0}),Object.defineProperty(e.prototype,t,{configurable:!0,enumerable:!0,get(){return this.dataset[i]??null},set(e){let n=this.dataset[i]??null;e!==n&&(e===null?delete this.dataset[i]:this.dataset[i]=e,this.requestUpdate(t,n))}})}}function ua(e){return`data-${e}`}function da(e){return e.replace(/-\w/,e=>e[1].toUpperCase())}function eo(e){let t=new MouseEvent(`click`,{bubbles:!0});return e.dispatchEvent(t),t}function to(e){var t;return e.currentTarget!==e.target||e.composedPath()[0]!==e.target||e.target.disabled?!1:((t=no)&&(e.preventDefault(),e.stopImmediatePropagation()),ro(),!t)}var no=!1;async function ro(){no=!0,await null,no=!1}var V=Symbol(`internals`),io=Symbol(`privateInternals`),ao=Symbol(`getFormValue`),oo=Symbol(`getFormState`),so=Symbol(`dispatchHooks`);function co(e,t){let n=e[so];if(!n)throw Error(`'${e.type}' event needs setupDispatchHooks().`);n.addEventListener(`after`,t,{once:!0})}var lo=new WeakMap;function uo(e,...t){let n=lo.get(e);n||(n=new Set,lo.set(e,n));for(let r of t)n.has(r)||(e.addEventListener(r,e=>{let t=new EventTarget;e[so]=t;let n=new AbortController,i=()=>{n.abort(),t.dispatchEvent(new Event(`after`))},a=e=>function(){e.call(this),i()};e.stopPropagation=a(e.stopPropagation),e.stopImmediatePropagation=a(e.stopImmediatePropagation);let o=e.composedPath();(e.composed&&e.bubbles?o[o.length-1]:e.bubbles?o[0].getRootNode():o[0]).addEventListener(r,()=>{i()},{once:!0,signal:n.signal})},{capture:!0}),n.add(r))}var es=ca(function(t){class n extends t{get name(){return this.getAttribute(`name`)??``}set name(e){this.setAttribute(`name`,e)}constructor(...e){super(...e),this.type=`submit`,this.value=``,uo(this,`click`),this.addEventListener(`click`,async e=>{let t=this.type===`reset`,n=this.type===`submit`,r=this[V],{form:i}=r;i&&(n||t)&&co(e,()=>{e.defaultPrevented||(t?i.reset():(i.addEventListener(`submit`,e=>{Object.defineProperty(e,"submitter",{configurable:!0,enumerable:!0,get:()=>this})},{capture:!0,once:!0}),r.setFormValue(this.value),i.requestSubmit()))})})}}return e([b()],n.prototype,`type`,void 0),e([b({reflect:!0})],n.prototype,`value`,void 0),n}(function(t){class n extends t{get form(){return this[V].form}get labels(){return this[V].labels}get name(){return this.getAttribute(`name`)??``}set name(e){this.setAttribute(`name`,e)}get disabled(){return this.hasAttribute(`disabled`)}set disabled(e){this.toggleAttribute(`disabled`,!!e)}attributeChangedCallback(e,t,n){if(e===`name`||e===`disabled`){let n=e===`disabled`?t!==null:t;this.requestUpdate(e,n)}else super.attributeChangedCallback(e,t,n)}requestUpdate(e,t,n){super.requestUpdate(e,t,n),this[V].setFormValue(this[ao](),this[oo]())}[ao](){return this.getAttribute(`value`)}[oo](){return this[ao]()}formDisabledCallback(e){this.disabled=e}}return n.formAssociated=!0,e([b({noAccessor:!0})],n.prototype,`name`,null),e([b({type:Boolean,noAccessor:!0})],n.prototype,`disabled`,null),n}(function(e){class t extends e{get[V](){return this[io]||(this[io]=this.attachInternals()),this[io]}}return t}(L)))),H=class extends es{constructor(){super(),this.softDisabled=!1,this.href=``,this.download=``,this.target=``,this.trailingIcon=!1,this.hasIcon=!1,this.addEventListener(`click`,this.handleClick.bind(this))}focus(){this.buttonElement?.focus()}blur(){this.buttonElement?.blur()}render(){let e=this.disabled||this.softDisabled,t=this.href?this.renderLink():this.renderButton(),n=this.href?`link`:`button`;return k`
      ${this.renderElevationOrOutline?.()}
      <div class="background"></div>
      <md-focus-ring part="focus-ring" for=${n}></md-focus-ring>
      <md-ripple
        part="ripple"
        for=${n}
        ?disabled="${e}"></md-ripple>
      ${t}
    `}renderButton(){let{ariaLabel:e,ariaHasPopup:t,ariaExpanded:n}=this;return k`<button
      id="button"
      class="button"
      ?disabled=${this.disabled}
      aria-disabled=${this.softDisabled||M}
      aria-label="${e||M}"
      aria-haspopup="${t||M}"
      aria-expanded="${n||M}">
      ${this.renderContent()}
    </button>`}renderLink(){let{ariaLabel:e,ariaHasPopup:t,ariaExpanded:n}=this;return k`<a
      id="link"
      class="button"
      aria-label="${e||M}"
      aria-haspopup="${t||M}"
      aria-expanded="${n||M}"
      aria-disabled=${this.disabled||this.softDisabled||M}
      tabindex="${this.disabled&&!this.softDisabled?-1:M}"
      href=${this.href}
      download=${this.download||M}
      target=${this.target||M}
      >${this.renderContent()}
    </a>`}renderContent(){let e=k`<slot
      name="icon"
      @slotchange="${this.handleSlotChange}"></slot>`;return k`
      <span class="touch"></span>
      ${this.trailingIcon?M:e}
      <span class="label"><slot></slot></span>
      ${this.trailingIcon?e:M}
    `}handleClick(e){this.softDisabled||this.disabled&&this.href?(e.stopImmediatePropagation(),e.preventDefault()):to(e)&&this.buttonElement&&(this.focus(),eo(this.buttonElement))}handleSlotChange(){this.hasIcon=this.assignedIcons.length>0}};H.shadowRootOptions={mode:`open`,delegatesFocus:!0},e([b({type:Boolean,attribute:`soft-disabled`,reflect:!0})],H.prototype,`softDisabled`,void 0),e([b()],H.prototype,`href`,void 0),e([b()],H.prototype,`download`,void 0),e([b()],H.prototype,`target`,void 0),e([b({type:Boolean,attribute:`trailing-icon`,reflect:!0})],H.prototype,`trailingIcon`,void 0),e([b({type:Boolean,attribute:`has-icon`,reflect:!0})],H.prototype,`hasIcon`,void 0),e([le(`.button`)],H.prototype,`buttonElement`,void 0),e([function(e){return(t,n)=>{let{slot:r,selector:i}=e??{},a=`slot`+(r?`[name=${r}]`:`:not([name])`);return ce(t,n,{get(){let t=(this.renderRoot?.querySelector(a))?.assignedElements(e)??[];return i===void 0?t:t.filter(e=>e.matches(i))}})}}({slot:`icon`,flatten:!0})],H.prototype,`assignedIcons`,void 0);var ts=class extends H{renderElevationOrOutline(){return k`<div class="outline"></div>`}},ns=c`:host{--_container-height: var(--md-outlined-button-container-height, 40px);--_disabled-label-text-color: var(--md-outlined-button-disabled-label-text-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-label-text-opacity: var(--md-outlined-button-disabled-label-text-opacity, 0.38);--_disabled-outline-color: var(--md-outlined-button-disabled-outline-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-outline-opacity: var(--md-outlined-button-disabled-outline-opacity, 0.12);--_focus-label-text-color: var(--md-outlined-button-focus-label-text-color, var(--md-sys-color-primary, #6750a4));--_hover-label-text-color: var(--md-outlined-button-hover-label-text-color, var(--md-sys-color-primary, #6750a4));--_hover-state-layer-color: var(--md-outlined-button-hover-state-layer-color, var(--md-sys-color-primary, #6750a4));--_hover-state-layer-opacity: var(--md-outlined-button-hover-state-layer-opacity, 0.08);--_label-text-color: var(--md-outlined-button-label-text-color, var(--md-sys-color-primary, #6750a4));--_label-text-font: var(--md-outlined-button-label-text-font, var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto)));--_label-text-line-height: var(--md-outlined-button-label-text-line-height, var(--md-sys-typescale-label-large-line-height, 1.25rem));--_label-text-size: var(--md-outlined-button-label-text-size, var(--md-sys-typescale-label-large-size, 0.875rem));--_label-text-weight: var(--md-outlined-button-label-text-weight, var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500)));--_outline-color: var(--md-outlined-button-outline-color, var(--md-sys-color-outline, #79747e));--_outline-width: var(--md-outlined-button-outline-width, 1px);--_pressed-label-text-color: var(--md-outlined-button-pressed-label-text-color, var(--md-sys-color-primary, #6750a4));--_pressed-outline-color: var(--md-outlined-button-pressed-outline-color, var(--md-sys-color-outline, #79747e));--_pressed-state-layer-color: var(--md-outlined-button-pressed-state-layer-color, var(--md-sys-color-primary, #6750a4));--_pressed-state-layer-opacity: var(--md-outlined-button-pressed-state-layer-opacity, 0.12);--_disabled-icon-color: var(--md-outlined-button-disabled-icon-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-icon-opacity: var(--md-outlined-button-disabled-icon-opacity, 0.38);--_focus-icon-color: var(--md-outlined-button-focus-icon-color, var(--md-sys-color-primary, #6750a4));--_hover-icon-color: var(--md-outlined-button-hover-icon-color, var(--md-sys-color-primary, #6750a4));--_icon-color: var(--md-outlined-button-icon-color, var(--md-sys-color-primary, #6750a4));--_icon-size: var(--md-outlined-button-icon-size, 18px);--_pressed-icon-color: var(--md-outlined-button-pressed-icon-color, var(--md-sys-color-primary, #6750a4));--_container-shape-start-start: var(--md-outlined-button-container-shape-start-start, var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-start-end: var(--md-outlined-button-container-shape-start-end, var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-end: var(--md-outlined-button-container-shape-end-end, var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-start: var(--md-outlined-button-container-shape-end-start, var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_leading-space: var(--md-outlined-button-leading-space, 24px);--_trailing-space: var(--md-outlined-button-trailing-space, 24px);--_with-leading-icon-leading-space: var(--md-outlined-button-with-leading-icon-leading-space, 16px);--_with-leading-icon-trailing-space: var(--md-outlined-button-with-leading-icon-trailing-space, 24px);--_with-trailing-icon-leading-space: var(--md-outlined-button-with-trailing-icon-leading-space, 24px);--_with-trailing-icon-trailing-space: var(--md-outlined-button-with-trailing-icon-trailing-space, 16px);--_container-color: none;--_disabled-container-color: none;--_disabled-container-opacity: 0}.outline{inset:0;border-style:solid;position:absolute;box-sizing:border-box;border-color:var(--_outline-color);border-start-start-radius:var(--_container-shape-start-start);border-start-end-radius:var(--_container-shape-start-end);border-end-start-radius:var(--_container-shape-end-start);border-end-end-radius:var(--_container-shape-end-end)}:host(:active) .outline{border-color:var(--_pressed-outline-color)}:host(:is([disabled],[soft-disabled])) .outline{border-color:var(--_disabled-outline-color);opacity:var(--_disabled-outline-opacity)}@media(forced-colors: active){:host(:is([disabled],[soft-disabled])) .background{border-color:GrayText}:host(:is([disabled],[soft-disabled])) .outline{opacity:1}}.outline,md-ripple{border-width:var(--_outline-width)}md-ripple{inline-size:calc(100% - 2*var(--_outline-width));block-size:calc(100% - 2*var(--_outline-width));border-style:solid;border-color:rgba(0,0,0,0)}
`;ns.styleSheet;var rs=c`:host{border-start-start-radius:var(--_container-shape-start-start);border-start-end-radius:var(--_container-shape-start-end);border-end-start-radius:var(--_container-shape-end-start);border-end-end-radius:var(--_container-shape-end-end);box-sizing:border-box;cursor:pointer;display:inline-flex;gap:8px;min-height:var(--_container-height);outline:none;padding-block:calc((var(--_container-height) - max(var(--_label-text-line-height),var(--_icon-size)))/2);padding-inline-start:var(--_leading-space);padding-inline-end:var(--_trailing-space);place-content:center;place-items:center;position:relative;font-family:var(--_label-text-font);font-size:var(--_label-text-size);line-height:var(--_label-text-line-height);font-weight:var(--_label-text-weight);text-overflow:ellipsis;text-wrap:nowrap;user-select:none;-webkit-tap-highlight-color:rgba(0,0,0,0);vertical-align:top;--md-ripple-hover-color: var(--_hover-state-layer-color);--md-ripple-pressed-color: var(--_pressed-state-layer-color);--md-ripple-hover-opacity: var(--_hover-state-layer-opacity);--md-ripple-pressed-opacity: var(--_pressed-state-layer-opacity)}md-focus-ring{--md-focus-ring-shape-start-start: var(--_container-shape-start-start);--md-focus-ring-shape-start-end: var(--_container-shape-start-end);--md-focus-ring-shape-end-end: var(--_container-shape-end-end);--md-focus-ring-shape-end-start: var(--_container-shape-end-start)}:host(:is([disabled],[soft-disabled])){cursor:default;pointer-events:none}.button{border-radius:inherit;cursor:inherit;display:inline-flex;align-items:center;justify-content:center;border:none;outline:none;-webkit-appearance:none;vertical-align:middle;background:rgba(0,0,0,0);text-decoration:none;min-width:calc(64px - var(--_leading-space) - var(--_trailing-space));width:100%;z-index:0;height:100%;font:inherit;color:var(--_label-text-color);padding:0;gap:inherit;text-transform:inherit}.button::-moz-focus-inner{padding:0;border:0}:host(:hover) .button{color:var(--_hover-label-text-color)}:host(:focus-within) .button{color:var(--_focus-label-text-color)}:host(:active) .button{color:var(--_pressed-label-text-color)}.background{background:var(--_container-color);border-radius:inherit;inset:0;position:absolute}.label{overflow:hidden}:is(.button,.label,.label slot),.label ::slotted(*){text-overflow:inherit}:host(:is([disabled],[soft-disabled])) .label{color:var(--_disabled-label-text-color);opacity:var(--_disabled-label-text-opacity)}:host(:is([disabled],[soft-disabled])) .background{background:var(--_disabled-container-color);opacity:var(--_disabled-container-opacity)}@media(forced-colors: active){.background{border:1px solid CanvasText}:host(:is([disabled],[soft-disabled])){--_disabled-icon-color: GrayText;--_disabled-icon-opacity: 1;--_disabled-container-opacity: 1;--_disabled-label-text-color: GrayText;--_disabled-label-text-opacity: 1}}:host([has-icon]:not([trailing-icon])){padding-inline-start:var(--_with-leading-icon-leading-space);padding-inline-end:var(--_with-leading-icon-trailing-space)}:host([has-icon][trailing-icon]){padding-inline-start:var(--_with-trailing-icon-leading-space);padding-inline-end:var(--_with-trailing-icon-trailing-space)}::slotted([slot=icon]){display:inline-flex;position:relative;writing-mode:horizontal-tb;fill:currentColor;flex-shrink:0;color:var(--_icon-color);font-size:var(--_icon-size);inline-size:var(--_icon-size);block-size:var(--_icon-size)}:host(:hover) ::slotted([slot=icon]){color:var(--_hover-icon-color)}:host(:focus-within) ::slotted([slot=icon]){color:var(--_focus-icon-color)}:host(:active) ::slotted([slot=icon]){color:var(--_pressed-icon-color)}:host(:is([disabled],[soft-disabled])) ::slotted([slot=icon]){color:var(--_disabled-icon-color);opacity:var(--_disabled-icon-opacity)}.touch{position:absolute;top:50%;height:max(48px,100%);left:0;right:0;transform:translateY(-50%)}:host([touch-target=wrapper]){margin:max(0px,(48px - var(--_container-height))/2) 0}:host([touch-target=none]) .touch{display:none}
`;rs.styleSheet;var is=class extends ts{};is.styles=[rs,ns],is=e([t(`md-outlined-button`)],is);var as=`important`,os=` !`+as,ss=dr(class extends ei{constructor(e){if(super(e),e.type!==ur.ATTRIBUTE||e.name!==`style`||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{let r=e[n];return r==null?t:t+`${n=n.includes(`-`)?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,`-$&`).toLowerCase()}:${r};`},``)}update(e,[t]){let{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let e of this.ft)t[e]??(this.ft.delete(e),e.includes(`-`)?n.removeProperty(e):n[e]=null);for(let e in t){let r=t[e];if(r!=null){this.ft.add(e);let t=typeof r==`string`&&r.endsWith(os);e.includes(`-`)||t?n.setProperty(e,t?r.slice(0,-11):r,t?as:``):n[e]=r}}return j}}),cs=ca(L),U=class extends cs{constructor(){super(...arguments),this.value=0,this.max=1,this.indeterminate=!1,this.fourColor=!1}render(){let{ariaLabel:e}=this;return k`
      <div
        class="progress ${ti(this.getRenderClasses())}"
        role="progressbar"
        aria-label="${e||M}"
        aria-valuemin="0"
        aria-valuemax=${this.max}
        aria-valuenow=${this.indeterminate?M:this.value}
        >${this.renderIndicator()}</div
      >
    `}getRenderClasses(){return{indeterminate:this.indeterminate,"four-color":this.fourColor}}};e([b({type:Number})],U.prototype,`value`,void 0),e([b({type:Number})],U.prototype,`max`,void 0),e([b({type:Boolean})],U.prototype,`indeterminate`,void 0),e([b({type:Boolean,attribute:`four-color`})],U.prototype,`fourColor`,void 0);var ls=class extends U{constructor(){super(...arguments),this.buffer=0}renderIndicator(){let e={transform:`scaleX(${(this.indeterminate?1:this.value/this.max)*100}%)`},t=this.buffer??0,n=t>0,r={transform:`scaleX(${(this.indeterminate||!n?1:t/this.max)*100}%)`};return k`
      <div class="dots" ?hidden=${this.indeterminate||!n||t>=this.max||this.value>=this.max}></div>
      <div class="inactive-track" style=${ss(r)}></div>
      <div class="bar primary-bar" style=${ss(e)}>
        <div class="bar-inner"></div>
      </div>
      <div class="bar secondary-bar">
        <div class="bar-inner"></div>
      </div>
    `}};e([b({type:Number})],ls.prototype,`buffer`,void 0);var us=c`:host{--_active-indicator-color: var(--md-linear-progress-active-indicator-color, var(--md-sys-color-primary, #6750a4));--_active-indicator-height: var(--md-linear-progress-active-indicator-height, 4px);--_four-color-active-indicator-four-color: var(--md-linear-progress-four-color-active-indicator-four-color, var(--md-sys-color-tertiary-container, #ffd8e4));--_four-color-active-indicator-one-color: var(--md-linear-progress-four-color-active-indicator-one-color, var(--md-sys-color-primary, #6750a4));--_four-color-active-indicator-three-color: var(--md-linear-progress-four-color-active-indicator-three-color, var(--md-sys-color-tertiary, #7d5260));--_four-color-active-indicator-two-color: var(--md-linear-progress-four-color-active-indicator-two-color, var(--md-sys-color-primary-container, #eaddff));--_track-color: var(--md-linear-progress-track-color, var(--md-sys-color-surface-container-highest, #e6e0e9));--_track-height: var(--md-linear-progress-track-height, 4px);--_track-shape: var(--md-linear-progress-track-shape, var(--md-sys-shape-corner-none, 0px));border-radius:var(--_track-shape);display:flex;position:relative;min-width:80px;height:var(--_track-height);content-visibility:auto;contain:strict}.progress,.dots,.inactive-track,.bar,.bar-inner{position:absolute}.progress{direction:ltr;inset:0;border-radius:inherit;overflow:hidden;display:flex;align-items:center}.bar{animation:none;width:100%;height:var(--_active-indicator-height);transform-origin:left center;transition:transform 250ms cubic-bezier(0.4, 0, 0.6, 1)}.secondary-bar{display:none}.bar-inner{inset:0;animation:none;background:var(--_active-indicator-color)}.inactive-track{background:var(--_track-color);inset:0;transition:transform 250ms cubic-bezier(0.4, 0, 0.6, 1);transform-origin:left center}.dots{inset:0;animation:linear infinite 250ms;animation-name:buffering;background-color:var(--_track-color);background-repeat:repeat-x;-webkit-mask-image:url("data:image/svg+xml,%3Csvg version='1.1' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 5 2' preserveAspectRatio='xMinYMin slice'%3E%3Ccircle cx='1' cy='1' r='1'/%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg version='1.1' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 5 2' preserveAspectRatio='xMinYMin slice'%3E%3Ccircle cx='1' cy='1' r='1'/%3E%3C/svg%3E");z-index:-1}.dots[hidden]{display:none}.indeterminate .bar{transition:none}.indeterminate .primary-bar{inset-inline-start:-145.167%}.indeterminate .secondary-bar{inset-inline-start:-54.8889%;display:block}.indeterminate .primary-bar{animation:linear infinite 2s;animation-name:primary-indeterminate-translate}.indeterminate .primary-bar>.bar-inner{animation:linear infinite 2s primary-indeterminate-scale}.indeterminate.four-color .primary-bar>.bar-inner{animation-name:primary-indeterminate-scale,four-color;animation-duration:2s,4s}.indeterminate .secondary-bar{animation:linear infinite 2s;animation-name:secondary-indeterminate-translate}.indeterminate .secondary-bar>.bar-inner{animation:linear infinite 2s secondary-indeterminate-scale}.indeterminate.four-color .secondary-bar>.bar-inner{animation-name:secondary-indeterminate-scale,four-color;animation-duration:2s,4s}:host(:dir(rtl)){transform:scale(-1)}@keyframes primary-indeterminate-scale{0%{transform:scaleX(0.08)}36.65%{animation-timing-function:cubic-bezier(0.334731, 0.12482, 0.785844, 1);transform:scaleX(0.08)}69.15%{animation-timing-function:cubic-bezier(0.06, 0.11, 0.6, 1);transform:scaleX(0.661479)}100%{transform:scaleX(0.08)}}@keyframes secondary-indeterminate-scale{0%{animation-timing-function:cubic-bezier(0.205028, 0.057051, 0.57661, 0.453971);transform:scaleX(0.08)}19.15%{animation-timing-function:cubic-bezier(0.152313, 0.196432, 0.648374, 1.00432);transform:scaleX(0.457104)}44.15%{animation-timing-function:cubic-bezier(0.257759, -0.003163, 0.211762, 1.38179);transform:scaleX(0.72796)}100%{transform:scaleX(0.08)}}@keyframes buffering{0%{transform:translateX(calc(var(--_track-height) / 2 * 5))}}@keyframes primary-indeterminate-translate{0%{transform:translateX(0px)}20%{animation-timing-function:cubic-bezier(0.5, 0, 0.701732, 0.495819);transform:translateX(0px)}59.15%{animation-timing-function:cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);transform:translateX(83.6714%)}100%{transform:translateX(200.611%)}}@keyframes secondary-indeterminate-translate{0%{animation-timing-function:cubic-bezier(0.15, 0, 0.515058, 0.409685);transform:translateX(0px)}25%{animation-timing-function:cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);transform:translateX(37.6519%)}48.35%{animation-timing-function:cubic-bezier(0.4, 0.627035, 0.6, 0.902026);transform:translateX(84.3862%)}100%{transform:translateX(160.278%)}}@keyframes four-color{0%{background:var(--_four-color-active-indicator-one-color)}15%{background:var(--_four-color-active-indicator-one-color)}25%{background:var(--_four-color-active-indicator-two-color)}40%{background:var(--_four-color-active-indicator-two-color)}50%{background:var(--_four-color-active-indicator-three-color)}65%{background:var(--_four-color-active-indicator-three-color)}75%{background:var(--_four-color-active-indicator-four-color)}90%{background:var(--_four-color-active-indicator-four-color)}100%{background:var(--_four-color-active-indicator-one-color)}}@media(forced-colors: active){:host{outline:1px solid CanvasText}.bar-inner,.dots{background-color:CanvasText}}
`;us.styleSheet;var ds=class extends ls{};ds.styles=[us],ds=e([t(`md-linear-progress`)],ds);var ec=/^(\d{4}-\d{2}-\d{2})(?:-|$)/,tc={am:1,noon:2,pm:3},nc=new Intl.DateTimeFormat(`en-CA`,{timeZone:`Europe/Dublin`,year:`numeric`,month:`2-digit`,day:`2-digit`});function rc(e){let t=nc.formatToParts(e);return`${t.find(e=>e.type===`year`)?.value??``}-${t.find(e=>e.type===`month`)?.value??``}-${t.find(e=>e.type===`day`)?.value??``}`}function ic(e){let t=ec.exec(e.editionId);if(t?.[1])return t[1];if(e.createdAt){let t=new Date(e.createdAt);if(!Number.isNaN(t.getTime()))return rc(t)}return null}function ac(e){return e.endsWith(`-am`)?`朝`:e.endsWith(`-noon`)?`昼`:e.endsWith(`-pm`)?`夜`:e}function oc(e){return tc[e.split(`-`).at(-1)??``]??99}function sc(e){let t=new Map;for(let n of e){let e=ic(n);if(!e)continue;let r=t.get(e)??[];r.push(n),t.set(e,r)}for(let e of t.values())e.sort((e,t)=>oc(e.editionId)-oc(t.editionId));return t}function cc(e){let[t,n,r]=e.split(`-`).map(Number);return t===void 0||n===void 0||r===void 0||Number.isNaN(t)||Number.isNaN(n)||Number.isNaN(r)?null:{year:t,month:n-1,day:r}}function W(e,t){return`${e}-${String(t+1).padStart(2,`0`)}`}function G(e=new Date){let t=new Intl.DateTimeFormat(`en-CA`,{timeZone:`Europe/Dublin`,year:`numeric`,month:`2-digit`}).formatToParts(e);return{year:Number(t.find(e=>e.type===`year`)?.value),month:Number(t.find(e=>e.type===`month`)?.value)-1}}function lc(e,t=new Date){let{year:n,month:r}=G(t),i=r===0?W(n-1,11):W(n,r-1);return e===W(n,r)||e===i}function uc(e,t){let n=new Date(Date.UTC(e,t,1)).getUTCDay(),r=new Date(Date.UTC(e,t+1,0)).getUTCDate(),i=[];for(let e=0;e<n;e++)i.push({dateKey:``,day:0,inCurrentMonth:!1});let a=String(t+1).padStart(2,`0`);for(let t=1;t<=r;t++){let n=String(t).padStart(2,`0`);i.push({dateKey:`${e}-${a}-${n}`,day:t,inCurrentMonth:!0})}return i}var dc=`__active__`,el=`__all__`,tl=[`weather_warning`,`transport`,`living`,`visa`,`event`,`other`],nl={weather_warning:`気象警報`,transport:`交通`,living:`暮らし`,visa:`ビザ・手続き`,event:`イベント`,other:`その他`},rl=[`今日まで`,`今週まで`,`今月まで`,`来月以降`],il=[`日`,`月`,`火`,`水`,`木`,`金`,`土`],al=864e5,ol=/^(\d{4})-(\d{2})-(\d{2})(?:-(am|noon|pm))?$/,sl={am:1,noon:2,pm:3},cl={am:`朝`,noon:`昼`,pm:`夜`};function K(e){switch(e){case`weather_warning`:case`transport`:case`living`:case`visa`:case`event`:case`other`:return e;default:return`other`}}function ll(e){return e===1||e===2||e===3||e===4?e:4}function ul(e){return e?e.endsWith(`-am`)?`${e.slice(0,-3)} 朝`:e.endsWith(`-noon`)?`${e.slice(0,-5)} 昼`:e.endsWith(`-pm`)?`${e.slice(0,-3)} 夜`:e:``}var dl=new Intl.DateTimeFormat(`en-GB`,{timeZone:`Europe/Dublin`,year:`numeric`,month:`numeric`,day:`numeric`,hour:`2-digit`,minute:`2-digit`,second:`2-digit`,hourCycle:`h23`});function eu(e){let t=dl.formatToParts(e),n=e=>Number(t.find(t=>t.type===e)?.value??0);return{year:n(`year`),month:n(`month`),day:n(`day`),hour:n(`hour`),minute:n(`minute`),second:n(`second`)}}function tu(e=new Date){let t=eu(e);return{year:t.year,month:t.month,day:t.day}}function nu(e,t,n){return Math.floor(Date.UTC(e,t-1,n)/al)}function ru(e,t,n){return new Date(Date.UTC(e,t-1,n)).getUTCDay()}function iu(e,t,n){return il[ru(e,t,n)]??``}function au(e,t=new Date){let n=tu(t),r=nu(n.year,n.month,n.day),i=nu(e.year,e.month,e.day);return i<=r?`今日まで`:i<=r+(7-ru(n.year,n.month,n.day))%7?`今週まで`:i<=Math.floor(Date.UTC(n.year,n.month,0)/al)?`今月まで`:`来月以降`}function ou(e,t,n=new Date){if(!e)return null;let r=new Date(e);if(Number.isNaN(r.getTime()))return null;let i=eu(r),a=i.hour===0&&i.minute===0&&i.second===0,o,s=!1,c=``;if(a){let e=eu(new Date(r.getTime()-432e5));o={year:e.year,month:e.month,day:e.day}}else o={year:i.year,month:i.month,day:i.day},s=!0,c=`${String(i.hour).padStart(2,`0`)}:${String(i.minute).padStart(2,`0`)}`;let l=tu(n),u=o.year===l.year&&o.month===l.month&&o.day===l.day,d=iu(o.year,o.month,o.day),f=t===`stated`?`まで`:`ごろまで（目安）`,p=au(o,n),m,h;return u&&s?(m=c,h=`今日${f}`):s?(m=`${o.month}月${o.day}日`,h=`${d}曜 ${c}${f}`):(m=`${o.month}月${o.day}日`,h=`${d}曜${f}`),{year:o.year,month:o.month,day:o.day,weekday:d,hasTime:s,timeLabel:c,isToday:u,group:p,doorMonth:`${o.month}月`,doorDay:String(o.day),when:m,sub:h,ariaLabel:`${m} ${h}`}}function su(e){return[...e].sort((e,t)=>{let n=e.validUntil?Date.parse(e.validUntil):NaN,r=t.validUntil?Date.parse(t.validUntil):NaN,i=Number.isNaN(n)?1/0:n,a=Number.isNaN(r)?1/0:r;return i===a?ll(e.priority)-ll(t.priority):i-a})}function cu(e,t=new Date){let n=new Map;for(let e of rl)n.set(e,[]);for(let r of e){let e=ou(r.validUntil,void 0,t),i=e?e.group:`来月以降`;n.get(i)?.push(r)}let r=[];for(let e of rl){let t=n.get(e);t&&t.length>0&&r.push({group:e,items:t})}return r}function lu(e){let t=ol.exec(e);return!t?.[1]||!t[2]||!t[3]?null:{year:Number(t[1]),month:Number(t[2]),day:Number(t[3]),slot:t[4]??``}}function uu(e,t){let n=lu(e),r=lu(t);if(n&&r){let e=nu(n.year,n.month,n.day)-nu(r.year,r.month,r.day);return e===0?(sl[n.slot]??0)-(sl[r.slot]??0):e}return e.localeCompare(t)}function du(e){let t=null;for(let n of e)n.editionId&&(t===null||uu(n.editionId,t)>0)&&(t=n.editionId);return t}function ed(e,t=new Date){let n=lu(e);if(!n)return ul(e);let r=tu(t),i=cl[n.slot]??``,a=n.year===r.year?`${n.month}月${n.day}日`:`${n.year}年${n.month}月${n.day}日`;return i?`${a} ${i}`:a}function td(e){let t=lu(e);if(!t)return``;let n=iu(t.year,t.month,t.day),r=cl[t.slot];return r?`${t.month}月${t.day}日（${n}）、ダブリン時間の${r}に更新。`:`${t.month}月${t.day}日（${n}）、ダブリン時間で更新。`}function nd(e){if(!e)return!1;try{let t=new URL(e);return t.protocol===`http:`||t.protocol===`https:`}catch{return!1}}function q(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}var rd=A`
  <svg
    aria-hidden="true"
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    stroke="currentColor"
    stroke-width="2.2"
  >
    <path d="M11 3 5 9l6 6" />
  </svg>
`,id=A`
  <svg
    aria-hidden="true"
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    stroke="currentColor"
    stroke-width="2.2"
  >
    <path d="m7 3 6 6-6 6" />
  </svg>
`,J=class extends L{constructor(...e){super(...e),this.months=new Map,this.selectedEditionId=null,this.latestEditionId=null,this.failedMonths=new Set,this.backLabel=`いま有効なニュース`,this.viewYear=G().year,this.viewMonth=G().month,this.pickedDateKey=null,this.handleKeyDown=e=>{e.key===`Escape`&&this.emitClose()}}static{this.styles=s(`:host{display:block}*{box-sizing:border-box}button{font:inherit;color:inherit;cursor:pointer}:focus-visible{outline:3px solid var(--ink);outline-offset:3px}.calendar{background:var(--sky);flex-direction:column;min-height:100vh;display:flex}.cal-head{width:100%;max-width:480px;margin:0 auto;padding:20px 20px 24px}.cal-head button{background:0 0;border:0;align-items:center;gap:8px;min-height:44px;padding:0;font-size:15px;font-weight:700;display:inline-flex}.cal-head h1{letter-spacing:-.02em;margin:20px 0 0;font-size:34px;font-weight:800;line-height:1.25}.sheet{background:var(--paper);border-radius:32px 32px 0 0;flex:1;width:100%;max-width:480px;margin:0 auto;padding:20px 20px 24px}.month-row{justify-content:space-between;align-items:center;display:flex}.month-row h2{margin:0;font-size:20px;font-weight:800}.steps{gap:4px;display:flex}.steps button{background:var(--sky-light);border:0;border-radius:24px 8px 8px 24px;place-items:center;width:48px;height:48px;display:grid}.steps button:last-child{border-radius:8px 24px 24px 8px}.week,.days{grid-template-columns:repeat(7,minmax(0,1fr));display:grid}.week{text-align:center;color:var(--ink-soft);margin-top:14px;font-size:13px;font-weight:700}.days{gap:6px 4px;margin-top:10px}.days button{background:var(--sky);border:0;border-radius:24px 24px 0 0;height:64px;padding:8px 0 0;font-size:16px;font-weight:700}.days button:disabled{color:var(--muted);cursor:default;background:0 0;font-weight:400}.days button[aria-pressed=true]{background:var(--door-event);color:#fff}.cal-status{color:var(--ink-soft);flex-wrap:wrap;align-items:center;gap:12px;margin:24px 0 0;font-size:15px;display:flex}.cal-status.error{color:var(--md-sys-color-error)}.retry-btn{border:1.5px solid var(--ink);background:var(--paper);min-height:44px;color:var(--ink);border-radius:22px;padding:0 18px;font-size:14px;font-weight:700}.slots-title{margin:32px 0 12px;font-size:18px;font-weight:800}.slots{grid-auto-columns:minmax(0,1fr);grid-auto-flow:column;gap:4px;display:grid}.slots button{background:var(--ink);color:#fff;border:0;border-radius:8px;height:56px;font-size:16px;font-weight:700}.slots button:first-child{border-top-left-radius:28px;border-bottom-left-radius:28px}.slots button:last-child{border-top-right-radius:28px;border-bottom-right-radius:28px}`)}connectedCallback(){super.connectedCallback(),this.syncMonthToSelected(),this.requestViewMonth(),document.addEventListener(`keydown`,this.handleKeyDown)}disconnectedCallback(){document.removeEventListener(`keydown`,this.handleKeyDown),super.disconnectedCallback()}syncMonthToSelected(){let e=this.selectedEditionId!==null&&this.selectedEditionId!==`__active__`&&this.selectedEditionId!==`__all__`,t=e?this.selectedEditionId:this.latestEditionId;if(!t){let e=G();this.viewYear=e.year,this.viewMonth=e.month,this.pickedDateKey=null;return}let n=ic({editionId:t,createdAt:``});if(!n)return;let r=cc(n);r&&(this.viewYear=r.year,this.viewMonth=r.month,e&&(this.pickedDateKey=n))}emitClose(){this.dispatchEvent(new CustomEvent(`calendar-close`,{bubbles:!0,composed:!0}))}emitSelect(e){this.dispatchEvent(new CustomEvent(`edition-select`,{detail:{editionId:e},bubbles:!0,composed:!0}))}requestViewMonth(){this.dispatchEvent(new CustomEvent(`month-request`,{detail:{month:W(this.viewYear,this.viewMonth)},bubbles:!0,composed:!0}))}prevMonth(){this.viewMonth===0?(--this.viewYear,this.viewMonth=11):--this.viewMonth,this.pickedDateKey=null,this.requestViewMonth()}nextMonth(){this.viewMonth===11?(this.viewYear+=1,this.viewMonth=0):this.viewMonth+=1,this.pickedDateKey=null,this.requestViewMonth()}resolveActiveDateKey(e){if(this.pickedDateKey&&e.has(this.pickedDateKey))return this.pickedDateKey;if(e.size===0)return null;let t=[...e.keys()].sort();return t[t.length-1]??null}formatSelectedDateHeading(e){let t=cc(e);return t?`${t.month+1}月${t.day}日のニュース`:`${e}のニュース`}render(){let e=W(this.viewYear,this.viewMonth),t=this.months.get(e),n=this.failedMonths.has(e),r=sc(t??[]),i=uc(this.viewYear,this.viewMonth),a=this.resolveActiveDateKey(r),o=a?r.get(a)??[]:[];return k`
      <div class="calendar">
        <div class="cal-head">
          <button type="button" @click=${this.emitClose}>
            ${rd}${this.backLabel}
          </button>
          <h1>日付で探す</h1>
        </div>

        <main class="sheet">
          <div class="month-row">
            <h2>${this.viewYear}年${this.viewMonth+1}月</h2>
            <div class="steps">
              <button
                type="button"
                aria-label="前の月"
                @click=${this.prevMonth}
              >
                ${rd}
              </button>
              <button
                type="button"
                aria-label="次の月"
                @click=${this.nextMonth}
              >
                ${id}
              </button>
            </div>
          </div>

          <div class="week" aria-hidden="true">
            <span>日</span>
            <span>月</span>
            <span>火</span>
            <span>水</span>
            <span>木</span>
            <span>金</span>
            <span>土</span>
          </div>

          <div class="days">
            ${i.map(e=>{if(!e.inCurrentMonth)return k`<span></span>`;let t=r.get(e.dateKey),n=!!(t&&t.length>0),i=e.dateKey===a;return k`
                <button
                  type="button"
                  data-date=${e.dateKey}
                  aria-label=${`${this.viewMonth+1}月${e.day}日${n?``:` ニュースなし`}`}
                  aria-pressed=${String(i)}
                  ?disabled=${!n}
                  @click=${()=>{n&&(this.pickedDateKey=e.dateKey)}}
                >
                  ${e.day}
                </button>
              `})}
          </div>

          ${n?k`
                <p class="cal-status error" role="status">
                  <span>この月を読み込めませんでした。</span>
                  <button
                    type="button"
                    class="retry-btn"
                    @click=${this.requestViewMonth}
                  >
                    再試行
                  </button>
                </p>
              `:t?r.size===0?k`<p class="cal-status" role="status">
                    この月のニュースはありません。
                  </p>`:M:k`<p class="cal-status" role="status">読み込み中...</p>`}

          ${a&&o.length>0?k`
                <h2 class="slots-title">
                  ${this.formatSelectedDateHeading(a)}
                </h2>
                <div class="slots">
                  ${o.map(e=>k`
                      <button
                        type="button"
                        @click=${()=>{this.emitSelect(e.editionId)}}
                      >
                        ${ac(e.editionId)}
                      </button>
                    `)}
                </div>
              `:M}
        </main>
      </div>
    `}};q([b({attribute:!1})],J.prototype,`months`,void 0),q([b({type:String})],J.prototype,`selectedEditionId`,void 0),q([b({type:String})],J.prototype,`latestEditionId`,void 0),q([b({attribute:!1})],J.prototype,`failedMonths`,void 0),q([b({type:String})],J.prototype,`backLabel`,void 0),q([x()],J.prototype,`viewYear`,void 0),q([x()],J.prototype,`viewMonth`,void 0),q([x()],J.prototype,`pickedDateKey`,void 0),J=q([t(`edition-calendar`)],J);var ad=class extends L{static{this.styles=s(`:host{display:block}.tokens{color:var(--ink-soft);margin:10px 0 0;font-size:14px;line-height:1.5}`)}render(){let e=this.edition;return e?k`
      <p class="tokens" aria-live="polite">
        トークン数: 入力 ${(e.inputTokens||0).toLocaleString(`ja-JP`)} / 出力 ${(e.outputTokens||0).toLocaleString(`ja-JP`)}
      </p>
    `:M}};q([b({attribute:!1})],ad.prototype,`edition`,void 0),ad=q([t(`edition-summary`)],ad);var od=A`
  <svg
    aria-hidden="true"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
  >
    <path d="M6 3H3v10h10v-3M9 2h5v5M14 2 7.5 8.5" />
  </svg>
`,sd=class extends L{constructor(...e){super(...e),this.now=new Date}static{this.styles=s(`:host{scroll-margin-top:24px;display:block}*{box-sizing:border-box}:focus-visible{outline:3px solid var(--ink);outline-offset:3px}.item{border-bottom:1px solid var(--line);flex-wrap:wrap;gap:12px 32px;padding:26px 0;display:flex}.item.warning{background:var(--door-weather);border:0;border-radius:28px;margin-top:16px;padding-inline:24px}.item.warning .mini{background:var(--ink)}.until{flex-wrap:wrap;flex:148px;align-content:flex-start;align-items:baseline;gap:2px 10px;display:flex}.until strong{letter-spacing:-.02em;min-width:92px;font-size:26px;font-weight:800;line-height:1.2}.until span{font-size:14px}.story,.more{overflow-wrap:break-word;flex:999 min(300px,100%);min-width:0}.cat{align-items:center;gap:8px;font-size:14px;font-weight:700;display:flex}.mini{background:var(--door);border-radius:7px 7px 0 0;flex:none;width:14px;height:19px}.weather_warning{--door:var(--door-weather)}.transport{--door:var(--door-transport)}.living{--door:var(--door-living)}.visa{--door:var(--door-visa)}.event{--door:var(--door-event)}.other{--door:var(--door-other)}h3{margin:6px 0 0;font-size:24px;font-weight:800;line-height:1.4}.lead{text-wrap:pretty;margin:8px 0 0;font-size:16px;font-weight:700}.detail{color:var(--ink-soft);text-wrap:pretty;margin:0 0 8px;font-size:15px;line-height:1.85}.source{min-height:44px;color:var(--ink);align-items:center;gap:8px;margin:0;font-size:15px;font-weight:700;display:inline-flex}a.source{text-decoration:none}a.source span{text-underline-offset:4px;text-decoration:underline}.source.no-link{color:var(--ink);font-weight:700}.no-link-label{color:var(--ink-soft);font-size:14px;font-weight:400}`)}render(){let e=this.item;if(!e)return M;let t=K(e.category),n=t===`weather_warning`,r=ou(e.validUntil,e.validityBasis,this.now),i=!!e.url&&e.urlVerified===!0&&nd(e.url),a=e.source?.trim()||``,o=a?`${a}の記事を読む`:`記事を読む`;return k`
      <article class=${`item${n?` warning`:``}`}>
        ${r?k`
              <div class="until">
                <strong>${r.when}</strong>
                <span>${r.sub}</span>
              </div>
            `:M}

        <div class="story">
          <div class="cat">
            <span class=${`mini ${t}`} aria-hidden="true"></span>
            <span>${nl[t]}</span>
          </div>
          <h3>${e.headline||`(無題)`}</h3>
          ${e.lead?k`<p class="lead">${e.lead}</p>`:M}
        </div>

        <div class="more">
          ${e.detail?k`<p class="detail">${e.detail}</p>`:M}
          ${i?k`
                <a
                  class="source"
                  href=${e.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>${o}</span>
                  ${od}
                </a>
              `:k`
                <p class="source no-link">
                  ${a?k`<span>${a}</span>`:M}
                  <span class="no-link-label">リンクなし</span>
                </p>
              `}
        </div>
      </article>
    `}};q([b({attribute:!1})],sd.prototype,`item`,void 0),q([b({attribute:!1})],sd.prototype,`now`,void 0),sd=q([t(`news-card`)],sd);var{I:cd}=dn,ld=e=>e,ud=()=>document.createComment(``),Y=(e,t,n)=>{let r=e._$AA.parentNode,i=t===void 0?e._$AB:t._$AA;if(n===void 0)n=new cd(r.insertBefore(ud(),i),r.insertBefore(ud(),i),e,e.options);else{let t=n._$AB.nextSibling,a=n._$AM,o=a!==e;if(o){let t;n._$AQ?.(e),n._$AM=e,n._$AP!==void 0&&(t=e._$AU)!==a._$AU&&n._$AP(t)}if(t!==i||o){let e=n._$AA;for(;e!==t;){let t=ld(e).nextSibling;ld(r).insertBefore(e,i),e=t}}}return n},X=(e,t,n=e)=>(e._$AI(t,n),e),dd={},ef=(e,t=dd)=>e._$AH=t,tf=e=>e._$AH,nf=e=>{e._$AR(),e._$AA.remove()},rf=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},Z=dr(class extends ei{constructor(e){if(super(e),e.type!==ur.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=tf(e),{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=X(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=X(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=X(i[d],a[m]),Y(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=X(i[f],a[p]),Y(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=rf(o,p,m),u=rf(s,d,f)),l.has(s[d])){if(l.has(s[f])){let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=Y(e,i[d]);X(t,a[p]),c[p]=t}else c[p]=X(n,a[p]),Y(e,i[d],n),i[t]=null;p++}else nf(i[f]),f--}else nf(i[d]),d++;for(;p<=m;){let t=Y(e,c[m+1]);X(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&nf(e)}return this.ut=o,ef(e,c),j}}),af=A`
  <svg
    aria-hidden="true"
    width="104"
    height="54"
    viewBox="0 0 104 54"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
  >
    <path
      d="M2 52a50 50 0 0 1 100 0ZM34 52a18 18 0 0 1 36 0M52 34V2M39.3 39.3 16.6 16.6M64.7 39.3 87.4 16.6"
    />
  </svg>
`,Q=class extends L{constructor(...e){super(...e),this.items=[],this.selectedCategory=`all`,this.now=new Date}static{this.styles=s(`:host{max-width:100%;display:block}*{box-sizing:border-box}.street{scrollbar-width:thin;scrollbar-color:var(--outline) transparent;max-width:100%;margin-top:28px;overflow-x:auto}.terrace,.names{width:max-content;padding-inline:var(--gutter);gap:14px;margin:0 auto;display:flex}.terrace{align-items:flex-end;padding-top:8px}.door{background:var(--door);width:124px;color:var(--on-door);font:inherit;cursor:pointer;border:0;border-radius:62px 62px 0 0;flex-direction:column;flex:0 0 124px;justify-content:flex-start;align-items:center;padding:0;text-decoration:none;transition:opacity .2s;display:flex;position:relative}.door:focus-visible{outline-offset:-6px;outline:3px solid}.door.p1{height:236px}.door.p2{height:204px}.door.p3{height:182px}.door.p4{height:166px}.door svg{flex:none;margin-top:10px}.door .month{margin-top:14px;font-size:13px;font-weight:700;line-height:1}.door .day{letter-spacing:-.03em;margin-top:4px;font-size:44px;font-weight:800;line-height:1}.door .knob{background:currentColor;border-radius:50%;width:9px;height:9px;position:absolute;bottom:14px;right:12px}.pavement{background:var(--paper);min-width:max-content}.names{padding-block:14px 8px}.names div{width:124px;color:var(--ink);word-break:auto-phrase;overflow-wrap:anywhere;text-wrap:balance;flex:0 0 124px;font-size:14px;font-weight:700;line-height:1.45;transition:opacity .2s}.dim{opacity:.18}.door.dim{cursor:default;pointer-events:none}.weather_warning{--door:var(--door-weather);--on-door:var(--on-door-weather)}.transport{--door:var(--door-transport);--on-door:var(--on-door-transport)}.living{--door:var(--door-living);--on-door:var(--on-door-living)}.visa{--door:var(--door-visa);--on-door:var(--on-door-visa)}.event{--door:var(--door-event);--on-door:var(--on-door-event)}.other{--door:var(--door-other);--on-door:var(--on-door-other)}@media (prefers-reduced-motion:reduce){.door,.names div{transition:none}}`)}emitDoorSelect(e){this.dispatchEvent(new CustomEvent(`door-select`,{detail:{key:e},bubbles:!0,composed:!0}))}render(){if(this.items.length===0)return M;let e=this.items.map(e=>{let t=K(e.category);return{item:e,cat:t,prio:ll(e.priority),deadline:ou(e.validUntil,e.validityBasis,this.now),key:`${e.editionId}/${e.id}`,headline:e.headline||`(無題)`,matched:this.selectedCategory===`all`||t===this.selectedCategory}});return k`
      <div class="street">
        <nav class="terrace" aria-label="期限の近い順のニュース">
          ${Z(e,e=>e.key,e=>{let t=e.deadline?`${e.headline}、${e.deadline.ariaLabel}`:e.headline;return k`
                <button
                  type="button"
                  class=${`door p${e.prio} ${e.cat}${e.matched?``:` dim`}`}
                  aria-label=${t}
                  aria-hidden=${e.matched?M:`true`}
                  tabindex=${e.matched?M:`-1`}
                  ?disabled=${!e.matched}
                  @click=${()=>{e.matched&&this.emitDoorSelect(e.key)}}
                >
                  ${af}
                  <span class="month">${e.deadline?.doorMonth??``}</span>
                  <span class="day">${e.deadline?.doorDay??`—`}</span>
                  <span class="knob" aria-hidden="true"></span>
                </button>
              `})}
        </nav>
        <div class="pavement">
          <div class="names" aria-hidden="true">
            ${Z(e,e=>e.key,e=>k`
                <div class=${e.matched?``:`dim`}>${e.headline}</div>
              `)}
          </div>
        </div>
      </div>
    `}};q([b({attribute:!1})],Q.prototype,`items`,void 0),q([b({type:String})],Q.prototype,`selectedCategory`,void 0),q([b({attribute:!1})],Q.prototype,`now`,void 0),Q=q([t(`news-terrace`)],Q);var of=class extends Error{constructor(e,t){super(t),this.status=e,this.name=`ApiError`}};async function sf(e){let t=await fetch(e,{cache:`no-store`});if(!t.ok){let e=await t.json().catch(()=>({}));throw new of(t.status,e.error??`HTTP ${t.status}`)}return await t.json()}function cf(e,t=``){let n=new URLSearchParams({pageSize:String(e)});return t&&n.set(`pageToken`,t),sf(`/api/editions?${n}`)}function lf(e){return sf(`/api/editions/${encodeURIComponent(e)}`)}function uf(e){return sf(`/api/calendar?${new URLSearchParams({month:e})}`)}function df(){return sf(`/api/news/active`)}var ep=5;function tp(e){return e instanceof Error?e.message:String(e)}var $=class extends L{constructor(...e){super(...e),this.activeItems=[],this.activeLoaded=!1,this.loadingActive=!1,this.editionsById=new Map,this.feedIds=[],this.nextPageToken=``,this.feedLoaded=!1,this.months=new Map,this.failedMonths=new Set,this.selectedEditionId=dc,this.calendarOpen=!1,this.selectedCategory=`all`,this.loadingEditionId=null,this.loadingMore=!1,this.errorMessage=``,this.moreErrorMessage=``,this.pendingMonths=new Set}static{this.styles=s(`:host{background:var(--paper);min-height:100vh;color:var(--ink);flex-direction:column;display:flex}*{box-sizing:border-box}button{font:inherit;color:inherit;cursor:pointer}:focus-visible{outline:3px solid var(--ink);outline-offset:3px}.loading-bar{z-index:30;--md-linear-progress-track-height:3px;--md-linear-progress-active-indicator-height:3px;width:100%;display:block;position:fixed;top:0;left:0;right:0}.wrap{width:100%;max-width:calc(var(--content) + var(--gutter) * 2);padding-inline:var(--gutter);margin:0 auto}.top{background:var(--sky)}.top.no-terrace{padding-bottom:36px}.bar{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px 24px;padding-top:20px;display:flex}.brand{font-size:17px;font-weight:800}.views{gap:4px;max-width:100%;display:flex}.views button{background:var(--paper);white-space:nowrap;border:0;border-radius:8px;height:44px;padding:0 18px;font-size:14px;font-weight:700}.views button:first-child{border-radius:22px 8px 8px 22px}.views button:last-child{border-radius:8px 22px 22px 8px}.views button[aria-pressed=true]{background:var(--ink);color:#fff;border-radius:22px}h1{letter-spacing:-.02em;margin:52px 0 0;font-size:clamp(34px,5vw,60px);font-weight:800;line-height:1.25}.intro{margin:10px 0 0;font-size:16px}.main{flex:1;padding-block:32px 72px}.chips{flex-wrap:wrap;gap:8px;display:flex}.chips button{border:1.5px solid var(--outline);background:var(--paper);border-radius:8px;align-items:center;gap:9px;height:44px;padding:0 16px 0 14px;font-size:14px;font-weight:700;transition:border-radius .2s;display:flex}.chips button[aria-pressed=true]{border-color:var(--ink);background:var(--sky);border-radius:22px}.mini{background:var(--door);border-radius:7px 7px 0 0;flex:none;width:14px;height:19px}.weather_warning{--door:var(--door-weather)}.transport{--door:var(--door-transport)}.living{--door:var(--door-living)}.visa{--door:var(--door-visa)}.event{--door:var(--door-event)}.other{--door:var(--door-other)}.group{margin-top:56px}.group:first-child{margin-top:12px}.group h2{border-bottom:3px solid var(--ink);margin:0;padding-bottom:12px;font-size:26px;font-weight:800;line-height:1.3}.single-edition{border-top:3px solid var(--ink);margin-top:12px}.status-banner{border-top:1px solid var(--line);border-bottom:1px solid var(--line);color:var(--ink-soft);margin-top:16px;padding:20px 0;font-size:16px}.status-banner.error{background:var(--md-sys-color-error-container);color:var(--md-sys-color-on-error-container);border:0;border-radius:20px;padding:20px 24px;font-weight:700}.empty-state{flex-direction:column;align-items:flex-start;gap:20px;margin-top:24px;padding:24px 0;display:flex}.empty-state p{margin:0;font-size:18px;font-weight:700}.primary-btn{background:var(--ink);color:#fff;border:0;border-radius:24px;height:48px;padding:0 24px;font-size:15px;font-weight:700}.feed-footer{color:var(--ink-soft);flex-direction:column;align-items:center;gap:12px;margin-top:40px;font-size:15px;display:flex}.feed-footer p{margin:0}.feed-footer .more-error{color:var(--md-sys-color-error);font-weight:700}.foot{background:var(--sky);font-size:14px}.foot .wrap{padding-block:24px}@media (width<=420px){.views button{padding:0 14px}}@media (prefers-reduced-motion:reduce){.chips button{transition:none}}`)}connectedCallback(){super.connectedCallback(),this.loadActiveNews()}get latestEditionId(){return this.feedIds[0]??du(this.activeItems)}get showActive(){return this.selectedEditionId===dc}get showAll(){return this.selectedEditionId===el}getFeed(){return this.feedIds.flatMap(e=>this.editionsById.get(e)??[])}getSelectedEdition(){if(!(this.showActive||this.showAll))return this.editionsById.get(this.selectedEditionId)}storeEditions(e){let t=new Map(this.editionsById);for(let n of e)t.set(n.editionId,n);this.editionsById=t}async loadActiveNews(){if(!this.loadingActive){this.loadingActive=!0,this.errorMessage=``;try{let e=await df();this.activeItems=e.items,this.activeLoaded=!0}catch(e){this.showActive&&(this.errorMessage=tp(e))}finally{this.loadingActive=!1}}}async loadInitialFeed(){if(!(this.loadingMore||this.feedLoaded)){this.loadingMore=!0,this.errorMessage=``,this.moreErrorMessage=``;try{let e=await cf(ep);this.storeEditions(e.editions),this.feedIds=e.editions.map(e=>e.editionId),this.nextPageToken=e.nextPageToken,this.feedLoaded=!0}catch(e){this.showAll&&(this.errorMessage=tp(e))}finally{this.loadingMore=!1}}}async loadMore(){if(!this.loadingMore&&this.nextPageToken){this.loadingMore=!0,this.moreErrorMessage=``;try{let e=await cf(ep,this.nextPageToken);this.storeEditions(e.editions),this.feedIds=[...new Set([...this.feedIds,...e.editions.map(e=>e.editionId)])],this.nextPageToken=e.nextPageToken}catch(e){this.moreErrorMessage=tp(e)}finally{this.loadingMore=!1}}}async loadEdition(e){if(!this.editionsById.has(e)){this.loadingEditionId=e;try{let t=await lf(e);this.storeEditions([t.edition])}catch(t){if(this.selectedEditionId!==e)return;this.errorMessage=t instanceof of&&t.status===404?`このエディションは保存期間が過ぎたため表示できません。`:tp(t)}finally{this.loadingEditionId===e&&(this.loadingEditionId=null)}}}async loadMonth(e){if(!this.pendingMonths.has(e)&&(!this.months.has(e)||lc(e))){this.pendingMonths.add(e),this.failedMonths=new Set([...this.failedMonths].filter(t=>t!==e));try{let t=await uf(e);this.months=new Map(this.months).set(e,t.editions)}catch{this.months.has(e)||(this.failedMonths=new Set(this.failedMonths).add(e))}finally{this.pendingMonths.delete(e)}}}selectEdition(e){this.calendarOpen=!1,this.selectedEditionId=e,this.errorMessage=``,window.scrollTo(0,0),e===`__active__`?this.loadActiveNews():e===`__all__`?this.feedLoaded||this.loadInitialFeed():this.loadEdition(e)}openCalendar(){this.calendarOpen=!0,window.scrollTo(0,0)}closeCalendar(){this.calendarOpen=!1,window.scrollTo(0,0)}handleEditionSelect(e){this.selectEdition(e.detail.editionId)}handleMonthRequest(e){this.loadMonth(e.detail.month)}handleDoorSelect(e){let t=e.detail.key,n=this.renderRoot.querySelectorAll(`news-card`);for(let e of n)if(e.getAttribute(`data-item-key`)===t){let t=typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;e.scrollIntoView({behavior:t?`auto`:`smooth`,block:`start`});break}}get loading(){return this.loadingActive||this.loadingMore||this.loadingEditionId!==null}getCalendarBackLabel(){return this.showActive?`いま有効なニュース`:this.showAll?`すべてのニュース`:`ニュースに戻る`}renderViewNav(){return k`
      <div class="bar">
        <div class="brand">アイルランドニュース</div>
        <nav class="views" aria-label="表示の切り替え">
          <button
            type="button"
            aria-pressed=${String(this.showActive&&!this.calendarOpen)}
            @click=${()=>this.selectEdition(dc)}
          >
            いま有効
          </button>
          <button
            type="button"
            aria-pressed=${String(this.showAll&&!this.calendarOpen)}
            @click=${()=>this.selectEdition(el)}
          >
            すべて
          </button>
          <button
            type="button"
            aria-pressed=${String(this.calendarOpen)}
            @click=${this.openCalendar}
          >
            日付で探す
          </button>
        </nav>
      </div>
    `}renderFeedFooter(){return!this.showAll||!this.feedLoaded||this.feedIds.length===0?M:k`
      <div class="feed-footer">
        ${this.moreErrorMessage?k`<p class="more-error" role="alert">
              読み込みエラー: ${this.moreErrorMessage}
            </p>`:M}
        ${this.nextPageToken?k`
              <md-outlined-button
                type="button"
                ?disabled=${this.loadingMore}
                @click=${this.loadMore}
              >
                ${this.loadingMore?`読み込み中...`:`もっと見る`}
              </md-outlined-button>
            `:k`<p>すべて読み込みました。</p>`}
      </div>
    `}renderActiveMain(e,t,n,r){if(this.errorMessage)return k`
        <section class="status-banner error" role="alert">
          読み込みエラー: ${this.errorMessage}
        </section>
      `;if(this.loadingActive&&!this.activeLoaded)return k`
        <section class="status-banner" role="status">
          ニュースを読み込み中...
        </section>
      `;if(this.activeLoaded&&e.length===0)return k`
        <section class="empty-state" role="status">
          <p>現在有効なニュースはありません。</p>
          <button
            type="button"
            class="primary-btn"
            @click=${this.openCalendar}
          >
            日付で探す
          </button>
        </section>
      `;let i=cu(t===`all`?e:e.filter(e=>K(e.category)===t),r);return k`
      <div class="chips" role="group" aria-label="分野で絞り込む">
        <button
          type="button"
          aria-pressed=${String(t===`all`)}
          @click=${()=>{this.selectedCategory=`all`}}
        >
          すべての分野
        </button>
        ${n.map(e=>k`
            <button
              type="button"
              aria-pressed=${String(t===e)}
              @click=${()=>{this.selectedCategory=e}}
            >
              <span class=${`mini ${e}`} aria-hidden="true"></span>
              ${nl[e]}
            </button>
          `)}
      </div>

      ${i.map(e=>k`
          <section class="group">
            <h2>${e.group}</h2>
            ${Z(e.items,e=>`${e.editionId}/${e.id}`,e=>k`
                <news-card
                  data-item-key=${`${e.editionId}/${e.id}`}
                  .item=${e}
                  .now=${r}
                ></news-card>
              `)}
          </section>
        `)}
    `}renderAllMain(e,t){if(this.errorMessage)return k`
        <section class="status-banner error" role="alert">
          読み込みエラー: ${this.errorMessage}
        </section>
      `;let n=e.filter(e=>(e.items??[]).length>0);return this.loadingMore&&n.length===0?k`
        <section class="status-banner" role="status">
          ニュースを読み込み中...
        </section>
      `:this.feedLoaded&&this.feedIds.length===0?k`
        <section class="status-banner" role="status">
          まだニュースエディションが保存されていません。収集ジョブの実行後に表示されます。
        </section>
      `:this.feedLoaded&&n.length===0?k`
        <section class="status-banner" role="status">
          表示できるニュースはありません。
        </section>
      `:k`
      ${n.map(e=>k`
          <section class="group">
            <h2>${ed(e.editionId,t)}</h2>
            ${Z(e.items??[],t=>`${e.editionId}/${t.id}`,n=>k`
                <news-card
                  .item=${{...n,editionId:e.editionId}}
                  .now=${t}
                ></news-card>
              `)}
          </section>
        `)}
      ${this.renderFeedFooter()}
    `}renderSingleEditionMain(e,t){if(this.errorMessage)return k`
        <section class="status-banner error" role="alert">
          読み込みエラー: ${this.errorMessage}
        </section>
      `;if(this.loadingEditionId!==null&&!e)return k`
        <section class="status-banner" role="status">
          ニュースを読み込み中...
        </section>
      `;let n=e?.items??[];if(n.length===0)return k`
        <section class="status-banner" role="status">
          表示できるニュースはありません。
        </section>
      `;let r=e?.editionId??this.selectedEditionId;return k`
      <section class="single-edition" aria-label="ニュース一覧">
        ${Z(n,e=>`${r}/${e.id}`,e=>k`
            <news-card
              .item=${{...e,editionId:r}}
              .now=${t}
            ></news-card>
          `)}
      </section>
    `}render(){if(this.calendarOpen)return k`
        ${this.loading?k`<md-linear-progress
              indeterminate
              class="loading-bar"
            ></md-linear-progress>`:M}
        <edition-calendar
          .months=${this.months}
          .failedMonths=${this.failedMonths}
          .latestEditionId=${this.latestEditionId}
          .selectedEditionId=${this.selectedEditionId}
          .backLabel=${this.getCalendarBackLabel()}
          @edition-select=${this.handleEditionSelect}
          @month-request=${this.handleMonthRequest}
          @calendar-close=${this.closeCalendar}
        ></edition-calendar>
      `;let e=new Date,t=su(this.activeItems),n=new Set(t.map(e=>K(e.category))),r=tl.filter(e=>n.has(e)),i=this.selectedCategory!==`all`&&n.has(this.selectedCategory)?this.selectedCategory:`all`,a=du(t),o=a?td(a):``,s=this.showActive&&t.length>0,c=this.showAll?this.getFeed():[],l=this.getSelectedEdition();return k`
      ${this.loading?k`<md-linear-progress
            indeterminate
            class="loading-bar"
          ></md-linear-progress>`:M}

      <header class=${`top${s?``:` no-terrace`}`}>
        <div class="wrap">
          ${this.renderViewNav()}
          ${this.showActive?t.length>0?k`
                  <h1>期限の近い順に${t.length}件</h1>
                  <p class="intro">
                    ${o}背の高いドアほど重要なニュースです。
                  </p>
                `:k`<h1>いま有効なニュース</h1>`:this.showAll?k`<h1>すべてのニュース</h1>`:k`
                  <h1>${ed(this.selectedEditionId,e)}</h1>
                  <edition-summary .edition=${l}></edition-summary>
                `}
        </div>

        ${s?k`
              <news-terrace
                .items=${t}
                .selectedCategory=${i}
                .now=${e}
                @door-select=${this.handleDoorSelect}
              ></news-terrace>
            `:M}
      </header>

      <main class="wrap main">
        ${this.showActive?this.renderActiveMain(t,i,r,e):this.showAll?this.renderAllMain(c,e):this.renderSingleEditionMain(l,e)}
      </main>

      <footer class="foot">
        <div class="wrap">
          「ごろまで」は記事の内容から推定した目安です。詳しくは元の記事で確認してください。
        </div>
      </footer>
    `}};q([x()],$.prototype,`activeItems`,void 0),q([x()],$.prototype,`activeLoaded`,void 0),q([x()],$.prototype,`loadingActive`,void 0),q([x()],$.prototype,`editionsById`,void 0),q([x()],$.prototype,`feedIds`,void 0),q([x()],$.prototype,`nextPageToken`,void 0),q([x()],$.prototype,`feedLoaded`,void 0),q([x()],$.prototype,`months`,void 0),q([x()],$.prototype,`failedMonths`,void 0),q([x()],$.prototype,`selectedEditionId`,void 0),q([x()],$.prototype,`calendarOpen`,void 0),q([x()],$.prototype,`selectedCategory`,void 0),q([x()],$.prototype,`loadingEditionId`,void 0),q([x()],$.prototype,`loadingMore`,void 0),q([x()],$.prototype,`errorMessage`,void 0),q([x()],$.prototype,`moreErrorMessage`,void 0),$=q([t(`news-dashboard`)],$);