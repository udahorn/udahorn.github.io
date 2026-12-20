var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var t=globalThis,n=t.ShadowRoot&&(t.ShadyCSS===void 0||t.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,r=Symbol(),i=new WeakMap,a=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==r)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(n&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=i.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&i.set(t,e))}return e}toString(){return this.cssText}},o=e=>new a(typeof e==`string`?e:e+``,void 0,r),s=(e,...t)=>new a(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,r),c=(e,r)=>{if(n)e.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of r){let r=document.createElement(`style`),i=t.litNonce;i!==void 0&&r.setAttribute(`nonce`,i),r.textContent=n.cssText,e.appendChild(r)}},l=n?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return o(t)})(e):e,{is:u,defineProperty:d,getOwnPropertyDescriptor:f,getOwnPropertyNames:p,getOwnPropertySymbols:m,getPrototypeOf:h}=Object,g=globalThis,_=g.trustedTypes,v=_?_.emptyScript:``,y=g.reactiveElementPolyfillSupport,b=(e,t)=>e,x={toAttribute(e,t){switch(t){case Boolean:e=e?v:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},S=(e,t)=>!u(e,t),C={attribute:!0,type:String,converter:x,reflect:!1,useDefault:!1,hasChanged:S};Symbol.metadata??=Symbol(`metadata`),g.litPropertyMetadata??=new WeakMap;var w=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=C){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&d(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=f(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??C}static _$Ei(){if(this.hasOwnProperty(b(`elementProperties`)))return;let e=h(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(b(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b(`properties`))){let e=this.properties,t=[...p(e),...m(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(l(e))}else e!==void 0&&t.push(l(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return c(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?x:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?x:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??S)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};w.elementStyles=[],w.shadowRootOptions={mode:`open`},w[b(`elementProperties`)]=new Map,w[b(`finalized`)]=new Map,y?.({ReactiveElement:w}),(g.reactiveElementVersions??=[]).push(`2.1.2`);var ee=globalThis,te=e=>e,T=ee.trustedTypes,ne=T?T.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,re=`$lit$`,ie=`lit$${Math.random().toFixed(9).slice(2)}$`,E=`?`+ie,ae=`<${E}>`,oe=document,se=()=>oe.createComment(``),ce=e=>e===null||typeof e!=`object`&&typeof e!=`function`,le=Array.isArray,ue=e=>le(e)||typeof e?.[Symbol.iterator]==`function`,de=`[ 	
\f\r]`,fe=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,pe=/-->/g,me=/>/g,he=RegExp(`>|${de}(?:([^\\s"'>=/]+)(${de}*=${de}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`,`g`),ge=/'/g,_e=/"/g,ve=/^(?:script|style|textarea|title)$/i,ye=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),D=ye(1),O=ye(2),be=Symbol.for(`lit-noChange`),xe=Symbol.for(`lit-nothing`),Se=new WeakMap,Ce=oe.createTreeWalker(oe,129);function we(e,t){if(!le(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return ne===void 0?t:ne.createHTML(t)}var Te=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=fe;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===fe?c[1]===`!--`?o=pe:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=he):(ve.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=he):o=me:o===he?c[0]===`>`?(o=i??fe,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?he:c[3]===`"`?_e:ge):o===_e||o===ge?o=he:o===pe||o===me?o=fe:(o=he,i=void 0);let d=o===he&&e[t+1].startsWith(`/>`)?` `:``;a+=o===fe?n+ae:l>=0?(r.push(s),n.slice(0,l)+re+n.slice(l)+ie+d):n+ie+(l===-2?t:d)}return[we(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},Ee=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=Te(t,n);if(this.el=e.createElement(l,r),Ce.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=Ce.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(re)){let t=u[o++],n=i.getAttribute(e).split(ie),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?it:r[1]===`?`?at:r[1]===`@`?ot:rt}),i.removeAttribute(e)}else e.startsWith(ie)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(ve.test(i.tagName)){let e=i.textContent.split(ie),t=e.length-1;if(t>0){i.textContent=T?T.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],se()),Ce.nextNode(),c.push({type:2,index:++a});i.append(e[t],se())}}}else if(i.nodeType===8){if(i.data===E)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(ie,e+1))!==-1;)c.push({type:7,index:a}),e+=ie.length-1}}a++}}static createElement(e,t){let n=oe.createElement(`template`);return n.innerHTML=e,n}};function et(e,t,n=e,r){if(t===be)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=ce(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=et(e,i._$AS(e,t.values),i,r)),t}var tt=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??oe).importNode(t,!0);Ce.currentNode=r;let i=Ce.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new nt(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new st(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=Ce.nextNode(),a++)}return Ce.currentNode=oe,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},nt=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=xe,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=et(this,e,t),ce(e)?e===xe||e==null||e===``?(this._$AH!==xe&&this._$AR(),this._$AH=xe):e!==this._$AH&&e!==be&&this._(e):e._$litType$===void 0?e.nodeType===void 0?ue(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==xe&&ce(this._$AH)?this._$AA.nextSibling.data=e:this.T(oe.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=Ee.createElement(we(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new tt(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=Se.get(e.strings);return t===void 0&&Se.set(e.strings,t=new Ee(e)),t}k(t){le(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(se()),this.O(se()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=te(e).nextSibling;te(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},rt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=xe,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=xe}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=et(this,e,t,0),(a=!ce(e)||e!==this._$AH&&e!==be)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=et(this,r[n+o],t,o))===be&&(s=this._$AH[o]),a||=!ce(s)||s!==this._$AH[o],s===xe?e=xe:e!==xe&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===xe?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},it=class extends rt{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===xe?void 0:e}},at=class extends rt{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==xe)}},ot=class extends rt{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=et(this,e,t,0)??xe)===be)return;let n=this._$AH,r=e===xe&&n!==xe||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==xe&&(n===xe||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},st=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){et(this,e)}};(0,ee.litHtmlPolyfillSupport)?.(Ee,nt),(ee.litHtmlVersions??=[]).push(`3.3.3`);var ct=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new nt(t.insertBefore(se(),e),e,void 0,n??{})}return i._$AI(e),i},lt=globalThis,k=class extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=ct(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return be}};k._$litElement$=!0,k.finalized=!0,lt.litElementHydrateSupport?.({LitElement:k}),(0,lt.litElementPolyfillSupport)?.({LitElement:k}),(lt.litElementVersions??=[]).push(`4.2.2`);var A=e=>(t,n)=>{n===void 0?customElements.define(e,t):n.addInitializer(()=>{customElements.define(e,t)})},ut={attribute:!0,type:String,converter:x,reflect:!1,hasChanged:S},dt=(e=ut,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function j(e){return(t,n)=>typeof n==`object`?dt(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}var ft=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function pt(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return ft(n,r,{get(){let n=e.call(this);return n===void 0&&((n=a(this))!==null||this.hasUpdated)&&t.call(this,n),n}})}return ft(n,r,{get(){return a(this)}})}}var mt=3.78,ht=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},gt=class extends k{constructor(){super(...arguments),this.color=`red`,this.offColor=`#444`,this.background=`black`,this.digits=1,this.colon=!1,this.colonValue=!1,this.pins=`top`,this.values=[0,0,0,0,0,0,0,0]}get pinInfo(){let e=e=>{let{startX:t,cols:n,bottomY:r}=this.pinPositions,i=(e-1)%n,a=1-Math.floor((e-1)/n),o=t+1.27+(a?i:n-i-1)*2.54,s=this.pins===`top`?a?r+1:1:a?r+2:0;return{number:e,x:o*mt,y:s*mt}};switch(this.digits){case 4:return[{name:`A`,...e(13),signals:[],description:`Segment A`},{name:`B`,...e(9),signals:[],description:`Segment B`},{name:`C`,...e(4),signals:[],description:`Segment C`},{name:`D`,...e(2),signals:[],description:`Segment D`},{name:`E`,...e(1),signals:[],description:`Segment E`},{name:`F`,...e(12),signals:[],description:`Segment F`},{name:`G`,...e(5),signals:[],description:`Segment G`},{name:`DP`,...e(3),signals:[],description:`Decimal Point`},{name:`DIG1`,...e(14),signals:[],description:`Digit 1 Common`},{name:`DIG2`,...e(11),signals:[],description:`Digit 2 Common`},{name:`DIG3`,...e(10),signals:[],description:`Digit 3 Common`},{name:`DIG4`,...e(6),signals:[],description:`Digit 4 Common`},{name:`COM`,...e(7),signals:[],description:`Common pin`},{name:`CLN`,...e(8),signals:[],description:`Colon`}];case 3:return[{name:`A`,...e(11),signals:[],description:`Segment A`},{name:`B`,...e(7),signals:[],description:`Segment B`},{name:`C`,...e(4),signals:[],description:`Segment C`},{name:`D`,...e(2),signals:[],description:`Segment D`},{name:`E`,...e(1),signals:[],description:`Segment E`},{name:`F`,...e(10),signals:[],description:`Segment F`},{name:`G`,...e(5),signals:[],description:`Segment G`},{name:`DP`,...e(3),signals:[],description:`Decimal Point`},{name:`DIG1`,...e(12),signals:[],description:`Digit 1 Common`},{name:`DIG2`,...e(9),signals:[],description:`Digit 2 Common`},{name:`DIG3`,...e(8),signals:[],description:`Digit 3 Common`}];case 2:return[{name:`DIG1`,...e(8),signals:[],description:`Digit 1 Common`},{name:`DIG2`,...e(7),signals:[],description:`Digit 2 Common`},{name:`A`,...e(10),signals:[],description:`Segment A`},{name:`B`,...e(9),signals:[],description:`Segment B`},{name:`C`,...e(1),signals:[],description:`Segment C`},{name:`D`,...e(4),signals:[],description:`Segment D`},{name:`E`,...e(3),signals:[],description:`Segment E`},{name:`F`,...e(6),signals:[],description:`Segment F`},{name:`G`,...e(5),signals:[],description:`Segment G`},{name:`DP`,...e(2),signals:[],description:`Decimal Point`}];default:return[{name:`COM.1`,...e(3),signals:[],description:`Common`},{name:`COM.2`,...e(8),signals:[],description:`Common`},{name:`A`,...e(7),signals:[],description:`Segment A`},{name:`B`,...e(6),signals:[],description:`Segment B`},{name:`C`,...e(4),signals:[],description:`Segment C`},{name:`D`,...e(2),signals:[],description:`Segment D`},{name:`E`,...e(1),signals:[],description:`Segment E`},{name:`F`,...e(9),signals:[],description:`Segment F`},{name:`G`,...e(10),signals:[],description:`Segment G`},{name:`DP`,...e(5),signals:[],description:`Decimal Point`}]}}static get styles(){return s`
      polygon {
        transform: scale(0.9);
        transform-origin: 50% 50%;
        transform-box: fill-box;
      }
    `}get pinPositions(){let{digits:e}=this,t=Math.ceil((e===4?14:e===3?12:10)/2);return{startX:(12.55*e-t*2.54)/2,bottomY:this.pins===`extend`?21:18,cols:t}}get yOffset(){return this.pins===`extend`?2:0}update(e){(e.has(`digits`)||e.has(`pins`))&&this.dispatchEvent(new CustomEvent(`pininfo-change`)),super.update(e)}renderDigit(e,t){let n=e=>this.values[t+e]?this.color:this.offColor;return O`
      <g transform="skewX(-8) translate(${e}, ${this.yOffset+2.4}) scale(0.81)">
        <polygon points="2 0 8 0 9 1 8 2 2 2 1 1" fill="${n(0)}" />
        <polygon points="10 2 10 8 9 9 8 8 8 2 9 1" fill="${n(1)}" />
        <polygon points="10 10 10 16 9 17 8 16 8 10 9 9" fill="${n(2)}" />
        <polygon points="8 18 2 18 1 17 2 16 8 16 9 17" fill="${n(3)}" />
        <polygon points="0 16 0 10 1 9 2 10 2 16 1 17" fill="${n(4)}" />
        <polygon points="0 8 0 2 1 1 2 2 2 8 1 9" fill=${n(5)} />
        <polygon points="2 8 8 8 9 9 8 10 2 10 1 9" fill=${n(6)} />
      </g>
      <circle cx="${e+7.4}" cy="${this.yOffset+16}" r="0.89" fill="${n(7)}" />
    `}renderColon(){let{yOffset:e}=this,t=1.5+12.7*Math.round(this.digits/2);return O`
      <g transform="skewX(-8)"  fill="${this.colonValue?this.color:this.offColor}">
        <circle cx="${t}" cy="${e+5.75}" r="0.89" />
        <circle cx="${t}" cy="${e+13.25}" r="0.89" />
      </g>
    `}renderPins(){let{cols:e,bottomY:t,startX:n}=this.pinPositions;return O`
      <g fill="url(#pin-pattern)" transform="translate(${n}, 0)">
        <rect height="2" width=${e*2.54} />
        <rect height="2" width=${e*2.54} transform="translate(0, ${t})" />
      </g>
    `}render(){let{digits:e,colon:t,pins:n,yOffset:r}=this,i=12.55*e,a=n===`extend`?23:22,o=[];for(let t=0;t<e;t++)o.push(this.renderDigit(3.5+t*12.7,t*8));return D`
      <svg
        width="${i}mm"
        height="${a}mm"
        version="1.1"
        viewBox="0 0 ${i} ${a}"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="pin-pattern" height="2" width="2.54" patternUnits="userSpaceOnUse">
            ${n===`extend`?O`<rect x="1.02" y="0" height="2" width="0.5" fill="#aaa" />`:O`<circle cx="1.27" cy="1" r="0.5" fill="#aaa" />`}
          </pattern>
        </defs>
        <rect x="0" y="${r}" width="${i}" height="20.5" />
        ${o}<!-- -->
        ${t?this.renderColon():null}<!-- -->
        ${n===`none`?null:this.renderPins()}
      </svg>
    `}};ht([j()],gt.prototype,`color`,void 0),ht([j()],gt.prototype,`offColor`,void 0),ht([j()],gt.prototype,`background`,void 0),ht([j({type:Number})],gt.prototype,`digits`,void 0),ht([j({type:Boolean})],gt.prototype,`colon`,void 0),ht([j({type:Boolean})],gt.prototype,`colonValue`,void 0),ht([j()],gt.prototype,`pins`,void 0),ht([j({type:Array})],gt.prototype,`values`,void 0),gt=ht([A(`wokwi-7segment`)],gt);var M=e=>({type:`analog`,channel:e}),_t=(e,t=0)=>({type:`i2c`,signal:e,bus:t}),N=(e,t=0)=>({type:`spi`,signal:e,bus:t}),vt=(e,t=0)=>({type:`usart`,signal:e,bus:t}),yt=()=>({type:`power`,signal:`GND`}),bt=e=>({type:`power`,signal:`VCC`,voltage:e}),xt=[` `,`Spacebar`];function St(e){return(typeof navigator==`object`?navigator.userAgent:``).indexOf(`Macintosh`)>=0?e.metaKey:e.ctrlKey}var Ct=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},wt=class extends k{constructor(){super(...arguments),this.xValue=0,this.yValue=0,this.pressed=!1,this.pinInfo=[{name:`VCC`,x:33,y:115.8,signals:[bt()]},{name:`VERT`,x:42.6012,y:115.8,signals:[M(0)]},{name:`HORZ`,x:52.2024,y:115.8,signals:[M(1)]},{name:`SEL`,x:61.8036,y:115.8,signals:[]},{name:`GND`,x:71.4048,y:115.8,signals:[yt()]}]}static get styles(){return s`
      #knob {
        transition: transform 0.3s;
      }

      #knob:hover {
        fill: #222;
      }

      #knob:focus {
        outline: none;
        stroke: #4d90fe;
        stroke-width: 0.5;
      }

      .controls {
        opacity: 0;
        transition: opacity 0.3s;
        cursor: pointer;
      }

      #knob:focus ~ .controls,
      #knob:hover ~ .controls {
        opacity: 1;
      }

      .controls:hover {
        opacity: 1;
      }

      .controls path {
        pointer-events: none;
      }

      .controls .region {
        pointer-events: fill;
        fill: none;
      }

      .controls .region:hover + path {
        fill: #fff;
      }

      .controls circle:hover {
        stroke: #fff;
      }

      .controls circle.pressed {
        fill: #fff;
      }
    `}render(){let{xValue:e,yValue:t}=this;return D`
      <svg
        width="27.2mm"
        height="31.8mm"
        viewBox="0 0 27.2 31.8"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <filter id="noise" primitiveUnits="objectBoundingBox">
            <feTurbulence baseFrequency="2 2" type="fractalNoise" />
            <feColorMatrix
              values=".1 0 0 0 .1
                      .1 0 0 0 .1
                      .1 0 0 0 .1
                      0 0 0 0 1"
            />
            <feComposite in2="SourceGraphic" operator="lighter" />
            <feComposite result="body" in2="SourceAlpha" operator="in" />
          </filter>
          <radialGradient id="g-knob" cx="13.6" cy="13.6" r="10.6" gradientUnits="userSpaceOnUse">
            <stop offset="0" />
            <stop offset="0.9" />
            <stop stop-color="#777" offset="1" />
          </radialGradient>
          <radialGradient
            id="g-knob-base"
            cx="13.6"
            cy="13.6"
            r="13.6"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" />
            <stop stop-color="#444" offset=".8" />
            <stop stop-color="#555" offset=".9" />
            <stop offset="1" />
          </radialGradient>
          <path
            id="pin"
            fill="silver"
            stroke="#a2a2a2"
            stroke-width=".024"
            d="M8.726 29.801a.828.828 0 00-.828.829.828.828 0 00.828.828.828.828 0 00.829-.828.828.828 0 00-.829-.829zm-.004.34a.49.49 0 01.004 0 .49.49 0 01.49.489.49.49 0 01-.49.49.49.49 0 01-.489-.49.49.49 0 01.485-.49z"
          />
        </defs>
        <path
          d="M1.3 0v31.7h25.5V0zm2.33.683a1.87 1.87 0 01.009 0 1.87 1.87 0 011.87 1.87 1.87 1.87 0 01-1.87 1.87 1.87 1.87 0 01-1.87-1.87 1.87 1.87 0 011.87-1.87zm20.5 0a1.87 1.87 0 01.009 0 1.87 1.87 0 011.87 1.87 1.87 1.87 0 01-1.87 1.87 1.87 1.87 0 01-1.87-1.87 1.87 1.87 0 011.87-1.87zm-20.5 26.8a1.87 1.87 0 01.009 0 1.87 1.87 0 011.87 1.87 1.87 1.87 0 01-1.87 1.87 1.87 1.87 0 01-1.87-1.87 1.87 1.87 0 011.87-1.87zm20.4 0a1.87 1.87 0 01.009 0 1.87 1.87 0 011.87 1.87 1.87 1.87 0 01-1.87 1.87 1.87 1.87 0 01-1.87-1.87 1.87 1.87 0 011.87-1.87zm-12.7 2.66a.489.489 0 01.004 0 .489.489 0 01.489.489.489.489 0 01-.489.489.489.489 0 01-.489-.489.489.489 0 01.485-.489zm2.57 0a.489.489 0 01.004 0 .489.489 0 01.489.489.489.489 0 01-.489.489.489.489 0 01-.489-.489.489.489 0 01.485-.489zm2.49.013a.489.489 0 01.004 0 .489.489 0 01.489.489.489.489 0 01-.489.489.489.489 0 01-.489-.489.489.489 0 01.485-.489zm-7.62.007a.489.489 0 01.004 0 .489.489 0 01.489.489.489.489 0 01-.489.489.489.489 0 01-.489-.49.489.489 0 01.485-.488zm10.2.013a.489.489 0 01.004 0 .489.489 0 01.489.489.489.489 0 01-.489.489.489.489 0 01-.489-.49.489.489 0 01.485-.488z"
          fill="#bd1e34"
        />
        <g fill="#fff" font-family="sans-serif" stroke-width=".03">
          <text text-anchor="middle" font-size="1.2" letter-spacing=".053">
            <tspan x="4.034" y="25.643">Analog</tspan>
            <tspan x="4.061" y="27.159">Joystick</tspan>
          </text>
          <text transform="rotate(-90)" text-anchor="start" font-size="1.2">
            <tspan x="-29.2" y="9.2">VCC</tspan>
            <tspan x="-29.2" y="11.74">VERT</tspan>
            <tspan x="-29.2" y="14.28">HORZ</tspan>
            <tspan x="-29.2" y="16.82">SEL</tspan>
            <tspan x="-29.2" y="19.36">GND</tspan>
          </text>
        </g>
        <ellipse cx="13.6" cy="13.7" rx="13.6" ry="13.7" fill="url(#g-knob-base)" />
        <path
          d="M48.2 65.5s.042.179-.093.204c-.094.017-.246-.077-.322-.17-.094-.115-.082-.205-.009-.285.11-.122.299-.075.299-.075s-.345-.303-.705-.054c-.32.22-.228.52.06.783.262.237.053.497-.21.463-.18-.023-.252-.167-.21-.256.038-.076.167-.122.167-.122s-.149-.06-.324.005c-.157.06-.286.19-.276.513v1.51s.162-.2.352-.403c.214-.229.311-.384.53-.366.415.026.714-.159.918-.454.391-.569.085-1.2-.178-1.29"
          fill="#fff"
        />
        <circle
          id="knob"
          cx="13.6"
          cy="13.6"
          transform="translate(${2.5*-e}, ${2.5*-t})"
          r="10.6"
          fill="url(#g-knob)"
          filter="url(#noise)"
          tabindex="0"
          @keyup=${e=>this.keyup(e)}
          @keydown=${e=>this.keydown(e)}
        />
        <g fill="none" stroke="#fff" stroke-width=".142">
          <path
            d="M7.8 31.7l-.383-.351v-1.31l.617-.656h1.19l.721.656.675-.656h1.18l.708.656.662-.656h1.25l.643.656.63-.656h1.21l.695.656.636-.656h1.17l.753.656v1.3l-.416.39"
          />
          <path
            d="M9.5 31.7l.381-.344.381.331M12.1 31.7l.381-.344.381.331M14.7 31.7l.381-.344.381.331M17.2 31.7l.381-.344.381.331"
            stroke-linecap="square"
            stroke-linejoin="bevel"
          />
        </g>
        <g class="controls" stroke-width="0.6" stroke-linejoin="bevel" fill="#aaa">
          <rect
            class="region"
            y="8.5"
            x="1"
            height="10"
            width="7"
            @mousedown=${e=>this.mousedown(e,1,0)}
            @mouseup=${()=>this.mouseup(!0,!1)}
          />
          <path d="m 7.022,11.459 -3.202,2.497 3.202,2.497" />

          <rect
            class="region"
            y="1.38"
            x="7.9"
            height="7"
            width="10"
            @mousedown=${e=>this.mousedown(e,0,1)}
            @mouseup=${()=>this.mouseup(!1,!0)}
          />
          <path d="m 16.615,7.095 -2.497,-3.202 -2.497,3.202" />

          <rect
            class="region"
            y="8.5"
            x="18"
            height="10"
            width="7"
            @mousedown=${e=>this.mousedown(e,-1,0)}
            @mouseup=${()=>this.mouseup(!0,!1)}
          />
          <path d="m 19.980,16.101 3.202,-2.497 -3.202,-2.497" />

          <rect
            class="region"
            y="17"
            x="7.9"
            height="7"
            width="10"
            @mousedown=${e=>this.mousedown(e,0,-1)}
            @mouseup=${()=>this.mouseup(!1,!0)}
          />
          <path d="m 11.620,20.112 2.497,3.202 2.497,-3.202" />

          <circle
            cx="13.6"
            cy="13.6"
            r="3"
            stroke="#aaa"
            class=${this.pressed?`pressed`:``}
            @mousedown=${e=>this.press(e)}
            @mouseup=${()=>this.release()}
          />
        </g>
        <use xlink:href="#pin" x="0" />
        <use xlink:href="#pin" x="2.54" />
        <use xlink:href="#pin" x="5.08" />
        <use xlink:href="#pin" x="7.62" />
        <use xlink:href="#pin" x="10.16" />
      </svg>
    `}keydown(e){switch(e.key){case`ArrowUp`:this.yValue=1,this.valueChanged();break;case`ArrowDown`:this.yValue=-1,this.valueChanged();break;case`ArrowLeft`:this.xValue=1,this.valueChanged();break;case`ArrowRight`:this.xValue=-1,this.valueChanged()}xt.includes(e.key)&&this.press()}keyup(e){switch(e.key){case`ArrowUp`:case`ArrowDown`:this.yValue=0,this.valueChanged();break;case`ArrowLeft`:case`ArrowRight`:this.xValue=0,this.valueChanged()}xt.includes(e.key)&&this.release()}mousedown(e,t,n){t&&(this.xValue=t),n&&(this.yValue=n),this.valueChanged(),this.knob?.focus(),e.preventDefault()}mouseup(e,t){e&&(this.xValue=0),t&&(this.yValue=0),this.valueChanged(),this.knob?.focus()}press(e){this.pressed=!0,this.dispatchEvent(new InputEvent(`button-press`)),this.knob?.focus(),e?.preventDefault()}release(){this.pressed=!1,this.dispatchEvent(new InputEvent(`button-release`)),this.knob?.focus()}valueChanged(){this.dispatchEvent(new InputEvent(`input`))}};Ct([j({type:Number})],wt.prototype,`xValue`,void 0),Ct([j({type:Number})],wt.prototype,`yValue`,void 0),Ct([j()],wt.prototype,`pressed`,void 0),Ct([pt(`#knob`)],wt.prototype,`knob`,void 0),wt=Ct([A(`wokwi-analog-joystick`)],wt);var Tt=O`
  <pattern id="pins-female" width="2.54" height="2.54" patternUnits="userSpaceOnUse">
    <rect x="0" y="0" width="2.54" height="2.54" fill="#333"></rect>
    <rect x="1.079" y="0.896" width="0.762" height="0.762" style="fill: #191919"></rect>
    <path
      transform="translate(1.079, 1.658) rotate(180 0 0)"
      d="m 0 0 v 0.762 l 0.433,0.433 c 0.046,-0.046 0.074,-0.109 0.074,-0.179 v -1.27 c 0,-0.070 -0.028,-0.133 -0.074,-0.179 z"
      style="opacity: 0.25"
    ></path>
    <path
      transform="translate(1.841, 1.658) rotate(90 0 0)"
      d="m 0 0 v 0.762 l 0.433,0.433 c 0.046,-0.046 0.074,-0.109 0.074,-0.179 v -1.27 c 0,-0.070 -0.028,-0.133 -0.074,-0.179 z"
      style="opacity: 0.3; fill: #fff"
    ></path>
    <path
      transform="translate(1.841, 0.896)"
      d="m 0 0 v 0.762 l 0.433,0.433 c 0.046,-0.046 0.074,-0.109 0.074,-0.179 v -1.27 c 0,-0.070 -0.028,-0.133 -0.074,-0.179 z"
      style="opacity: 0.15; fill: #fff"
    ></path>
    <path
      transform="translate(1.079, 0.896) rotate(270 0 0)"
      d="m 0 0 v 0.762 l 0.433,0.433 c 0.046,-0.046 0.074,-0.109 0.074,-0.179 v -1.27 c 0,-0.070 -0.028,-0.133 -0.074,-0.179 z"
      style="opacity: 0.35"
    ></path>
  </pattern>
`,Et=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},en=class extends k{constructor(){super(...arguments),this.led13=!1,this.ledRX=!1,this.ledTX=!1,this.ledPower=!1,this.resetPressed=!1,this.pinInfo=[{name:`SCL`,x:90,y:9,signals:[_t(`SCL`)]},{name:`SDA`,x:100,y:9,signals:[_t(`SDA`)]},{name:`AREF`,x:109,y:9,signals:[]},{name:`GND.1`,x:119,y:9,signals:[{type:`power`,signal:`GND`}]},{name:`13`,x:129,y:9,signals:[{type:`pwm`}]},{name:`12`,x:138,y:9,signals:[{type:`pwm`}]},{name:`11`,x:148,y:9,signals:[{type:`pwm`}]},{name:`10`,x:157.5,y:9,signals:[{type:`pwm`}]},{name:`9`,x:167.5,y:9,signals:[{type:`pwm`}]},{name:`8`,x:177,y:9,signals:[{type:`pwm`}]},{name:`7`,x:190,y:9,signals:[{type:`pwm`}]},{name:`6`,x:200,y:9,signals:[{type:`pwm`}]},{name:`5`,x:209.5,y:9,signals:[{type:`pwm`}]},{name:`4`,x:219,y:9,signals:[{type:`pwm`}]},{name:`3`,x:228.5,y:9,signals:[{type:`pwm`}]},{name:`2`,x:238,y:9,signals:[{type:`pwm`}]},{name:`1`,x:247.5,y:9,signals:[vt(`TX`)]},{name:`0`,x:257.5,y:9,signals:[vt(`RX`)]},{name:`14`,x:270.5,y:9,signals:[vt(`TX`,3)]},{name:`15`,x:280,y:9,signals:[vt(`RX`,3)]},{name:`16`,x:289.5,y:9,signals:[vt(`TX`,2)]},{name:`17`,x:299,y:9,signals:[vt(`RX`,2)]},{name:`18`,x:308.5,y:9,signals:[vt(`TX`,1)]},{name:`19`,x:318.5,y:9,signals:[vt(`RX`,1)]},{name:`20`,x:328,y:9,signals:[_t(`SDA`)]},{name:`21`,x:337.5,y:9,signals:[_t(`SCL`)]},{name:`5V.1`,x:361,y:8,signals:[{type:`power`,signal:`VCC`,voltage:5}]},{name:`5V.2`,x:371,y:8,signals:[{type:`power`,signal:`VCC`,voltage:5}]},{name:`22`,x:361,y:17.5,signals:[]},{name:`23`,x:371,y:17.5,signals:[]},{name:`24`,x:361,y:27.25,signals:[]},{name:`25`,x:371,y:27.25,signals:[]},{name:`26`,x:361,y:36.75,signals:[]},{name:`27`,x:371,y:36.75,signals:[]},{name:`28`,x:361,y:46.25,signals:[]},{name:`29`,x:371,y:46.25,signals:[]},{name:`30`,x:361,y:56,signals:[]},{name:`31`,x:371,y:56,signals:[]},{name:`32`,x:361,y:65.5,signals:[]},{name:`33`,x:371,y:65.5,signals:[]},{name:`34`,x:361,y:75,signals:[]},{name:`35`,x:371,y:75,signals:[]},{name:`36`,x:361,y:84.5,signals:[]},{name:`37`,x:371,y:84.5,signals:[]},{name:`38`,x:361,y:94.25,signals:[]},{name:`39`,x:371,y:94.25,signals:[]},{name:`40`,x:361,y:103.75,signals:[]},{name:`41`,x:371,y:103.75,signals:[]},{name:`42`,x:361,y:113.5,signals:[]},{name:`43`,x:371,y:113.5,signals:[]},{name:`44`,x:361,y:123,signals:[{type:`pwm`}]},{name:`45`,x:371,y:123,signals:[{type:`pwm`}]},{name:`46`,x:361,y:132.75,signals:[{type:`pwm`}]},{name:`47`,x:371,y:132.75,signals:[]},{name:`48`,x:361,y:142.25,signals:[]},{name:`49`,x:371,y:142.25,signals:[]},{name:`50`,x:361,y:152,signals:[N(`MISO`)]},{name:`51`,x:371,y:152,signals:[N(`MOSI`)]},{name:`52`,x:361,y:161.5,signals:[N(`SCK`)]},{name:`53`,x:371,y:161.5,signals:[]},{name:`GND.4`,x:361,y:171.25,signals:[{type:`power`,signal:`GND`}]},{name:`GND.5`,x:371,y:171.25,signals:[{type:`power`,signal:`GND`}]},{name:`IOREF`,x:136,y:184.5,signals:[]},{name:`RESET`,x:145.5,y:184.5,signals:[]},{name:`3.3V`,x:155,y:184.5,signals:[{type:`power`,signal:`VCC`,voltage:3.3}]},{name:`5V`,x:164.5,y:184.5,signals:[{type:`power`,signal:`VCC`,voltage:5}]},{name:`GND.2`,x:174.25,y:184.5,signals:[{type:`power`,signal:`GND`}]},{name:`GND.3`,x:183.75,y:184.5,signals:[{type:`power`,signal:`GND`}]},{name:`VIN`,x:193.5,y:184.5,signals:[{type:`power`,signal:`VCC`}]},{name:`A0`,x:208.5,y:184.5,signals:[M(0)]},{name:`A1`,x:218,y:184.5,signals:[M(1)]},{name:`A2`,x:227.5,y:184.5,signals:[M(2)]},{name:`A3`,x:237.25,y:184.5,signals:[M(3)]},{name:`A4`,x:246.75,y:184.5,signals:[M(4)]},{name:`A5`,x:256.25,y:184.5,signals:[M(5)]},{name:`A6`,x:266,y:184.5,signals:[M(6)]},{name:`A7`,x:275.5,y:184.5,signals:[M(7)]},{name:`A8`,x:290.25,y:184.5,signals:[M(8)]},{name:`A9`,x:300,y:184.5,signals:[M(9)]},{name:`A10`,x:309.5,y:184.5,signals:[M(10)]},{name:`A11`,x:319.25,y:184.5,signals:[M(11)]},{name:`A12`,x:328.75,y:184.5,signals:[M(12)]},{name:`A13`,x:338.5,y:184.5,signals:[M(13)]},{name:`A14`,x:348,y:184.5,signals:[M(14)]},{name:`A15`,x:357.75,y:184.5,signals:[M(15)]}]}static get styles(){return s`
      text {
        font-size: 2px;
        font-family: monospace;
      }
      circle[tabindex]:hover,
      circle[tabindex]:focus {
        stroke: white;
        outline: none;
      }
    `}render(){let{ledPower:e,led13:t,ledRX:n,ledTX:r}=this;return D`
      <svg
        width="102.66mm"
        height="50.80mm"
        version="1.1"
        viewBox="-4 0 102.66 50.80"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <g id="led-body" fill="#eee">
            <rect x="0" y="0" height="1.2" width="2.6" fill="#c6c6c6" />
            <rect x="0.6" y="-0.1" width="1.35" height="1.4" stroke="#aaa" stroke-width="0.05" />
          </g>
        </defs>

        <filter id="ledFilter" x="-0.8" y="-0.8" height="2.2" width="2.8">
          <feGaussianBlur stdDeviation="0.5" />
        </filter>

        ${Tt}

        <pattern id="pin-male" width="2.54" height="4.80" patternUnits="userSpaceOnUse">
          <rect ry="0.3" rx="0.3" width="2.12" height="4.80" fill="#565656" />
          <ellipse cx="1" cy="1.13" rx="0.5" ry="0.5" fill="#aaa"></ellipse>
          <ellipse cx="1" cy="3.67" rx="0.5" ry="0.5" fill="#aaa"></ellipse>
        </pattern>

        <!-- PCB -->
        <path
          d="M2.105.075v50.653h94.068v-1.206l2.412-2.412V14.548l-2.412-2.413V2.487L93.785.075zm14.443.907a1.505 1.505 0 01.03 0 1.505 1.505 0 011.504 1.505 1.505 1.505 0 01-1.504 1.506 1.505 1.505 0 01-1.506-1.506A1.505 1.505 0 0116.548.982zm71.154 0a1.505 1.505 0 01.03 0 1.505 1.505 0 011.505 1.505 1.505 1.505 0 01-1.505 1.506 1.505 1.505 0 01-1.506-1.506A1.505 1.505 0 0187.702.982zM64.818 15.454a1.505 1.505 0 011.504 1.506 1.505 1.505 0 01-1.504 1.505 1.505 1.505 0 01-1.506-1.505 1.505 1.505 0 011.506-1.506zm0 26.532a1.505 1.505 0 011.504 1.506 1.505 1.505 0 01-1.504 1.505 1.505 1.505 0 01-1.506-1.505 1.505 1.505 0 011.506-1.506zm-49.476 4.825a1.505 1.505 0 01.03 0 1.505 1.505 0 011.505 1.504 1.505 1.505 0 01-1.506 1.506 1.505 1.505 0 01-1.505-1.506 1.505 1.505 0 011.476-1.504zm78.39 0a1.505 1.505 0 01.03 0 1.505 1.505 0 011.504 1.504 1.505 1.505 0 01-1.504 1.506 1.505 1.505 0 01-1.506-1.506 1.505 1.505 0 011.476-1.504z"
          fill="#2b6b99"
        />

        <!-- reset button -->
        <rect
          transform="rotate(269.81)"
          x="-28.046"
          y="68.977"
          width="6.2151"
          height="6.0268"
          fill="#9b9b9b"
        />
        <g fill="#e6e6e6">
          <rect transform="rotate(269.81)" x="-29.725" y="69.518" width="1.695" height=".84994" />
          <rect transform="rotate(269.81)" x="-29.741" y="71.4" width="1.695" height=".84994" />
          <rect transform="rotate(269.81)" x="-29.764" y="73.425" width="1.695" height=".84994" />
          <rect transform="rotate(269.81)" x="-21.831" y="73.59" width="1.695" height=".84994" />
          <rect transform="rotate(269.81)" x="-21.854" y="69.517" width="1.695" height=".84994" />
        </g>
        <circle
          id="reset-button"
          transform="rotate(269.81)"
          cx="-24.9"
          cy="72.092"
          r="1.5405"
          fill="#960000"
          stroke="#777"
          stroke-width="0.15"
          tabindex="0"
          @mousedown=${()=>this.down()}
          @touchstart=${()=>this.down()}
          @mouseup=${()=>this.up()}
          @mouseleave=${()=>this.leave()}
          @touchend=${()=>this.leave()}
          @keydown=${e=>xt.includes(e.key)&&this.down()}
          @keyup=${e=>xt.includes(e.key)&&this.up()}
        />

        <!-- USB Connector -->
        <g style="fill:#b3b2b2;stroke:#b3b2b2;stroke-width:0.010">
          <ellipse cx="3.84" cy="9.56" rx="1.12" ry="1.03" />
          <ellipse cx="3.84" cy="21.04" rx="1.12" ry="1.03" />
          <g fill="#000">
            <rect width="11" height="11.93" x="-0.05" y="9.72" rx="0.2" ry="0.2" opacity="0.24" />
          </g>
          <rect x="-4" y="9.37" height="11.85" width="14.46" />
          <rect x="-4" y="9.61" height="11.37" width="14.05" fill="#706f6f" />
          <rect x="-4" y="9.71" height="11.17" width="13.95" fill="#9d9d9c" />
        </g>

        <!-- Power jack -->
        <g stroke-width=".254" fill="black" transform="translate(0 -4)">
          <path
            d="m-2.58 48.53v2.289c0 0.279 0.228 0.508 0.508 0.508h1.722c0.279 0 0.508-0.228 0.508-0.508v-2.289z"
            fill="#252728"
            opacity=".3"
          />
          <path
            d="m11.334 42.946c0-0.558-0.509-1.016-1.132-1.016h-10.043v9.652h10.043c0.622 0 1.132-0.457 1.132-1.016z"
            opacity=".3"
          />
          <path
            d="m-2.072 40.914c-0.279 0-0.507 0.204-0.507 0.454v8.435c0 0.279 0.228 0.507 0.507 0.507h1.722c0.279 0 0.507-0.228 0.507-0.507v-8.435c0-0.249-0.228-0.454-0.507-0.454z"
          />
          <path
            d="m-2.58 48.784v1.019c0 0.279 0.228 0.508 0.508 0.508h1.722c0.279 0 0.508-0.228 0.508-0.508v-1.019z"
            opacity=".3"
          />
          <path
            d="m11.334 43.327c0.139 0 0.254 0.114 0.254 0.254v4.064c0 0.139-0.114 0.254-0.254 0.254"
          />
          <path
            d="m11.334 42.438c0-0.558-0.457-1.016-1.016-1.016h-10.16v8.382h10.16c0.558 0 1.016-0.457 1.016-1.016z"
          />
          <path
            d="m10.064 49.804h-9.906v-8.382h1.880c-1.107 0-1.363 1.825-1.363 3.826 0 1.765 1.147 3.496 3.014 3.496h6.374z"
            opacity=".3"
          />
          <rect x="10.064" y="41.422" width=".254" height="8.382" fill="#ffffff" opacity=".2" />
          <path
            d="m10.318 48.744v1.059c0.558 0 1.016-0.457 1.016-1.016v-0.364c0 0.313-1.016 0.320-1.016 0.320z"
            opacity=".3"
          />
        </g>

        <!-- Pin Headers -->
        <g transform="translate(18.4 1.07)">
          <rect width="${.38+25.4}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(44.81 1.07)">
          <rect width="${20.7}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(66 1.07)">
          <rect width="${20.7}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(27.93 47.5)">
          <rect width="${20.7}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(49.63 47.5)">
          <rect width="${20.7}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(71.34 47.5)">
          <rect width="${20.7}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(90.1 0.8)">
          <rect width="${5.46}" height="${45.72}" fill="url(#pins-female)"></rect>
        </g>

        <!-- MCU -->
        <rect x="43" y="17.55" fill="#000" width="13.5" height="13.5" rx="0.5" />

        <!-- Programming Headers -->
        <g transform="translate(61.5 21.09)">
          <rect width="4.80" height="7" fill="url(#pin-male)" />
        </g>

        <!-- LEDs -->
        <g transform="translate(72.20 15.58)">
          <use xlink:href="#led-body" />
          ${e&&O`<circle cx="1.3" cy="0.55" r="1.3" fill="#80ff80" filter="url(#ledFilter)" />`}
        </g>

        <text fill="#fff">
          <tspan x="68" y="16.75">PWR</tspan>
        </text>

        <g transform="translate(26 13.86)">
          <use xlink:href="#led-body" />
          ${t&&O`<circle cx="1.3" cy="0.55" r="1.3" fill="#ff8080" filter="url(#ledFilter)" />`}
        </g>

        <g transform="translate(26 18.52)">
          <use xlink:href="#led-body" />
          ${r&&O`<circle cx="0.975" cy="0.55" r="1.3" fill="yellow" filter="url(#ledFilter)" />`}
        </g>

        <g transform="translate(26 20.75)">
          <use xlink:href="#led-body" />
          ${n&&O`<circle cx="0.975" cy="0.55" r="1.3" fill="yellow" filter="url(#ledFilter)" />`}
        </g>

        <text fill="#fff">
          <tspan x="29.4" y="15">L</tspan>
          <tspan x="29.4" y="19.8">TX</tspan>
          <tspan x="29.4" y="22">RX</tspan>
          <tspan x="26.5" y="20"></tspan>
        </text>

        <!-- Pin Labels -->
        <rect x="28.27" y="7.6" width="31.5" height="0.16" fill="#fff"></rect>
        <text fill="#fff" style="font-weight: 900">
          <tspan x="40.84" y="9.8">PWM</tspan>
        </text>

        <rect x="60.5" y="11.8" width="25.4" height="0.16" fill="#fff"></rect>
        <text fill="#fff" style="font-weight: 900">
          <tspan x="65" y="14.2">COMMUNICATION</tspan>
        </text>

        <text
          transform="translate(22.6 3.4) rotate(270 0 0)"
          fill="#fff"
          style="font-size: 2px; text-anchor: end; font-family: monospace"
        >
          <tspan x="0" dy="2.54">AREF</tspan>
          <tspan x="0" dy="2.54">GND</tspan>
          <tspan x="0" dy="2.54">13</tspan>
          <tspan x="0" dy="2.54">12</tspan>
          <tspan x="0" dy="2.54">11</tspan>
          <tspan x="0" dy="2.54">10</tspan>
          <tspan x="0" dy="2.54">9</tspan>
          <tspan x="0" dy="2.54">8</tspan>
          <tspan x="0" dy="4.08">7</tspan>
          <tspan x="0" dy="2.54">6</tspan>
          <tspan x="0" dy="2.54">5</tspan>
          <tspan x="0" dy="2.54">4</tspan>
          <tspan x="0" dy="2.54">3</tspan>
          <tspan x="0" dy="2.54">2</tspan>
          <tspan x="0" dy="2.54">TX→ 1</tspan>
          <tspan x="0" dy="2.54">RX← 0</tspan>
          <tspan x="0" dy="3.34">TX3 14</tspan>
          <tspan x="0" dy="2.54">RX3 15</tspan>
          <tspan x="0" dy="2.54">TX2 16</tspan>
          <tspan x="0" dy="2.54">RX2 17</tspan>
          <tspan x="0" dy="2.54">TX1 18</tspan>
          <tspan x="0" dy="2.54">RX1 19</tspan>
          <tspan x="0" dy="2.54">SDA 20</tspan>
          <tspan x="0" dy="2.54">SCL 21</tspan>
          <tspan x="0" dy="2.54">&#160;</tspan>
        </text>

        <rect x="36" y="41.46" width="12.44" height="0.16" fill="#fff"></rect>
        <rect x="50" y="41.46" width="39" height="0.16" fill="#fff"></rect>
        <text fill="#fff" style="font-weight: 900">
          <tspan x="39" y="40.96">POWER</tspan>
          <tspan x="65" y="40.96">ANALOG IN</tspan>
        </text>
        <text transform="translate(30.19 47) rotate(270 0 0)" fill="#fff" style="font-weight: 700">
          <tspan x="0" dy="2.54">IOREF</tspan>
          <tspan x="0" dy="2.54">RESET</tspan>
          <tspan x="0" dy="2.54">3.3V</tspan>
          <tspan x="0" dy="2.54">5V</tspan>
          <tspan x="0" dy="2.54">GND</tspan>
          <tspan x="0" dy="2.54">GND</tspan>
          <tspan x="0" dy="2.54">Vin</tspan>
          <tspan x="0" dy="3.74">A0</tspan>
          <tspan x="0" dy="2.54">A1</tspan>
          <tspan x="0" dy="2.54">A2</tspan>
          <tspan x="0" dy="2.54">A3</tspan>
          <tspan x="0" dy="2.54">A4</tspan>
          <tspan x="0" dy="2.54">A5</tspan>
          <tspan x="0" dy="2.54">A6</tspan>
          <tspan x="0" dy="2.54">A7</tspan>
          <tspan x="0" dy="3.74">A8</tspan>
          <tspan x="0" dy="2.54">A9</tspan>
          <tspan x="0" dy="2.54">A10</tspan>
          <tspan x="0" dy="2.54">A11</tspan>
          <tspan x="0" dy="2.54">A12</tspan>
          <tspan x="0" dy="2.54">A13</tspan>
          <tspan x="0" dy="1.84">A14</tspan>
          <tspan x="0" dy="1.84">A15</tspan>
          <tspan x="0" dy="2.54"></tspan>
        </text>

        <!-- Logo -->
        <text x="51.85" y="36" style="font-size:4px;font-weight:bold;line-height:1.25;fill:#fff">
          Arduino MEGA
        </text>
      </svg>
    `}down(){this.resetPressed||(this.resetPressed=!0,this.resetButton.style.stroke=`#333`,this.dispatchEvent(new CustomEvent(`button-press`,{detail:`reset`})))}up(){this.resetPressed&&(this.resetPressed=!1,this.resetButton.style.stroke=``,this.dispatchEvent(new CustomEvent(`button-release`,{detail:`reset`})))}leave(){this.resetButton.blur(),this.up()}};Et([j()],en.prototype,`led13`,void 0),Et([j()],en.prototype,`ledRX`,void 0),Et([j()],en.prototype,`ledTX`,void 0),Et([j()],en.prototype,`ledPower`,void 0),Et([j()],en.prototype,`resetPressed`,void 0),Et([pt(`#reset-button`)],en.prototype,`resetButton`,void 0),en=Et([A(`wokwi-arduino-mega`)],en);var tn=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},nn=class extends k{constructor(){super(...arguments),this.led13=!1,this.ledRX=!1,this.ledTX=!1,this.ledPower=!1,this.resetPressed=!1,this.pinInfo=[{name:`12`,x:19.7,y:4.8,signals:[N(`MISO`)]},{name:`11`,x:29.3,y:4.8,signals:[N(`MOSI`),{type:`pwm`}]},{name:`10`,x:38.9,y:4.8,signals:[N(`SS`),{type:`pwm`}]},{name:`9`,x:48.5,y:4.8,signals:[{type:`pwm`}]},{name:`8`,x:58.1,y:4.8,signals:[]},{name:`7`,x:67.7,y:4.8,signals:[]},{name:`6`,x:77.3,y:4.8,signals:[{type:`pwm`}]},{name:`5`,x:86.9,y:4.8,signals:[{type:`pwm`}]},{name:`4`,x:96.5,y:4.8,signals:[]},{name:`3`,x:106.1,y:4.8,signals:[{type:`pwm`}]},{name:`2`,x:115.7,y:4.8,signals:[]},{name:`GND.2`,x:125.3,y:4.8,signals:[{type:`power`,signal:`GND`}]},{name:`RESET.2`,x:134.9,y:4.8,signals:[]},{name:`0`,x:144.5,y:4.8,signals:[vt(`TX`)]},{name:`1`,x:154.1,y:4.8,signals:[vt(`RX`)]},{name:`13`,x:19.7,y:62.4,signals:[N(`SCK`)]},{name:`3.3V`,x:29.3,y:62.4,signals:[{type:`power`,signal:`VCC`,voltage:3.3}]},{name:`AREF`,x:38.9,y:62.4,signals:[]},{name:`A0`,x:48.5,y:62.4,signals:[M(0)]},{name:`A1`,x:58.1,y:62.4,signals:[M(1)]},{name:`A2`,x:67.7,y:62.4,signals:[M(2)]},{name:`A3`,x:77.3,y:62.4,signals:[M(3)]},{name:`A4`,x:86.9,y:62.4,signals:[M(4),_t(`SDA`)]},{name:`A5`,x:96.5,y:62.4,signals:[M(5),_t(`SCL`)]},{name:`A6`,x:106.1,y:62.4,signals:[M(6)]},{name:`A7`,x:115.7,y:62.4,signals:[M(7)]},{name:`5V`,x:125.3,y:62.4,signals:[{type:`power`,signal:`VCC`,voltage:5}]},{name:`RESET`,x:134.9,y:62.4,signals:[]},{name:`GND.1`,x:144.5,y:62.4,signals:[{type:`power`,signal:`GND`}]},{name:`VIN`,x:154.1,y:62.4,signals:[{type:`power`,signal:`VCC`}]},{name:`12.2`,x:163.7,y:43.2,signals:[N(`MISO`)],noBreadboard:!0},{name:`5V.2`,x:154.1,y:43.2,signals:[{type:`power`,signal:`VCC`,voltage:5}],noBreadboard:!0},{name:`13.2`,x:163.7,y:33.6,signals:[N(`SCK`)],noBreadboard:!0},{name:`11.2`,x:154.1,y:33.6,signals:[N(`MOSI`),{type:`pwm`}],noBreadboard:!0},{name:`RESET.3`,x:163.7,y:24,signals:[],noBreadboard:!0},{name:`GND.3`,x:154.1,y:24,signals:[{type:`power`,signal:`GND`}],noBreadboard:!0}]}static get styles(){return s`
      text {
        font-size: 1px;
        font-family: monospace;
        user-select: none;
      }

      circle[tabindex]:hover,
      circle[tabindex]:focus {
        stroke: white;
        outline: none;
      }
    `}render(){let{ledPower:e,led13:t,ledRX:n,ledTX:r}=this;return D`
      <svg
        width="44.9mm"
        height="17.8mm"
        viewBox="-1.4 0 44.9 17.8"
        font-weight="bold"
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <filter id="solderPlate" style="color-interpolation-filters:sRGB;">
            <feTurbulence result="r0" type="fractalNoise" baseFrequency="1" numOctaves="1" />
            <feComposite
              result="r1"
              in="r0"
              in2="SourceGraphic"
              operator="arithmetic"
              k1=".6"
              k2=".6"
              k3="1.2"
              k4=".25"
            />
            <feBlend result="r2" in="r1" in2="SourceGraphic" mode="luminosity" />
            <feComposite result="r3" in="r2" in2="SourceGraphic" operator="in" />
          </filter>
          <pattern id="pins-tqfp-0.5mm" width="1" height=".5" patternUnits="userSpaceOnUse">
            <rect fill="#333" width="1" height=".2" y=".17" />
          </pattern>
          <pattern id="pins-pth-0.75" width="2.54" height="2.54" patternUnits="userSpaceOnUse">
            <circle r=".75" cx="1.27" cy="1.27" fill="#333" filter="url(#solderPlate)" />
            <g stroke="#333" stroke-width=".05" paint-order="stroke fill">
              <circle r=".375" cx="1.27" cy="1.27" fill="#eee" />
            </g>
          </pattern>
          <pattern id="pins-pth-1.00" width="2.54" height="2.54" patternUnits="userSpaceOnUse">
            <circle r=".75" cx="1.27" cy="1.27" fill="#333" filter="url(#solderPlate)" />
            <g stroke="#333" stroke-width=".05" paint-order="stroke fill">
              <circle r=".5" cx="1.27" cy="1.27" fill="#eee" />
            </g>
          </pattern>
          <g id="led-body" fill="#eee">
            <rect x="0" y="0" height="1.2" width="2.6" fill="#333" filter="url(#solderPlate)" />
            <rect x=".6" y="-0.1" width="1.35" height="1.4" stroke="#aaa" stroke-width=".05" />
          </g>
          <filter id="ledFilter" x="-0.8" y="-0.8" height="2.2" width="2.8">
            <feGaussianBlur stdDeviation=".5" />
          </filter>
        </defs>

        <!-- PCB -->
        <g id="pcb" fill="#fff">
          <rect width="43.5" height="17.8" x="0" y="0" fill="#1b7e84" />
          <circle cx="1" cy="1" r=".889" />
          <circle cx="42.42" cy="1" r=".889" />
          <circle cx="42.42" cy="16.6" r=".889" />
          <circle cx="1" cy="16.6" r=".889" />
        </g>

        <!-- silkscreen -->
        <g id="silkscreen" fill="#eee" text-anchor="middle">
          <rect x="30.48" y="0" width="2.54" height="3.2" />
          <rect x="35.56" y="14.6" width="2.54" height="3.2" />
          <g fill="#1b7e84" transform="translate(1.27 1.27)">
            <circle r=".85" cx="30.48" />
            <circle r=".85" cx="35.56" cy="15.24" />
          </g>
          <g transform="translate(1.27 3)">
            <text x="2.54">D12</text>
            <text x="5.08">D11</text>
            <text x="7.62">D10</text>
            <text x="10.16">D9</text>
            <text x="12.7">D8</text>
            <text x="15.24">D7</text>
            <text x="17.78">D6</text>
            <text x="20.32">D5</text>
            <text x="22.86">D4</text>
            <text x="25.4">D3</text>
            <text x="27.94">D2</text>
            <text x="30.48" fill="#1b7e84">GND</text>
            <text x="33.02">RST</text>
            <text x="35.56" font-size="200%">↓</text>
            <text x="35.56" y="1">RX0</text>
            <text x="38.1" font-size="200%">↑</text>
            <text x="38.1" y="1">TX1</text>
          </g>
          <g transform="translate(1.27 15.5)">
            <text x="2.54">D13</text>
            <text x="5.08">3V3</text>
            <text x="7.62">AREF</text>
            <text x="10.16">A0</text>
            <text x="12.7">A1</text>
            <text x="15.24">A2</text>
            <text x="17.78">A3</text>
            <text x="20.32">A4</text>
            <text x="22.86">A5</text>
            <text x="25.4">A6</text>
            <text x="27.94">A7</text>
            <text x="30.48">5V</text>
            <text x="33.02">RST</text>
            <text x="35.56" fill="#1b7e84">GND</text>
            <text x="38.1">VIN</text>
          </g>
          <g transform="rotate(90)">
            <text x="8.7" y="-22.5">RESET</text>
            <text x="5.6" y="-32.2">TX</text>
            <text x="5.6" y="-30.7" font-size="200%">↓</text>
            <text x="7.6" y="-32.2">RX</text>
            <text x="7.6" y="-30.7" font-size="200%">↑</text>
            <text x="9.6" y="-30.7">ON</text>
            <text x="11.6" y="-30.7">L</text>
          </g>
        </g>

        <!-- MCU -->
        <g id="mcu" transform="rotate(45 -2.978 23.39)">
          <g fill="url(#pins-tqfp-0.5mm)" filter="url(#solderPlate)">
            <rect x="-2.65" y="-1.975" width="5.3" height="3.95" />
            <rect x="-2.65" y="-1.975" width="5.3" height="3.95" transform="rotate(90)" />
          </g>
          <rect x="-2.275" y="-2.275" width="4.55" height="4.55" fill="#444" />
          <circle transform="rotate(45)" cx=".012" cy="-2.5" r=".35" fill="#222" />
        </g>

        <!-- pins -->
        <g id="pins" fill="url(#pins-pth-0.75)">
          <g id="pins-pin1" fill="#333" filter="url(#solderPlate)">
            <rect x="${38.495}" y="${.395}" width="1.75" height="1.75" />
            <rect x="${38.495}" y="${16.51-.875}" width="1.75" height="1.75" />
          </g>
          <rect x="2.54" width="${38.1}" height="2.54" />
          <rect x="2.54" y="${15.24}" width="${38.1}" height="2.54" />
        </g>

        <!-- programming header -->
        <g id="pgm-header" fill="url(#pins-pth-1.00)" stroke="#eee" stroke-width=".1">
          <g id="pgm-pin1" stroke="none" fill="#333" filter="url(#solderPlate)">
            <rect x="${16.5*2.54-.875}" y="${10.555}" width="1.75" height="1.75" />
          </g>
          <rect x="${38.1}" y="${5.08}" width="${5.08}" height="${7.62}" />
        </g>

        <!-- USB mini type B -->
        <g id="usb-mini-b" stroke-width=".1" paint-order="stroke fill">
          <g fill="#333" filter="url(#solderPlate)">
            <rect x=".3" y="3.8" width="1.6" height="9.8" />
            <rect x="5.5" y="3.8" width="1.6" height="9.8" />
            <rect x="7.3" y="7.07" width="1.1" height=".48" />
            <rect x="7.3" y="7.82" width="1.1" height=".48" />
            <rect x="7.3" y="8.58" width="1.1" height=".48" />
            <rect x="7.3" y="9.36" width="1.1" height=".48" />
            <rect x="7.3" y="10.16" width="1.1" height=".48" />
          </g>
          <rect x="-1.4" y="4.8" width="8.9" height="7.8" fill="#999" stroke-width=".26" />
          <rect x="-1.25" y="5" width="8.6" height="7.4" fill="#ccc" stroke="#bbb" />
          <g fill="none" stroke="#333" stroke-width=".26" stroke-linecap="round">
            <path d="m2.6 5.9h-3.3v0.9h3.3m0 3.7h-3.3v0.9h3.3M-0.6 7.6l4.3 0.3v1.5l-4.3 0.3" />
            <path d="m3.3 7.9v1.5" stroke-width="1" stroke-linecap="butt" />
            <path d="m6 6.4v4.5" stroke-width=".35" />
          </g>
        </g>

        <!-- LEDs -->
        <g transform="translate(27.7 5)">
          <use xlink:href="#led-body" />
          ${r&&O`<circle cx="1.3" cy=".55" r="1.3" fill="#ff8080" filter="url(#ledFilter)" />`}
        </g>
        <g transform="translate(27.7 7)">
          <use xlink:href="#led-body" />
          ${n&&O`<circle cx="1.3" cy=".55" r="1.3" fill="#80ff80" filter="url(#ledFilter)" />`}
        </g>
        <g transform="translate(27.7 9)">
          <use xlink:href="#led-body" />
          ${e&&O`<circle cx="1.3" cy=".55" r="1.3" fill="#80ff80" filter="url(#ledFilter)" />`}
        </g>
        <g transform="translate(27.7 11)">
          <use xlink:href="#led-body" />
          ${t&&O`<circle cx="1.3" cy=".55" r="1.3" fill="#ffff80" filter="url(#ledFilter)" />`}
        </g>

        <!-- reset button -->
        <g stroke-width=".1" paint-order="fill stroke">
          <rect x="24.3" y="6.3" width="1" height="4.8" filter="url(#solderPlate)" fill="#333" />
          <rect x="23.54" y="6.8" width="2.54" height="3.8" fill="#ccc" stroke="#888" />
          <circle
            id="reset-button"
            cx="24.8"
            cy="8.7"
            r="1"
            fill="#eeb"
            stroke="#777"
            tabindex="0"
            @mousedown=${()=>this.down()}
            @touchstart=${()=>this.down()}
            @mouseup=${()=>this.up()}
            @mouseleave=${()=>this.leave()}
            @touchend=${()=>this.leave()}
            @keydown=${e=>xt.includes(e.key)&&this.down()}
            @keyup=${e=>xt.includes(e.key)&&this.up()}
          />
        </g>
      </svg>
    `}down(){this.resetPressed||(this.resetPressed=!0,this.resetButton.style.stroke=`#333`,this.dispatchEvent(new CustomEvent(`button-press`,{detail:`reset`})))}up(){this.resetPressed&&(this.resetPressed=!1,this.resetButton.style.stroke=``,this.dispatchEvent(new CustomEvent(`button-release`,{detail:`reset`})))}leave(){this.resetButton.blur(),this.up()}};tn([j()],nn.prototype,`led13`,void 0),tn([j()],nn.prototype,`ledRX`,void 0),tn([j()],nn.prototype,`ledTX`,void 0),tn([j()],nn.prototype,`ledPower`,void 0),tn([j()],nn.prototype,`resetPressed`,void 0),tn([pt(`#reset-button`)],nn.prototype,`resetButton`,void 0),nn=tn([A(`wokwi-arduino-nano`)],nn);var rn=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},an=class extends k{constructor(){super(...arguments),this.led13=!1,this.ledRX=!1,this.ledTX=!1,this.ledPower=!1,this.resetPressed=!1,this.pinInfo=[{name:`A5.2`,x:87,y:9,signals:[M(5),_t(`SCL`)]},{name:`A4.2`,x:97,y:9,signals:[M(4),_t(`SDA`)]},{name:`AREF`,x:106,y:9,signals:[]},{name:`GND.1`,x:115.5,y:9,signals:[{type:`power`,signal:`GND`}]},{name:`13`,x:125,y:9,signals:[N(`SCK`)]},{name:`12`,x:134.5,y:9,signals:[N(`MISO`)]},{name:`11`,x:144,y:9,signals:[N(`MOSI`),{type:`pwm`}]},{name:`10`,x:153.5,y:9,signals:[N(`SS`),{type:`pwm`}]},{name:`9`,x:163,y:9,signals:[{type:`pwm`}]},{name:`8`,x:173,y:9,signals:[]},{name:`7`,x:189,y:9,signals:[]},{name:`6`,x:198.5,y:9,signals:[{type:`pwm`}]},{name:`5`,x:208,y:9,signals:[{type:`pwm`}]},{name:`4`,x:217.5,y:9,signals:[]},{name:`3`,x:227,y:9,signals:[{type:`pwm`}]},{name:`2`,x:236.5,y:9,signals:[]},{name:`1`,x:246,y:9,signals:[vt(`TX`)]},{name:`0`,x:255.5,y:9,signals:[vt(`RX`)]},{name:`IOREF`,x:131,y:191.5,signals:[]},{name:`RESET`,x:140.5,y:191.5,signals:[]},{name:`3.3V`,x:150,y:191.5,signals:[{type:`power`,signal:`VCC`,voltage:3.3}]},{name:`5V`,x:160,y:191.5,signals:[{type:`power`,signal:`VCC`,voltage:5}]},{name:`GND.2`,x:169.5,y:191.5,signals:[{type:`power`,signal:`GND`}]},{name:`GND.3`,x:179,y:191.5,signals:[{type:`power`,signal:`GND`}]},{name:`VIN`,x:188.5,y:191.5,signals:[{type:`power`,signal:`VCC`}]},{name:`A0`,x:208,y:191.5,signals:[M(0)]},{name:`A1`,x:217.5,y:191.5,signals:[M(1)]},{name:`A2`,x:227,y:191.5,signals:[M(2)]},{name:`A3`,x:236.5,y:191.5,signals:[M(3)]},{name:`A4`,x:246,y:191.5,signals:[M(4),_t(`SDA`)]},{name:`A5`,x:255.5,y:191.5,signals:[M(5),_t(`SCL`)]}]}static get styles(){return s`
      text {
        font-size: 2px;
        font-family: monospace;
        user-select: none;
      }

      circle[tabindex]:hover,
      circle[tabindex]:focus {
        stroke: white;
        outline: none;
      }
    `}render(){let{ledPower:e,led13:t,ledRX:n,ledTX:r}=this;return D`
      <svg
        width="72.58mm"
        height="53.34mm"
        version="1.1"
        viewBox="-4 0 72.58 53.34"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <g id="led-body" fill="#eee">
            <rect x="0" y="0" height="1.2" width="2.6" fill="#c6c6c6" />
            <rect x="0.6" y="-0.1" width="1.35" height="1.4" stroke="#aaa" stroke-width="0.05" />
          </g>
        </defs>

        <filter id="ledFilter" x="-0.8" y="-0.8" height="2.2" width="2.8">
          <feGaussianBlur stdDeviation="0.5" />
        </filter>

        ${Tt}

        <pattern id="pin-male" width="2.54" height="4.80" patternUnits="userSpaceOnUse">
          <rect ry="0.3" rx="0.3" width="2.12" height="4.80" fill="#565656" />
          <ellipse cx="1" cy="1.13" rx="0.5" ry="0.5" fill="#aaa"></ellipse>
          <ellipse cx="1" cy="3.67" rx="0.5" ry="0.5" fill="#aaa"></ellipse>
        </pattern>

        <pattern id="mcu-leads" width="2.54" height="0.508" patternUnits="userSpaceOnUse">
          <path
            d="M 0.254,0 C 0.114,0 0,0.114 0,0.254 v 0 c 0,0.139 0,0.253 0,0.253 h 1.523 c 0,0 0,-0.114 0,-0.253 v 0 C 1.523,0.114 1.409,0 1.269,0 Z"
            fill="#ddd"
          />
        </pattern>

        <!-- PCB -->
        <path
          d="m0.999 0a1 1 0 0 0-0.999 0.999v51.34a1 1 0 0 0 0.999 0.999h64.04a1 1 0 0 0 0.999-0.999v-1.54l2.539-2.539v-32.766l-2.539-2.539v-11.43l-1.524-1.523zm14.078 0.835h0.325l0.212 0.041h0l0.105 0.021 0.300 0.124 0.270 0.180 0.229 0.229 0.180 0.270 0.017 0.042 0.097 0.234 0.01 0.023 0.050 0.252 0.013 0.066v0.325l-0.063 0.318-0.040 0.097-0.083 0.202-0 0.001-0.180 0.270-0.229 0.229-0.270 0.180-0.300 0.124-0.106 0.020-0.212 0.042h-0.325l-0.212-0.042-0.106-0.020-0.300-0.124-0.270-0.180-0.229-0.229-0.180-0.270-0 -0.001-0.083-0.202-0.040-0.097-0.063-0.318v-0.325l0.013-0.066 0.050-0.252 0.01-0.023 0.097-0.234 0.017-0.042 0.180-0.270 0.229-0.229 0.270-0.180 0.300-0.124 0.105-0.021zm50.799 15.239h0.325l0.212 0.042 0.105 0.021 0.300 0.124 0.270 0.180 0.229 0.229 0.180 0.270 0.014 0.035 0.110 0.264 0.01 0.051 0.053 0.267v0.325l-0.03 0.152-0.033 0.166-0.037 0.089-0.079 0.191-0 0.020-0.180 0.270-0.229 0.229-0.270 0.180-0.071 0.029-0.228 0.094-0.106 0.021-0.212 0.042h-0.325l-0.212-0.042-0.106-0.021-0.228-0.094-0.071-0.029-0.270-0.180-0.229-0.229-0.180-0.270-0 -0.020-0.079-0.191-0.036-0.089-0.033-0.166-0.030-0.152v-0.325l0.053-0.267 0.010-0.051 0.109-0.264 0.014-0.035 0.180-0.270 0.229-0.229 0.270-0.180 0.300-0.124 0.105-0.021zm0 27.94h0.325l0.180 0.036 0.138 0.027 0.212 0.087 0.058 0.024 0.029 0.012 0.270 0.180 0.229 0.229 0.180 0.270 0.124 0.300 0.063 0.319v0.325l-0.063 0.318-0.124 0.300-0.180 0.270-0.229 0.229-0.270 0.180-0.300 0.124-0.106 0.021-0.212 0.042h-0.325l-0.212-0.042-0.105-0.021-0.300-0.124-0.270-0.180-0.229-0.229-0.180-0.270-0.124-0.300-0.063-0.318v-0.325l0.063-0.319 0.124-0.300 0.180-0.270 0.229-0.229 0.270-0.180 0.029-0.012 0.058-0.024 0.212-0.087 0.137-0.027zm-52.07 5.080h0.325l0.212 0.041 0.106 0.021 0.300 0.124 0.270 0.180 0.229 0.229 0.121 0.182 0.058 0.087h0l0.114 0.275 0.01 0.023 0.063 0.318v0.325l-0.035 0.179-0.027 0.139-0.01 0.023-0.114 0.275h-0l-0.180 0.270-0.229 0.229-0.270 0.180-0.300 0.124-0.106 0.020-0.212 0.042h-0.325l-0.212-0.042-0.105-0.020-0.300-0.124-0.270-0.180-0.229-0.229-0.180-0.270-0.114-0.275-0.01-0.023-0.027-0.139-0.036-0.179v-0.325l0.063-0.318 0.01-0.023 0.114-0.275 0.058-0.087 0.121-0.182 0.229-0.229 0.270-0.180 0.300-0.124 0.105-0.021z"
          fill="#2b6b99"
        />

        <!-- reset button -->
        <rect x="3.816" y="1.4125" width="6.2151" height="6.0268" fill="#9b9b9b" />
        <g fill="#e6e6e6">
          <rect x="2.1368" y="1.954" width="1.695" height=".84994" />
          <rect x="2.121" y="3.8362" width="1.695" height=".84994" />
          <rect x="2.0974" y="5.8608" width="1.695" height=".84994" />
          <rect x="10.031" y="6.0256" width="1.695" height=".84994" />
          <rect x="10.008" y="1.9528" width="1.695" height=".84994" />
        </g>
        <circle
          id="reset-button"
          cx="6.9619"
          cy="4.5279"
          r="1.5405"
          fill="#960000"
          stroke="#777"
          stroke-width="0.15"
          tabindex="0"
          @mousedown=${()=>this.down()}
          @touchstart=${()=>this.down()}
          @mouseup=${()=>this.up()}
          @mouseleave=${()=>this.leave()}
          @touchend=${()=>this.leave()}
          @keydown=${e=>xt.includes(e.key)&&this.down()}
          @keyup=${e=>xt.includes(e.key)&&this.up()}
        />

        <!-- USB Connector -->
        <g style="fill:#b3b2b2;stroke:#b3b2b2;stroke-width:0.010">
          <ellipse cx="3.84" cy="9.56" rx="1.12" ry="1.03" />
          <ellipse cx="3.84" cy="21.04" rx="1.12" ry="1.03" />
          <g fill="#000">
            <rect width="11" height="11.93" x="-0.05" y="9.72" rx="0.2" ry="0.2" opacity="0.24" />
          </g>
          <rect x="-4" y="9.37" height="11.85" width="14.46" />
          <rect x="-4" y="9.61" height="11.37" width="14.05" fill="#706f6f" />
          <rect x="-4" y="9.71" height="11.17" width="13.95" fill="#9d9d9c" />
        </g>

        <!-- Power jack -->
        <g stroke-width=".254" fill="black">
          <path
            d="m-2.58 48.53v2.289c0 0.279 0.228 0.508 0.508 0.508h1.722c0.279 0 0.508-0.228 0.508-0.508v-2.289z"
            fill="#252728"
            opacity=".3"
          />
          <path
            d="m11.334 42.946c0-0.558-0.509-1.016-1.132-1.016h-10.043v9.652h10.043c0.622 0 1.132-0.457 1.132-1.016z"
            opacity=".3"
          />
          <path
            d="m-2.072 40.914c-0.279 0-0.507 0.204-0.507 0.454v8.435c0 0.279 0.228 0.507 0.507 0.507h1.722c0.279 0 0.507-0.228 0.507-0.507v-8.435c0-0.249-0.228-0.454-0.507-0.454z"
          />
          <path
            d="m-2.58 48.784v1.019c0 0.279 0.228 0.508 0.508 0.508h1.722c0.279 0 0.508-0.228 0.508-0.508v-1.019z"
            opacity=".3"
          />
          <path
            d="m11.334 43.327c0.139 0 0.254 0.114 0.254 0.254v4.064c0 0.139-0.114 0.254-0.254 0.254"
          />
          <path
            d="m11.334 42.438c0-0.558-0.457-1.016-1.016-1.016h-10.16v8.382h10.16c0.558 0 1.016-0.457 1.016-1.016z"
          />
          <path
            d="m10.064 49.804h-9.906v-8.382h1.880c-1.107 0-1.363 1.825-1.363 3.826 0 1.765 1.147 3.496 3.014 3.496h6.374z"
            opacity=".3"
          />
          <rect x="10.064" y="41.422" width=".254" height="8.382" fill="#ffffff" opacity=".2" />
          <path
            d="m10.318 48.744v1.059c0.558 0 1.016-0.457 1.016-1.016v-0.364c0 0.313-1.016 0.320-1.016 0.320z"
            opacity=".3"
          />
        </g>

        <!-- Pin Headers -->
        <g transform="translate(17.497 1.27)">
          <rect width="${.38+25.4}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(44.421 1.27)">
          <rect width="${20.7}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(26.641 49.53)">
          <rect width="${20.7}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(49.501 49.53)">
          <rect width="${.38+15.24}" height="2.54" fill="url(#pins-female)"></rect>
        </g>

        <!-- MCU -->
        <g>
          <path
            d="m64.932 41.627h-36.72c-0.209 0-0.379-0.170-0.379-0.379v-8.545c0-0.209 0.170-0.379 0.379-0.379h36.72c0.209 0 0.379 0.170 0.379 0.379v8.545c0 0.209-0.169 0.379-0.379 0.379z"
            fill="#292c2d"
          />
          <path
            d="m65.019 40.397c0 0.279-0.228 0.508-0.508 0.508h-35.879c-0.279 0-0.507 0.025-0.507-0.254v-6.338c0-0.279 0.228-0.508 0.507-0.508h35.879c0.279 0 0.508 0.228 0.508 0.508z"
            opacity=".3"
          />
          <path
            d="m65.019 40.016c0 0.279-0.228 0.508-0.508 0.508h-35.879c-0.279 0-0.507 0.448-0.507-0.508v-6.084c0-0.279 0.228-0.508 0.507-0.508h35.879c0.279 0 0.508 0.228 0.508 0.508z"
            fill="#3c4042"
          />
          <rect
            transform="translate(29.205, 32.778)"
            fill="url(#mcu-leads)"
            height="0.508"
            width="35.56"
          ></rect>
          <rect
            transform="translate(29.205, 41.159) scale(1 -1)"
            fill="url(#mcu-leads)"
            height="0.508"
            width="35.56"
          ></rect>
          <g fill="#252728">
            <circle cx="33.269" cy="36.847" r="1" />
            <circle cx="59.939" cy="36.847" r="1" />
            <path d="M65 38.05a1.13 1.13 0 010-2.26v2.27z" />
          </g>
        </g>

        <!-- Programming Headers -->
        <g transform="translate(14.1 4.4)">
          <rect width="7" height="4.80" fill="url(#pin-male)" />
        </g>

        <g transform="translate(63 27.2) rotate(270 0 0)">
          <rect width="7" height="4.80" fill="url(#pin-male)" />
        </g>

        <!-- LEDs -->
        <g transform="translate(57.3, 16.21)">
          <use xlink:href="#led-body" />
          ${e&&O`<circle cx="1.3" cy="0.55" r="1.3" fill="#80ff80" filter="url(#ledFilter)" />`}
        </g>

        <text fill="#fff">
          <tspan x="60.88" y="17.5">ON</tspan>
        </text>

        <g transform="translate(26.87,11.69)">
          <use xlink:href="#led-body" />
          ${t&&O`<circle cx="1.3" cy="0.55" r="1.3" fill="#ff8080" filter="url(#ledFilter)" />`}
        </g>

        <g transform="translate(26.9, 16.2)">
          <use xlink:href="#led-body" />
          ${r&&O`<circle cx="0.975" cy="0.55" r="1.3" fill="yellow" filter="url(#ledFilter)" />`}
        </g>

        <g transform="translate(26.9, 18.5)">
          <use xlink:href="#led-body" />
          ${n&&O`<circle cx="0.975" cy="0.55" r="1.3" fill="yellow" filter="url(#ledFilter)" />`}
        </g>

        <text fill="#fff" style="text-anchor: end">
          <tspan x="26.5" y="13">L</tspan>
          <tspan x="26.5" y="17.5">TX</tspan>
          <tspan x="26.5" y="19.8">RX</tspan>
          <tspan x="26.5" y="20">&#160;</tspan>
        </text>

        <!-- Pin Labels -->
        <rect x="28.27" y="10.34" width="36.5" height="0.16" fill="#fff"></rect>
        <text fill="#fff" style="font-weight: 900">
          <tspan x="40.84" y="9.48">DIGITAL (PWM ~)</tspan>
        </text>
        <text
          transform="translate(22.6 4) rotate(270 0 0)"
          fill="#fff"
          style="font-size: 2px; text-anchor: end; font-family: monospace"
        >
          <tspan x="0" dy="2.54">AREF</tspan>
          <tspan x="0" dy="2.54">GND</tspan>
          <tspan x="0" dy="2.54">13</tspan>
          <tspan x="0" dy="2.54">12</tspan>
          <tspan x="0" dy="2.54">~11</tspan>
          <tspan x="0" dy="2.54">~10</tspan>
          <tspan x="0" dy="2.54">~9</tspan>
          <tspan x="0" dy="2.54">8</tspan>
          <tspan x="0" dy="4.08">7</tspan>
          <tspan x="0" dy="2.54">~6</tspan>
          <tspan x="0" dy="2.54">~5</tspan>
          <tspan x="0" dy="2.54">4</tspan>
          <tspan x="0" dy="2.54">~3</tspan>
          <tspan x="0" dy="2.54">2</tspan>
          <tspan x="0" dy="2.54">TX→1</tspan>
          <tspan x="0" dy="2.54">RX←0</tspan>
          <tspan x="0" dy="2.54">&#160;</tspan>
        </text>

        <rect x="33.90" y="42.76" width="12.84" height="0.16" fill="#fff"></rect>
        <rect x="49.48" y="42.76" width="14.37" height="0.16" fill="#fff"></rect>
        <text fill="#fff" style="font-weight: 900">
          <tspan x="41" y="44.96">POWER</tspan>
          <tspan x="53.5" y="44.96">ANALOG IN</tspan>
        </text>
        <text transform="translate(29.19 49) rotate(270 0 0)" fill="#fff" style="font-weight: 700">
          <tspan x="0" dy="2.54">IOREF</tspan>
          <tspan x="0" dy="2.54">RESET</tspan>
          <tspan x="0" dy="2.54">3.3V</tspan>
          <tspan x="0" dy="2.54">5V</tspan>
          <tspan x="0" dy="2.54">GND</tspan>
          <tspan x="0" dy="2.54">GND</tspan>
          <tspan x="0" dy="2.54">Vin</tspan>
          <tspan x="0" dy="4.54">A0</tspan>
          <tspan x="0" dy="2.54">A1</tspan>
          <tspan x="0" dy="2.54">A2</tspan>
          <tspan x="0" dy="2.54">A3</tspan>
          <tspan x="0" dy="2.54">A4</tspan>
          <tspan x="0" dy="2.54">A5</tspan>
        </text>

        <!-- Logo -->
        <path
          style="fill:none;stroke:#fff;stroke-width:1.03"
          d="m 34.21393,12.01079 c -1.66494,-0.13263 -3.06393,1.83547 -2.37559,3.36182 0.66469,1.65332 3.16984,2.10396 4.36378,0.77797 1.15382,-1.13053 1.59956,-2.86476 3.00399,-3.75901 1.43669,-0.9801 3.75169,-0.0547 4.02384,1.68886 0.27358,1.66961 -1.52477,3.29596 -3.15725,2.80101 -1.20337,-0.27199 -2.06928,-1.29866 -2.56193,-2.37788 -0.6046,-1.0328 -1.39499,-2.13327 -2.62797,-2.42367 -0.2191,-0.0497 -0.44434,-0.0693 -0.66887,-0.0691 z"
        />
        <path
          style="fill:none;stroke:#fff;stroke-width:0.56"
          d="m 39.67829,14.37519 h 1.75141 m -0.89321,-0.8757 v 1.7514 m -7.30334,-0.8757 h 2.10166"
        />
        <text x="31" y="20.2" style="font-size:2.8px;font-weight:bold;line-height:1.25;fill:#fff">
          ARDUINO
        </text>

        <rect
          style="fill:none;stroke:#fff;stroke-width:0.1;stroke-dasharray:0.1, 0.1"
          width="11"
          height="5.45"
          x="45.19"
          y="11.83"
          rx="1"
          ry="1"
        />

        <text x="46.5" y="16" style="font-size:5px; line-height:1.25" fill="#fff">UNO</text>
      </svg>
    `}down(){this.resetPressed||(this.resetPressed=!0,this.resetButton.style.stroke=`#333`,this.dispatchEvent(new CustomEvent(`button-press`,{detail:`reset`})))}up(){this.resetPressed&&(this.resetPressed=!1,this.resetButton.style.stroke=``,this.dispatchEvent(new CustomEvent(`button-release`,{detail:`reset`})))}leave(){this.resetButton.blur(),this.up()}};rn([j()],an.prototype,`led13`,void 0),rn([j()],an.prototype,`ledRX`,void 0),rn([j()],an.prototype,`ledTX`,void 0),rn([j()],an.prototype,`ledPower`,void 0),rn([j()],an.prototype,`resetPressed`,void 0),rn([pt(`#reset-button`)],an.prototype,`resetButton`,void 0),an=rn([A(`wokwi-arduino-uno`)],an);var on=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},sn=60,cn=77,ln=9,un=4.7,dn=9,fn=5,pn=class extends k{constructor(){super(...arguments),this.outerHandLength=30,this.outerHandAngle=0,this.outerHandColor=`gold`,this.outerHandShape=`plain`,this.innerHandLength=30,this.innerHandAngle=0,this.innerHandColor=`silver`,this.innerHandShape=`plain`,this.handMap={outerPlainHand:e=>({xOff:ln,yOff:ln,path:`m 0 0 c 0 5 4 9 9 9 c 3.3 0 6.1 -1.7 7.7 -4.3 h 24.9 h ${e} c 1.4 -1.5 1.9 -3.6 1.8 -4.7 c 0 -1.4 -0.4 -3.2 -1.9 -4.6 h -${e} h -24.8 c -1.6 -2.7 -4.5 -4.4 -7.8 -4.4 c -5 0 -9 4.1 -9 9 z m 3.5 0 c 0 -3 2.4 -5.4 5.5 -5.4 s 5.5 2.4 5.5 5.4 s -2.5 5.4 -5.5 5.4 s -5.5 -2.4 -5.5 -5.4 z`}),outerArrowHand:e=>({xOff:ln,yOff:ln,path:`m 0 0 c 0 5 4 9 9 9 c 3.89 0 7.16 -2.42 8.43 -5.85 c 0.3 -0.58 0.78 -1.16 1.27 -1.45 c 0.6 -0.3 1.29 -0.4 1.99 -0.2 c 0 0 0 0 0 0 h 0.01 l 0.9 3.3 h 20 l ${e} -4.7 l -${e} -4.9 h -20.138 l -0.9 3.3 c -0.7 0.2 -1.4 0.1 -2 -0.2 c -0.6 -0.3 -1.1 -0.8 -1.3 -1.5 c 0 0 -0.01 0.02 -0.02 0.02 c -1.38 -3.72 -4.38 -5.72 -8.38 -5.72 c -5 0 -9 4 -9 9 z m 3.5 0 c 0 -3.1 2.5 -5.5 5.5 -5.5 s 5.5 2.5 5.5 5.5 s -2.5 5.5 -5.5 5.5 s -5.5 -2.5 -5.5 -5.5 z`}),outerOrnateHand:()=>({xOff:dn,yOff:dn,path:`m 0 0 c 0 5 4 9 9 9 c 4.951 0.028 9.683 -3.101 9.6 -7.6 c 0 0 1.1 1.4 3.3 1.2 c -0.2 1 0.3 1.2 0.3 1.2 c 0.6 -1.5 6.4 -6.3 8.6 -0.3 c -3.1 -0.3 -1.8 3.8 0.5 1.6 c 0 0 0.9 2.3 4 2.1 c -0.8 1.7 3.1 2.1 1.7 -0.4 c 0 0 2.7 -1 2.3 -3.9 c 0 0 0.8 0.6 2.6 0.6 c 2.7 0.2 6.2 -3.7 16 -2.9 l 0.6 -0.7 l -0.6 -0.8 c -8.9 0.7 -13 -2.3 -16 -3 c -1.9 0 -2.5 0.8 -2.5 0.8 c 0 0 0.3 -2.6 -2.5 -4.1 c 0.8 -0.8 0 -1.6 -0.8 -1.6 c -0.5 0 -1 0.4 -0.8 1.5 c 0 0 -2.8 -0.8 -4 2.1 c 0 0 -1.4 -2 -2.5 0.3 c 0.2 0.5 0 0.9 0.8 1.2 c 0.2 0.3 1.2 -0.2 1.2 -0.2 c 0 0 -0.6 3.2 -3.9 3 c 0 0 -2.7 0.1 -4.8 -3.3 c -0.3 0.5 -0.3 0.7 -0.3 0.7 v 0.7 c 0 0 -2.1 -0.4 -3.4 1.2 c -0.06 -4.37 -4.449 -7.347 -9.41 -7.385 c -5 0 -9 4 -9 9 z m 44 -2.2 c 2.1 1.2 4.1 1.5 4.1 1.5 c -0.4 0.7 -0.5 0.7 0 1.6 c 0 0 -2.6 0.2 -4.1 1.4 c 0 0 0.2 -1.7 -0.6 -2.2 c 1 -0.6 0.6 -2.2 0.6 -2.2 z m -2.3 -0.5 c 1.3 0.1 1.6 1.1 1.6 1.1 c 0.1 0.4 -1.2 0.8 -1.1 1.1 l 0.3 0.5 l -0.2 0.6 c 0 0.3 0.6 0.4 1.2 1 c -0.5 0.6 -0.5 1.3 -2.1 1.3 c -1.1 0 -3.1 -2.5 -4.2 -2.9 c 1.1 -0.1 2.5 -2.8 4.5 -2.8 z m -10.8 0.9 c 0.5 1 2 1.9 2 1.9 c -1.4 0.7 -2 1.7 -2 1.7 c -1 -1.2 -2.2 -1.9 -2.2 -1.9 c 1.3 -0.6 2.2 -1.8 2.2 -1.8 z m -10.1 0.4 c 1.4 0 1.5 1.1 3.656 1.552 c -2 0.3 -2.4 1.5 -3.6 1.4 c -1.5 -0.1 -1.6 -1.3 -1.6 -1.3 c 0 0 -0.2 -1.5 1.6 -1.6 c 0 0 0 0 0.1 0 z m 14.1 2.1 c 3.1 0.1 3.1 3.2 3.1 3.2 c -0.3 1.7 -2.5 2.6 -2.5 2.6 c -2.5 0.2 -3.3 -1.5 -3.3 -1.5 c 0 0 1.4 0.6 1.8 -1 c -0.4 -2 -2.2 -0.8 -2.2 -0.8 c 0.3 -2.3 3 -2.5 3 -2.5 z`}),innerPlainHand:e=>({xOff:un,yOff:un,path:`m 0 0 c 0 2.6 2.1 4.7 4.7 4.7 c 1.3 0 1.3 0 2.4 -0.4 h 2 h 27.7 h ${e} c 1.2 -1.2 1.8 -3.3 1.8 -4.3 c 0 -1 -0.7 -3.3 -1.9 -4.2 h -${e} h -27.7 h -1.9 c -0.2 0 -1.3 -0.5 -2.6 -0.5 c -2.6 0 -4.7 2.1 -4.7 4.7 z m 2.7 0 c 0 -1.1 0.9 -2 2 -2 s 2 0.9 2 2 s -0.9 2 -2 2 s -2 -0.9 -2 -2 z`}),innerArrowHand:e=>({xOff:un,yOff:un,path:`m 0 0 c 0 2.6 2.1 4.7 4.7 4.7 c 1.37 0 2.59 -0.59 3.44 -1.52 c 0.7 -0.7 1.5 -1.2 2.5 -1.5 s 2 -0.3 2.9 -0.1 l 0.46 3.37 l ${e}.44 -4.96 l -${e}.34 -5.03 l -0.75 3.53 c -0.81 0.1 -1.81 0.1 -2.71 -0.2 c -1 -0.3 -1.8 -0.8 -2.5 -1.5 c -0.86 -0.93 -2.08 -1.52 -3.44 -1.52 c -2.6 0 -4.7 2.1 -4.7 4.7 z m 2.7 0 c 0 -1.1 0.9 -2 2 -2 s 2 0.9 2 2 s -0.9 2 -2 2 s -2 -0.9 -2 -2 z`}),innerOrnateHand:()=>({xOff:fn,yOff:fn,path:`m 0 0 c 0 5 5 5 5 5 c 5 0 4.6565 -5.696 5 -2.6 l 0.028 1.101 l 1.4525 0.016 l 0.55 -1.5 c 0 0 1.05 1.55 3.3 1.75 c 2.35 0.05 3.2 -0.85 3.2 -0.85 l 0.05 0.75 l 0.95 -0.05 l -0.05 1 l 4 -2.4 c 0.4 1.35 1.75 1.5 1.75 1.5 c 0.65 0.1 1.85 -0.95 1.85 -0.95 l 0.7 1.45 l 1 -1.75 l 1 1 l 0.35 -1.45 c 2.4 1.45 4.15 1.2 4.15 1.2 c 2.95 -0.1 3.9 -1.05 6.6 -1.95 c 4.85 -0.7 10.3 -0.1 10.3 -0.1 l -0.25 1.65 l 3.85 -1.45 l 15.2 -0.3 l 0.45 -0.4 l -0.55 -0.4 l -15.4 -0.25 l -3.6 -1.55 l 0.4 1.8 c 0 0 -4.75 -0.85 -10.1 -0.25 l -0.25 -1.05 l -1.05 0.85 c 0 0 0.45 -2.2 0.25 -3.8 c -1.15 2.55 -1.95 6.25 -6.45 6.3 c -4.4 -0.35 -5.7 -4.05 -5.7 -4.05 l -0.45 1 l -0.5 -0.5 l -0.55 0.75 c 0 0 -0.85 -0.6 -2.35 -0.75 c -1.85 0.15 -2.35 0.45 -2.35 0.45 l -0.25 -1.45 l -1.2 1.25 l -0.5 -0.8 l -1.05 1.05 l -0.6 -0.85 c -0.6 -0.45 -1.15 -0.55 -1.75 -0.3 c 0 0 -0.6 0.25 -0.8 0.75 c 0 0 -0.45 -0.7 -1.2 -0.85 c -0.75 -0.05 -2.3 1.3 -2.3 1.3 l -0.6175 -2.289 l -1.469 -0.032 l -0.0165 1.2265 c -0.3785 2.4515 0.0485 -3.212 -5.036 -3.228 c -4 0 -5.004 2.518 -5 5 z m 13.25 -1.2 c 0 0 0.15 1.3 1.05 1.3 c 0 0 0.5 -0.25 0.7 -0.8 c 0 0 0.35 0.85 0.75 0.9 c 0.9 -0.1 0.85 -1.25 1.15 -1.3 c 0 0 0.9 0.35 0.9 2.15 c 0 0 -0.6 1.7 -3 1.65 c 0 0 -2.05 -0.15 -2.55 -1.95 c 0 0 -0.15 -1.5 0.95 -2 z m 10.5 0.55 c 1.05 0 1.4 0.25 1.4 0.25 c 0.75 0.45 1 1.2 1 1.2 c 0.05 1.6 -0.85 1.55 -1.65 1.6 c 0 0 -0.95 -0.35 -1.3 -1.35 l -3.1 1.75 c 0 0 0.45 -2.5 2.8 -3.45 c 0.35 -0.05 0.6 -0.05 0.85 -0.05 z`})}}get pinInfo(){let e=e=>({x:45,y:(28.9+e*2.54)*mt});return[{name:`A1-`,...e(0),number:1,signals:[]},{name:`A1+`,...e(1),number:2,signals:[]},{name:`B1+`,...e(2),number:3,signals:[]},{name:`B1-`,...e(3),number:4,signals:[]},{name:`A2-`,...e(4),number:5,signals:[]},{name:`A2+`,...e(5),number:6,signals:[]},{name:`B2+`,...e(6),number:7,signals:[]},{name:`B2-`,...e(7),number:8,signals:[]}]}cap(e){return e.charAt(0).toUpperCase()+e.slice(1)}constrain(e,t,n){return Math.max(t,Math.min(e,n))}handPath(e,t,n){let r=this.handMap[e+this.cap(t)+`Hand`];return r===void 0&&(r=this.handMap[e+`PlainHand`]),r(n)}render(){let e=this.constrain(this.innerHandLength,20,70),t=this.constrain(this.outerHandLength,20,70),n=this.handPath(`inner`,this.innerHandShape,e),r=this.handPath(`outer`,this.outerHandShape,t),i=sn,a=cn;return D` <svg
      xmlns="http://www.w3.org/2000/svg"
      width="56mm"
      height="67.5mm"
      viewBox="0 0 212 255"
    >
      <defs>
        <style>
          .cls-1 {
            fill: #939598;
          }
          .cls-2 {
            fill: #d2d2d2;
          }
          .cls-3 {
            fill: #808285;
          }
          .cls-4 {
            fill: #ed1f24;
          }
          .cls-5 {
            fill: #70bf44;
          }
          .cls-6 {
            fill: #414042;
          }
          .cls-h {
            fill: 'blue';
            stroke: #000;
            stroke-linecap: round;
            stroke-linejoin: round;
            stroke-width: 0.1px;
            transform-box: fill-box;
          }
        </style>
        <linearGradient id="hole-gradient">
          <stop stop-color="#4f4f4f" offset="-25%" />
          <stop stop-color="grey" offset="75%" />
        </linearGradient>
      </defs>
      <g transform="translate(45 30)">
        <!-- pins - translate to top of base, between holes -->
        <g transform="scale(${mt}) translate(2 20.5) ">
          <path id="pin-1" class="cls-3" d="m 0 0 h -2 c -0.5 0.5 -0.5 0.5 0 1 h 2 z" />
          <use href="#pin-1" y="2.54" />
          <use href="#pin-1" y="5.08" />
          <use href="#pin-1" y="7.62" />
          <use href="#pin-1" y="10.16" />
          <use href="#pin-1" y="12.70" />
          <use href="#pin-1" y="15.24" />
          <use href="#pin-1" y="17.78" />
        </g>

        <!-- scaled body -->
        <g>
          <!-- base -->
          <path
            class="cls-6"
            d="m 42.81 0 c -21.15 6.64 -37 25.23 -39.61 47.87 c -1.87 1.6 -3.08 3.95 -3.08 6.61 c 0 2.67 1.21 5.01 3.08 6.61 c 0.33 2.84 0.89 5.6 1.63 8.31 l 0 88.29 c -0.69 2.57 -1.23 5.2 -1.56 7.89 c -1.97 1.6 -3.27 4.01 -3.27 6.76 c 0 2.75 1.25 5.09 3.19 6.69 c 2.49 22.4 17.95 40.81 38.68 47.73 l 36.12 0 c 20.57 -6.87 35.96 -25.09 38.63 -47.27 c 2.08 -1.6 3.44 -4.08 3.44 -6.89 c 0 -2.81 -1.36 -5.31 -3.44 -6.89 c -0.35 -2.91 -0.93 -5.73 -1.71 -8.49 l 0 -87.35 c 0.77 -2.76 1.35 -5.59 1.71 -8.49 c 2.08 -1.6 3.44 -4.08 3.44 -6.89 c 0 -2.81 -1.36 -5.31 -3.44 -6.89 c -2.72 -22.52 -18.52 -40.96 -39.57 -47.59 l -34.23 0 z"
          />

          <!-- ribs -->
          <g>
            <path
              class="cls-3"
              d="M 62.89 0.01 l -5.96 0 l 0 29.99 c -1.17 0.25 -2.26 0.67 -3.32 1.17 l -13.17 -16.82 c -1.008 -1.717 -2.824 -3.461 -4.943 -2.697 c -1.398 0.505 -1.946 1.096 -1.423 4.207 l 0.006 0.01 l 14.77 18.86 c -1.36 1.51 -2.4 3.27 -3.06 5.22 l -39.71 -4.28 c -0.67 1.89 -1.24 3.82 -1.69 5.8 l 40.6 4.37 c 0.06 1.19 0.28 2.33 0.61 3.43 l -40.79 22.6 l 0 6.81 l 18.6 -10.32 l 0 42.07 l -18.6 0 l 0 5.96 l 18.6 0 l 0 41.9 l -18.58 -10.36 l 0 6.82 l 40.81 22.72 c -0.36 1.13 -0.59 2.32 -0.67 3.54 l -40.64 4.56 c 0.46 1.98 1.03 3.91 1.7 5.8 l 39.7 -4.45 c 0.64 1.91 1.64 3.61 2.94 5.11 l -14.06 18.38 l 0.04 0.04 c -0.34 0.51 -0.58 1.1 -0.58 1.75 c 0 1.77 1.44 3.2 3.2 3.2 c 1.6 0 2.88 -1.2 3.1 -2.75 l 13 -17 c 1.12 0.56 2.3 1.03 3.56 1.3 l 0 29.53 l 5.96 0 l 0 -29.44 c 1.35 -0.24 2.63 -0.68 3.83 -1.27 l 13.25 16.92 c 0.24 1.52 1.51 2.71 3.11 2.71 c 1.77 0 3.2 -1.44 3.2 -3.2 c 0 -1.05 -0.53 -1.95 -1.32 -2.52 l 0.13 -0.11 l -13.6 -17.37 c 1.31 -1.47 2.34 -3.16 3 -5.04 l 39.34 4.24 c 0.66 -1.89 1.24 -3.83 1.69 -5.8 l -40.17 -4.33 c -0.07 -1.4 -0.34 -2.74 -0.76 -4.02 l 40.33 -22.37 l 0 -6.81 l -18.8 10.42 l 0 -90.26 l 18.8 10.46 l 0 -6.81 l -40.27 -22.41 c 0.34 -1.08 0.56 -2.22 0.66 -3.39 l 40.22 -4.51 c -0.45 -1.97 -1.04 -3.9 -1.69 -5.8 l -39.25 4.4 c -0.7 -2.12 -1.82 -4.05 -3.31 -5.65 l 13 -17.01 c 1.16 -0.48 1.99 -1.63 1.99 -2.96 c 0 -1.78 -1.44 -3.2 -3.2 -3.2 c -1.08 0 -1.99 0.57 -2.58 1.38 l -0.02 -0.02 l -14.02 18.33 c -1.12 -0.51 -2.32 -0.89 -3.56 -1.12 l 0 -29.91 z m 27.27 116.38 l 0 45.41 l -18.53 10.28 c -2.23 -2.57 -5.27 -4.4 -8.75 -5.03 l 0 -38.57 c 6.17 -1.12 11.05 -5.93 12.24 -12.09 z m -45 0 c 1.16 6 5.81 10.74 11.77 12.01 l 0 38.72 c -3.37 0.72 -6.28 2.59 -8.42 5.13 l -18.66 -10.38 l 0 -45.5 l 15.31 0 z m -15.31 -5.96 l 0 -45.63 l 18.51 -10.27 c 2.15 2.64 5.12 4.58 8.57 5.31 l 0 2.56 c -7.02 1.37 -12.33 7.55 -12.33 14.97 c 0 7.43 5.31 13.62 12.33 14.98 l 0 6.2 c -5.9 1.26 -10.56 5.93 -11.76 11.88 z m 45.26 0 c -1.24 -6.1 -6.1 -10.84 -12.23 -11.95 l 0 -6.13 c 6.99 -1.4 12.27 -7.58 12.27 -14.98 c 0 -7.4 -5.27 -13.57 -12.27 -14.97 l 0 -2.49 c 3.57 -0.66 6.67 -2.56 8.91 -5.23 l 18.36 10.23 l 0 45.52 l -15.06 0 z"
            />
          </g>

          <!-- holes -->
          <g>
            <g>
              <circle cx="4" cy="54.25" r="6.5" class="cls-1" />
              <circle cx="4" cy="54.25" r="3.25" fill="url(#hole-gradient)" />
            </g>
            <g>
              <circle cx="4" cy="172.25" r="6.5" class="cls-1" />
              <circle cx="4" cy="172.25" r="3.25" fill="url(#hole-gradient)" />
            </g>
            <g>
              <circle cx="115" cy="54.25" r="6.5" class="cls-1" />
              <circle cx="115" cy="54.25" r="3.25" fill="url(#hole-gradient)" />
            </g>
            <g>
              <circle cx="115" cy="172.25" r="6.5" class="cls-1" />
              <circle cx="115" cy="172.25" r="3.25" fill="url(#hole-gradient)" />
            </g>
          </g>

          <!-- outer ('hours') hand -->
          <g>
            <path
              class="cls-h"
              transform="
                translate(${i} ${a+r.yOff})   
                rotate(${270+this.outerHandAngle}) 
                translate(-${r.xOff}, -${r.yOff})"
              fill="${this.outerHandColor}"
              d="${r.path}"
            />
          </g>

          <!-- inner ('minutes') hand -->
          <g>
            <path
              class="cls-h"
              transform="
                  translate(${i} ${a+n.yOff})
                  rotate(${270+this.innerHandAngle}) 
                  translate(-${n.xOff}, -${n.yOff})"
              fill="${this.innerHandColor}"
              d="${n.path}"
            />
          </g>
        </g>
      </g>
    </svg>`}};on([j()],pn.prototype,`outerHandLength`,void 0),on([j({type:Number})],pn.prototype,`outerHandAngle`,void 0),on([j()],pn.prototype,`outerHandColor`,void 0),on([j()],pn.prototype,`outerHandShape`,void 0),on([j()],pn.prototype,`innerHandLength`,void 0),on([j({type:Number})],pn.prototype,`innerHandAngle`,void 0),on([j()],pn.prototype,`innerHandColor`,void 0),on([j()],pn.prototype,`innerHandShape`,void 0),pn=on([A(`wokwi-biaxial-stepper`)],pn);var mn=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},hn=class extends k{constructor(){super(...arguments),this.led1=!1,this.led2=!1,this.pinInfo=[{name:`AOUT`,y:11,x:0,number:1,signals:[]},{name:`GND`,y:20.5,x:0,number:2,signals:[yt()]},{name:`VCC`,y:30.5,x:0,number:3,signals:[bt()]},{name:`DOUT`,y:40.5,x:0,number:4,signals:[]}]}render(){let{led2:e,led1:t}=this;return D`
      <svg
        width="37.056mm"
        height="13.346mm"
        clip-rule="evenodd"
        fill-rule="evenodd"
        version="1.1"
        viewBox="0 0 140 50.4"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <pattern id="pin-pattern" height="3.6" width="14" patternUnits="userSpaceOnUse">
            <path
              d="m5.09 1.3c0-0.618-0.502-1.12-1.12-1.12h-3.97v2.6h3.97c0.618 0 1.12-0.502 1.12-1.12z"
              fill="#eaecec"
            />
            <path
              d="m5.09 1.3c0-0.297-0.118-0.582-0.328-0.792-0.211-0.21-0.496-0.328-0.793-0.328h-1.14v2.6h1.14c0.297 0 0.582-0.118 0.793-0.328 0.21-0.21 0.328-0.495 0.328-0.793z"
              fill="#adafb0"
            />
          </pattern>
          <g id="header-pin">
            <path d="m3.4 1.8v-6.55h-6.55v6.55z" fill="#433b38" />
            <path
              d="m0 0c0.382 0 0.748-0.152 1.02-0.422 0.27-0.27 0.421-0.637 0.421-1.02s-0.151-0.748-0.421-1.02c-0.271-0.27-0.637-0.422-1.02-0.422h-26.1c-0.233 0-0.423 0.19-0.423 0.424v2.04c0 0.233 0.19 0.423 0.423 0.423h26.1z"
              fill="#9f9f9f"
            />
          </g>
        </defs>

        <!-- Board -->
        <path
          d="m133 0h-113v50.4h113zm-84.3 16.8c4.65 0 8.43 3.78 8.43 8.43 0 4.65-3.78 8.43-8.43 8.43s-8.43-3.78-8.43-8.43c0-4.65 3.78-8.43 8.43-8.43z"
          fill="#931917"
        />
        <path
          d="m48.8 13.9c6.24 0 11.3 5.07 11.3 11.3 0 6.24-5.07 11.3-11.3 11.3s-11.3-5.07-11.3-11.3c0-6.24 5.07-11.3 11.3-11.3zm0 2.88c4.65 0 8.43 3.78 8.43 8.43 0 4.65-3.78 8.43-8.43 8.43s-8.43-3.78-8.43-8.43c0-4.65 3.78-8.43 8.43-8.43z"
          fill="#d6d6d2"
        />

        <!-- Chip -->
        <rect transform="translate(87,26)" width="5" height="14.5" fill="url(#pin-pattern)" />
        <rect
          transform="translate(74,40) rotate(180)"
          width="5"
          height="14.5"
          fill="url(#pin-pattern)"
        />
        <rect x="73.5" y="25.2" width="13.9" height="15.6" fill="#3b3838" />
        <path
          d="m88.7 40.9v3.24h-6.63c0-1.02-0.721-1.85-1.61-1.85s-1.61 0.827-1.61 1.85h-6.62v-3.24"
          fill="none"
          stroke="#fff"
          stroke-width=".4px"
        />
        <path d="m72.2 25.2v-1.74h16.5v1.74" fill="none" stroke="#fff" stroke-width=".4px" />

        <!-- PCB pins -->
        <path d="m31 44.6v-38h-8.39v38z" fill="none" stroke="#fff" stroke-width=".4px" />
        <use xlink:href="#header-pin" x="26.6" y="12.4" />
        <use xlink:href="#header-pin" x="26.6" y="22.1" />
        <use xlink:href="#header-pin" x="26.6" y="31.9" />
        <use xlink:href="#header-pin" x="26.6" y="41.6" />

        <!-- Potentiometer -->
        <rect x="65.3" y="2.76" width="28.2" height="14.2" fill="#4875ce" />
        <path
          d="m94.9 2.1c0-0.221-0.179-0.4-0.4-0.4h-30.1c-0.221 0-0.4 0.179-0.4 0.4v15.5c0 0.221 0.179 0.4 0.4 0.4h30.1c0.221 0 0.4-0.179 0.4-0.4zm-0.4 0h-30.1v15.5h30.1z"
          fill="#fff"
        />
        <circle cx="69.9" cy="6.54" r="2.31" fill="#f1d99f" />
        <path
          d="m69.3 4.34c0.196-0.066 0.405-0.096 0.622-0.096 0.216 0 0.426 0.03 0.622 0.096v4.42c-0.196 0.066-0.406 0.096-0.622 0.096-0.217 0-0.426-0.03-0.622-0.096z"
          fill="#a4987a"
        />

        <!-- LED2 -->
        <rect
          x="50.5"
          y="1.4"
          width="11.5"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="51.5" y="2.12" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="54.3" y="2.12" width="3.98" height="3.28" fill="#f1d99f" />

        <filter id="ledFilter" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="2" />
        </filter>
        ${e&&O`<circle cx="56" cy="4" r="5" fill="#80ff80" filter="url(#ledFilter)" />`}

        <!-- LED1 -->
        <rect
          x="50.5"
          y="44.4"
          width="11.5"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="51.5" y="45.1" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="54.3" y="45.1" width="3.98" height="3.28" fill="#f1d99f" />

        ${t&&O`<circle cx="56" cy="47" r="5" fill="#80ff80" filter="url(#ledFilter)" />`}

        <!-- Resistors -->
        <rect
          x="32.3"
          y="1.4"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="33.2" y="2.12" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="36" y="2.52" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="97.1"
          y="1.92"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="98.1" y="2.64" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="101" y="3.05" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="97.1"
          y="43.9"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="98.1" y="44.6" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="101" y="45" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="97.1"
          y="9"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="98.1" y="9.72" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="101" y="10.1" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="97.1"
          y="36.8"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="98.1" y="37.6" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="101" y="38" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="32.3"
          y="44.4"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="33.2" y="45.1" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="36" y="45.5" width="3.97" height="2.47" fill="#171514" />

        <!-- Texts -->
        <text fill="#ffffff" font-family="sans-serif" font-size="3.72px">
          <tspan x="33.049" y="12.085">AO</tspan>
          <tspan x="33.049" y="41.951">DO</tspan>
          <tspan x="33.049" y="22.067">G</tspan>
          <tspan x="32.964001" y="32.418999" font-size="5.25px">+</tspan>
        </text>

        <text
          transform="rotate(90 92.4 -43.2)"
          fill="#ffffff"
          font-family="sans-serif"
          font-size="3.72px"
          x="137.13"
          y="3.60"
        >
          L2
        </text>

        <text
          transform="rotate(90 92.4 -.394)"
          fill="#ffffff"
          font-family="sans-serif"
          font-size="3.72px"
          x="137.13"
          y="46.38"
        >
          L1
        </text>

        <!-- Microphone -->
        <path
          d="m110 24.7c0-1.29-1.05-2.34-2.34-2.34h-1e-3c-1.29 0-2.34 1.05-2.34 2.34v0.989c0 1.3 1.05 2.34 2.34 2.34h1e-3c1.29 0 2.34-1.05 2.34-2.34v-0.989z"
          fill="#f8f3e9"
        />
        <circle cx="108" cy="25.2" r="1.14" fill="#3b3838" />
        <path
          d="m115 6.29c1.29 0 2.34-1.05 2.34-2.34v-1e-3c0-1.29-1.05-2.34-2.34-2.34h-0.99c-1.29 0-2.34 1.05-2.34 2.34v1e-3c0 1.29 1.05 2.34 2.34 2.34h0.99z"
          fill="#f8f3e9"
        />
        <path
          d="m116 3.95c0 0.631-0.513 1.14-1.14 1.14s-1.14-0.512-1.14-1.14c0-0.632 0.512-1.14 1.14-1.14s1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
        <path
          d="m118 27.8c0-0.622-0.247-1.22-0.686-1.66-0.44-0.44-1.04-0.687-1.66-0.687-0.621 0-1.22 0.247-1.66 0.687-0.44 0.439-0.687 1.04-0.687 1.66v3.03c0 0.622 0.247 1.22 0.687 1.66 0.439 0.439 1.04 0.686 1.66 0.686 0.622 0 1.22-0.247 1.66-0.686 0.439-0.44 0.686-1.04 0.686-1.66z"
          fill="#f8f3e9"
        />
        <circle cx="115" cy="29.3" r="1.14" fill="#3b3838" />
        <path
          d="m129 47.7c0.621 0 1.22-0.247 1.66-0.686 0.439-0.44 0.686-1.04 0.686-1.66 0-0.621-0.247-1.22-0.686-1.66-0.44-0.44-1.04-0.687-1.66-0.687h-3.03c-0.621 0-1.22 0.247-1.66 0.687-0.44 0.439-0.687 1.04-0.687 1.66 0 0.622 0.247 1.22 0.687 1.66 0.439 0.439 1.04 0.686 1.66 0.686z"
          fill="#f8f3e9"
        />
        <path
          d="m128 45.4c0 0.631-0.513 1.14-1.14 1.14s-1.14-0.513-1.14-1.14 0.512-1.14 1.14-1.14 1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
        <path
          d="m129 6.29c0.621 0 1.22-0.247 1.66-0.687 0.439-0.439 0.686-1.04 0.686-1.66v-1e-3c0-0.621-0.247-1.22-0.686-1.66-0.44-0.439-1.04-0.686-1.66-0.686h-3.03c-0.621 0-1.22 0.247-1.66 0.686-0.44 0.44-0.687 1.04-0.687 1.66v1e-3c0 0.621 0.247 1.22 0.687 1.66 0.439 0.44 1.04 0.687 1.66 0.687z"
          fill="#f8f3e9"
        />
        <path
          d="m128 3.95c0 0.631-0.513 1.14-1.14 1.14s-1.14-0.512-1.14-1.14c0-0.632 0.512-1.14 1.14-1.14s1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
        <path
          d="m117 41.4c0.621 0 1.22-0.247 1.66-0.686 0.439-0.44 0.686-1.04 0.686-1.66s-0.247-1.22-0.686-1.66c-0.44-0.44-1.04-0.687-1.66-0.687h-3.03c-0.621 0-1.22 0.247-1.66 0.687-0.44 0.439-0.687 1.04-0.687 1.66s0.247 1.22 0.687 1.66c0.439 0.439 1.04 0.686 1.66 0.686z"
          fill="#f8f3e9"
        />
        <path
          d="m114 39.1c0 0.631-0.512 1.14-1.14 1.14-0.631 0-1.14-0.513-1.14-1.14s0.512-1.14 1.14-1.14c0.632 0 1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
        <path
          d="m117 9.6c0.621 0 1.22 0.247 1.66 0.686 0.439 0.44 0.686 1.04 0.686 1.66 0 0.621-0.247 1.22-0.686 1.66-0.44 0.44-1.04 0.687-1.66 0.687h-3.03c-0.621 0-1.22-0.247-1.66-0.687-0.44-0.439-0.687-1.04-0.687-1.66 0-0.622 0.247-1.22 0.687-1.66 0.439-0.439 1.04-0.686 1.66-0.686z"
          fill="#f8f3e9"
        />
        <path
          d="m114 11.9c0-0.631-0.512-1.14-1.14-1.14-0.631 0-1.14 0.513-1.14 1.14s0.512 1.14 1.14 1.14c0.632 0 1.14-0.512 1.14-1.14z"
          fill="#3b3838"
        />
        <path
          d="m118 19.2c0-0.621-0.247-1.22-0.686-1.66-0.44-0.44-1.04-0.687-1.66-0.687-0.621 0-1.22 0.247-1.66 0.687-0.44 0.439-0.687 1.04-0.687 1.66v3.03c0 0.621 0.247 1.22 0.687 1.66 0.439 0.439 1.04 0.686 1.66 0.686 0.622 0 1.22-0.247 1.66-0.686 0.439-0.44 0.686-1.04 0.686-1.66z"
          fill="#f8f3e9"
        />
        <circle cx="115" cy="20.7" r="1.14" fill="#3b3838" />
        <path
          d="m139 9.6h-16.2c-0.391 0-0.766 0.155-1.04 0.431-0.277 0.277-0.432 0.652-0.432 1.04v28.8c0 0.391 0.155 0.766 0.432 1.04 0.276 0.277 0.651 0.432 1.04 0.432h16.2z"
          fill="#e1e0da"
        />
        <rect x="139" y="9.6" width="1.55" height="31.8" fill="#3b3838" />
        <path
          d="m121 29.3 17.7-3.26v-16.5h-16.2c-0.391 0-0.766 0.155-1.04 0.431-0.277 0.277-0.432 0.652-0.432 1.04z"
          fill="#f3f0f4"
        />
        <path
          d="m121 28.5h-4.93c-0.21 0-0.411 0.083-0.56 0.232-0.148 0.148-0.231 0.349-0.231 0.559v0.022c0 0.21 0.083 0.411 0.231 0.559 0.149 0.149 0.35 0.232 0.56 0.232h4.93z"
          fill="#afafaf"
        />
        <path
          d="m121 20h-4.93c-0.21 0-0.411 0.084-0.56 0.232-0.148 0.148-0.231 0.35-0.231 0.559v0.022c0 0.21 0.083 0.411 0.231 0.559 0.149 0.149 0.35 0.232 0.56 0.232h4.93z"
          fill="#afafaf"
        />
        <path
          d="m115 6.29c1.29 0 2.34-1.05 2.34-2.34v-1e-3c0-1.29-1.05-2.34-2.34-2.34h-0.99c-1.29 0-2.34 1.05-2.34 2.34v1e-3c0 1.29 1.05 2.34 2.34 2.34h0.99z"
          fill="#f8f3e9"
        />
        <path
          d="m116 3.95c0 0.631-0.513 1.14-1.14 1.14s-1.14-0.512-1.14-1.14c0-0.632 0.512-1.14 1.14-1.14s1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
      </svg>
    `}};mn([j()],hn.prototype,`led1`,void 0),mn([j()],hn.prototype,`led2`,void 0),hn=mn([A(`wokwi-big-sound-sensor`)],hn);var gn=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},_n=class extends k{constructor(){super(...arguments),this.hasSignal=!1,this.pinInfo=[{name:`1`,x:27,y:84,signals:[]},{name:`2`,x:37,y:84,signals:[]}]}static get styles(){return s`
      :host {
        display: inline-block;
      }

      .buzzer-container {
        display: flex;
        flex-direction: column;
        width: 75px;
      }

      .music-note {
        position: relative;
        left: 40px;
        animation-duration: 1.5s;
        animation-name: animate-note;
        animation-iteration-count: infinite;
        animation-timing-function: linear;
        transform: scale(1.5);
        fill: blue;
        offset-path: path(
          'm0 0c-0.9-0.92-1.8-1.8-2.4-2.8-0.56-0.92-0.78-1.8-0.58-2.8 0.2-0.92 0.82-1.8 1.6-2.8 0.81-0.92 1.8-1.8 2.6-2.8 0.81-0.92 1.4-1.8 1.6-2.8 0.2-0.92-0.02-1.8-0.58-2.8-0.56-0.92-1.5-1.8-2.4-2.8'
        );
        offset-rotate: 0deg;
      }

      @keyframes animate-note {
        0% {
          offset-distance: 0%;
          opacity: 0;
        }
        10% {
          offset-distance: 10%;
          opacity: 1;
        }
        75% {
          offset-distance: 75%;
          opacity: 1;
        }
        100% {
          offset-distance: 100%;
          opacity: 0;
        }
      }
    `}renderSVG(){return D`<svg
      width="17mm"
      height="20mm"
      version="1.1"
      viewBox="0 0 17 20"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="m7.23 16.5v3.5" fill="none" stroke="#000" stroke-width=".5" />
      <path d="m9.77 16.5v3.5" fill="#f00" stroke="#f00" stroke-width=".5" />
      <g stroke="#000">
        <g>
          <ellipse cx="8.5" cy="8.5" rx="8.15" ry="8.15" fill="#1a1a1a" stroke-width=".7" />
          <circle
            cx="8.5"
            cy="8.5"
            r="6.3472"
            fill="none"
            stroke-width=".3"
            style="paint-order:normal"
          />
          <circle
            cx="8.5"
            cy="8.5"
            r="4.3488"
            fill="none"
            stroke-width=".3"
            style="paint-order:normal"
          />
        </g>
        <circle cx="8.5" cy="8.5" r="1.3744" fill="#ccc" stroke-width=".25" />
      </g>
    </svg>`}render(){return D`
      <div class="buzzer-container">
        <svg
          class="music-note"
          style="visibility: ${this.hasSignal?``:`hidden`}"
          xmlns="http://www.w3.org/2000/svg"
          width="8"
          height="8"
          viewBox="0 0 8 8"
        >
          <path
            d="M8 0c-5 0-6 1-6 1v4.09c-.15-.05-.33-.09-.5-.09-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5v-3.97c.73-.23 1.99-.44 4-.5v2.06c-.15-.05-.33-.09-.5-.09-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5v-5.5z"
          />
        </svg>
        ${this.renderSVG()}
      </div>
    `}};gn([j()],_n.prototype,`hasSignal`,void 0),_n=gn([A(`wokwi-buzzer`)],_n);var vn=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},yn=class extends k{constructor(){super(...arguments),this.pinInfo=[{name:`VCC`,x:15,y:114.9,signals:[{type:`power`,signal:`VCC`}],number:1},{name:`SDA`,x:24.5,y:114.9,signals:[],number:2},{name:`NC`,x:34.1,y:114.9,signals:[],number:3},{name:`GND`,x:43.8,y:114.9,signals:[{type:`power`,signal:`GND`}],number:4}]}render(){return D`
      <svg
        width="15.1mm"
        height="30.885mm"
        version="1.1"
        viewBox="0 0 15.1 30.885"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g fill="#ccc" stroke-linecap="round" stroke-width=".21">
          <rect x="3.57" y="23.885" width=".75" height="7" rx=".2" />
          <rect x="6.11" y="23.885" width=".75" height="7" rx=".2" />
          <rect x="8.65" y="23.885" width=".75" height="7" rx=".2" />
          <rect x="11.19" y="23.885" width=".75" height="7" rx=".2" />
        </g>
        <path
          d="M15.05 23.995V5.033m0 0c0-.107-1.069-4.962-2.662-4.96L2.803.09C1.193.09.05 4.926.05 5.033v18.962c0 .107.086.192.192.192h14.616a.192.192 0 00.192-.192M7.615.948h.004c1.08 0 1.956.847 1.956 1.892s-.876 1.892-1.956 1.892-1.956-.847-1.956-1.892c0-1.044.873-1.89 1.952-1.892zM4.967 8.66H5.9a.21.21 0 01.211.21v.935a.21.21 0 01-.21.21h-.934a.21.21 0 01-.212-.21V8.87a.21.21 0 01.212-.211zm2.168 0h.934a.21.21 0 01.21.21v.935a.21.21 0 01-.21.21h-.934a.21.21 0 01-.21-.21V8.87a.21.21 0 01.21-.211zm2.152 0h.935a.21.21 0 01.21.21v.935a.21.21 0 01-.21.21h-.935a.21.21 0 01-.21-.21V8.87a.21.21 0 01.21-.211zm5.757 0v1.356m0 0h-3.217a.553.553 0 01-.554-.554v-.249a.55.55 0 01.554-.553h3.217M.05 8.66h3.282c.307 0 .554.247.554.553v.25a.552.552 0 01-.554.553H.05m0 1.054h3.282c.307 0 .554.247.554.554v.249a.552.552 0 01-.554.554H.05m4.917-1.357H5.9a.21.21 0 01.211.211v.934a.21.21 0 01-.21.211h-.934a.21.21 0 01-.212-.21v-.935a.21.21 0 01.212-.21zm2.168 0h.934a.21.21 0 01.211.211v.934a.21.21 0 01-.211.211h-.934a.21.21 0 01-.21-.21v-.935a.21.21 0 01.21-.21zm2.153 0h.934a.21.21 0 01.21.211v.934a.21.21 0 01-.21.211h-.934a.21.21 0 01-.211-.21v-.935a.21.21 0 01.21-.21zm2.539 0h3.217v1.356h-3.217a.552.552 0 01-.554-.553v-.25c0-.306.247-.553.554-.553zM.05 13.547h3.282c.307 0 .553.247.553.554v.249a.552.552 0 01-.553.553H.05m4.916-1.356H5.9a.21.21 0 01.211.211v.934a.21.21 0 01-.21.211h-.935a.21.21 0 01-.21-.21v-.935a.21.21 0 01.21-.21zm2.169 0h.933a.21.21 0 01.212.211v.934a.21.21 0 01-.212.211h-.933a.21.21 0 01-.211-.21v-.935a.21.21 0 01.21-.21zm2.152 0h.934a.21.21 0 01.211.211v.934a.21.21 0 01-.21.211h-.935a.21.21 0 01-.21-.21v-.935a.21.21 0 01.21-.21zm5.757 1.356h-3.217a.552.552 0 01-.554-.553v-.25c0-.306.247-.553.554-.553h3.217m0 3.791h-3.218a.553.553 0 01-.553-.554v-.249c0-.306.247-.553.553-.553h3.218m-14.994 0h3.282c.307 0 .553.247.553.553v.25a.552.552 0 01-.553.553H.05m4.916-1.356H5.9a.21.21 0 01.211.211v.934a.21.21 0 01-.21.21h-.935a.21.21 0 01-.21-.21v-.934a.21.21 0 01.21-.21zm2.169 0h.934a.21.21 0 01.21.211v.934a.21.21 0 01-.21.21h-.934a.21.21 0 01-.211-.21v-.934a.21.21 0 01.211-.21zm2.152 0h.934a.21.21 0 01.211.211v.934a.21.21 0 01-.21.21h-.935a.21.21 0 01-.21-.21v-.934a.21.21 0 01.21-.21zM.05 18.362h3.282c.307 0 .553.247.553.554v.25a.552.552 0 01-.553.552H.05m4.916-1.355H5.9a.21.21 0 01.211.21v.934a.21.21 0 01-.21.211h-.935a.21.21 0 01-.21-.21v-.934a.21.21 0 01.21-.211zm2.169 0h.933a.21.21 0 01.212.21v.934a.21.21 0 01-.212.211h-.933a.21.21 0 01-.211-.21v-.934a.21.21 0 01.21-.211zm2.152 0h.934a.21.21 0 01.211.21v.934a.21.21 0 01-.21.211h-.935a.21.21 0 01-.21-.21v-.934a.21.21 0 01.21-.211zm5.757 1.355h-3.218a.552.552 0 01-.553-.553v-.25c0-.306.247-.552.553-.552h3.218M10.49 5.056V7.31a.192.192 0 01-.193.193h-.85a.192.192 0 01-.193-.193V5.056H8.23v2.286a.192.192 0 01-.192.192h-.851a.192.192 0 01-.193-.192V5.056H5.94v2.286a.192.192 0 01-.193.192h-.85a.192.192 0 01-.193-.192V5.056C.033 5.025.05 5.033.05 5.033m15 0l-4.56.023v0"
          fill="#f2f2f2"
          stroke="#000"
          stroke-linecap="round"
          stroke-width=".1"
        />
        <text
          x="3.7415893"
          y="22.863354"
          fill="#000000"
          font-family="sans-serif"
          font-size="2.2px"
          stroke-width=".05"
          style="line-height:1.25"
        >
          DHT22
        </text>
      </svg>
    `}};yn=vn([A(`wokwi-dht22`)],yn);var bn=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},xn=class extends k{constructor(){super(...arguments),this.values=[0,0,0,0,0,0,0,0],this.pinInfo=[{name:`1a`,number:1,y:51.3,x:8.1,signals:[]},{name:`2a`,number:2,y:51.3,x:17.7,signals:[]},{name:`3a`,number:3,y:51.3,x:27.3,signals:[]},{name:`4a`,number:4,y:51.3,x:36.9,signals:[]},{name:`5a`,number:5,y:51.3,x:46.5,signals:[]},{name:`6a`,number:6,y:51.3,x:56.1,signals:[]},{name:`7a`,number:7,y:51.3,x:65.7,signals:[]},{name:`8a`,number:8,y:51.3,x:75.3,signals:[]},{name:`8b`,number:9,y:3,x:75.3,signals:[]},{name:`7b`,number:10,y:3,x:65.7,signals:[]},{name:`6b`,number:11,y:3,x:56.1,signals:[]},{name:`5b`,number:12,y:3,x:46.5,signals:[]},{name:`4b`,number:13,y:3,x:36.9,signals:[]},{name:`3b`,number:14,y:3,x:27.3,signals:[]},{name:`2b`,number:15,y:3,x:17.7,signals:[]},{name:`1b`,number:16,y:3,x:8.1,signals:[]}]}toggleSwitch(e){this.values[e]=+!this.values[e],this.dispatchEvent(new InputEvent(`switch-change`,{detail:e})),this.requestUpdate()}onKeyDown(e){e.stopPropagation();let t=[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`].indexOf(e.key);t!==-1&&this.toggleSwitch(t)}drawSwitch(e,t){return O` 
        <rect
        @click=${()=>this.toggleSwitch(e)}
        x="${t+4.693}"
        y="21.2"
        width="5.8168"
        height="13"
      />
      <use
        @click=${()=>this.toggleSwitch(e)}
        xlink:href="#switch"
        x="${t}"
        y=${this.values[e]?-7.2:0}
      />`}preventTextSelection(e){e.detail>1&&e.preventDefault()}render(){return D`
      <svg
        tabindex="0"
        @keydown=${this.onKeyDown}
        @mousedown=${this.preventTextSelection}
        width="82.87"
        height="55.355"
        version="1.1"
        viewBox="0 0 82.87 55.355"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <path
            id="switch"
            transform="translate(-66.856 -41.367)"
            fill="#fffef4"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width=".77094"
            d="m72.096 69.764s1.3376 0.38247 2.1066 0.39196c0.76893 0.0095 2.44-0.39196 2.44-0.39196 0.39596-0.06361 0.72389 0.32286 0.72389 0.72389v4.3678c0 0.40104-0.52337 0.72389-0.72389 0.72389s-1.6592-0.41225-2.4288-0.40316c-0.76958 0.0091-2.1177 0.40316-2.1177 0.40316-0.39396 0.075-0.72389-0.32286-0.72389-0.72389v-4.3678c0-0.40104 0.32286-0.72389 0.72389-0.72389z"
          />
        </defs>

        <!-- Pins -->
        <g
          transform="translate(-66.856 -41.367)"
          fill="#454837"
          fill-opacity=".49194"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width=".76744"
        >
          <rect x="73" y="87" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="82.6" y="87" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="92.2" y="87" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="101.8" y="87" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="111.4" y="87" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="121" y="87" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="130.6" y="87" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="140.2" y="87" width="2" height="6.5" rx=".7" ry=".7" />

          <rect x="73" y="44.4" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="82.6" y="44.4" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="92.2" y="44.4" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="101.8" y="44.4" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="111.4" y="44.4" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="121" y="44.4" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="130.6" y="44.4" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="140.2" y="44.4" width="2" height="6.5" rx=".7" ry=".7" />
        </g>

        <!-- Board -->
        <rect x="0" y="8.5" width="90.5" height="38.0831" fill="#d72c2c" />

        <!-- Text -->
        <text fill="#fffef4" font-family="sans-serif" font-size="7.66px" style="line-height:1.25">
          <tspan x="6.340" y="18.03">ON</tspan>
          <tspan x="4.35" y="43.28">1</tspan>
          <tspan x="14.485" y="43.28">2</tspan>
          <tspan x="23.956" y="43.28">3</tspan>
          <tspan x="33.57" y="43.28">4</tspan>
          <tspan x="43.05" y="43.28">5</tspan>
          <tspan x="52.36" y="43.28">6</tspan>
          <tspan x="62.45" y="43.28">7</tspan>
          <tspan x="71.92" y="43.28">8</tspan>
        </text>

        <!-- Switches -->
        <g fill="#917c6f" stroke-width=".77094">
          ${this.drawSwitch(0,0)}<!-- -->
          ${this.drawSwitch(1,9.6)}<!-- -->
          ${this.drawSwitch(2,19.4)}<!-- -->
          ${this.drawSwitch(3,29.1)}<!-- -->
          ${this.drawSwitch(4,38.5)}<!-- -->
          ${this.drawSwitch(5,48.1)}<!-- -->
          ${this.drawSwitch(6,57.7)}<!-- -->
          ${this.drawSwitch(7,67.3)}<!-- -->
        </g>
      </svg>
    `}};bn([j({type:Array})],xn.prototype,`values`,void 0),xn=bn([A(`wokwi-dip-switch-8`)],xn);var Sn=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Cn=class extends k{constructor(){super(...arguments),this.pinInfo=[{name:`GND`,y:15,x:9.5,number:1,signals:[yt()]},{name:`5V`,y:25,x:9.5,number:2,signals:[bt(5)]},{name:`SDA`,y:34.5,x:9.5,number:3,signals:[_t(`SDA`)]},{name:`SCL`,y:44,x:9.5,number:4,signals:[_t(`SCL`)]},{name:`SQW`,y:54,x:9.5,number:5,signals:[]}]}render(){return D`
      <svg
        width="25.8mm"
        height="22.212mm"
        version="1.1"
        viewBox="0 0 25.8 22.212"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="m2.961 0c-1.6405 0-2.961 1.3207-2.961 2.9611v16.29c0 1.6405 1.3206 2.961 2.961 2.961h19.878c1.6405 0 2.961-1.3206 2.961-2.961v-2.1407c-2.4623-2.4996-2.4864-1.3794-2.4996-5.5588-0.01319-4.1794 0.11192-2.4623 2.4996-5.5961v-2.9945c0-1.6405-1.3206-2.9611-2.961-2.9611zm20.214 1.5792h1.04e-4c3e-3 -1.1e-5 0.0061-1.1e-5 0.0091 0 0.67598-1.6e-5 1.224 0.54798 1.224 1.224 1.5e-5 0.67598-0.54798 1.224-1.224 1.224-0.67598 1.5e-5 -1.224-0.54798-1.224-1.224-3.4e-5 -0.67241 0.54238-1.2189 1.2148-1.224zm-20.564 1.9405c0.29985-2.4e-5 0.54294 0.24306 0.54291 0.54291 2.4e-5 0.29985-0.24306 0.54294-0.54291 0.54291-0.29985 2.4e-5 -0.54294-0.24306-0.54291-0.54291-2.4e-5 -0.29985 0.24306-0.54294 0.54291-0.54291zm-0.02958 2.5853c0.0011-3e-6 0.0021-3e-6 0.0032 0 0.29985-2.4e-5 0.54294 0.24306 0.54291 0.54291-3.2e-5 0.29981-0.2431 0.54283-0.54291 0.54281-0.29977-3.2e-5 -0.54278-0.24304-0.54281-0.54281-2.9e-5 -0.29858 0.24107-0.54114 0.53965-0.54291zm0.02632 2.5062h1.04e-4c0.0011-3e-6 0.0021-3e-6 0.0032 0 0.29985-2.4e-5 0.54294 0.24306 0.54291 0.54291-3.2e-5 0.29981-0.2431 0.54284-0.54291 0.54281-0.29981 2.4e-5 -0.54288-0.243-0.54291-0.54281-2.9e-5 -0.29858 0.24107-0.54114 0.53965-0.54291zm0.02652 2.5853c0.0011-3e-6 0.0021-3e-6 0.0032 0 0.29977 3.2e-5 0.54278 0.24304 0.54281 0.54281 2.4e-5 0.29981-0.243 0.54288-0.54281 0.54291-0.29985 2.4e-5 -0.54294-0.24306-0.54291-0.54291 2.7e-5 -0.29858 0.24117-0.5411 0.53975-0.54281zm-0.02652 2.5325h1.04e-4c0.0011-3e-6 0.0021-3e-6 0.0032 0 0.29985-2.4e-5 0.54294 0.24306 0.54291 0.54291-3.2e-5 0.29981-0.2431 0.54284-0.54291 0.54281-0.29981 2.4e-5 -0.54288-0.243-0.54291-0.54281-2.9e-5 -0.29858 0.24107-0.54114 0.53965-0.54291zm-0.02663 4.4895c3e-3 -1.1e-5 0.0061-1.1e-5 0.0091 0 0.6759 4.2e-5 1.2238 0.54795 1.2238 1.2238 1.5e-5 0.67594-0.54791 1.2239-1.2238 1.224-0.67598 1.5e-5 -1.224-0.54798-1.224-1.224 2.2e-5 -0.67241 0.54248-1.2189 1.2149-1.2238z"
          fill="#015abe"
        />
        <g fill="#ffe680">
          <path
            d="m2.6116 3.0997a0.97608 0.96289 0 0 0-0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606-0.9629 0.97608 0.96289 0 0 0-0.97606-0.9629zm-0.01316 0.40897a0.52761 0.5408 0 0 1 0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761-0.54077 0.52761 0.5408 0 0 1 0.52761-0.54077z"
          />
          <path
            d="m2.5853 5.685a0.97608 0.96289 0 0 0-0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606-0.9629 0.97608 0.96289 0 0 0-0.97606-0.9629zm-0.01316 0.40897a0.52761 0.5408 0 0 1 0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761-0.54077 0.52761 0.5408 0 0 1 0.52761-0.54077z"
          />
          <path
            d="m2.6116 8.1911a0.97608 0.96289 0 0 0-0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606-0.9629 0.97608 0.96289 0 0 0-0.97606-0.9629zm-0.01316 0.40897a0.52761 0.5408 0 0 1 0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761-0.54077 0.52761 0.5408 0 0 1 0.52761-0.54077z"
          />
          <path
            d="m2.638 10.776a0.97608 0.96289 0 0 0-0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606-0.9629 0.97608 0.96289 0 0 0-0.97606-0.9629zm-0.01316 0.40897a0.52761 0.5408 0 0 1 0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761-0.54077 0.52761 0.5408 0 0 1 0.52761-0.54077z"
          />
          <path
            d="m2.6116 13.309a0.97608 0.96289 0 0 0-0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606-0.9629 0.97608 0.96289 0 0 0-0.97606-0.9629zm-0.01316 0.40897a0.52761 0.5408 0 0 1 0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761-0.54077 0.52761 0.5408 0 0 1 0.52761-0.54077z"
          />
        </g>
        <text transform="rotate(90)" font-size="1.3px" fill="#e6e6e6">
          <tspan x="0.78" y="-3.81">GND</tspan>
          <tspan x="5.75" y="-0.43">5V</tspan>
          <tspan x="7.89" y="-3.81">SDA</tspan>
          <tspan x="10.45" y="-0.49">SCL</tspan>
          <tspan x="13" y="-3.97">SQW</tspan>
        </text>
        <g fill="#999">
          <rect x="6.5174" y="9.8" width=".62" height="1.971" rx=".2" ry=".2" />
          <rect x="6.5174" y="4.29" width=".62" height="1.97" rx=".2" ry=".2" />
          <rect x="7.8138" y="4.26" width=".62" height="1.97" rx=".2" ry=".2" />
          <rect x="7.8138" y="9.77" width=".621" height="1.97" rx=".2" ry=".2" />
          <rect x="9.0674" y="4.26" width=".62" height="1.97" rx=".2" ry=".2" />
          <rect x="10.321" y="4.26" width=".62" height="1.97" rx=".2" ry=".2" />
          <rect x="9.0674" y="9.77" width=".621" height="1.97" rx=".2" ry=".2" />
          <rect x="10.321" y="9.77" width=".621" height="1.97" rx=".2" ry=".2" />
          <rect x="8.8304" y="13" width="1.38" height="1.43" rx=".2" ry=".2" />
          <rect x="5.0064" y="18.56" width="1.38" height="1.43" rx=".2" ry=".2" />
          <rect x="5.0064" y="13.02" width="1.38" height="1.43" rx=".2" ry=".2" />
          <rect x="8.8118" y="18.57" width="1.38" height="1.43" rx=".2" ry=".2" />
        </g>
        <rect x="6.2656" y="6.1049" width="5.1111" height="3.8244" fill="#1a1a1a" />
        <rect x="5.9653" y="12.746" width="3.173" height="7.7357" fill="#1a1a1a" />
        <text fill="#e6e6e6">
          <tspan x="10.5" y="19.8" font-size="2.1px">RTC</tspan>
          <tspan x="10.1" y="21.5" font-size="1.38px">DS1307</tspan>
        </text>
        <path
          d="m23.105 6.4546-0.093544 11.038h-7.6239l-1.4032-2.666-0.14032-7.2965 1.1514-1.1171z"
          fill="#e7d652"
        />
        <path
          transform="scale(.26458)"
          d="m65.771 8.0801c-0.74122-0.056466-0.96289 0.40508-0.96289 0.99805v10.564h-7.7773l-11.018 11.018v26.67l11.191 11.193 7.0625-0.029297v11.404c0.030992 0.86246 0.40014 1.3613 1.3613 1.3613h9.8711c0.79548 0 1.1738-0.34656 1.1738-1.0801v-10.686h7.377s-0.091892-1.0897 0.49805-1.2539c4.3436-1.2091 5.1203-2.5601 5.7949-4.0449 2.0727-4.5618-6.7065-7.6884-6.1094-21.266 0.5971-13.577 7.9939-12.227 6.2988-18.801-0.48161-1.8679-2.1495-3.113-5.6328-3.3926-0.48254-0.038702-0.44922-0.99414-0.44922-0.99414h-7.5781v-10.717c0.00373-0.74652-0.24336-0.94531-1.0918-0.94531h-10.01zm-1.5918 16.668a7.937 7.937 0 0 1 0.14844 0 7.937 7.937 0 0 1 7.9375 7.9355 7.937 7.937 0 0 1-7.9375 7.9375 7.937 7.937 0 0 1-7.9355-7.9375 7.937 7.937 0 0 1 7.7871-7.9355zm0 24.707a7.937 7.937 0 0 1 0.14844 0 7.937 7.937 0 0 1 7.9375 7.9355 7.937 7.937 0 0 1-7.9375 7.9375 7.937 7.937 0 0 1-7.9355-7.9375 7.937 7.937 0 0 1 7.7871-7.9355z"
          fill="#e6e6e6"
        />
        <path
          d="m2.5877 17.819a1.6229 1.6229 0 0 0-1.6198 1.6229 1.6229 1.6229 0 0 0 1.6228 1.6228 1.6229 1.6229 0 0 0 1.6229-1.6228 1.6229 1.6229 0 0 0-1.6229-1.6229 1.6229 1.6229 0 0 0-0.0031 0zm0.0031 0.43845a1.1471 1.1471 0 0 1 1.1471 1.1471 1.1471 1.1471 0 0 1-1.1471 1.1471 1.1471 1.1471 0 0 1-1.1471-1.1471 1.1471 1.1471 0 0 1 1.1471-1.1471z"
          fill="#e7e3c4"
        />
        <path
          d="m23.181 1.1802a1.6229 1.6229 0 0 0-1.6198 1.6229 1.6229 1.6229 0 0 0 1.6228 1.6228 1.6229 1.6229 0 0 0 1.6229-1.6228 1.6229 1.6229 0 0 0-1.6229-1.6229 1.6229 1.6229 0 0 0-0.0031 0zm0.0031 0.43845a1.1471 1.1471 0 0 1 1.1471 1.1471 1.1471 1.1471 0 0 1-1.1471 1.1471 1.1471 1.1471 0 0 1-1.1471-1.1471 1.1471 1.1471 0 0 1 1.1471-1.1471z"
          fill="#e7e3c4"
        />
        <path
          d="m15.049 3.0132c-0.14489 0.02316-0.26986-0.0058-0.27922-0.06459-0.0094-0.05874 0.1005-0.1251 0.24541-0.1481 0.14481-0.023 0.26976 0.0058 0.27913 0.06451 0.0094 0.05874-0.1004 0.12518-0.24531 0.14818m-0.1376 0.60509c-0.05307 0.027-0.1501-0.05691-0.21671-0.18746-0.06668-0.13072-0.07782-0.2587-0.02468-0.2857 0.0529-0.02693 0.14978 0.05697 0.21654 0.18761 0.06668 0.13054 0.0779 0.25845 0.02485 0.28555m-0.57077-0.24323c-0.10363 0.10379-0.22167 0.1538-0.26376 0.11171-0.04214-0.04199 0.0078-0.16022 0.1114-0.26399 0.10354-0.10394 0.22158-0.15395 0.26384-0.11189 0.04206 0.04201-0.0078 0.1603-0.11148 0.26416m-0.39663-0.72272c0.02685-0.05307 0.15476-0.04201 0.2853 0.02443 0.13079 0.06645 0.21504 0.16341 0.18802 0.21638-0.027 0.05289-0.15476 0.04209-0.28545-0.02435-0.13072-0.06643-0.21487-0.16341-0.18786-0.21646m0.75238-0.38413c0.05882 0.0091 0.0879 0.13424 0.06492 0.27913-0.0227 0.14491-0.08873 0.25478-0.14762 0.24556-0.05866-0.0093-0.08784-0.13425-0.06509-0.27905 0.02285-0.14491 0.08896-0.25485 0.1478-0.24564m1.8552 0.39655c-0.01218-0.07703-0.05401-0.09906-0.15492-0.13127-0.07663-0.02462-0.58986-0.18811-0.58986-0.18811s-0.35776-0.1352-0.62286 0.05595c-0.03575 0.02579-0.07278 0.05512-0.10988 0.08638 0.03118-0.03718 0.06051-0.07413 0.08625-0.10987 0.19057-0.26551 0.05482-0.62311 0.05482-0.62311s-0.16438-0.51284-0.18915-0.5896c-0.03245-0.10067-0.05449-0.14251-0.1316-0.15445-0.07724-0.01225-0.1109 0.0207-0.17278 0.1066-0.04713 0.06524-0.36128 0.5029-0.36128 0.5029s-0.23885 0.29846-0.13922 0.6098c0.01352 0.04176 0.02998 0.08607 0.04834 0.13112-0.02582-0.0412-0.05193-0.08053-0.07798-0.11598-0.19371-0.26314-0.5755-0.24479-0.5755-0.24479s-0.53864-0.0021-0.61911-0.0022c-0.10594-3.55e-4 -0.15243 0.0079-0.18784 0.07734-0.03543 0.06949-0.01451 0.11194 0.04809 0.19723 0.04751 0.06501 0.3668 0.4989 0.3668 0.4989s0.20998 0.3196 0.53673 0.32088c0.04391 2.18e-4 0.09096-0.0018 0.13928-0.0053a1.9307 1.9307 0 0 0-0.13406 0.03824c-0.31025 0.1029-0.4105 0.47187-0.4105 0.47187s-0.16847 0.51163-0.19363 0.58824c-0.03285 0.1005-0.03951 0.14722 0.01563 0.20228 0.0552 0.0553 0.10202 0.04847 0.20252 0.01532 0.07653-0.02508 0.58791-0.19459 0.58791-0.19459s0.36858-0.10106 0.47076-0.41146c0.01388-0.04166 0.02645-0.08704 0.03816-0.13383-0.0035 0.04824-0.0053 0.09521-0.0049 0.13912 0.0018 0.32683 0.32169 0.53625 0.32169 0.53625s0.43436 0.31815 0.49943 0.36576c0.08559 0.06228 0.12791 0.08319 0.19748 0.0477 0.0694-0.03543 0.07751-0.08192 0.07701-0.18786-1.97e-4 -0.08048-0.0035-0.61911-0.0035-0.61911s0.01794-0.38188-0.24564-0.5751c-0.03543-0.02596-0.07463-0.05201-0.11579-0.07765 0.04495 0.0181 0.08902 0.03454 0.13102 0.04768 0.31134 0.09929 0.60947-0.14018 0.60947-0.14018s0.43694-0.31486 0.50226-0.36199c0.08575-0.06203 0.11852-0.09609 0.10634-0.17311"
          fill="#fff"
        />
        <text fill="#fff" font-size="2.5px" font-weight="bold">
          <tspan x="12.6" y="12.7">+</tspan>
        </text>
      </svg>
    `}};Cn=Sn([A(`wokwi-ds1307`)],Cn);var wn=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Tn=class extends k{constructor(){super(...arguments),this.led1=!1,this.ledPower=!1,this.pinInfo=[{name:`VIN`,x:5,y:158.5,signals:[{type:`power`,signal:`VCC`}]},{name:`GND.2`,x:5,y:149,signals:[{type:`power`,signal:`GND`}]},{name:`D13`,x:5,y:139.5,signals:[N(`MOSI`,0),{type:`pwm`}]},{name:`D12`,x:5,y:130.4,signals:[N(`MISO`,0),{type:`pwm`}]},{name:`D14`,x:5,y:120,signals:[N(`SCK`,0),{type:`pwm`}]},{name:`D27`,x:5,y:110.8,signals:[{type:`pwm`}]},{name:`D26`,x:5,y:101,signals:[{type:`pwm`}]},{name:`D25`,x:5,y:91.3,signals:[{type:`pwm`}]},{name:`D33`,x:5,y:81.7,signals:[{type:`pwm`}]},{name:`D32`,x:5,y:72.2,signals:[{type:`pwm`}]},{name:`D35`,x:5,y:62.9,signals:[]},{name:`D34`,x:5,y:53.1,signals:[]},{name:`VN`,x:5,y:44,signals:[]},{name:`VP`,x:5,y:34,signals:[]},{name:`EN`,x:5,y:24,signals:[]},{name:`3V3`,x:101.3,y:158.5,signals:[{type:`power`,signal:`VCC`,voltage:3.3}]},{name:`GND.1`,x:101.3,y:149,signals:[{type:`power`,signal:`GND`}]},{name:`D15`,x:101.3,y:139.5,signals:[N(`SS`,0),{type:`pwm`}]},{name:`D2`,x:101.3,y:130.4,signals:[{type:`pwm`}]},{name:`D4`,x:101.3,y:120,signals:[{type:`pwm`}]},{name:`RX2`,x:101.3,y:110.8,signals:[vt(`RX`,2),{type:`pwm`}]},{name:`TX2`,x:101.3,y:101,signals:[vt(`TX`,2),{type:`pwm`}]},{name:`D5`,x:101.3,y:91.3,signals:[N(`SS`,1),{type:`pwm`}]},{name:`D18`,x:101.3,y:81.7,signals:[N(`SCK`,1),{type:`pwm`}]},{name:`D19`,x:101.3,y:72.2,signals:[N(`MISO`,1),{type:`pwm`}]},{name:`D21`,x:101.3,y:62.9,signals:[_t(`SDA`),{type:`pwm`}]},{name:`RX0`,x:101.3,y:53.1,signals:[vt(`RX`,0),{type:`pwm`}]},{name:`TX0`,x:101.3,y:44,signals:[vt(`TX`,0),{type:`pwm`}]},{name:`D22`,x:101.3,y:34,signals:[_t(`SCL`),{type:`pwm`}]},{name:`D23`,x:101.3,y:24,signals:[N(`MOSI`,1),{type:`pwm`}]}]}render(){let{ledPower:e,led1:t}=this;return D`
      <svg
        width="28.2mm"
        height="54.053mm"
        version="1.1"
        viewBox="0 0 107 201"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="pin-pattern" height="4.6" width="5" patternUnits="userSpaceOnUse">
            <path
              d="m3.5 2.85c0.268 1.82e-4 0.525-0.106 0.716-0.296 0.187-0.19 0.296-0.445 0.297-0.713l5.7e-4 -0.836c1.82e-4 -0.268-0.109-0.525-0.296-0.716-0.19-0.19-0.447-0.296-0.715-0.297l-3.5-0.0024-0.0019 2.85z"
              fill="#d1c479"
              stroke-width="3.11"
            />
          </pattern>
          <pattern id="small-pin-pattern" height="4.6" width="2.5" patternUnits="userSpaceOnUse">
            <path
              d="m1.4 1.32c0-0.138-0.0547-0.271-0.153-0.37-0.098-0.0965-0.23-0.153-0.368-0.153h-0.432c-0.138 0-0.271 0.0563-0.37 0.153-0.098 0.098-0.153 0.231-0.153 0.37v1.81h1.47z"
              fill="#f5f9f0"
              stroke-width="1.61"
            />
          </pattern>
          <filter id="ledFilter" x="-0.8" y="-0.8" height="5.2" width="5.8">
            <feGaussianBlur stdDeviation="2" />
          </filter>
        </defs>

        <!-- Board -->
        <path
          d="m7.56 0c-4.19 0-7.56 3.37-7.56 7.56v181c0 4.19 3.37 7.56 7.56 7.56h91.5c4.19 0 7.56-3.37 7.56-7.56v-181c0-4.19-3.37-7.56-7.56-7.56zm1.11 2.5a6.24 6.24 0 0 1 6.24 6.24 6.24 6.24 0 0 1-6.24 6.24 6.24 6.24 0 0 1-6.24-6.24 6.24 6.24 0 0 1 6.24-6.24zm88.9 0.217a6.24 6.24 0 0 1 6.24 6.24 6.24 6.24 0 0 1-6.24 6.24 6.24 6.24 0 0 1-6.24-6.24 6.24 6.24 0 0 1 6.24-6.24zm3.75 15.8a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.5 0.438a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.6 9.15a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.8 0.344a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.8 9.7a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.6 0.27a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.6 9.24a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.6 0.0391a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm0.0762 9.58a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.6 0.0371a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm0 9.58a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.6 0.422a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm0 9.51a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.5 0.115a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.4 9.54a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.5 0.0391a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.5 9.7a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.5 0.346a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.7 9.35a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.7 0.154a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.6 9.43a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.7 0.23a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm0 9.58a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.7 0.23a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.7 9.35a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.7 0.152a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.8 9.51a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.7 0.154a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.7 9.43a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.7 0.152a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm3.79 24.7a6.24 6.24 0 0 1 6.24 6.24 6.24 6.24 0 0 1-6.24 6.24 6.24 6.24 0 0 1-6.24-6.24 6.24 6.24 0 0 1 6.24-6.24zm88.7 0.217a6.24 6.24 0 0 1 6.24 6.24 6.24 6.24 0 0 1-6.24 6.24 6.24 6.24 0 0 1-6.24-6.24 6.24 6.24 0 0 1 6.24-6.24z"
          fill="#1a1a1a"
          fill-rule="evenodd"
        />

        <!-- ESP32 Chip -->
        <rect transform="translate(85,34)" width="4.8" height="55" fill="url(#pin-pattern)"></rect>
        <rect
          transform="translate(20.5,87) rotate(180)"
          width="4.8"
          height="55"
          fill="url(#pin-pattern)"
        ></rect>
        <rect
          transform="translate(80,98) rotate(90)"
          width="4.8"
          height="55"
          fill="url(#pin-pattern)"
        ></rect>
        <rect x="20" y="24.8" width="65.6" height="73.3" fill="#808080" fill-rule="evenodd" />

        <!-- Regulator -->
        <g fill="#ececec" fill-rule="evenodd">
          <rect x="19.3" y="143" width="7.21" height="11.5" />
          <rect x="39.8" y="139" width="6.59" height="3.07" />
          <rect x="40" y="147" width="6.59" height="3.07" />
          <rect x="40.2" y="156" width="6.59" height="3.07" />
        </g>
        <rect x="26.3" y="137" width="14" height="24.7" fill="#4d4d4d" fill-rule="evenodd" />

        <!-- Buttons -->
        <g stroke-width="1.24">
          <rect x="77.6" y="177" width="11.1" height="9.96" fill="#cecccb" />
          <circle cx="83.2" cy="182" r="3.48" fill="#ffdc8e" />
          <g fill="#cecccb">
            <path d="m80.7 190h-1.34v1.64c0 0.734 0.595 1.33 1.33 1.33h0.0099z" />
            <path d="m80.7 175h-1.34v-1.64c0-0.734 0.595-1.33 1.33-1.33h0.0099z" />
            <rect x="81" y="190" width="5.23" height="2.59" />
            <rect x="81" y="173" width="5.23" height="2.59" />
            <path
              d="m84.5 175c0.062 0 0.122 0.0248 0.166 0.0682 0.0434 0.0446 0.0682 0.104 0.0682 0.167 0 0.134 0.0533 0.263 0.149 0.358 0.0955 0.0942 0.224 0.148 0.358 0.148h0.0236c0.141 0 0.277-0.0558 0.376-0.155s0.155-0.234 0.155-0.374v-0.564h2.16v3.09h-1.69v0.744h-2.16v-0.392h-1.87v0.392h-2.16v-0.744h-1.69v-3.09h2.16v0.564c0 0.14 0.0558 0.275 0.155 0.374s0.234 0.155 0.376 0.155h0.0236c0.135 0 0.263-0.0533 0.358-0.148 0.0955-0.0955 0.149-0.224 0.149-0.358 0-0.0632 0.0248-0.123 0.0682-0.167 0.0446-0.0434 0.104-0.0682 0.167-0.0682z"
            />
            <path
              d="m81.8 190c-0.0632 0-0.123-0.0248-0.167-0.0694-0.0434-0.0434-0.0682-0.103-0.0682-0.166 0-0.134-0.0533-0.263-0.149-0.358-0.0955-0.0955-0.223-0.149-0.358-0.149h-0.0236c-0.141 0-0.277 0.0558-0.376 0.156-0.0992 0.0992-0.155 0.234-0.155 0.374v0.564h-2.16v-3.09h1.69v-0.745h2.16v0.393h1.87v-0.393h2.16v0.745h1.69v3.09h-2.16v-0.564c0-0.14-0.0558-0.275-0.155-0.374-0.0992-0.1-0.234-0.156-0.376-0.156h-0.0236c-0.134 0-0.263 0.0533-0.358 0.149s-0.149 0.224-0.149 0.358c0 0.0632-0.0248 0.123-0.0682 0.166-0.0446 0.0446-0.104 0.0694-0.166 0.0694z"
            />
          </g>
        </g>
        <g stroke-width="1.24">
          <rect x="17.7" y="177" width="11.1" height="9.96" fill="#cecccb" />
          <circle cx="23.3" cy="182" r="3.48" fill="#ffdc8e" />
          <g fill="#cecccb">
            <path d="m20.8 189h-1.34v1.64c0 0.734 0.595 1.33 1.33 1.33h0.0099z" />
            <path d="m20.8 175h-1.34v-1.64c0-0.734 0.595-1.33 1.33-1.33h0.0099z" />
            <rect x="21" y="189" width="5.23" height="2.59" />
            <rect x="21" y="172" width="5.23" height="2.59" />
            <path
              d="m24.5 175c0.062 0 0.122 0.0248 0.166 0.0682 0.0434 0.0446 0.0682 0.104 0.0682 0.167 0 0.134 0.0533 0.263 0.149 0.358 0.0955 0.0942 0.224 0.148 0.358 0.148h0.0236c0.141 0 0.277-0.0558 0.376-0.155s0.155-0.234 0.155-0.374v-0.564h2.16v3.09h-1.69v0.744h-2.16v-0.392h-1.87v0.392h-2.16v-0.744h-1.69v-3.09h2.16v0.564c0 0.14 0.0558 0.275 0.155 0.374s0.234 0.155 0.376 0.155h0.0236c0.135 0 0.263-0.0533 0.358-0.148 0.0955-0.0955 0.149-0.224 0.149-0.358 0-0.0632 0.0248-0.123 0.0682-0.167 0.0446-0.0434 0.104-0.0682 0.167-0.0682z"
            />
            <path
              d="m21.9 189c-0.0632 0-0.123-0.0248-0.167-0.0694-0.0434-0.0434-0.0682-0.103-0.0682-0.166 0-0.134-0.0533-0.263-0.149-0.358-0.0955-0.0955-0.223-0.149-0.358-0.149h-0.0236c-0.141 0-0.277 0.0558-0.376 0.156-0.0992 0.0992-0.155 0.234-0.155 0.374v0.564h-2.16v-3.09h1.69v-0.745h2.16v0.393h1.87v-0.393h2.16v0.745h1.69v3.09h-2.16v-0.564c0-0.14-0.0558-0.275-0.155-0.374-0.0992-0.1-0.234-0.156-0.376-0.156h-0.0236c-0.134 0-0.263 0.0533-0.358 0.149s-0.149 0.224-0.149 0.358c0 0.0632-0.0248 0.123-0.0682 0.166-0.0446 0.0446-0.104 0.0694-0.166 0.0694z"
            />
          </g>
        </g>

        <!-- USB Connection -->
        <path
          d="m66.4 197 1.06 2.24c0.0651 0.142 0.0731 0.302 0.0207 0.448-0.0525 0.147-0.16 0.266-0.301 0.332-0.14 0.0665-0.302 0.0744-0.448 0.022-0.146-0.0525-0.266-0.16-0.332-0.301l-0.724-1.54-3e-3 0.207c-6e-3 0.488-0.206 0.955-0.556 1.3-0.35 0.342-0.821 0.529-1.31 0.522l-22.2-0.29c-0.489-6e-3 -0.955-0.206-1.3-0.556-0.341-0.35-0.529-0.821-0.522-1.31l3e-3 -0.207-0.764 1.52c-0.0701 0.14-0.192 0.244-0.34 0.292-0.147 0.0486-0.307 0.0365-0.446-0.0336l-1e-3 -1e-5c-0.138-0.0701-0.244-0.192-0.292-0.34-0.0486-0.147-0.0365-0.307 0.0336-0.447l1.11-2.21-0.602-8e-3 0.269-20.6 28.2 0.369-0.269 20.6z"
          fill="#cecccb"
          stroke-width="1.26"
        />
        <path
          d="m60.7 177-0.0236 1.8c-7.9e-4 0.0607 0.0301 0.116 0.0802 0.148 0.522 0.329 3.38 2.12 3.38 2.12l-0.0217 1.66-1.74-0.0227-0.0156 1.19-2.63-0.0344 0.0156-1.19-1.66-0.0217 0.0413-3.16c2e-3 -0.136-0.0496-0.265-0.143-0.361-0.0948-0.096-0.223-0.151-0.357-0.152l-1.58-0.0207-0.0172 1.31-6.46-0.0845 0.0172-1.31-1.58-0.0207c-0.134-2e-3 -0.264 0.0496-0.36 0.143-0.0973 0.0936-0.152 0.221-0.154 0.357l-0.0413 3.16-1.66-0.0217-0.0156 1.19-2.63-0.0344 0.0156-1.19-1.74-0.0228 0.0217-1.66s2.91-1.73 3.43-2.03c0.0522-0.0309 0.0833-0.0848 0.0841-0.146l0.0236-1.8z"
          fill="#989898"
          stroke-width="1.26"
        />

        <!-- LEDs -->
        <g stroke-width="1.44">
          <rect x="35" y="108" width="3.83" height="9.3" fill="#e5e5e5" />
          <rect x="35" y="111" width="3.83" height="5.31" fill="#f5ecde" />
          ${e&&O`<circle cx="37" cy="112.5" r="4" fill="red" filter="url(#ledFilter)" />`}

          <rect x="69.5" y="108" width="3.83" height="9.3" fill="#e5e5e5" />
          <rect x="69.5" y="110" width="3.83" height="5.31" fill="#f5ecde" />
          ${t&&O`<circle cx="71.5" cy="112.5" r="4" fill="blue" filter="url(#ledFilter)" />`}
        </g>

        <!-- Small Chip-->
        <rect
          transform="translate(69,137)"
          width="13.9"
          height="3"
          fill="url(#small-pin-pattern)"
        ></rect>
        <rect
          transform="translate(82.8,160.5) rotate(180)"
          width="13.9"
          height="3"
          fill="url(#small-pin-pattern)"
        ></rect>
        <rect
          transform="translate(87.2,142) rotate(90)"
          width="13.9"
          height="3"
          fill="url(#small-pin-pattern)"
        ></rect>
        <rect
          transform="translate(64,155.8) rotate(270)"
          width="13.9"
          height="3"
          fill="url(#small-pin-pattern)"
        ></rect>
        <rect x="66.9" y="140" width="17.4" height="17.4" fill="#333" stroke-width="1.61" />

        <!-- Texts -->
        <text fill="#ffffff" font-family="sans-serif" font-size="3.72px" transform="rotate(270)">
          <tspan x="-162.21" y="12.285">VIN</tspan>
          <tspan x="-153.37" y="12.317">GND</tspan>
          <tspan x="-143.03" y="12.269">D13</tspan>
          <tspan x="-132.81" y="12.130">D12</tspan>
          <tspan x="-123.10" y="12.514">D14</tspan>
          <tspan x="-113.82" y="12.481">D27</tspan>
          <tspan x="-103.55" y="12.580">D26</tspan>
          <tspan x="-94.204" y="12.509">D25</tspan>
          <tspan x="-84.482" y="12.632">D33</tspan>
          <tspan x="-74.139" y="12.294">D32</tspan>
          <tspan x="-64.263" y="12.750">D35</tspan>
          <tspan x="-54.385" y="12.631">D34</tspan>
          <tspan x="-44.529" y="12.468">VN</tspan>
          <tspan x="-35.205" y="12.546">VP</tspan>
          <tspan x="-25.439" y="12.846">EN</tspan>
          <tspan x="-163.01" y="95.712">3V3</tspan>
          <tspan x="-153.64" y="95.392">GND</tspan>
          <tspan x="-142.86" y="95.431">D15</tspan>
          <tspan x="-131.36" y="95.296">D2</tspan>
          <tspan x="-122.53" y="95.505">D4</tspan>
          <tspan x="-114.75" y="95.613">RX2</tspan>
          <tspan x="-104.84" y="95.442">TX2</tspan>
          <tspan x="-93.899" y="95.430">D5</tspan>
          <tspan x="-85.460" y="95.585">D18</tspan>
          <tspan x="-75.415" y="95.747">D19</tspan>
          <tspan x="-65.796" y="95.687">D21</tspan>
          <tspan x="-55.802" y="95.818">RX0</tspan>
          <tspan x="-45.850" y="95.613">TX0</tspan>
          <tspan x="-36.582" y="96.012">D22</tspan>
          <tspan x="-26.250" y="95.903">D23</tspan>
        </text>
        <text x="30" y="59" fill="#cecccb" font-family="sans-serif" font-size="15px">ESP32</text>

        <!-- Antenna -->
        <path
          d="m24.3 22.1v-18.8h8v11.5h10.2v-11h8.5v10.5h10v-10.5h17.8v20.2"
          fill="none"
          stroke="#4f4c48"
          stroke-width="1px"
        />
        <path d="m69.7 4.16v19.5" fill="none" stroke="#4f4c48" stroke-width="1px" />
      </svg>
    `}};wn([j()],Tn.prototype,`led1`,void 0),wn([j()],Tn.prototype,`ledPower`,void 0),Tn=wn([A(`wokwi-esp32-devkit-v1`)],Tn);var En=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},er=class extends k{constructor(){super(...arguments),this.ledPower=!1,this.ledSignal=!1,this.pinInfo=[{name:`VCC`,y:14.6,x:199,number:1,signals:[bt()]},{name:`GND`,y:24.3,x:199,number:2,signals:[yt()]},{name:`DOUT`,y:34,x:199,number:3,signals:[]},{name:`AOUT`,y:43.7,x:199,number:4,signals:[]}]}render(){let{ledPower:e,ledSignal:t}=this;return D`
      <svg
        width="52.904mm"
        height="16.267mm"
        version="1.1"
        viewBox="0 0 200 61.5"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="m180 1.49e-7h-136v61.5h136zm-129 52c1.9 0 3.44 1.5 3.44 3.34s-1.54 3.34-3.44 3.34-3.44-1.5-3.44-3.34 1.54-3.34 3.44-3.34zm98.3-29.8c4.17 0 7.55 3.38 7.55 7.55 0 4.17-3.38 7.55-7.55 7.55s-7.55-3.38-7.55-7.55c0-4.17 3.38-7.55 7.55-7.55zm-98.3-19.4c1.9 0 3.44 1.5 3.44 3.34 0 1.84-1.54 3.34-3.44 3.34s-3.44-1.5-3.44-3.34c0-1.84 1.54-3.34 3.44-3.34z"
          fill="#1c2546"
        />
        <rect
          x="45.5"
          y="20.1"
          width="11.2"
          height="22.2"
          fill="none"
          stroke="#fff"
          stroke-width="1.08px"
        />
        <circle cx="51.1" cy="25.6" r="3.14" fill="#dae3eb" />
        <circle cx="51.1" cy="36.8" r="3.14" fill="#dae3eb" />
        <path
          d="m51.1 25.7c0-0.199-0.079-0.39-0.219-0.53-0.141-0.141-0.332-0.22-0.53-0.22h-13.2v1.5h13.2c0.198 0 0.389-0.079 0.53-0.219 0.14-0.141 0.219-0.332 0.219-0.53z"
          fill="#a8b6ba"
        />
        <path
          d="m51.1 36.7c0-0.198-0.079-0.389-0.219-0.53-0.141-0.14-0.332-0.219-0.53-0.219h-13.2v1.5h13.2c0.198 0 0.389-0.079 0.53-0.22 0.14-0.14 0.219-0.331 0.219-0.53z"
          fill="#a8b6ba"
        />
        <path
          d="m35.2 20.1h-25.2c-5.49 0-9.94 4.45-9.94 9.94v1e-3c0 5.49 4.45 9.94 9.94 9.94h25.2z"
          fill="#29261c"
        />
        <clipPath id="c">
          <path
            d="m35.18 20.14h-25.2c-5.49 0-9.94 4.45-9.94 9.94v1e-3c0 5.49 4.45 9.94 9.94 9.94h25.2z"
          />
        </clipPath>
        <g clip-path="url(#c)">
          <path
            d="m37.68 21.94c-12.6 0-25.1-0.227-37.7 0.917-0.196 0.018 0 4.25 0 4.25 12.8-1.41 25-1.08 37.7-0.669z"
            fill="#47434d"
          />
        </g>
        <rect x="32.6" y="17.9" width="5.06" height="25.7" fill="#29261c" />
        <clipPath id="b">
          <rect x="32.68" y="17.94" width="5.06" height="25.7" />
        </clipPath>
        <g clip-path="url(#b)">
          <path
            d="m51.98 20.84c-12.6 0-25.1-0.228-37.7 0.916-0.195 0.018 0 4.25 0 4.25 12.8-1.41 25-1.08 37.7-0.669z"
            fill="#47434d"
          />
        </g>
        <g fill="none" stroke-width="1.08px">
          <g stroke="#fff">
            <path d="m70.2 32.4h-7.47v9.67h7.47" />
            <path d="m136 10.4v-7.47h-9.67v7.47" />
            <path d="m155 12.8h7.47v-9.67h-7.47" />
            <path d="m155 55.8h7.47v-9.67h-7.47" />
            <path d="m136 43v-7.47h-9.67v7.47" />
            <path d="m70.2 45.2h-7.47v9.67h7.47" />
            <path d="m75.1 32.4h7.47v9.67h-7.47" />
            <path d="m136 15.2v7.47h-9.67v-7.47" />
            <path d="m151 12.8h-7.47v-9.67h7.47" />
            <path d="m151 55.8h-7.47v-9.67h7.47" />
            <path d="m136 47.9v7.47h-9.67v-7.47" />
            <path d="m75.1 45.2h7.47v9.67h-7.47" />
            <path
              d="m75.1 20h4.46c2.67 0 4.83 2.16 4.83 4.84v1e-3c0 2.67-2.16 4.84-4.83 4.84h-4.46"
            />
            <path
              d="m75.1 6.62h4.46c2.67 0 4.83 2.16 4.83 4.83v1e-3c0 2.67-2.16 4.84-4.83 4.84h-4.46"
            />
            <path
              d="m70.2 20h-4.46c-2.67 0-4.83 2.16-4.83 4.84v1e-3c0 2.67 2.16 4.84 4.83 4.84h4.46"
            />
            <path
              d="m70.2 6.62h-4.46c-2.67 0-4.83 2.16-4.83 4.83v1e-3c0 2.67 2.16 4.84 4.83 4.84h4.46"
            />
          </g>
          <ellipse cx="51.1" cy="6.11" rx="3.43" ry="3.34" stroke="#a8b6ba" />
          <ellipse cx="51.1" cy="55.4" rx="3.43" ry="3.34" stroke="#a8b6ba" />
          <g stroke="#fff">
            <path d="m50.6 44.7v4.75" />
            <path d="m50.6 12.1v4.75" />
            <path d="m53 14.5h-4.75" />
          </g>
        </g>
        <g fill="#dae3eb">
          <rect x="64.3" y="8.69" width="16.7" height="5.52" />
          <rect x="64.3" y="22" width="16.7" height="5.52" />
          <rect x="64.3" y="34.5" width="16.7" height="5.52" />
        </g>
        <rect x="68.4" y="34.3" width="8.43" height="5.9" fill="#29261c" />
        <path d="m134 21.2v-16.7h-5.52v16.7z" fill="#dae3eb" />
        <path d="m134 17v-8.43h-5.9v8.43z" fill="#29261c" />

        <!-- LEDs -->
        <rect x="145" y="5.23" width="16.7" height="5.52" fill="#dae3eb" />
        <rect x="149" y="5.04" width="8.43" height="5.9" fill="#fffefe" />
        <filter id="ledFilter" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="2" />
        </filter>
        ${e&&O`<circle cx="153.2" cy="7.5" r="7" fill="#80ff80" filter="url(#ledFilter)" />`}
        <rect x="145" y="48.3" width="16.7" height="5.52" fill="#dae3eb" />
        <rect x="149" y="48.1" width="8.43" height="5.9" fill="#fffefe" />
        ${t&&O`<circle cx="153.2" cy="51.3" r="7" fill="#80ff80" filter="url(#ledFilter)" />`}

        <path d="m134 53.8v-16.7h-5.52v16.7z" fill="#dae3eb" />
        <path d="m134 49.7v-8.43h-5.9v8.43z" fill="#29261c" />
        <rect x="64.3" y="47.5" width="16.7" height="5.52" fill="#dae3eb" />
        <rect x="68.4" y="8.5" width="8.43" height="5.9" fill="#907463" />
        <rect x="68.4" y="21.8" width="8.43" height="5.9" fill="#907463" />
        <rect x="68.4" y="47.3" width="8.43" height="5.9" fill="#29261c" />
        <g fill="#dae3eb">
          <path
            d="m99.2 34.6h-9.67c-0.406 0-0.796 0.162-1.08 0.449-0.288 0.287-0.449 0.677-0.449 1.08v1e-3c0 0.406 0.161 0.796 0.449 1.08 0.287 0.287 0.677 0.448 1.08 0.448h9.67z"
          />
          <path
            d="m99.2 40.4h-9.67c-0.406 0-0.796 0.162-1.08 0.449-0.288 0.287-0.449 0.677-0.449 1.08v1e-3c0 0.406 0.161 0.796 0.449 1.08 0.287 0.287 0.677 0.448 1.08 0.448h9.67z"
          />
          <path
            d="m99.2 46.2h-9.67c-0.406 0-0.796 0.162-1.08 0.449-0.288 0.287-0.449 0.677-0.449 1.08v1e-3c0 0.406 0.161 0.796 0.449 1.08 0.287 0.287 0.677 0.448 1.08 0.448h9.67z"
          />
          <path
            d="m99.2 52h-9.67c-0.406 0-0.796 0.162-1.08 0.449-0.288 0.287-0.449 0.677-0.449 1.08v1e-3c0 0.406 0.161 0.796 0.449 1.08 0.287 0.287 0.677 0.448 1.08 0.448h9.67z"
          />
          <path
            d="m111 55.1h9.67c0.406 0 0.796-0.161 1.08-0.448 0.287-0.288 0.448-0.678 0.448-1.08v-1e-3c0-0.406-0.161-0.796-0.448-1.08-0.288-0.287-0.678-0.449-1.08-0.449h-9.67z"
          />
          <path
            d="m111 49.3h9.67c0.406 0 0.796-0.161 1.08-0.448 0.287-0.288 0.448-0.678 0.448-1.08v-1e-3c0-0.406-0.161-0.796-0.448-1.08-0.288-0.287-0.678-0.449-1.08-0.449h-9.67z"
          />
          <path
            d="m111 43.5h9.67c0.406 0 0.796-0.161 1.08-0.448 0.287-0.288 0.448-0.678 0.448-1.08v-1e-3c0-0.406-0.161-0.796-0.448-1.08-0.288-0.287-0.678-0.449-1.08-0.449h-9.67z"
          />
          <path
            d="m111 37.7h9.67c0.406 0 0.796-0.161 1.08-0.448 0.287-0.288 0.448-0.678 0.448-1.08v-1e-3c0-0.406-0.161-0.796-0.448-1.08-0.288-0.287-0.678-0.449-1.08-0.449h-9.67z"
          />
        </g>
        <rect x="97.6" y="33.2" width="16.1" height="23.3" fill="#29261c" />
        <rect x="89.4" width="32.1" height="32.1" fill="#466fb5" />
        <g fill="none" stroke="#2e60aa" stroke-width="1.63px">
          <path d="m95.6 7.35 13.9 17.1" />
          <path d="m112 8.62-14.9 13.2" />
          <path d="m114 12.7-19.2 5.13" />
          <path d="m114 17.3-19.5-4.06" />
          <path d="m113 21.8-5.14-4.58" />
          <path d="m105 27.6v-9.83" />
          <path d="m100 24.7 3.14-5.18" />
        </g>
        <circle cx="105" cy="16" r="6.56" fill="#bcc2d5" />
        <clipPath id="a">
          <circle cx="105.08" cy="16.04" r="6.56" />
        </clipPath>
        <g clip-path="url(#a)" fill="none" stroke="#3f3c40" stroke-width="2.5px">
          <path d="m105.08 6.74v18.6" />
          <path d="m115.08 16.04h-18.6" />
        </g>
        <path
          d="m149 19.8c5.5 0 9.96 4.46 9.96 9.96s-4.46 9.96-9.96 9.96-9.96-4.46-9.96-9.96 4.46-9.96 9.96-9.96zm0 2.4c4.17 0 7.55 3.38 7.55 7.55 0 4.17-3.38 7.55-7.55 7.55s-7.55-3.38-7.55-7.55c0-4.17 3.38-7.55 7.55-7.55z"
          fill="#d4d0d1"
        />
        <path
          d="m169.1 10.2v38.6h8.39v-38.6z"
          fill="#1c2546"
          stroke="#fff"
          stroke-linejoin="round"
          stroke-width=".9px"
        />
        <g fill="#29261c">
          <path d="m170 40.75v6.55h6.55v-6.55z" />
          <path d="m170 31.05v6.55h6.55v-6.55z" />
          <path d="m170 21.25v6.55h6.55v-6.55z" />
          <path d="m170 11.55v6.55h6.55v-6.55z" />
        </g>
        <g fill="#9f9f9f">
          <path
            d="m173 42.55c-0.382 0-0.748 0.152-1.02 0.422-0.271 0.271-0.422 0.637-0.422 1.02s0.151 0.749 0.422 1.02c0.27 0.27 0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.19 0.423-0.423v-2.04c0-0.234-0.189-0.424-0.423-0.424h-26.1z"
          />
          <path
            d="m173 32.85c-0.382 0-0.748 0.152-1.02 0.422-0.271 0.271-0.422 0.637-0.422 1.02s0.151 0.749 0.422 1.02c0.27 0.27 0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.19 0.423-0.423v-2.04c0-0.234-0.189-0.424-0.423-0.424h-26.1z"
          />
          <path
            d="m173 23.15c-0.382 0-0.748 0.152-1.02 0.422-0.271 0.27-0.422 0.637-0.422 1.02s0.151 0.749 0.422 1.02c0.27 0.27 0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.19 0.423-0.424v-2.03c0-0.234-0.189-0.424-0.423-0.424h-26.1z"
          />

          <path
            d="m173 13.45c-0.382 0-0.748 0.152-1.02 0.422-0.271 0.27-0.422 0.637-0.422 1.02s0.151 0.749 0.422 1.02c0.27 0.27 0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.19 0.423-0.424v-2.03c0-0.234-0.189-0.424-0.423-0.424h-26.1z"
          />
        </g>
        <text fill="#fffefe" font-family="sans-serif" font-size="8px">
          <tspan x="171" y="10">+</tspan>
          <tspan x="164.3" y="26.5">-</tspan>
          <tspan x="162.5" y="36.9">D</tspan>
          <tspan x="171" y="56">A</tspan>
        </text>
      </svg>
    `}};En([j()],er.prototype,`ledPower`,void 0),En([j()],er.prototype,`ledSignal`,void 0),er=En([A(`wokwi-flame-sensor`)],er);var tr=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},nr=class extends k{constructor(){super(...arguments),this.led1=!1,this.ledPower=!1,this.resetPressed=!1,this.pinInfo=[{name:`GND.1`,x:218.5,y:23.3,signals:[{type:`power`,signal:`GND`}]},{name:`VCC.1`,x:218.5,y:32.9,signals:[{type:`power`,signal:`VCC`,voltage:5}]},{name:`PB4`,x:218.5,y:42.5,signals:[M(2),{type:`pwm`}]},{name:`PB5`,x:218.5,y:52.2,signals:[M(0)]},{name:`PB3`,x:218.5,y:61.7,signals:[M(3)]},{name:`PB2`,x:218.5,y:71.2,signals:[N(`SCK`),_t(`SCL`),M(1)]},{name:`PB1`,x:218.5,y:80.9,signals:[N(`MISO`),{type:`pwm`}]},{name:`PB0`,x:218.5,y:90.5,signals:[N(`MOSI`),_t(`SDA`),{type:`pwm`}]},{name:`VIN`,x:132.7,y:8.1,signals:[{type:`power`,signal:`VCC`}]},{name:`GND.2`,x:142.9,y:8.1,signals:[{type:`power`,signal:`GND`}]},{name:`VCC.2`,x:153,y:8.1,signals:[{type:`power`,signal:`VCC`,voltage:5}]}]}static get styles(){return s`
      text {
        font-size: 2px;
        font-family: monospace;
        user-select: none;
      }
      circle[tabindex]:hover,
      circle[tabindex]:focus {
        stroke: #eee;
        outline: none;
      }
    `}render(){let{ledPower:e,led1:t}=this;return D`
      <svg
        width="64mm"
        height="30mm"
        version="1.1"
        viewBox="0 0 64 30"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="ledFilter" x="-0.8" y="-0.8" height="2.8" width="2.8">
          <feGaussianBlur stdDeviation="0.5" />
        </filter>

        ${Tt}

        <!-- PCB -->
        <path
          d="M63.1 0H12.5v30h50.6V0zM22.2 25.9a1.57 1.57 0 11-.002 3.142A1.57 1.57 0 0122.2 25.9zm38.4 0a1.57 1.57 0 11-.002 3.138A1.57 1.57 0 0160.6 25.9zM22.2 1a1.57 1.57 0 110 3.14 1.57 1.57 0 010-3.14zm38.4 0a1.57 1.57 0 11-.002 3.142A1.57 1.57 0 0160.6 1z"
          fill="#2c8240"
        />

        <!-- Holes -->
        <g fill="#e6e6e6">
          <path
            d="M30.6 3.3a.752.752 0 10-1.503 0v1.46a.752.752 0 001.503 0V3.3zM26.3 3.3a.752.752 0 00-1.504 0v1.46a.752.752 0 001.504 0V3.3z"
          />
          <path
            d="M48.2 6.44a.748.748 0 00-.748-.748h-1.41a.748.748 0 000 1.496h1.41a.748.748 0 00.748-.748zM54.2 6.44a.748.748 0 00-.748-.748h-1.41a.748.748 0 000 1.496h1.41a.748.748 0 00.748-.748zM54.2 2.09a.748.748 0 00-.748-.748h-1.41a.748.748 0 000 1.496h1.41a.748.748 0 00.748-.748zM48.2 2.09a.748.748 0 00-.748-.748h-1.41a.748.748 0 000 1.496h1.41a.748.748 0 00.748-.748z"
          />
        </g>

        <g fill="#848400">
          <circle cx="15.4" cy="20.8" r="1.57" />
          <circle cx="15.4" cy="9.28" r="1.57" />
          <circle cx="29.2" cy="7.69" r=".94" />
          <circle cx="21.7" cy="7.69" r=".94" />
          <circle cx="21.7" cy="10.5" r=".94" />
          <circle cx="29.2" cy="10.5" r=".94" />
          <circle cx="36.7" cy="10.6" r=".94" />
          <circle cx="33.6" cy="10.6" r=".94" />
          <circle cx="36.7" cy="20.5" r=".94" />
          <circle cx="33.6" cy="20.5" r=".94" />
          <circle cx="20.6" cy="22.7" r=".94" />
          <circle cx="21.8" cy="19.8" r=".94" />
          <circle cx="29.3" cy="19.8" r=".94" />
          <circle cx="30.6" cy="16.9" r=".94" />
          <circle cx="20.6" cy="16.9" r=".94" />
          <circle cx="30.6" cy="13.9" r=".94" />
          <circle cx="17.8" cy="11.7" r=".94" />
          <circle cx="17.8" cy="13.9" r=".94" />
          <circle cx="20.6" cy="13.9" r=".94" />
          <circle cx="17.8" cy="16.1" r=".94" />
          <circle cx="17.8" cy="18.3" r=".94" />
          <circle cx="30.6" cy="22.7" r=".94" />
          <circle cx="33.6" cy="27" r=".94" />
          <circle cx="33.6" cy="24.8" r=".94" />
          <circle cx="38.4" cy="27" r=".94" />
          <circle cx="38.4" cy="24.8" r=".94" />
        </g>

        <g fill="#fff">
          <circle cx="15.4" cy="20.8" r="1.05" />
          <circle cx="15.4" cy="9.28" r="1.05" />
          <circle cx="29.2" cy="7.69" r=".52" />
          <circle cx="21.7" cy="7.69" r=".52" />
          <circle cx="21.7" cy="10.5" r=".52" />
          <circle cx="29.2" cy="10.5" r=".52" />
          <circle cx="36.7" cy="10.6" r=".52" />
          <circle cx="33.6" cy="10.6" r=".52" />
          <circle cx="36.7" cy="20.5" r=".52" />
          <circle cx="33.6" cy="20.5" r=".52" />
          <circle cx="20.6" cy="22.7" r=".52" />
          <circle cx="21.8" cy="19.8" r=".52" />
          <circle cx="29.3" cy="19.8" r=".52" />
          <circle cx="30.6" cy="16.9" r=".52" />
          <circle cx="20.6" cy="16.9" r=".52" />
          <circle cx="30.6" cy="13.9" r=".52" />
          <circle cx="17.8" cy="11.7" r=".52" />
          <circle cx="17.8" cy="13.9" r=".52" />
          <circle cx="20.6" cy="13.9" r=".52" />
          <circle cx="17.8" cy="16.1" r=".52" />
          <circle cx="17.8" cy="18.3" r=".52" />
          <circle cx="30.6" cy="22.7" r=".52" />
          <circle cx="33.6" cy="27" r=".52" />
          <circle cx="33.6" cy="24.8" r=".52" />
          <circle cx="38.4" cy="27" r=".52" />
          <circle cx="38.4" cy="24.8" r=".52" />
        </g>

        <!-- USB Connector -->
        <g fill="#b2b2b2">
          <path d="M15.6 11h1.02v1.53H15.6zM16.6 11.5h1.38v.45H16.6z" />
          <path d="M15.6 13.2h1.02v1.53H15.6zM16.6 13.7h1.38v.45H16.6z" />
          <path d="M15.6 15.3h1.02v1.53H15.6zM16.6 15.9h1.38v.45H16.6z" />
          <path d="M15.6 17.5h1.02v1.53H15.6zM16.6 18.1h1.38v.45H16.6z" />
        </g>

        <path d="M-.145 9.97h15.8v10.1h-15.8z" fill="#999" />
        <path d="M-.147 9.97h15v9.24h-15z" fill="#ccc" />
        <path
          d="M11.4 14.6h.682v.877H11.4zM2.45 16.3h1.41v2.08H2.45zM2.45 11.1h1.41v2.08H2.45z"
          fill="#999"
        />

        <!-- Pin Headers -->
        <g transform="translate(59.1 4.7) rotate(90 0 0)">
          <rect width="${20.7}" height="2.54" fill="url(#pins-female)" />
        </g>

        <!-- Pin Labels -->
        <text fill="#fff">
          <tspan x="59.5" dy="6.54">GND</tspan>
          <tspan x="59.5" dy="2.54">VCC</tspan>
          <tspan x="60.5" dy="2.54">5</tspan>
          <tspan x="60.5" dy="2.54">4</tspan>
          <tspan x="60.5" dy="2.54">3</tspan>
          <tspan x="60.5" dy="2.54">2</tspan>
          <tspan x="60.5" dy="2.54">1</tspan>
          <tspan x="60.5" dy="2.54">0</tspan>
        </text>

        <!-- Pin Bar -->
        <path d="M41.8 1.37l-.588-.588h-1.53l-.587.588v1.53l.587.587h1.53l.588-.587V2.22z" />
        <path d="M39.2 1.37l-.588-.587h-1.53l-.588.587v1.53l.588.587h1.53l.588-.587V2.22z" />
        <path d="M34.4 3.48h1.53l.588-.587v-1.53l-.588-.587H34.4l-.587.587v1.53l.587.587z" />

        <g fill="#8c8663">
          <path d="M40.1 1.7h.863v.864H40.1z" />
          <path d="M37.4 1.7h.863v.864H37.4z" />
          <path d="M34.7 1.7h.863v.864H34.7z" />
        </g>

        <text transform="translate(33.1 6) rotate(270 0 0)" fill="#fff" style="font-size: 1.4">
          <tspan x="0" dy="2.5">VIN</tspan>
          <tspan x="0" dy="2.5">GND</tspan>
          <tspan x="0" dy="2.5">VCC</tspan>
        </text>

        <!-- MCU -->
        <path
          d="M52.6 17.7h1.22v.873H52.6zM50.2 17.7h1.22v.873H50.2zM47.8 17.7h1.22v.873H47.8zM45.3 17.7h1.22v.873H45.3zM45.3 10.6h1.22v.858H45.3zM47.8 10.6h1.22v.858H47.8zM50.2 10.6h1.22v.858H50.2zM52.6 10.6h1.22v.858H52.6z"
          fill="#b2b2b2"
        />
        <path d="M44.7 11.5h9.77v6.28H44.7z" fill="#313131" />

        <g fill="#212121">
          <path d="M54.4 15.7a1.13 1.13 0 010-2.26v2.27z" />
          <circle cx="53.3" cy="12.6" r=".52" />
        </g>

        <text x="45.14" y="13.4" fill="olive" style="font-family: sans-serif; font-size: 1.6">
          <tspan x="45.14" y="13.4">ATTINY85</tspan>
        </text>

        <!-- LED Silk -->
        <path
          d="M34.6 27.65a2.003 2.003 0 001.01-1.74m.001 0a2 2 0 00-.711-1.53m-3.31 1.53c0 .741.41 1.42 1.06 1.77m-.341-3.32a2.01 2.01 0 00-.723 1.54m7.79 1.74a2.003 2.003 0 001.01-1.74m-.001 0a2 2 0 00-.711-1.53m-3.31 1.53c0 .741.41 1.42 1.06 1.77m-.342-3.32a2.008 2.008 0 00-.723 1.54"
          fill="none"
          stroke="#fff"
          stroke-width=".25"
        />

        <!-- Power LED -->
        <g fill="#00d300">
          <circle cx="33.6" cy="25.9" r="1.6" fill-opacity=".64" />
          <circle cx="33.6" cy="25.9" r="1.2" fill-opacity=".92" />
        </g>
        ${e&&O`<circle cx="33.6" cy="25.9" r="1.8" fill="#03f704" filter="url(#ledFilter)" />`}

        <!-- LED1 -->
        <g fill="#d8e208">
          <circle cx="38.35" cy="25.9" r="1.6" fill-opacity=".64" />
          <circle cx="38.35" cy="25.9" r="1.2" fill-opacity=".92" />
        </g>
        ${t&&O`<circle cx="38.35" cy="25.9" r="1.8" fill="#fcfd00" filter="url(#ledFilter)" />`}

        <g fill="#fff">
          <text x="32.5" dy="23.4">ON</text>
          <text x="36.3" dy="23.4">LED1</text>
        </g>

        <!-- Capacitors -->
        <circle cx="41" cy="9.6" r="2.7" />
        <circle cx="41" cy="9.6" r="1.74" fill="#b2b2b2" />
        <path
          d="M41.1 11.3c-.429.003-.664-.089-1.1-.35l-.288 1.01c.396.226.842.349 1.3.356a2.84 2.84 0 001.4-.375l-.256-1.02c-.425.26-.555.371-1.06.375z"
          fill="#fff"
        />

        <ellipse cx="34.7" cy="7.91" rx="2.68" ry="1.13" fill="#f60" />
        <ellipse cx="34.7" cy="7.5" rx="1.25" ry=".413" />

        <!-- Diodes -->
        <g fill="#b2b2b2">
          <path
            d="M29.55 7.69a.357.357 0 00-.356-.357h-7.5a.356.356 0 000 .713h7.5c.196 0 .356-.16.356-.356z"
          />
          <path
            d="M29.55 10.5a.357.357 0 00-.356-.357h-7.5a.356.356 0 000 .713h7.5c.196 0 .356-.16.356-.356z"
          />
          <path
            d="M29.65 19.8a.357.357 0 00-.356-.356h-7.5a.357.357 0 100 .713h7.5c.196 0 .356-.16.356-.357z"
          />
        </g>

        <g fill="#ff2a2a">
          <path d="M23.2 8.88h4.47c.135 0 .111-2.38 0-2.38H23.2c-.145 0-.157 2.38 0 2.38z" />
          <path d="M27.7 11.7h-4.47c-.135 0-.112-2.38 0-2.38h4.47c.145 0 .157 2.38 0 2.38z" />
          <path d="M27.7 21h-4.47c-.134 0-.111-2.38 0-2.38h4.47c.145 0 .158 2.38 0 2.38z" />
        </g>

        <g fill="#fff" fill-opacity=".74">
          <path d="M24.1 9.32h.563v2.38H24.1z" />
          <path d="M24 18.6h.563v2.38H24z" />
          <path d="M26.4 6.5h.563v2.38H26.4z" />
        </g>

        <g fill-opacity=".4">
          <path
            d="M23.2 6.5c.205-.005.406 0 .609 0h3.86c.026 0 .057.24.052.24h-4.59c-.006 0 .025-.239.066-.24z"
          />
          <path
            d="M27.7 9.32c-.206-.005-.407 0-.609 0h-3.86c-.026 0-.057.239-.052.239h4.59c.006 0-.024-.238-.065-.239z"
          />
          <path
            d="M27.7 18.6c-.205-.005-.406 0-.609 0h-3.86c-.026 0-.057.239-.052.239h4.59c.006 0-.025-.238-.066-.239z"
          />
        </g>

        <!-- Resistors -->
        <g fill="#b2b2b2">
          <path
            d="M31 13.9a.356.356 0 00-.356-.356h-10.1a.356.356 0 100 .712h10.1A.356.356 0 0031 13.9z"
          />
          <path
            d="M31 16.9a.356.356 0 00-.356-.356h-10.1a.356.356 0 100 .713h10.1c.197 0 .356-.16.356-.357z"
          />
          <path
            d="M31 22.7a.356.356 0 00-.356-.356h-10.1a.356.356 0 100 .713h10.1c.197 0 .356-.16.356-.357z"
          />
          <path
            d="M33.6 10.2a.356.356 0 00-.356.356v9.98a.356.356 0 00.713 0v-9.98a.356.356 0 00-.357-.356z"
          />
          <path
            d="M36.7 10.2a.356.356 0 00-.357.356v9.98a.356.356 0 00.713 0v-9.98a.356.356 0 00-.356-.356z"
          />
        </g>

        <g fill="#d9b477">
          <path
            d="M23.8 15.8a1.369 1.369 0 00-.477-.103h-.69a.253.253 0 00-.25.25v1.86c0 .138.113.25.25.25h.69c.138 0 .352-.047.477-.102l.025-.013c.152-.062.314-.097.478-.102h2.49c.138 0 .352.047.477.102l.026.013c.124.057.339.102.477.102h.689c.138 0 .25-.112.251-.25v-1.86a.252.252 0 00-.251-.25h-.689a1.42 1.42 0 00-.477.103l-.026.012a1.369 1.369 0 01-.477.103h-2.49c-.138 0-.353-.048-.478-.103L23.8 15.8z"
          />
          <path
            d="M23.7 12.8a1.351 1.351 0 00-.477-.103h-.69a.252.252 0 00-.25.25v1.86c0 .138.112.25.25.25h.69c.137 0 .352-.047.477-.102l.025-.012c.125-.058.34-.103.477-.103h2.49c.138 0 .353.048.478.103l.025.012c.125.057.34.102.477.102h.69c.137 0 .25-.113.25-.25v-1.86a.252.252 0 00-.25-.25h-.69a1.42 1.42 0 00-.477.103l-.025.012a1.357 1.357 0 01-.478.103h-2.49a1.42 1.42 0 01-.477-.103L23.7 12.8z"
          />
          <path
            d="M23.8 21.6a1.373 1.373 0 00-.477-.102h-.69a.25.25 0 00-.25.25v1.86c0 .138.112.25.25.25h.69c.137 0 .352-.048.477-.103l.025-.012c.125-.057.34-.102.477-.102h2.49c.138 0 .353.047.477.102l.026.012c.125.058.339.103.477.103h.69c.137 0 .25-.113.25-.25v-1.86a.251.251 0 00-.25-.25h-.69c-.138 0-.352.047-.477.102l-.026.013a1.368 1.368 0 01-.477.102h-2.49a1.42 1.42 0 01-.477-.102L23.8 21.6z"
          />
          <path
            d="M34.7 13.8c.058-.125.103-.34.103-.477v-.69a.252.252 0 00-.25-.25h-1.86a.25.25 0 00-.25.25v.69c0 .137.047.352.102.477l.013.025c.057.125.102.34.102.477v2.49c0 .138-.047.353-.102.477l-.013.026a1.373 1.373 0 00-.102.477v.69c0 .138.112.25.25.25h1.86a.252.252 0 00.25-.25v-.69c0-.138-.048-.352-.103-.477l-.012-.026a1.369 1.369 0 01-.103-.477v-2.49c0-.137.048-.352.103-.477l.012-.025z"
          />
          <path
            d="M37.7 13.7c.058-.124.103-.339.103-.477v-.69a.253.253 0 00-.25-.25h-1.86a.252.252 0 00-.25.25v.69c0 .138.047.353.102.477l.012.026c.058.124.103.339.103.477v2.49c0 .138-.047.352-.103.477l-.012.026a1.346 1.346 0 00-.102.477v.69c0 .138.112.25.25.25h1.86a.253.253 0 00.25-.25v-.69a1.41 1.41 0 00-.103-.477l-.012-.026a1.369 1.369 0 01-.103-.477v-2.49c0-.138.048-.353.103-.477l.012-.026z"
          />
        </g>

        <path d="M24.6 21.71h.642v1.92H24.6z" fill="#008000" />

        <g fill="#00f">
          <path
            d="M23.9 12.85a.809.809 0 01-.107-.04l-.025-.013a1.378 1.378 0 00-.478-.102h-.03v2.36h.03c.138 0 .353-.047.478-.103l.025-.012a.688.688 0 01.107-.04V12.9z"
          />
          <path
            d="M23.9 15.85a.822.822 0 01-.108-.04l-.025-.013a1.373 1.373 0 00-.477-.102h-.03v2.36h.03c.137 0 .352-.047.477-.102l.025-.013a.7.7 0 01.108-.04V15.9z"
          />
        </g>

        <g fill="#8a3d06">
          <path
            d="M24 21.66a.696.696 0 01-.108-.039l-.025-.013a1.397 1.397 0 00-.477-.103h-.03v2.36h.03c.137 0 .352-.048.477-.103l.025-.012a.583.583 0 01.108-.04V21.7z"
          />
          <path
            d="M34.64 13.9c.013-.04.025-.077.04-.107l.013-.026c.057-.124.102-.339.102-.477v-.03h-2.36v.03c0 .138.047.353.103.477l.012.026c.015.03.028.067.04.107h2.05z"
          />
          <path
            d="M37.65 13.9a.822.822 0 01.04-.108l.013-.025c.057-.125.102-.34.102-.477v-.03h-2.36v.03c0 .137.047.352.102.477l.012.025c.016.03.028.068.04.108h2.05z"
          />
        </g>

        <g fill="#ad9f4e">
          <path d="M27.8 12.7h.244v2.36H27.8z" />
          <path d="M27.9 15.7h.244v2.36H27.9z" />
          <path d="M35.5 17.8h2.36v.244H35.5z" />
          <path d="M27.8 21.5h.244v2.36H27.8z" />
          <path d="M32.4 17.8h2.36v.244H32.4z" />
        </g>

        <g fill="#b3b3b3">
          <path d="M24.5 12.9h.642v1.92H24.5z" />
          <path d="M24.5 15.9h.642v1.92H24.5z" />
        </g>

        <g fill="#c40808">
          <path d="M25.9 21.72h.642v1.92H25.9z" />
          <path d="M32.65 15.8h1.92v.642H32.6z" />
          <path d="M35.65 15.8h1.92v.642H35.7z" />
        </g>

        <g fill="#1a1a1a">
          <path d="M25.8 12.9h.642v1.92H25.8z" />
          <path d="M25.8 15.9h.642v1.92H25.8z" />
          <path d="M32.65 14.5h1.92v.642H32.6z" />
          <path d="M35.65 14.5h1.92v.642H35.7z" />
        </g>

        <!-- Regulator -->
        <ellipse cx="27.7" cy="2.93" rx="2.31" ry="2.3" fill="#1a1a1a" />
        <path d="M25.4 2.93h4.61v2.3H25.4z" />

        <!-- Reset Button  -->
        <path
          d="M46.1 6.1h1.17v.69H46.1zM52.2 6.1h1.17v.69H52.2zM52.2 1.74h1.17v.69H52.2zM46.1 1.74h1.17v.69H46.1z"
          fill="#b2b2b2"
        />
        <path
          d="M52.5 2.16a.535.535 0 00-.534-.535h-4.49a.535.535 0 00-.534.535v4.28c0 .295.239.535.534.535h4.49c.295 0 .534-.24.534-.535V2.16z"
          fill="#999"
        />

        <circle cx="47.8" cy="6.18" r=".4" />
        <circle cx="51.7" cy="6.18" r=".4" />
        <circle cx="51.7" cy="2.42" r=".4" />
        <circle cx="47.8" cy="2.42" r=".4" />

        <g stroke-width=".1" paint-order="fill stroke">
          <circle
            id="reset-button"
            cx="49.7"
            cy="4.3"
            r="1.4"
            fill="#000"
            stroke="#3f3f3f"
            tabindex="0"
            @mousedown=${()=>this.down()}
            @touchstart=${()=>this.down()}
            @mouseup=${()=>this.up()}
            @mouseleave=${()=>this.leave()}
            @touchend=${()=>this.leave()}
            @keydown=${e=>xt.includes(e.key)&&this.down()}
            @keyup=${e=>xt.includes(e.key)&&this.up()}
          />
        </g>

        <!-- Logo -->
        <g fill="#fff">
          <path d="M55.5 25.1h-3.54v2.42h3.54V25.1zm-.174.174v2.07h-3.19v-2.07h3.19z" />
          <path
            d="M56 23.6a.514.514 0 00-.514-.514h-14a.514.514 0 00-.514.514v1.03c0 .283.23.514.514.514h14A.515.515 0 0056 24.63V23.6z"
          />
        </g>
        <text
          x="41.14"
          y="24.9"
          fill="#2c8240"
          style="font-family: sans-serif; font-weight: bold; font-size: 2.15"
        >
          FRANZININHO
        </text>
        <text
          x="52.2"
          y="26.95"
          fill="#fff"
          style="font-family: sans-serif; font-weight: bold; font-size: 1.78"
        >
          DIY
        </text>
      </svg>
    `}down(){this.resetPressed||(this.resetPressed=!0,this.resetButton.style.stroke=`#333`,this.dispatchEvent(new CustomEvent(`button-press`,{detail:`reset`})))}up(){this.resetPressed&&(this.resetPressed=!1,this.resetButton.style.stroke=``,this.dispatchEvent(new CustomEvent(`button-release`,{detail:`reset`})))}leave(){this.resetButton.blur(),this.up()}};tr([j()],nr.prototype,`led1`,void 0),tr([j()],nr.prototype,`ledPower`,void 0),tr([j()],nr.prototype,`resetPressed`,void 0),tr([pt(`#reset-button`)],nr.prototype,`resetButton`,void 0),nr=tr([A(`wokwi-franzininho`)],nr);var rr=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ir=class extends k{constructor(){super(...arguments),this.ledPower=!1,this.ledD0=!1,this.pinInfo=[{name:`AOUT`,y:16.5,x:137,number:1,signals:[]},{name:`DOUT`,y:26.4,x:137,number:2,signals:[]},{name:`GND`,y:36.5,x:137,number:3,signals:[yt()]},{name:`VCC`,y:46.2,x:137,number:4,signals:[bt()]}]}render(){let{ledPower:e,ledD0:t}=this;return D`
      <svg
        width="36.232mm"
        height="16.617mm"
        fill-rule="evenodd"
        version="1.1"
        viewBox="0 0 137 59.5"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <pattern id="a" width="4.1" height="4.1" patternUnits="userSpaceOnUse">
            <path
              d="m0 0v4.09h0.4v-0.85l0.42 0.381v0.469h0.4v-0.0996l0.109 0.0996h0.711v-0.799l0.42 0.379v0.42h0.398v-0.0488l0.0547 0.0488h0.766v-0.75l0.42 0.381v0.369h0.4v-4.09h-0.4v0.311l-0.334-0.311h-0.598l0.111 0.0996v0.9l-0.42-0.379v-0.621h-0.398v0.25l-0.277-0.25h-0.6l0.0566 0.0508v0.9l-0.42-0.381v-0.57h-0.4v0.201l-0.223-0.201zm0.4 0.359 0.42 0.381v0.9l-0.42-0.381zm1.64 0.0508 0.42 0.391v0.889l-0.42-0.379zm1.64 0.0605 0.42 0.379v0.891l-0.42-0.381zm-2.46 0.639 0.42 0.381v0.9l-0.42-0.381zm1.64 0.0508 0.42 0.381v0.898l-0.42-0.379zm-2.46 0.641 0.42 0.379v0.9l-0.42-0.379zm1.64 0.0488 0.42 0.381v0.9l-0.42-0.381zm1.64 0.0508 0.42 0.379v0.9l-0.42-0.379zm-2.46 0.65 0.42 0.379v0.9l-0.42-0.379zm1.64 0.0488 0.42 0.381v0.9l-0.42-0.381z"
              fill="#949392"
            />
          </pattern>
          <g id="pin">
            <path
              fill="#c6bf95"
              d="m29 4.6c0.382 0 0.748-0.152 1.02-0.422s0.422-0.636 0.422-1.02v-1e-3c0-0.382-0.152-0.748-0.422-1.02s-0.636-0.422-1.02-0.422h-26.1c-0.234 0-0.423 0.189-0.423 0.423v2.04c0 0.234 0.189 0.423 0.423 0.423h26.1z"
            />
            <rect x="0" y="0" width="6.9" height="6.9" />
          </g>
        </defs>

        <!-- Board -->
        <path
          d="m113 0h-113v59.5h113zm-1.6 53.2c0 2.62-2.12 4.74-4.74 4.74s-4.74-2.12-4.74-4.74c0-2.62 2.12-4.74 4.74-4.74s4.74 2.12 4.74 4.74zm-110 0c0 2.62 2.12 4.74 4.74 4.74 2.62 0 4.74-2.12 4.74-4.74 0-2.62-2.12-4.74-4.74-4.74-2.62 0-4.74 2.12-4.74 4.74zm105-51.6c2.62 0 4.74 2.12 4.74 4.74 0 2.62-2.12 4.74-4.74 4.74s-4.74-2.12-4.74-4.74c0-2.62 2.12-4.74 4.74-4.74zm-101 0c-2.62 0-4.74 2.12-4.74 4.74 0 2.62 2.12 4.74 4.74 4.74 2.62 0 4.74-2.12 4.74-4.74 0-2.62-2.12-4.74-4.74-4.74z"
          fill="#0664af"
        />

        <!-- Pins -->
        <use xlink:href="#pin" x="107" y="12" />
        <use xlink:href="#pin" x="107" y="21.3" />
        <use xlink:href="#pin" x="107" y="31.1" />
        <use xlink:href="#pin" x="107" y="40.9" />

        <!-- Sensor -->
        <circle cx="47.7" cy="29.8" r="31.2" fill="none" stroke="#fff" stroke-width=".4px" />
        <circle cx="47.7" cy="29.8" r="28.8" fill="#dedede" />
        <circle cx="47.7" cy="29.8" r="25.8" fill="#d0ccc4" />
        <circle cx="47.7" cy="29.8" r="21.4" fill="#bab3ad" />
        <circle cx="47.7" cy="29.8" r="21.4" fill="url(#a)" />

        <text fill="#ffffff" font-family="sans-serif" font-size="3.72px">
          <tspan x="94.656" y="16.729">AOUT</tspan>
          <tspan x="94.656" y="26.098">DOUT</tspan>
          <tspan x="94.656" y="35.911">GND</tspan>
          <tspan x="94.656" y="45.696">VCC</tspan>
        </text>

        <!-- LEDs -->

        <rect
          style="opacity:1;fill:#999999;stroke-width:1.5747;paint-order:stroke markers fill"
          id="rect17"
          width="8.5262499"
          height="3.8281121"
          x="81.321793"
          y="5.8179226"
        />
        <rect
          style="opacity:1;fill:#e6e6e6;stroke-width:2.05589;paint-order:stroke markers fill"
          id="rect18"
          width="4.8444595"
          height="3.8281121"
          x="83.162689"
          y="5.8179226"
        />
        ${e&&O`<circle cx="85.5" cy="8" r="1.8" fill="#03f704" filter="url(#ledFilter)" />`}
        <rect
          style="fill:#999999;stroke-width:1.5747;paint-order:stroke markers fill"
          id="rect17-9"
          width="8.5262499"
          height="3.8281121"
          x="81.018036"
          y="48.700188"
        />
        <rect
          style="fill:#e6e6e6;stroke-width:2.05589;paint-order:stroke markers fill"
          id="rect18-0"
          width="4.8444595"
          height="3.8281121"
          x="82.858932"
          y="48.700188"
        />
        ${t&&O`<circle cx="85" cy="50" r="1.8" fill="#03f704" filter="url(#ledFilter)" />`}
        <text fill="#ffffff" font-family="sans-serif" font-size="3px">
          <tspan x="80.213432" y="4.7265162">PWR LED</tspan>
          <tspan x="80.463821" y="55.852409">D0 LED</tspan>
        </text>
      </svg>
    `}};rr([j()],ir.prototype,`ledPower`,void 0),rr([j()],ir.prototype,`ledD0`,void 0),ir=rr([A(`wokwi-gas-sensor`)],ir);var ar=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},or=class extends k{constructor(){super(...arguments),this.pinInfo=[{name:`VCC`,x:71.3,y:94.5,signals:[{type:`power`,signal:`VCC`,voltage:5}]},{name:`TRIG`,x:81.3,y:94.5,signals:[]},{name:`ECHO`,x:91.3,y:94.5,signals:[]},{name:`GND`,x:101.3,y:94.5,signals:[{type:`power`,signal:`GND`}]}]}render(){return D`
      <svg
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        viewBox="0 0 45 25"
        height="25mm"
        width="45mm"
        font-family="monospace"
      >
        <defs>
          <pattern patternUnits="userSpaceOnUse" width="2" height="2" id="checkerboard">
            <path d="M0 0h1v1H0zM1 1h1v1H1z" />
          </pattern>
          <radialGradient id="grad1" cx="8.96" cy="10.04" r="3.58" gradientUnits="userSpaceOnUse">
            <stop stop-color="#777" offset="0" />
            <stop stop-color="#b9b9b9" offset="1" />
          </radialGradient>
          <g id="sensor-unit">
            <circle cx="8.98" cy="10" r="8.61" fill="#dcdcdc" />
            <circle cx="8.98" cy="10" r="7.17" fill="#222" />
            <circle cx="8.98" cy="10" r="5.53" fill="#777" fill-opacity=".992" />
            <circle cx="8.98" cy="10" r="3.59" fill="url(#grad1)" />
            <circle cx="8.99" cy="10" r=".277" fill="#777" fill-opacity=".818" />
            <circle cx="8.98" cy="10" r="5.53" fill="url(#checkerboard)" opacity=".397" />
          </g>
        </defs>
        <path
          d="M0 0v20.948h45V0zm1.422.464a1 1 0 01.004 0 1 1 0 011 1 1 1 0 01-1 1 1 1 0 01-1-1 1 1 0 01.996-1zm41.956 0a1 1 0 01.004 0 1 1 0 011 1 1 1 0 01-1 1 1 1 0 01-1-1 1 1 0 01.996-1zM1.422 18.484a1 1 0 01.004 0 1 1 0 011 1 1 1 0 01-1 1 1 1 0 01-1-1 1 1 0 01.996-1zm41.956 0a1 1 0 01.004 0 1 1 0 011 1 1 1 0 01-1 1 1 1 0 01-1-1 1 1 0 01.996-1z"
          fill="#456f93"
        />
        <path
          d="M15.293 5.888l2.934-2.934v3.124l2.944 2.943v10.143M23.269 19.037v-2.473l-.966-.965v-12.5l2.577 1.488 4.741 4.741"
          fill="none"
          stroke="#355a7c"
          stroke-width=".858"
        />
        <use xlink:href="#sensor-unit" />
        <use xlink:href="#sensor-unit" x="27.12" />
        <g fill="none" stroke="#505132" stroke-width=".368">
          <circle cx="43.4" cy="1.46" r="1" />
          <circle cx="43.4" cy="19.5" r="1" />
          <circle cx="1.43" cy="1.46" r="1" />
          <circle cx="1.43" cy="19.5" r="1" />
        </g>
        <rect
          ry="2.07"
          y=".626"
          x="17.111"
          height="4.139"
          width="10.272"
          fill="#878787"
          stroke="#424242"
          stroke-width=".368"
        />
        <g fill="black">
          <rect x="17.87" y="18" ry=".568" width="2.25" height="2.271" />
          <rect x="20.41" y="18" ry=".568" width="2.25" height="2.271" />
          <rect x="22.95" y="18" ry=".568" width="2.25" height="2.271" />
          <rect x="25.49" y="18" ry=".568" width="2.25" height="2.271" />
        </g>
        <g fill="#ccc" stroke-linecap="round" stroke-width=".21">
          <rect x="18.61" y="19" width=".75" height="7" rx=".2" />
          <rect x="21.15" y="19" width=".75" height="7" rx=".2" />
          <rect x="23.69" y="19" width=".75" height="7" rx=".2" />
          <rect x="26.23" y="19" width=".75" height="7" rx=".2" />
        </g>
        <text font-weight="400" font-size="2.2" fill="#e6e6e6" stroke-width=".055">
          <tspan y="8" x="17.6">HC-SR04</tspan>
        </text>
        <text
          transform="rotate(-90)"
          font-weight="400"
          font-size="1.55"
          fill="#e6e6e6"
          stroke-width=".039"
        >
          <tspan x="-17.591" y="19.561">VCC</tspan>
          <tspan x="-17.591" y="22.101">TRIG</tspan>
          <tspan x="-17.591" y="24.641">ECHO</tspan>
          <tspan x="-17.591" y="27.181">GND</tspan>
        </text>
      </svg>
    `}};or=ar([A(`wokwi-hc-sr04`)],or);var sr=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},cr=class extends k{constructor(){super(...arguments),this.pinInfo=[{name:`GND`,y:17.8,x:87,number:1,signals:[yt()]},{name:`VCC`,y:27.5,x:87,number:2,signals:[bt()]},{name:`OUT`,y:37.5,x:87,number:3,signals:[]}]}render(){return D`
      <svg
        width="23.4mm"
        height="20.943mm"
        version="1.1"
        viewBox="0 0 88.4 79.2"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="m71.2 0h-71.2v55.6h71.2zm-62.6 41.4c2.65 0 4.79 2.15 4.79 4.79 0 2.64-2.15 4.79-4.79 4.79-2.64 0-4.79-2.15-4.79-4.79 0-2.65 2.15-4.79 4.79-4.79zm0-36.7c2.65 0 4.79 2.15 4.79 4.79 0 2.64-2.15 4.79-4.79 4.79-2.64 0-4.79-2.15-4.79-4.79 0-2.65 2.15-4.79 4.79-4.79z"
          fill="#19365e"
        />
        <g transform="rotate(-90 31 151)">
          <text
            x="132.20599"
            y="184.995"
            fill="#fffefe"
            font-family="sans-serif"
            font-size="10.3px"
          >
            s
          </text>
        </g>
        <circle cx="22.6" cy="46.9" r="3.23" fill="#bbb9b9" />
        <circle cx="33.4" cy="46.9" r="3.23" fill="#bbb9b9" />
        <path d="m57.5 13.5v28.6h8.39v-28.6z" fill="none" stroke="#fff" stroke-width=".9px" />
        <g fill="#29261c">
          <path d="m58.4 34.2v6.55h6.55v-6.55z" />
          <path d="m58.4 24.5v6.55h6.55v-6.55z" />
          <path d="m58.4 14.8v6.56h6.55v-6.56z" />
        </g>
        <g fill="#9f9f9f">
          <path
            d="m61.9 36.1c-0.382 0-0.748 0.152-1.02 0.422s-0.422 0.637-0.422 1.02 0.152 0.748 0.422 1.02c0.27 0.27 0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.19 0.423-0.424v-2.04c0-0.233-0.189-0.423-0.423-0.423h-26.1z"
          />
          <path
            d="m61.9 26.3c-0.382 0-0.748 0.152-1.02 0.422s-0.422 0.637-0.422 1.02 0.152 0.748 0.422 1.02c0.27 0.27 0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.19 0.423-0.424v-2.04c0-0.233-0.189-0.423-0.423-0.423h-26.1z"
          />
          <path
            d="m61.9 16.6c-0.382 0-0.748 0.152-1.02 0.422s-0.422 0.636-0.422 1.02v1e-3c0 0.382 0.152 0.748 0.422 1.02s0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.189 0.423-0.423v-2.04c0-0.234-0.189-0.423-0.423-0.423h-26.1z"
          />
        </g>
        <g
          transform="translate(-6.88 -4.2)"
          fill="#0e0f0d"
          stroke="#bbb9b9"
          stroke-linejoin="miter"
          stroke-width="1.83px"
        >
          <circle cx="29.8" cy="22.6" r="2.59" />
          <circle cx="29.8" cy="12.2" r="2.59" />
          <circle cx="29.8" cy="41.3" r="2.59" />
          <circle cx="39.9" cy="22.6" r="2.59" />
          <circle cx="39.9" cy="12.2" r="2.59" />
          <circle cx="39.9" cy="41.3" r="2.59" />
        </g>
        <circle
          cx="8.58"
          cy="9.42"
          r="4.79"
          fill="none"
          stroke="#bbb9b9"
          stroke-linejoin="miter"
          stroke-width="1.1px"
        />
        <circle
          cx="8.58"
          cy="46.2"
          r="4.79"
          fill="none"
          stroke="#bbb9b9"
          stroke-linejoin="miter"
          stroke-width="1.1px"
        />
        <g transform="translate(-6.88 -4.2)">
          <rect x="26.5" y="59.8" width="16.4" height="20.9" fill="#d3d9de" />
          <circle cx="34.8" cy="64.3" r="2.37" fill="#a8b2c8" />
          <path
            d="m40.7 62.8h-2.75v19.2c0 0.364 0.145 0.713 0.403 0.971 0.257 0.258 0.607 0.402 0.971 0.402h1e-3c0.364 0 0.714-0.144 0.971-0.402 0.258-0.258 0.403-0.607 0.403-0.971v-19.2z"
            fill="#b9c5de"
          />
          <rect x="37.9" y="62.8" width="2.75" height="17.9" fill="#a8b2c8" />
          <path
            d="m32.4 69.5h-2.75v12.5c0 0.364 0.145 0.713 0.402 0.971 0.258 0.258 0.607 0.402 0.972 0.402s0.714-0.144 0.972-0.402c0.257-0.258 0.402-0.607 0.402-0.971v-12.5z"
            fill="#b9c5de"
          />
          <g fill="#a8b2c8">
            <rect x="29.6" y="69.5" width="2.75" height="11.2" />
            <path
              d="m35.5 72.2c0.142 0 0.277-0.056 0.377-0.156 0.101-0.1 0.157-0.236 0.157-0.377v-1.68c0-0.142-0.056-0.277-0.157-0.377-0.1-0.1-0.235-0.157-0.377-0.157h-3.97c-0.364 0-0.714 0.145-0.971 0.403-0.258 0.257-0.403 0.607-0.403 0.971v1e-3c0 0.364 0.145 0.713 0.403 0.971 0.257 0.258 0.607 0.402 0.971 0.402h3.97z"
            />
            <path
              d="m38.8 65.5c0.141 0 0.277-0.056 0.377-0.156s0.157-0.236 0.157-0.377v-1.68c0-0.142-0.057-0.277-0.157-0.377-0.1-0.101-0.236-0.157-0.377-0.157h-3.97c-0.364 0-0.714 0.145-0.972 0.403-0.257 0.257-0.402 0.607-0.402 0.971v1e-3c0 0.364 0.145 0.713 0.402 0.971 0.258 0.258 0.608 0.402 0.972 0.402h3.97z"
            />
          </g>
        </g>
        <path
          d="m31.8 15h2.49v-6.79c0-0.33-0.131-0.647-0.365-0.88-0.233-0.234-0.55-0.365-0.88-0.365h-1e-3c-0.33 0-0.647 0.131-0.88 0.365-0.234 0.233-0.365 0.55-0.365 0.88z"
          fill="#d2d2d2"
        />
        <path
          d="m21.7 15h2.49v-6.79c0-0.33-0.131-0.647-0.365-0.88-0.233-0.234-0.55-0.365-0.88-0.365h-1e-3c-0.33 0-0.647 0.131-0.88 0.365-0.234 0.233-0.365 0.55-0.365 0.88z"
          fill="#d2d2d2"
        />
        <g transform="translate(-6.88 -4.2)">
          <rect x="47" y="29.2" width="13.4" height="4.43" fill="#bbb9b9" />
          <rect x="50.3" y="29" width="6.77" height="4.74" fill="#29261c" />
        </g>
        <g transform="translate(-6.88 -4.2)">
          <rect x="47" y="20" width="13.4" height="4.43" fill="#bbb9b9" />
          <rect x="50.3" y="19.9" width="6.77" height="4.74" fill="#29261c" />
        </g>
        <path
          d="m38.9 23.3h15.9v7.76h-15.9z"
          fill="none"
          stroke="#fff"
          stroke-linejoin="miter"
          stroke-width=".6px"
        />
        <path
          d="m38.9 14.1h15.9v7.76h-15.9z"
          fill="none"
          stroke="#fff"
          stroke-linejoin="miter"
          stroke-width=".6px"
        />
        <path
          d="m37.4 15.4h-19v19.1c0 5.24 4.24 9.48 9.48 9.48 5.24 0 9.48-4.24 9.48-9.48z"
          fill="#fdfefe"
        />
        <clipPath id="c">
          <path d="m44.3 19.6h-19v19.1c0 5.24 4.24 9.48 9.48 9.48 5.24 0 9.48-4.24 9.48-9.48z" />
        </clipPath>
        <g transform="translate(-6.88 -4.2)" clip-path="url(#c)">
          <path
            d="m30.6 18.1c0 8.12-1.48 16.2-0.263 24.3 0.388 2.58 1.14 4.94 2.59 7.11 0.478 0.718 0.956 1.5 1.51 2.16 0.201 0.236 0.416 0.375 0.672 0.529 0.102 0.061 0.438 0.157 0.319 0.157-3.1 0-5.53-2.5-7.49-4.64-4.21-4.59-5.36-8.3-5.88-14.5-0.078-0.921-0.402-1.9-0.353-2.81 0.073-1.36 0.578-2.79 0.921-4.11 0.564-2.16 1.08-4.18 2.51-5.92 0.417-0.508 0.545-1.27 1.08-1.69 0.624-0.494 2.43-0.722 3.1-0.28 0.189 0.124 0.829 0.279 0.829 0.56"
            fill="#fff"
          />
        </g>
        <path
          d="m35.4 15.4h-15v18.8c0 1.98 0.789 3.89 2.19 5.29 1.4 1.4 3.31 2.19 5.29 2.19s3.89-0.788 5.29-2.19c1.4-1.4 2.19-3.31 2.19-5.29z"
          fill="#d5d5d5"
        />
        <clipPath id="b">
          <path
            d="m42.3 19.6h-15v18.8c0 1.98 0.789 3.89 2.19 5.29 1.4 1.4 3.31 2.19 5.29 2.19s3.89-0.788 5.29-2.19c1.4-1.4 2.19-3.31 2.19-5.29z"
          />
        </clipPath>
        <g transform="translate(-6.88 -4.2)" clip-path="url(#b)">
          <g fill="#b1b1b1">
            <path d="m31.4 29.6v-10h-3.02v13.7h12.9l-3.67-3.65z" />
            <path d="m41.3 30.4-3.18-3.2v-7.56h3.18z" />
          </g>
          <path
            d="m30.6 18.1c0 8.12-1.48 16.2-0.263 24.3 0.388 2.58 1.14 4.94 2.59 7.11 0.478 0.718 0.956 1.5 1.51 2.16 0.201 0.236 0.416 0.375 0.672 0.529 0.102 0.061 0.438 0.157 0.319 0.157-3.1 0-5.53-2.5-7.49-4.64-4.21-4.59-5.36-8.3-5.88-14.5-0.078-0.921-0.402-1.9-0.353-2.81 0.073-1.36 0.578-2.79 0.921-4.11 0.564-2.16 1.08-4.18 2.51-5.92 0.417-0.508 0.545-1.27 1.08-1.69 0.624-0.494 2.43-0.722 3.1-0.28 0.189 0.124 0.829 0.279 0.829 0.56"
            fill="#e2e2e2"
          />
          <clipPath id="a">
            <path
              d="m30.6 18.1c0 8.12-1.48 16.2-0.263 24.3 0.388 2.58 1.14 4.94 2.59 7.11 0.478 0.718 0.956 1.5 1.51 2.16 0.201 0.236 0.416 0.375 0.672 0.529 0.102 0.061 0.438 0.157 0.319 0.157-3.1 0-5.53-2.5-7.49-4.64-4.21-4.59-5.36-8.3-5.88-14.5-0.078-0.921-0.402-1.9-0.353-2.81 0.073-1.36 0.578-2.79 0.921-4.11 0.564-2.16 1.08-4.18 2.51-5.92 0.417-0.508 0.545-1.27 1.08-1.69 0.624-0.494 2.43-0.722 3.1-0.28 0.189 0.124 0.829 0.279 0.829 0.56"
            />
          </clipPath>
          <g clip-path="url(#a)">
            <path d="m31.4 29.6v-10h-3.02v13.7h12.9l-3.67-3.65z" fill="#c7c7c7" />
          </g>
        </g>
        <rect x="17.3" y="11.7" width="21.3" height="3.68" fill="#fdfefe" />
        <path
          d="m64 9.39h-4.68"
          fill="none"
          stroke="#fffefe"
          stroke-linejoin="miter"
          stroke-width=".85px"
        />
      </svg>
    `}};cr=sr([A(`wokwi-heart-beat-sensor`)],cr);var lr=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ur=class extends k{constructor(){super(...arguments),this.pinInfo=[{name:`VCC`,y:55,x:7,number:1,signals:[bt()]},{name:`DT`,y:36.3,x:7,number:2,signals:[]},{name:`SCK`,y:46.2,x:7,number:3,signals:[]},{name:`GND`,y:26.5,x:7,number:4,signals:[yt()]}]}get dimension(){switch(this.type){case`50kg`:return{width:580,height:430};case`5kg`:return{width:507,height:269};case`gauge`:return{width:509,height:200};default:return{width:580,height:430}}}static get styles(){return s`
      text {
        user-select: none;
      }
    `}renderSensor(){switch(this.type){case`gauge`:return O`
       <!-- Gauge Pressure Sensor -->
       <g
         transform="translate(412.5 99.5) scale(-1 1) translate(-94.5 -56.5)">
         <path d="m53.5 56.5l135-56" stroke="#F01919" stroke-linecap="square" stroke-width="3" />
         <path d="m54.5 56.5l133-33" stroke="#000" stroke-linecap="square" stroke-width="3" />
         <path d="m52.5 56.5l133-7" stroke="#C8C8C8" stroke-linecap="square" stroke-width="3" />
         <path d="m51.5 56.5l136 18" stroke="#24C22B" stroke-linecap="square" stroke-width="3" />
         <path
           d="m50.5 113c-14.636 0-26.5-25.296-26.5-56.5s11.864-56.5 26.5-56.5 26.5 25.296 26.5 56.5-11.864 56.5-26.5 56.5zm-1-88c3.5899 0 6.5-3.134 6.5-7s-2.9101-7-6.5-7-6.5 3.134-6.5 7 2.9101 7 6.5 7zm0 77c3.5899 0 6.5-3.134 6.5-7s-2.9101-7-6.5-7-6.5 3.134-6.5 7 2.9101 7 6.5 7z"
           fill="#D8D8D8"
           stroke="#979797"
         />
         <path d="m0 54.1l33-5.1v17l-33-5.1v-6.8z" fill="#D8D8D8" stroke="#979797" />
         <circle cx="50" cy="57" r="20" fill="#D8D8D8" stroke="#979797" />
         <text
           transform="translate(50 56.5) scale(-1 1) translate(-50 -56.5)"
           fill="#FBFBFB"
           font-family="Arial-BoldItalicMT, Arial"
           font-size="16"
           font-style="italic"
           font-weight="bold"
         >
           <tspan x="38.4414062" y="62">GP</tspan>
         </text>
       </g>`;case`5kg`:return O`
       <!-- 5kg Load Sensor -->
       <g
         transform="translate(413 133.5) scale(-1 1) translate(-94 -133.5)">
         <path
           d="m0.5 0.5v266h62v-266h-62zm31 123c-12.698 0-23-9.8445-23-22 0-12.155 10.302-22 23-22s23 9.8445 23 22c0 12.155-10.302 22-23 22zm0 57c-12.698 0-23-9.8445-23-22s10.302-22 23-22 23 9.8445 23 22-10.302 22-23 22z"
           fill="#D8D8D8"
           stroke="#979797"
         />
         <path d="m53.5 51.5l133-10" stroke="#F01919" stroke-linecap="square" stroke-width="3" />
         <path d="m54.5 57.5l131 8" stroke="#000" stroke-linecap="square" stroke-width="3" />
         <path d="m55.5 64.5l130 27" stroke="#C8C8C8" stroke-linecap="square" stroke-width="3" />
         <path d="m56.5 71.5l131 43" stroke="#24C22B" stroke-linecap="square" stroke-width="3" />
         <rect x="3.5" y="43.5" width="57" height="33" rx="11" fill="url(#e)" stroke="#979797" />
         <text
           transform="translate(28.5 245) scale(-1 1) translate(-28.5 -245)"
           fill="#FBFBFB"
           font-family="Arial-ItalicMT, Arial"
           font-size="14"
           font-style="italic"
         >
           <tspan x="17.2138672" y="250">5kg</tspan>
         </text>
       </g>`;default:return O`
       <!-- 50kg Load Sensor -->
       <g
         transform="translate(448 212) scale(-1 1) translate(-131 -212)"
       >
         <path
           d="m30 0.5c-16.292 0-29.5 13.208-29.5 29.5v46c0 16.292 13.208 29.5 29.5 29.5h46c16.292 0 29.5-13.208 29.5-29.5v-46c0-16.292-13.208-29.5-29.5-29.5h-46zm-3 9h40c9.1127 0 16.5 7.3873 16.5 16.5v54c0 9.1127-7.3873 16.5-16.5 16.5h-40c-9.1127 0-16.5-7.3873-16.5-16.5v-54c0-9.1127 7.3873-16.5 16.5-16.5z"
           fill="#D8D8D8"
           stroke="#979797"
         />
         <g transform="translate(18 17)" fill="#D8D8D8">
           <path
             d="m63 48h-36c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36c0 7.1797-5.8203 13-13 13h-37c-7.1797 0-13-5.8203-13-13v-43c-8.7926e-16 -7.1797 5.8203-13 13-13h37c6.8432 0 12.451 5.2876 12.962 12h0.03789v1c0-0.33647-0.012783-0.66996-0.03789-1h-35.962c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36v24z"
           />
           <rect x="61" y="24" width="13" height="24" />
           <rect x="30.5" y=".5" width="32" height="72" rx="11" stroke="#979797" />
         </g>
         <circle cx="64.5" cy="53.5" r="7.5" fill="url(#b)" />
         <ellipse cx="64.5" cy="25" rx="4.5" ry="4" fill="#737373" />
         <ellipse cx="64.5" cy="82" rx="4.5" ry="4" fill="#737373" />
         <path d="m106.5 48.25h21" stroke="#979797" stroke-linecap="square" stroke-width="3" />
         <path d="m106.5 53.25h21" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m106.5 58.25h21" stroke="#EFEFEF" stroke-linecap="square" stroke-width="3" />
         <g transform="translate(0 106)">
           <path
             d="m30 0.5c-16.292 0-29.5 13.208-29.5 29.5v46c0 16.292 13.208 29.5 29.5 29.5h46c16.292 0 29.5-13.208 29.5-29.5v-46c0-16.292-13.208-29.5-29.5-29.5h-46zm-3 9h40c9.1127 0 16.5 7.3873 16.5 16.5v54c0 9.1127-7.3873 16.5-16.5 16.5h-40c-9.1127 0-16.5-7.3873-16.5-16.5v-54c0-9.1127 7.3873-16.5 16.5-16.5z"
             fill="#D8D8D8"
             stroke="#979797"
           />
           <g transform="translate(18 17)" fill="#D8D8D8">
             <path
               d="m63 48h-36c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36c0 7.1797-5.8203 13-13 13h-37c-7.1797 0-13-5.8203-13-13v-43c-8.7926e-16 -7.1797 5.8203-13 13-13h37c6.8432 0 12.451 5.2876 12.962 12h0.03789v1c0-0.33647-0.012783-0.66996-0.03789-1h-35.962c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36v24z"
             />
             <rect x="61" y="24" width="13" height="24" />
             <rect x="30.5" y=".5" width="32" height="72" rx="11" stroke="#979797" />
           </g>
           <circle cx="64.5" cy="53.5" r="7.5" fill="url(#b)" />
           <ellipse cx="64.5" cy="25" rx="4.5" ry="4" fill="#737373" />
           <ellipse cx="64.5" cy="82" rx="4.5" ry="4" fill="#737373" />
           <path d="m106.5 48.25h21" stroke="#979797" stroke-linecap="square" stroke-width="3" />
           <path d="m106.5 53.25h21" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
           <path d="m106.5 58.25h21" stroke="#EFEFEF" stroke-linecap="square" stroke-width="3" />
         </g>
         <path
           d="m30 0.5c-16.292 0-29.5 13.208-29.5 29.5v46c0 16.292 13.208 29.5 29.5 29.5h46c16.292 0 29.5-13.208 29.5-29.5v-46c0-16.292-13.208-29.5-29.5-29.5h-46zm-3 9h40c9.1127 0 16.5 7.3873 16.5 16.5v54c0 9.1127-7.3873 16.5-16.5 16.5h-40c-9.1127 0-16.5-7.3873-16.5-16.5v-54c0-9.1127 7.3873-16.5 16.5-16.5z"
           fill="#D8D8D8"
           stroke="#979797"
         />
         <g transform="translate(18 17)" fill="#D8D8D8">
           <path
             d="m63 48h-36c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36c0 7.1797-5.8203 13-13 13h-37c-7.1797 0-13-5.8203-13-13v-43c-8.7926e-16 -7.1797 5.8203-13 13-13h37c6.8432 0 12.451 5.2876 12.962 12h0.03789v1c0-0.33647-0.012783-0.66996-0.03789-1h-35.962c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36v24z"
           />
           <rect x="61" y="24" width="13" height="24" />
           <rect x="30.5" y=".5" width="32" height="72" rx="11" stroke="#979797" />
         </g>
         <circle cx="64.5" cy="53.5" r="7.5" fill="url(#b)" />
         <ellipse cx="64.5" cy="25" rx="4.5" ry="4" fill="#737373" />
         <ellipse cx="64.5" cy="82" rx="4.5" ry="4" fill="#737373" />
         <path d="m106.5 48.25h21" stroke="#979797" stroke-linecap="square" stroke-width="3" />
         <path d="m106.5 53.25h21" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m106.5 58.25h21" stroke="#EFEFEF" stroke-linecap="square" stroke-width="3" />
         <g transform="translate(0 212)">
           <path
             d="m30 0.5c-16.292 0-29.5 13.208-29.5 29.5v46c0 16.292 13.208 29.5 29.5 29.5h46c16.292 0 29.5-13.208 29.5-29.5v-46c0-16.292-13.208-29.5-29.5-29.5h-46zm-3 9h40c9.1127 0 16.5 7.3873 16.5 16.5v54c0 9.1127-7.3873 16.5-16.5 16.5h-40c-9.1127 0-16.5-7.3873-16.5-16.5v-54c0-9.1127 7.3873-16.5 16.5-16.5z"
             fill="#D8D8D8"
             stroke="#979797"
           />
           <g transform="translate(18 17)" fill="#D8D8D8">
             <path
               d="m63 48h-36c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36c0 7.1797-5.8203 13-13 13h-37c-7.1797 0-13-5.8203-13-13v-43c-8.7926e-16 -7.1797 5.8203-13 13-13h37c6.8432 0 12.451 5.2876 12.962 12h0.03789v1c0-0.33647-0.012783-0.66996-0.03789-1h-35.962c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36v24z"
             />
             <rect x="61" y="24" width="13" height="24" />
             <rect x="30.5" y=".5" width="32" height="72" rx="11" stroke="#979797" />
           </g>
           <circle cx="64.5" cy="53.5" r="7.5" fill="url(#b)" />
           <ellipse cx="64.5" cy="25" rx="4.5" ry="4" fill="#737373" />
           <ellipse cx="64.5" cy="82" rx="4.5" ry="4" fill="#737373" />
           <path d="m106.5 48.25h21" stroke="#979797" stroke-linecap="square" stroke-width="3" />
           <path d="m106.5 53.25h21" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
           <path d="m106.5 58.25h21" stroke="#EFEFEF" stroke-linecap="square" stroke-width="3" />
         </g>
         <g transform="translate(0 318)">
           <path
             d="m30 0.5c-16.292 0-29.5 13.208-29.5 29.5v46c0 16.292 13.208 29.5 29.5 29.5h46c16.292 0 29.5-13.208 29.5-29.5v-46c0-16.292-13.208-29.5-29.5-29.5h-46zm-3 9h40c9.1127 0 16.5 7.3873 16.5 16.5v54c0 9.1127-7.3873 16.5-16.5 16.5h-40c-9.1127 0-16.5-7.3873-16.5-16.5v-54c0-9.1127 7.3873-16.5 16.5-16.5z"
             fill="#D8D8D8"
             stroke="#979797"
           />
           <g transform="translate(18 17)" fill="#D8D8D8">
             <path
               d="m63 48h-36c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36c0 7.1797-5.8203 13-13 13h-37c-7.1797 0-13-5.8203-13-13v-43c-8.7926e-16 -7.1797 5.8203-13 13-13h37c6.8432 0 12.451 5.2876 12.962 12h0.03789v1c0-0.33647-0.012783-0.66996-0.03789-1h-35.962c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36v24z"
             />
             <rect x="61" y="24" width="13" height="24" />
             <rect x="30.5" y=".5" width="32" height="72" rx="11" stroke="#979797" />
           </g>
           <circle cx="64.5" cy="53.5" r="7.5" fill="url(#b)" />
           <ellipse cx="64.5" cy="25" rx="4.5" ry="4" fill="#737373" />
           <ellipse cx="64.5" cy="82" rx="4.5" ry="4" fill="#737373" />
           <path d="m106.5 48.25h21" stroke="#979797" stroke-linecap="square" stroke-width="3" />
           <path d="m106.5 53.25h21" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
           <path d="m106.5 58.25h21" stroke="#EFEFEF" stroke-linecap="square" stroke-width="3" />
         </g>
         <path d="m128.5 53.5h82" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m201.5 68.5h60" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m211.5 44.5h50" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m213.5 94.5h48" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m225.5 118.5h36" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m128.5 371.25h94" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m225.5 118.5v253" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m128.5 265.25h83" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m213.5 96.5v169" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m201.5 71.5v88" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m211.5 44.5v9" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m128.5 159.25h71" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m136.5 164.5v212" stroke="#D3D1D1" stroke-linecap="square" stroke-width="3" />
         <path d="m147.25 58v212" stroke="#EFEFEF" stroke-linecap="square" stroke-width="3" />
         <path d="m162.25 48v317.5" stroke="#8A8198" stroke-linecap="square" stroke-width="3" />
         <path d="m180.25 154.5v104" stroke="#999B7D" stroke-linecap="square" stroke-width="3" />
         <path d="m129 376.23h6" stroke="#D3D1D1" stroke-linecap="square" stroke-width="3" />
         <path d="m136.5 164.15h-8" stroke="#D3D1D1" stroke-linecap="square" stroke-width="3" />
         <path d="m146.5 58.15h-18" stroke="#EFEFEF" stroke-linecap="square" stroke-width="3" />
         <path d="m161.5 48.208h-34" stroke="#8A8198" stroke-linecap="square" stroke-width="3" />
         <path d="m180.5 154.1h-52" stroke="#999B7D" stroke-linecap="square" stroke-width="3" />
         <path d="m180.5 260.2h-51" stroke="#999B7D" stroke-linecap="square" stroke-width="3" />
         <path d="m161.5 366.2h-34" stroke="#8A8198" stroke-linecap="square" stroke-width="3" />
         <path d="m146.5 270.25h-18" stroke="#EFEFEF" stroke-linecap="square" stroke-width="3" />
         <text
           transform="translate(94.5 265) scale(-1 1) translate(-94.5 -265)"
           fill="#FBFBFB"
           font-family="Arial-BoldItalicMT, Arial"
           font-size="14"
           font-style="italic"
           font-weight="bold"
         >
           <tspan x="87.1137695" y="270">A-</tspan>
           <tspan x="87.5" y="164">E-</tspan>
           <tspan x="85.7431641" y="57">E+</tspan>
           <tspan x="86.2431641" y="377">A+</tspan>
         </text>
       </g>`}}render(){let{width:e,height:t}=this.dimension;return D`
      <svg
        width="${e/10}mm"
        height="${t/10}mm"
        viewBox="0 0 ${e} ${t}"
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <path
            id="f"
            d="m317 74c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm0 25c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm0 24c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm0 23c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm0 24c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm0-120c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm-298 98c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm0-24c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm0-25c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm0-24c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm9.5 115c-6.3513 0-11.5-5.1487-11.5-11.5s5.1487-11.5 11.5-11.5 11.5 5.1487 11.5 11.5-5.1487 11.5-11.5 11.5zm0-156c-6.3513 0-11.5-5.1487-11.5-11.5s5.1487-11.5 11.5-11.5 11.5 5.1487 11.5 11.5-5.1487 11.5-11.5 11.5zm-28.5-34h340v200h-340v-200z"
          />
          <path id="d" d="m0 0h340v200h-340v-200z" />
          <mask id="g" x="0" y="0" width="340" height="200" fill="white">
            <use xlink:href="#d" />
          </mask>
          <linearGradient id="a" y1="50%" y2="50%">
            <stop stop-color="#767676" offset="0" />
            <stop stop-color="#FFFEDF" offset="1" />
          </linearGradient>
          <radialGradient id="b" r="100%">
            <stop stop-color="#8A8A8A" offset="0" />
            <stop offset="1" />
          </radialGradient>
          <radialGradient
            id="e"
            r="100%"
            gradientTransform="translate(.5 .5) scale(.58621 1) rotate(90) translate(-.5 -.5)"
          >
            <stop stop-color="#fff" offset="0" />
            <stop stop-color="#E7E7E7" offset="1" />
          </radialGradient>
        </defs>
        <g fill="none" fill-rule="evenodd">
          <mask id="c" fill="white">
            <use xlink:href="#f" />
          </mask>
          <g
            fill="#1C8944"
            mask="url(#c)"
            stroke="#ADA216"
            stroke-dasharray="1,1"
            stroke-opacity=".53643"
            stroke-width="4"
          >
            <use mask="url(#g)" xlink:href="#d" />
          </g>
          <g fill="#D2CDC3" mask="url(#c)">
            <g transform="translate(10 34)">
              <rect y="25" width="17" height="18" />
              <rect x="298" width="17" height="18" />
            </g>
          </g>
          <g mask="url(#c)">
            <g transform="translate(6 27)">
              <rect x="298" y="1" width="26" height="147" stroke="#fff" stroke-width="2" />
              <rect x="1" y="25" width="25" height="102" stroke="#fff" stroke-width="2" />
              <text
                font-family="Arial-BoldItalicMT, Arial"
                font-size="14"
                font-style="italic"
                font-weight="bold"
              >
                <tspan x="28.4448242" y="45" fill="#FBFBFB">GND</tspan>
                <tspan x="28.1689453" y="69" fill="#FBFBFB">DT</tspan>
                <tspan x="27.2207031" y="94" fill="#FBFBFB">SCK</tspan>
                <tspan x="28.2207031" y="119" fill="#FBFBFB">VCC</tspan>
                <tspan x="274" y="45" fill="#FBFBFB">E-</tspan>
                <tspan x="274.492188" y="18" fill="#FBFBFB">E+</tspan>
                <tspan x="274.058594" y="117" fill="#FBFBFB">B-</tspan>
                <tspan x="274.050781" y="140" fill="#FBFBFB">B+</tspan>
                <tspan x="274.058594" y="69" fill="#FBFBFB">A-</tspan>
                <tspan x="274.050781" y="94" fill="#FBFBFB">A+</tspan>
                <tspan x="98.2929688" y="160" fill="#FBFBFB">Load Cell Amp</tspan>
                <tspan x="126.132812" y="140" fill="#FBFBFB">HX711</tspan>
              </text>
            </g>
          </g>
          <g mask="url(#c)">
            <g transform="translate(122 28)">
              <rect
                x="14.5"
                y=".5"
                width="36"
                height="98"
                fill="#434341"
                fill-rule="evenodd"
                stroke="#3B3939"
              />
              <rect x="51" y="2" width="14" height="6" fill="url(#a)" fill-rule="evenodd" />
              <rect x="51" y="15" width="14" height="6" fill="url(#a)" fill-rule="evenodd" />
              <rect x="51" y="27" width="14" height="6" fill="url(#a)" fill-rule="evenodd" />
              <rect x="51" y="40" width="14" height="6" fill="url(#a)" fill-rule="evenodd" />
              <rect x="51" y="52" width="14" height="6" fill="url(#a)" fill-rule="evenodd" />
              <rect x="51" y="65" width="14" height="6" fill="url(#a)" fill-rule="evenodd" />
              <rect x="51" y="77" width="14" height="6" fill="url(#a)" fill-rule="evenodd" />
              <rect x="51" y="90" width="14" height="6" fill="url(#a)" fill-rule="evenodd" />
              <rect
                transform="translate(7 5) scale(-1 1) translate(-7 -5)"
                y="2"
                width="14"
                height="6"
                fill="url(#a)"
                fill-rule="evenodd"
              />
              <rect
                transform="translate(7 18) scale(-1 1) translate(-7 -18)"
                y="15"
                width="14"
                height="6"
                fill="url(#a)"
                fill-rule="evenodd"
              />
              <rect
                transform="translate(7 31) scale(-1 1) translate(-7 -31)"
                y="28"
                width="14"
                height="6"
                fill="url(#a)"
                fill-rule="evenodd"
              />
              <rect
                transform="translate(7 43) scale(-1 1) translate(-7 -43)"
                y="40"
                width="14"
                height="6"
                fill="url(#a)"
                fill-rule="evenodd"
              />
              <rect
                transform="translate(7 56) scale(-1 1) translate(-7 -56)"
                y="53"
                width="14"
                height="6"
                fill="url(#a)"
                fill-rule="evenodd"
              />
              <rect
                transform="translate(7 68) scale(-1 1) translate(-7 -68)"
                y="65"
                width="14"
                height="6"
                fill="url(#a)"
                fill-rule="evenodd"
              />
              <rect
                transform="translate(7 80) scale(-1 1) translate(-7 -80)"
                y="77"
                width="14"
                height="6"
                fill="url(#a)"
                fill-rule="evenodd"
              />
              <rect
                transform="translate(7 93) scale(-1 1) translate(-7 -93)"
                y="90"
                width="14"
                height="6"
                fill="url(#a)"
                fill-rule="evenodd"
              />
              <circle
                cx="20"
                cy="5"
                r="3"
                fill="#211919"
                fill-opacity=".54978"
                fill-rule="evenodd"
                stroke="#000"
              />
              <text
                transform="translate(27 52) rotate(-90) translate(-27 -52)"
                fill="none"
                font-family="Arial-BoldItalicMT, Arial"
                font-size="12"
                font-style="italic"
                font-weight="bold"
              >
                <tspan x="9.09960938" y="56" fill="#BBBBBB">HX711</tspan>
              </text>
            </g>
          </g>
          ${this.renderSensor()}
        </g>
      </svg>
    `}};lr([j()],ur.prototype,`type`,void 0),ur=lr([A(`wokwi-hx711`)],ur);var dr=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},fr=class extends k{constructor(){super(...arguments),this.screenWidth=240,this.screenHeight=320,this.flipHorizontal=!1,this.flipVertical=!1,this.pinInfo=[{name:`VCC`,x:48.3,y:287.2,signals:[{type:`power`,signal:`VCC`}]},{name:`GND`,x:57.9012,y:287.2,signals:[{type:`power`,signal:`GND`}]},{name:`CS`,x:67.5024,y:287.2,signals:[N(`SS`)]},{name:`RST`,x:77.1036,y:287.2,signals:[]},{name:`D/C`,x:86.7048,y:287.2,signals:[]},{name:`MOSI`,x:96.306,y:287.2,signals:[N(`MOSI`)]},{name:`SCK`,x:105.9072,y:287.2,signals:[N(`SCK`)]},{name:`LED`,x:115.5084,y:287.2,signals:[]},{name:`MISO`,x:125.1096,y:287.2,signals:[N(`MISO`)]}]}static get styles(){return s`
      .container {
        position: relative;
      }

      .container > canvas {
        position: absolute;
        left: 8px;
        top: 28px;
        width: 159px;
        height: 212px;
      }

      .pixelated {
        image-rendering: crisp-edges; /* firefox */
        image-rendering: pixelated; /* chrome/webkit */
      }
    `}get canvas(){return this.shadowRoot?.querySelector(`canvas`)}firstUpdated(){this.dispatchEvent(new CustomEvent(`canvas-ready`))}renderSVG(){return D`<svg
      width="46.5mm"
      height="77.6mm"
      version="1.1"
      viewBox="0 0 46.5 77.6"
      xmlns="http://www.w3.org/2000/svg"
      xmlns:xlink="http://www.w3.org/1999/xlink"
    >
      <!-- Board -->
      <path
        d="m8.8e-7 3.37e-6v77.6h46.5v-77.6zm43.1 1.78a1.8 1.8 0 0 1 1.8 1.8 1.8 1.8 0 0 1-1.8 1.8 1.8 1.8 0 0 1-1.8-1.8 1.8 1.8 0 0 1 1.8-1.8zm-39.4 0.0946a1.8 1.8 0 0 1 1.8 1.8 1.8 1.8 0 0 1-1.8 1.8 1.8 1.8 0 0 1-1.8-1.8 1.8 1.8 0 0 1 1.8-1.8zm0 70.7a1.8 1.8 0 0 1 1.8 1.8 1.8 1.8 0 0 1-1.8 1.8 1.8 1.8 0 0 1-1.8-1.8 1.8 1.8 0 0 1 1.8-1.8zm39.4 0.0946a1.8 1.8 0 0 1 1.8 1.8 1.8 1.8 0 0 1-1.8 1.8 1.8 1.8 0 0 1-1.8-1.8 1.8 1.8 0 0 1 1.8-1.8zm-31 2.68h1.41v1.34h-1.41zm2.53 0h1.41v1.34h-1.41zm2.56 0h1.41v1.34h-1.41zm2.54 0h1.41v1.34h-1.41zm12.7 0h1.41v1.34h-1.41zm-10.1 0.0119h1.41v1.34h-1.41zm2.54 0.0119h1.41v1.34h-1.41zm5.08 0h1.41v1.34h-1.41zm-2.53 0.0114h1.41v1.34h-1.41z"
        fill="#931917"
        stroke-width="0"
      />

      <!-- LCD Panel -->
      <path d="m0.17 5.65v64.6h46.1v-64.6zm6.46 62.9h34.7v1.7h-34.7z" fill="#f6e1f1" />
      <rect
        x="11.2"
        y="66.7"
        width="24.2"
        height="6.24"
        rx="1"
        ry="1"
        fill="#bdab16"
        opacity=".4"
      />
      <rect x="1.62" y="6.79" width="43.3" height="61.9" />
      <rect
        x="10.8"
        y="74.6"
        width="24.2"
        height="2.83"
        fill="none"
        stroke="#fff"
        stroke-width=".27"
      />

      <!-- Pins -->
      <g fill="#ccc">
        <path
          d="m11.8 75v1.99h1.98v-1.99zm0.988 0.397a0.6 0.6 0 0 1 0.0041 0 0.6 0.6 0 0 1 0.6 0.6 0.6 0.6 0 0 1-0.6 0.6 0.6 0.6 0 0 1-0.6-0.6 0.6 0.6 0 0 1 0.596-0.6z"
        />
        <path
          id="round-pin"
          d="m15.3 75a1 1 0 0 0-0.987 1 1 1 0 0 0 1 1 1 1 0 0 0 1-1 1 1 0 0 0-1-1 1 1 0 0 0-0.0134 0zm0.0093 0.4a0.6 0.6 0 0 1 0.0041 0 0.6 0.6 0 0 1 0.6 0.6 0.6 0.6 0 0 1-0.6 0.6 0.6 0.6 0 0 1-0.6-0.6 0.6 0.6 0 0 1 0.596-0.6z"
        />
        <use xlink:href="#round-pin" x="2.54" />
        <use xlink:href="#round-pin" x="5.08" />
        <use xlink:href="#round-pin" x="7.62" />
        <use xlink:href="#round-pin" x="10.16" />
        <use xlink:href="#round-pin" x="12.7" />
        <use xlink:href="#round-pin" x="15.24" />
        <use xlink:href="#round-pin" x="17.78" />
      </g>
      <text font-family="monospace" font-size="3.5px" fill="#fff">
        <tspan x="8.2" y="76.9">1</tspan>
        <tspan x="35.6" y="76.9">9</tspan>
        <tspan x="14.2" y="4.3" font-size="4.6px">ILI9341</tspan>
      </text>
    </svg>`}render(){let{screenWidth:e,screenHeight:t,flipHorizontal:n,flipVertical:r}=this,i=n||r?`transform: scaleX(${n?-1:1}) scaleY(${r?-1:1});`:``;return D`
      <div class="container">
        ${this.renderSVG()}
        <canvas
          width="${e}"
          height="${t}"
          class="pixelated"
          style=${i}
        ></canvas>
      </div>
    `}};dr([j()],fr.prototype,`flipHorizontal`,void 0),dr([j()],fr.prototype,`flipVertical`,void 0),fr=dr([A(`wokwi-ili9341`)],fr);var pr=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},mr=class extends k{constructor(){super(...arguments),this.pinInfo=[{name:`GND`,y:87.75,x:20.977,number:1,signals:[yt()]},{name:`VCC`,y:87.75,x:30.578,number:2,signals:[bt()]},{name:`DAT`,y:87.75,x:40.18,number:3,signals:[]}]}render(){return D`
      <svg
        version="1.1"
        viewBox="0 0 61.1 88.7"
        width="16.178mm"
        height="23.482mm"
        font-family="sans-serif"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g fill="#171514">
          <path
            d="m61.1 4.85c0-2.68-2.17-4.85-4.85-4.85h-51.4c-2.68 0-4.85 2.17-4.85 4.85v61c0 2.68 2.17 4.85 4.85 4.85h51.4c2.68 0 4.85-2.17 4.85-4.85zm-7.43 53.3c2.29 0 4.14 1.86 4.14 4.14 0 2.28-1.85 4.14-4.14 4.14s-4.14-1.86-4.14-4.14c0-2.29 1.85-4.14 4.14-4.14zm-46.3 0c2.29 0 4.14 1.86 4.14 4.14 0 2.28-1.85 4.14-4.14 4.14-2.29 0-4.14-1.86-4.14-4.14 0-2.29 1.85-4.14 4.14-4.14z"
            stroke-width=".987"
          />
          <rect x="16.5" y="58.2" width="28.2" height="8.28" stroke="#fff" stroke-width=".888px" />
          <rect x="14.2" y="23" width="11.3" height="4.66" stroke="#fff" stroke-width=".888px" />
        </g>
        <rect x="15.2" y="23.7" width="9.44" height="3.23" fill="#a19e9e" stroke-width=".987" />
        <g fill="#171514" stroke="#fff" stroke-width=".888px">
          <rect x="14.2" y="33" width="11.3" height="4.66" />
          <rect x="31.6" y="23" width="11.3" height="4.66" />
          <rect x="31.6" y="33" width="11.3" height="4.66" />
        </g>
        <g fill="#433b38" stroke-width=".987">
          <rect x="17.7" y="59.1" width="6.47" height="6.47" />
          <rect x="27.3" y="59.1" width="6.47" height="6.47" />
          <rect x="37" y="59.1" width="6.47" height="6.47" />
        </g>
        <g fill="#9f9f9f" stroke-width=".987">
          <path
            d="m22.4 62.5c0-0.377-0.149-0.739-0.416-1.01-0.268-0.267-0.629-0.417-1.01-0.417-0.377 0-0.739 0.15-1.01 0.417s-0.417 0.629-0.417 1.01v25.8c0 0.231 0.188 0.419 0.418 0.419h2.01c0.231 0 0.418-0.188 0.418-0.419v-25.8z"
          />
          <path
            d="m32 62.5c0-0.377-0.149-0.739-0.416-1.01-0.268-0.267-0.629-0.417-1.01-0.417-0.377 0-0.739 0.15-1.01 0.417s-0.417 0.629-0.417 1.01v25.8c0 0.231 0.188 0.419 0.418 0.419h2.01c0.231 0 0.418-0.188 0.418-0.419v-25.8z"
          />
          <path
            d="m41.6 62.5c0-0.377-0.15-0.739-0.417-1.01s-0.629-0.417-1.01-0.417c-0.377 0-0.739 0.15-1.01 0.417s-0.417 0.629-0.417 1.01v25.8c0 0.231 0.188 0.419 0.419 0.419h2.01c0.231 0 0.419-0.188 0.419-0.419v-25.8z"
          />
        </g>
        <text transform="rotate(90)" fill="#ffffff" font-size="5px">
          <tspan x="45.369" y="-37.601">DAT</tspan>
          <tspan x="45.609" y="-28.801">VCC</tspan>
          <tspan x="45.359" y="-20.2">GND</tspan>
          <text font-size="5.71px">
            <tspan
              x="16.234 18.076 22.422 24.263 28.608 32.018 35.112 36.639 40.05 43.144 46.553"
              y="-52.266"
            >
              IR Reciever
            </tspan>
          </text>
        </text>
        <g fill="none" stroke="#fff">
          <path
            d="m56.3 6.32c-0.654 0.514-1.48 0.82-2.37 0.82-0.895 0-1.72-0.306-2.37-0.82"
            stroke-width=".316px"
          />
          <path
            d="m57.4 7.97c-0.949 0.745-2.14 1.19-3.44 1.19-1.3 0-2.49-0.445-3.44-1.19"
            stroke-width=".395px"
          />
          <path
            d="m58.9 9.32c-1.38 1.08-3.11 1.73-5 1.73s-3.62-0.646-5-1.73"
            stroke-width=".395px"
          />
        </g>
        <path
          d="m20.4 10.2h-6.13c-0.382 0-0.691 0.309-0.691 0.691v6.2c0 0.382 0.309 0.691 0.691 0.691h13c0.931 0.0563 1.88 0.0563 2.81 0h12.7c0.381 0 0.691-0.309 0.691-0.691v-6.2c0-0.382-0.31-0.691-0.691-0.691h-5.88c-1.39-3.12-4.55-5.31-8.23-5.31-3.68 0-6.84 2.19-8.23 5.31zm0.463 0.691c1.18-3.1 4.21-5.31 7.77-5.31 3.55 0 6.59 2.21 7.76 5.31h6.35v6.2h-12.7c-0.914 0.0563-1.85 0.0563-2.77 0h-13v-6.2z"
          fill="#fff"
          stroke-width=".987"
        />
        <path
          d="m28.6 6.32c4.01 0 7.27 3.26 7.27 7.27 0 4.01-14.5 4.01-14.5 0 0-4.01 3.26-7.27 7.27-7.27z"
          fill="#2d2624"
          stroke-width=".987"
        />
        <clipPath id="b">
          <path
            d="m37.2 14.5c4.06 0 7.36 3.3 7.36 7.36 0 4.06-14.7 4.06-14.7 0 0-4.06 3.3-7.36 7.36-7.36z"
          />
        </clipPath>
        <g transform="matrix(.987 0 0 .987 -8.13 -8.03)" clip-path="url(#b)">
          <path
            d="m37.2 12.3c-0.069 0.303 0.377 0.714 0.536 0.965 0.504 0.799 0.744 1.43 1.07 2.3 1.01 2.7 0.775 5.41 0.775 8.2 0 0.121 0.155-0.196 0.262-0.254 0.233-0.126 0.484-0.232 0.724-0.345 0.727-0.341 1.47-0.602 2.24-0.833 2.84-0.852 4.9-0.521 6.1-3.77 0.26-0.704 0.404-1.57 0.22-2.31-0.225-0.9-2.44-3.28-3.27-3.7-1.35-0.675-3.05-0.667-4.43-1.01-1.3-0.326-3.08-0.498-4.11 0.524"
            fill="#483f3c"
          />
        </g>
        <rect x="19.1" y="11" width="19.1" height="5.51" fill="#2d2624" stroke-width=".987" />
        <clipPath id="a"><rect x="27.6" y="19.3" width="19.3" height="5.58" /></clipPath>
        <g transform="matrix(.987 0 0 .987 -8.13 -8.03)" clip-path="url(#a)">
          <path
            d="m38.1 18.8c0.144 0.284 0.197 0.749 0.286 1.07 0.466 1.68 0.509 3.53 0.399 5.27-0.041 0.653-0.374 1.31-0.374 1.96 0 0.041 0.076-0.032 0.116-0.043 0.154-0.042 0.14-0.034 0.29-0.06 0.375-0.063 0.754-0.104 1.13-0.153 0.884-0.115 1.77-0.241 2.66-0.34 2.32-0.26 5.58 0.4 6.53-2.44 0.185-0.557 0.236-1.13 0.289-1.72 0.054-0.587 0.14-1.38-0.037-1.95-0.922-3-4.9-1.81-7.22-1.81-0.773 0-1.54 0.084-2.3 0.236-0.055 0.011-0.659 0.108-0.659 0.114"
            fill="#483f3c"
          />
        </g>
        <g fill="#a19e9e" stroke-width=".987">
          <circle cx="16.5" cy="14" r="1.44" />
          <circle cx="40.5" cy="14" r="1.44" />
          <rect x="15.2" y="33.7" width="9.44" height="3.23" />
          <rect x="32.5" y="23.7" width="9.44" height="3.23" />
          <rect x="32.5" y="33.7" width="9.44" height="3.23" />
        </g>
        <g stroke-width=".987">
          <rect x="17.9" y="23.7" width="3.93" height="3.23" fill="#8e7147" />
          <rect x="34.8" y="24.1" width="4.88" height="2.44" fill="#171514" />
          <rect x="34.8" y="34.1" width="4.88" height="2.44" fill="#171514" />
          <text fill="#ffffff" font-size="2.2px" stroke-width=".987">
            <tspan x="35.267719 36.591557 37.915394" y="26.1">103</tspan>
            <tspan x="35.267719 36.591557 37.915394" y="36.12">102</tspan>
          </text>
          <rect x="17.9" y="33.7" width="3.93" height="3.23" fill="#ccf9f9" />
        </g>
      </svg>
    `}};mr=pr([A(`wokwi-ir-receiver`)],mr);var hr=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},gr={power:162,menu:226,test:34,plus:2,back:194,prev:224,play:168,next:144,0:104,minus:152,c:176,1:48,2:24,3:122,4:16,5:56,6:90,7:66,8:74,9:82},_r={o:`power`,m:`menu`,t:`test`,"+":`plus`,b:`back`,arrowleft:`prev`,p:`play`,arrowright:`next`,0:`0`,"-":`minus`,c:`c`,1:`1`,2:`2`,3:`3`,4:`4`,5:`5`,6:`6`,7:`7`,8:`8`,9:`9`},vr=class extends k{static get styles(){return s`
      use {
        fill: #fff;
      }

      use.red {
        fill: #e6252e;
      }

      use.black {
        fill: #121115;
      }

      use[tabindex] {
        cursor: pointer;
      }

      use.active {
        fill: #8c8;
      }

      use.red.active,
      use.black.active {
        fill: green;
      }

      use:focus {
        --circle-stroke-color: cyan;
        outline: none;
      }
    `}eventHandler(e,t,n){e.focus();let r=gr[t];switch(n){case`up`:e.classList.remove(`active`),this.dispatchEvent(new CustomEvent(`button-release`,{detail:{key:t,irCode:r}}));break;case`down`:e.classList.add(`active`),this.dispatchEvent(new CustomEvent(`button-press`,{detail:{key:t,irCode:r}}))}}buttonEvent(e,t){let n=e.target;if(!(n instanceof SVGElement))return null;let r=n.dataset.btn??``;r!=null&&(e.preventDefault(),this.eventHandler(n,r,t))}keyboardEvent(e,t){xt.includes(e.key)&&this.buttonEvent(e,t);let n=e.target,r=_r[e.key.toLowerCase()];if(!(n instanceof SVGElement)||r==null)return;let i=this.shadowRoot?.querySelector(`use[data-btn="${r}"]`);i&&i instanceof SVGElement&&this.eventHandler(i,r,t)}render(){return D`
      <svg
        version="1.1"
        viewBox="0 0 151 316"
        width="40mm"
        height="83.653mm"
        font-family="sans-serif"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        @mousedown=${e=>this.buttonEvent(e,`down`)}
        @mouseup=${e=>this.buttonEvent(e,`up`)}
        @touchstart=${e=>this.buttonEvent(e,`down`)}
        @touchend=${e=>this.buttonEvent(e,`up`)}
        @keydown=${e=>this.keyboardEvent(e,`down`)}
        @keyup=${e=>this.keyboardEvent(e,`up`)}
      >
        <defs>
          <g id="button" stroke-width="1.29">
            <path
              fill="#272726"
              d="m0 -17.5c-9.73 0-17.6 7.9-17.6 17.6 0 9.73 7.9 17.6 17.6 17.6 9.73 0 17.6-7.9 17.6-17.6 0-9.73-7.9-17.6-17.6-17.6zm0 1.29c9.01 0 16.3 7.32 16.3 16.3 0 9.01-7.32 16.3-16.3 16.3-9.02 0-16.3-7.32-16.3-16.3 0-9.02 7.32-16.3 16.3-16.3z"
            />
            <circle r="16.3" style="stroke: var(--circle-stroke-color)" />
          </g>
          <circle id="button2" r="16.3" style="stroke: var(--circle-stroke-color)" />
        </defs>
        <path
          d="m149 21.3c0-10.5-8.52-19-19-19h-109c-10.5 0-19 8.52-19 19v274c0 10.5 8.52 19 19 19h109c10.5 0 19-8.52 19-19z"
          fill="#fff"
          stroke="#272726"
          stroke-width="4.53px"
        />
        <use xlink:href="#button2" x="29.6" y="37.9" data-btn="power" class="red" tabindex="0" />
        <use xlink:href="#button" x="121.4" y="37.9" data-btn="menu" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="29.6" y="75.2" data-btn="test" tabindex="0" fill="#fff" />
        <use xlink:href="#button2" x="75.5" y="75.2" data-btn="plus" class="black" tabindex="0" />
        <use xlink:href="#button" x="121.4" y="75.2" data-btn="back" tabindex="0" fill="#fff" />
        <use xlink:href="#button2" x="29.6" y="113" data-btn="prev" class="black" tabindex="0" />
        <use xlink:href="#button" x="75.5" y="113" data-btn="play" tabindex="0" fill="#fff" />
        <use xlink:href="#button2" x="121.4" y="113" data-btn="next" class="black" tabindex="0" />
        <use xlink:href="#button" x="29.6" y="152" data-btn="0" tabindex="0" fill="#fff" />
        <use xlink:href="#button2" x="75.5" y="152" data-btn="minus" class="black" tabindex="0" />
        <use xlink:href="#button" x="121.4" y="152" data-btn="c" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="29.6" y="190" data-btn="1" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="75.5" y="190" data-btn="2" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="121.4" y="190" data-btn="3" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="29.6" y="228" data-btn="4" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="75.5" y="228" data-btn="5" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="121.4" y="228" data-btn="6" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="29.6" y="266" data-btn="7" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="75.5" y="266" data-btn="8" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="121.4" y="266" data-btn="9" tabindex="0" fill="#fff" />
        <g style="pointer-events: none">
          <g fill="none" stroke="#fff" stroke-width="1.94px">
            <path
              d="m33.5 33c2.05 1.28 3.42 3.56 3.42 6.16 0 4.01-3.26 7.26-7.26 7.26-4.01 0-7.26-3.25-7.26-7.26 0-2.49 1.26-4.69 3.17-6"
            />
            <path d="m29.6 29.3v7.41" />
          </g>
          <path d="m80.9 113-9.58 4.79v-9.58z" fill="#121115" stroke-width="1.29" />
          <path d="m123.4 113-9.58 4.79v-9.58z" fill="#fff" stroke-width="1.29" />
          <path d="m129.4 113-8.95 4.79v-9.58z" fill="#fff" stroke-width="1.29" />
          <path d="m129.4 109v9.58" fill="none" stroke="#fff" stroke-width="1.29" />
          <path d="m27.9 113 9.58 4.79v-9.58z" fill="#fff" stroke-width="1.29" />
          <path d="m21.8 113 8.95 4.79v-9.58z" fill="#fff" stroke-width="1.29" />
          <path d="m22.4 109v9.58" fill="none" stroke="#fff" stroke-width="1.29" />
          <text fill="#e6252e" font-size="9.72px" font-weight="700" stroke-width="1.29">
            <tspan x="106.892 115.469 122.432 129.931" y="41.288">MENU</tspan>
            <tspan x="16.488 22.904 29.866 36.829" y="78.679">TEST</tspan>
          </text>
          <g fill="none" stroke="#fff" stroke-width="1.29">
            <path d="m67.7 152h15.5" />
            <path d="m67.7 75.2h15.5M75.5 67.4v15.5" />
          </g>
          <g fill="#121115" stroke-width="1.29">
            <path
              d="m119.4 70.7v -3.25l-6.95 4.84 6.71 4.45 0.111-2.2s6.65-0.357 7.05 3.15c0.397 3.51-6.66 5.21-6.66 5.21s10.9-2.33 10.7-6.82c-0.276-5.4-10.9-5.39-10.9-5.39z"
            />
            <text font-size="13.9px" font-weight="700">
              <tspan x="25.312" y="156.434">0</tspan>
              <tspan x="116.973" y="156.498">C</tspan>
              <tspan x="25.312" y="194.685">1</tspan>
              <tspan x="71.776" y="194.685">2</tspan>
              <tspan x="118.06" y="194.6">3</tspan>
              <tspan x="25.312" y="232.851">4</tspan>
              <tspan x="71.776" y="232.679">5</tspan>
              <tspan x="118.199" y="232.767">6</tspan>
              <tspan x="25.312" y="270.931">7</tspan>
              <tspan x="71.776" y="270.931">8</tspan>
              <tspan x="118.124" y="270.931">9</tspan>
            </text>
          </g>
          <g fill="#fff" stroke-width="1.29">
            <path
              d="m18 28.5c0.687-0.757 1.5-1.41 2.39-1.99 1.26-0.814 2.7-1.43 4.22-1.87 0.974-0.281 1.98-0.481 3-0.607 0.673-0.0828 1.35-0.129 2.03-0.147 0.68-0.0181 1.36-0.0078 2.03 0.0427 1.02 0.0789 2.03 0.243 3 0.511 2.48 0.686 4.72 2.02 6.31 4.19 0.0323 0.0479 0.097 0.0608 0.145 0.0298 0.0479-0.0323 0.0621-0.097 0.0298-0.145-0.846-1.45-1.96-2.62-3.27-3.53-0.894-0.623-1.87-1.12-2.91-1.5-1.19-0.433-2.45-0.709-3.73-0.828-0.543-0.0504-1.09-0.0698-1.64-0.0582-0.728 0.0155-1.46 0.0841-2.18 0.202-1.08 0.177-2.14 0.46-3.16 0.839-0.772 0.288-1.51 0.632-2.21 1.03-1.7 0.965-3.16 2.22-4.22 3.7-0.0362 0.0453-0.0298 0.111 0.0155 0.146 0.0453 0.0362 0.11 0.0298 0.146-0.0155z"
            />
            <path
              d="m64 65.5c0.687-0.757 1.5-1.41 2.39-1.99 1.26-0.814 2.7-1.43 4.22-1.87 0.974-0.281 1.98-0.481 3-0.607 0.673-0.0815 1.35-0.129 2.03-0.147 0.679-0.0181 1.36-0.0078 2.03 0.044 1.02 0.0776 2.03 0.242 3 0.51 2.48 0.686 4.72 2.02 6.31 4.19 0.031 0.0479 0.0957 0.0621 0.145 0.0298 0.0479-0.031 0.0608-0.0957 0.0297-0.145-0.847-1.45-1.97-2.62-3.27-3.53-0.892-0.623-1.87-1.12-2.91-1.5-1.19-0.433-2.45-0.709-3.73-0.828-0.545-0.0504-1.09-0.0698-1.64-0.0582-0.728 0.0155-1.46 0.0841-2.18 0.202-1.08 0.177-2.14 0.46-3.16 0.839-0.772 0.288-1.51 0.632-2.22 1.03-1.7 0.965-3.16 2.22-4.22 3.7-0.0362 0.0453-0.0285 0.111 0.0155 0.147 0.0453 0.0362 0.111 0.0285 0.147-0.0168z"
            />
            <path
              d="m18 104c0.687-0.757 1.5-1.42 2.39-1.99 1.26-0.814 2.7-1.43 4.22-1.87 0.974-0.281 1.98-0.481 3-0.607 0.673-0.0815 1.35-0.129 2.03-0.147 0.68-0.0181 1.36-8e-3 2.03 0.044 1.02 0.0776 2.03 0.242 3 0.51 2.48 0.686 4.72 2.02 6.31 4.19 0.0323 0.0478 0.097 0.0621 0.145 0.0297 0.0479-0.031 0.0621-0.0957 0.0298-0.145-0.846-1.45-1.96-2.62-3.27-3.53-0.894-0.623-1.87-1.12-2.91-1.5-1.19-0.433-2.45-0.709-3.73-0.828-0.543-0.0504-1.09-0.0698-1.64-0.0582-0.728 0.0155-1.46 0.0841-2.18 0.202-1.08 0.177-2.14 0.46-3.16 0.839-0.772 0.288-1.51 0.632-2.21 1.03-1.7 0.965-3.16 2.22-4.22 3.7-0.0362 0.0453-0.0298 0.111 0.0155 0.147 0.0453 0.0362 0.11 0.0285 0.146-0.0168z"
            />
            <path
              d="m110.4 104c0.687-0.757 1.5-1.42 2.39-1.99 1.26-0.814 2.7-1.43 4.22-1.87 0.974-0.281 1.98-0.481 3-0.607 0.673-0.0815 1.35-0.129 2.03-0.147 0.68-0.0181 1.36-8e-3 2.03 0.044 1.02 0.0776 2.03 0.242 3 0.51 2.48 0.686 4.72 2.02 6.31 4.19 0.031 0.0478 0.0957 0.0621 0.145 0.0297 0.0479-0.031 0.0608-0.0957 0.0298-0.145-0.847-1.45-1.97-2.62-3.27-3.53-0.892-0.623-1.87-1.12-2.91-1.5-1.19-0.433-2.45-0.709-3.73-0.828-0.545-0.0504-1.09-0.0698-1.64-0.0582-0.728 0.0155-1.46 0.0841-2.18 0.202-1.08 0.177-2.14 0.46-3.16 0.839-0.772 0.288-1.51 0.632-2.22 1.03-1.7 0.965-3.16 2.22-4.22 3.7-0.0362 0.0453-0.0285 0.111 0.0155 0.147 0.0453 0.0362 0.111 0.0285 0.147-0.0168z"
            />
            <path
              d="m64 142c0.687-0.758 1.5-1.42 2.39-1.99 1.26-0.815 2.7-1.43 4.22-1.87 0.974-0.279 1.98-0.481 3-0.605 0.673-0.0828 1.35-0.129 2.03-0.147 0.679-0.0181 1.36-9e-3 2.03 0.0427 1.02 0.0789 2.03 0.243 3 0.511 2.48 0.686 4.72 2.02 6.31 4.19 0.031 0.0491 0.0957 0.0621 0.145 0.031 0.0479-0.0323 0.0608-0.097 0.0297-0.145-0.847-1.45-1.97-2.62-3.27-3.54-0.892-0.623-1.87-1.12-2.91-1.5-1.19-0.435-2.45-0.71-3.73-0.829-0.545-0.0504-1.09-0.0698-1.64-0.0569-0.728 0.0155-1.46 0.0841-2.18 0.202-1.08 0.177-2.14 0.459-3.16 0.838-0.772 0.29-1.51 0.632-2.22 1.03-1.7 0.965-3.16 2.22-4.22 3.7-0.0362 0.044-0.0285 0.11 0.0155 0.146 0.0453 0.0362 0.111 0.0284 0.147-0.0155z"
            />
          </g>
        </g>
      </svg>
    `}};vr=hr([A(`wokwi-ir-remote`)],vr);var yr=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},P=5.1,br=32.7,xr=5.5,Sr=25,Cr=45,wr=74,Tr=class extends k{constructor(){super(...arguments),this.pinInfo=[{name:`NO2`,x:xr,y:P,signals:[],number:8},{name:`NC2`,x:Sr,y:P,signals:[],number:6},{name:`P2`,x:Cr,y:P,signals:[],number:4},{name:`COIL2`,x:wr,y:P,signals:[{type:`power`,signal:`GND`}],number:1},{name:`NO1`,x:xr,y:br,signals:[],number:9},{name:`NC1`,x:Sr,y:br,signals:[],number:11},{name:`P1`,x:Cr,y:br,signals:[],number:13},{name:`COIL1`,x:wr,y:br,signals:[],number:16}]}render(){return D`
      <svg
        width="21mm"
        height="10mm"
        version="1.1"
        viewBox="0 0 21 10"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g stroke-width=".4" fill="#f7b93c" stroke="#dda137">
          <rect x=".20" y=".20" width="20.6" height="9.61" ry=".58" />
          <rect x="20.2" y="4.5" width=".40" height="1" fill="#dda137" />
        </g>
        <g fill="none" stroke="#dda137" stroke-width=".47">
          <ellipse cx="1.6" cy="1.35" rx=".76" ry=".76" />
          <ellipse cx="6.68" cy="1.35" rx=".76" ry=".76" />
          <ellipse cx="11.76" cy="1.35" rx=".76" ry=".76" />
          <ellipse cx="19.38" cy="1.35" rx=".76" ry=".76" />
          <ellipse cx="1.6" cy="8.65" rx=".76" ry=".76" />
          <ellipse cx="6.68" cy="8.65" rx=".76" ry=".76" />
          <ellipse cx="11.76" cy="8.65" rx=".76" ry=".76" />
          <ellipse cx="19.38" cy="8.65" rx=".76" ry=".76" />
        </g>
        <text fill="#4a3510" font-family="sans-serif" font-size="2.8222px">
          <tspan x="1.07" y="6.03">KS2E-M-DC5</tspan>
        </text>
      </svg>
    `}};Tr=yr([A(`wokwi-ks2e-m-dc5`)],Tr);var Er=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ei=class extends k{constructor(){super(...arguments),this.angle=0,this.stepSize=18,this.pressed=!1,this.arrowTimer=null,this.pinInfo=[{name:`CLK`,y:7.9,x:116,number:1,signals:[]},{name:`DT`,y:17.4,x:116,number:2,signals:[]},{name:`SW`,y:27,x:116,number:3,signals:[]},{name:`VCC`,y:36.3,x:116,number:4,signals:[bt()]},{name:`GND`,y:45.5,x:116,number:5,signals:[yt()]}]}static get styles(){return s`
      svg {
        user-select: none;
      }

      .arrow-container {
        cursor: pointer;
      }

      svg:hover .arrow {
        fill: #666;
        stroke: #666;
        stroke-width: 1.5px;
        transition: stroke-width 0.3s;
      }

      .arrow-container:hover .arrow {
        fill: white;
      }

      svg:hover .handle:hover {
        stroke: #ccc;
        stroke-width: 1.5px;
        transition: stroke-width 0.3s;
      }

      svg:hover .handle.active {
        fill: white;
        stroke: white;
        stroke-width: 1.5px;
        transition: stroke-width 0.3s;
      }

      .handle {
        cursor: pointer;
      }

      g[tabindex]:focus {
        outline: none;
      }

      g[tabindex]:focus + .focus-indicator {
        opacity: 1;
      }
    `}render(){return D`
      <svg
        width="30.815mm"
        height="18.63mm"
        version="1.1"
        viewBox="0 0 116 70.4"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <linearGradient
            id="a"
            x1="158"
            x2="170"
            y1="86.5"
            y2="86.5"
            gradientTransform="translate(-75.1 -60.1)"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#4d4d4d" offset="0" />
            <stop stop-color="#4d4d4d" stop-opacity="0" offset="1" />
          </linearGradient>
        </defs>

        <!-- Board -->
        <path
          d="m0 0v70.4h99v-70.4zm18 56.5a6.5 6.5 0 0 1 6.5 6.5 6.5 6.5 0 0 1-6.5 6.5 6.5 6.5 0 0 1-6.5-6.5 6.5 6.5 0 0 1 6.5-6.5zm63.8 0.213a6.5 6.5 0 0 1 6.5 6.5 6.5 6.5 0 0 1-6.5 6.5 6.5 6.5 0 0 1-6.5-6.5 6.5 6.5 0 0 1 6.5-6.5z"
          fill="#1a1a1a"
          fill-rule="evenodd"
        />

        <!-- Rotator -->
        <g fill="#ccc" fill-rule="evenodd">
          <rect x="9.05" y="17.4" width="6.95" height="2.47" rx=".756" />
          <rect x="9.15" y="26.5" width="6.95" height="2.47" rx=".756" />
          <rect x="9.05" y="36.1" width="6.95" height="2.47" rx=".756" />
        </g>

        <g tabindex="0" @keydown=${this.keydown} @keyup=${this.keyup}>
          <rect x="12.2" y="8.05" width="48.4" height="41" rx="7.12" fill="#e6e6e6" />

          <circle cx="36.6" cy="28.5" r="13.5" fill="#666" />
          <rect x="32.5" y="7.87" width="7.42" height="41.5" fill="#666" />

          <!-- Handle -->
          <path
            transform="rotate(${this.angle}, 36.244, 28.5)"
            d="m36.3 21.4a7.03 7.14 0 0
              0-3.74 1.1v12.1a7.03 7.14 0 0 0 3.74 1.1 7.03 7.14 0 0 0 7.03-7.14 7.03 7.14 0 0
              0-7.03-7.14z"
            fill="#ccc"
            stroke="#060606"
            stroke-width=".3"
            class="handle ${this.pressed?`active`:``}"
            @mousedown=${this.press}
            @mouseup=${this.release}
            @mouseleave=${this.release}
          />

          <!-- Counter Clockwise Arrow -->
          <g
            class="arrow-container"
            @click=${this.counterClockwiseStep}
            @mousedown=${this.counterclockwiseArrowPress}
            @mouseup=${this.arrowRelease}
            @mouseleave=${this.arrowRelease}
          >
            <circle cx="20" cy="43" r="12" fill="red" opacity="0" />
            <path
              d="m21 44.5c-5.17-1.78-7.55-5.53-6.6-11.2 0.0662-0.327 0.107-0.938 0.272-1.06 0.204-0.137 0.312-0.116 0.39-0.1 0.0775 0.0152 0.139 0.0274 0.189 0.102 0.846 3.81 3.13 6.84 6.57 7.59 0.304-0.787 0.461-3.32 0.826-3.24 0.428 0.0848 4.31 5.73 4.93 6.65-0.978 0.839-6.07 4.44-6.95 4.28 0 0 0.206-2.19 0.362-2.96z"
              fill="#b3b3b3"
              stroke="#000"
              stroke-width=".0625px"
              class="arrow"
            />
          </g>

          <!-- Clockwise Arrow -->
          <g
            class="arrow-container"
            @click=${this.clockwiseStep}
            @mousedown=${this.clockwiseArrowPress}
            @mouseup=${this.arrowRelease}
            @mouseleave=${this.arrowRelease}
          >
            <circle cx="20" cy="15" r="12" fill="red" opacity="0" />
            <path
              d="m21.2 12.1c-5.17 1.78-7.55 5.53-6.6 11.2 0.0662 0.327 0.107 0.938 0.272 1.06 0.204 0.137 0.312 0.116 0.39 0.1 0.0775-0.0152 0.139-0.0274 0.189-0.102 0.846-3.81 3.13-6.84 6.57-7.59 0.304 0.787 0.461 3.32 0.826 3.24 0.428-0.0848 4.31-5.73 4.93-6.65-0.978-0.839-6.07-4.44-6.95-4.28 0 0 0.206 2.19 0.362 2.96z"
              fill="#b3b3b3"
              stroke="#022"
              stroke-width=".0625px"
              class="arrow"
            />
          </g>
        </g>

        <!-- Focus indicator for the group above-->
        <rect
          class="focus-indicator"
          x="10.2"
          y="6.05"
          width="52.4"
          height="45"
          rx="7.12"
          stroke="white"
          stroke-width="2"
          fill="none"
          opacity="0"
        />

        <!-- Chip Pins -->
        <rect
          x="83"
          y="1.72"
          width="10.9"
          height="49.2"
          fill="url(#a)"
          fill-rule="evenodd"
          opacity=".65"
          stroke="#fff"
          stroke-width="1.16"
        />
        <g fill="#ccc" fill-rule="evenodd">
          <rect x="86.9" y="6.54" width="28.9" height="2.47" rx=".877" />
          <rect x="86.8" y="15.9" width="28.9" height="2.47" rx=".877" />
          <rect x="87.1" y="25.6" width="28.9" height="2.47" rx=".877" />
          <rect x="87.1" y="34.9" width="28.9" height="2.47" rx=".877" />
          <rect x="87.6" y="44.1" width="28.9" height="2.47" rx=".877" />
        </g>
        <g fill="#ffffff" font-family="sans-serif" letter-spacing="0px" word-spacing="0px">
          <text x="65.55" y="12.13" font-size="7.29px" fill="#ffffff" stroke-width=".182">CLK</text>
          <text x="65.02" y="21.93" font-size="7.44px" fill="#ffffff">DT</text>
          <text x="65.29" y="31.26" font-size="7.54px" fill="#ffffff">SW</text>
          <text x="70.42" y="39.99" font-size="6.82px" fill="#ffffff">+</text>
          <text x="64.31" y="49.74" font-size="7.59px" fill="#ffffff">GND</text>
        </g>
      </svg>
    `}clockwiseStep(){this.angle=(this.angle+this.stepSize)%360,this.dispatchEvent(new InputEvent(`rotate-cw`))}counterClockwiseStep(){this.angle=(this.angle-this.stepSize+360)%360,this.dispatchEvent(new InputEvent(`rotate-ccw`))}press(){this.pressed||=(this.dispatchEvent(new InputEvent(`button-press`)),!0)}release(){this.pressed&&=(this.dispatchEvent(new InputEvent(`button-release`)),!1)}counterclockwiseArrowPress(){this.arrowTimer=setInterval(()=>{this.counterClockwiseStep()},300)}clockwiseArrowPress(){this.arrowTimer=setInterval(()=>{this.clockwiseStep()},300)}arrowRelease(){this.arrowTimer!=null&&(clearInterval(this.arrowTimer),this.arrowTimer=null)}keydown(e){switch(e.key){case`ArrowUp`:case`ArrowRight`:this.clockwiseStep(),e.preventDefault();break;case`ArrowDown`:case`ArrowLeft`:this.counterClockwiseStep(),e.preventDefault();break;case` `:this.press(),e.preventDefault()}}keyup(e){e.key===` `&&(e.preventDefault(),this.release())}};Er([j()],ei.prototype,`angle`,void 0),Er([j()],ei.prototype,`stepSize`,void 0),Er([j()],ei.prototype,`pressed`,void 0),ei=Er([A(`wokwi-ky-040`)],ei);var ti=new Uint8Array([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,4,4,4,4,0,0,4,0,10,10,10,0,0,0,0,0,10,10,31,10,31,10,10,0,4,30,5,14,20,15,4,0,3,19,8,4,2,25,24,0,6,9,5,2,21,9,22,0,6,4,2,0,0,0,0,0,8,4,2,2,2,4,8,0,2,4,8,8,8,4,2,0,0,4,21,14,21,4,0,0,0,4,4,31,4,4,0,0,0,0,0,0,6,4,2,0,0,0,0,31,0,0,0,0,0,0,0,0,0,6,6,0,0,16,8,4,2,1,0,0,14,17,25,21,19,17,14,0,4,6,4,4,4,4,14,0,14,17,16,8,4,2,31,0,31,8,4,8,16,17,14,0,8,12,10,9,31,8,8,0,31,1,15,16,16,17,14,0,12,2,1,15,17,17,14,0,31,17,16,8,4,4,4,0,14,17,17,14,17,17,14,0,14,17,17,30,16,8,6,0,0,6,6,0,6,6,0,0,0,6,6,0,6,4,2,0,8,4,2,1,2,4,8,0,0,0,31,0,31,0,0,0,2,4,8,16,8,4,2,0,14,17,16,8,4,0,4,0,14,17,16,22,21,21,14,0,14,17,17,17,31,17,17,0,15,17,17,15,17,17,15,0,14,17,1,1,1,17,14,0,7,9,17,17,17,9,7,0,31,1,1,15,1,1,31,0,31,1,1,15,1,1,1,0,14,17,1,29,17,17,30,0,17,17,17,31,17,17,17,0,14,4,4,4,4,4,14,0,28,8,8,8,8,9,6,0,17,9,5,3,5,9,17,0,1,1,1,1,1,1,31,0,17,27,21,21,17,17,17,0,17,17,19,21,25,17,17,0,14,17,17,17,17,17,14,0,15,17,17,15,1,1,1,0,14,17,17,17,21,9,22,0,15,17,17,15,5,9,17,0,30,1,1,14,16,16,15,0,31,4,4,4,4,4,4,0,17,17,17,17,17,17,14,0,17,17,17,17,17,10,4,0,17,17,17,21,21,21,10,0,17,17,10,4,10,17,17,0,17,17,17,10,4,4,4,0,31,16,8,4,2,1,31,0,7,1,1,1,1,1,7,0,17,10,31,4,31,4,4,0,14,8,8,8,8,8,14,0,4,10,17,0,0,0,0,0,0,0,0,0,0,0,31,0,2,4,8,0,0,0,0,0,0,0,14,16,30,17,30,0,1,1,13,19,17,17,15,0,0,0,14,1,1,17,14,0,16,16,22,25,17,17,30,0,0,0,14,17,31,1,14,0,12,18,2,7,2,2,2,0,0,30,17,17,30,16,14,0,1,1,13,19,17,17,17,0,4,0,6,4,4,4,14,0,8,0,12,8,8,9,6,0,1,1,9,5,3,5,9,0,6,4,4,4,4,4,14,0,0,0,11,21,21,17,17,0,0,0,13,19,17,17,17,0,0,0,14,17,17,17,14,0,0,0,15,17,15,1,1,0,0,0,22,25,30,16,16,0,0,0,13,19,1,1,1,0,0,0,14,1,14,16,15,0,2,2,7,2,2,18,12,0,0,0,17,17,17,25,22,0,0,0,17,17,17,10,4,0,0,0,17,21,21,21,10,0,0,0,17,10,4,10,17,0,0,0,17,17,30,16,14,0,0,0,31,8,4,2,31,0,8,4,4,2,4,4,8,0,4,4,4,4,4,4,4,0,2,4,4,8,4,4,2,0,0,4,8,31,8,4,0,0,0,4,2,31,2,4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,7,5,7,0,28,4,4,4,0,0,0,0,0,0,0,4,4,4,7,0,0,0,0,0,1,2,4,0,0,0,0,6,6,0,0,0,0,31,16,31,16,8,4,0,0,0,31,16,12,4,2,0,0,0,8,4,6,5,4,0,0,0,4,31,17,16,12,0,0,0,31,4,4,4,31,0,0,0,8,31,12,10,9,0,0,0,2,31,18,10,2,0,0,0,0,14,8,8,31,0,0,0,15,8,15,8,15,0,0,0,0,21,21,16,12,0,0,0,0,31,0,0,0,0,31,16,20,12,4,4,2,0,16,8,4,6,5,4,4,0,4,31,17,17,16,8,4,0,0,31,4,4,4,4,31,0,8,31,8,12,10,9,8,0,2,31,18,18,18,18,9,0,4,31,4,31,4,4,4,0,0,30,18,17,16,8,6,0,2,30,9,8,8,8,4,0,0,31,16,16,16,16,31,0,10,31,10,10,8,4,2,0,0,3,16,19,16,8,7,0,0,31,16,8,4,10,17,0,2,31,18,10,2,2,28,0,0,17,17,18,16,8,6,0,0,30,18,21,24,8,6,0,8,7,4,31,4,4,2,0,0,21,21,21,16,8,4,0,14,0,31,4,4,4,2,0,2,2,2,6,10,2,2,0,4,4,31,4,4,2,1,0,0,14,0,0,0,0,31,0,0,31,16,10,4,10,1,0,4,31,8,4,14,21,4,0,8,8,8,8,8,4,2,0,0,4,8,17,17,17,17,0,1,1,31,1,1,1,30,0,0,31,16,16,16,8,6,0,0,2,5,8,16,16,0,0,4,31,4,4,21,21,4,0,0,31,16,16,10,4,8,0,0,14,0,14,0,14,16,0,0,4,2,1,17,31,16,0,0,16,16,10,4,10,1,0,0,31,2,31,2,2,28,0,2,2,31,18,10,2,2,0,0,14,8,8,8,8,31,0,0,31,16,31,16,16,31,0,14,0,31,16,16,8,4,0,9,9,9,9,8,4,2,0,0,4,5,5,21,21,13,0,0,1,1,17,9,5,3,0,0,31,17,17,17,17,31,0,0,31,17,17,16,8,4,0,0,3,0,16,16,8,7,0,4,9,2,0,0,0,0,0,7,5,7,0,0,0,0,0,0,0,18,21,9,9,22,0,10,0,14,16,30,17,30,0,0,0,14,17,15,17,15,1,0,0,14,1,6,17,14,0,0,0,17,17,17,25,23,1,0,0,30,5,9,17,14,0,0,0,12,18,17,17,15,1,0,0,30,17,17,17,30,16,0,0,28,4,4,5,2,0,0,8,11,8,0,0,0,0,8,0,12,8,8,8,8,8,0,5,2,5,0,0,0,0,0,4,14,5,21,14,4,0,2,2,7,2,7,2,30,0,14,0,13,19,17,17,17,0,10,0,14,17,17,17,14,0,0,0,13,19,17,17,15,1,0,0,22,25,17,17,30,16,0,14,17,31,17,17,14,0,0,0,0,26,21,11,0,0,0,0,14,17,17,10,27,0,10,0,17,17,17,17,25,22,31,1,2,4,2,1,31,0,0,0,31,10,10,10,25,0,31,0,17,10,4,10,17,0,0,0,17,17,17,17,30,16,0,16,15,4,31,4,4,0,0,0,31,2,30,18,17,0,0,0,31,21,31,17,17,0,0,4,0,31,0,4,0,0,0,0,0,0,0,0,0,0,31,31,31,31,31,31,31,31]),ni=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ri=3.55,ii=5.95,ai={green:`#6cb201`,blue:`#000eff`},oi=class extends k{constructor(){super(...arguments),this.color=`black`,this.background=`green`,this.characters=new Uint8Array(32),this.font=ti,this.cursor=!1,this.blink=!1,this.cursorX=0,this.cursorY=0,this.backlight=!0,this.pins=`full`,this.screenOnly=!1,this.numCols=16,this.numRows=2}get text(){return Array.from(this.characters).map(e=>String.fromCharCode(e)).join(``)}set text(e){this.characters=new Uint8Array(e.split(``).map(e=>e.charCodeAt(0)))}static get styles(){return s`
      .cursor-blink {
        animation: cursor-blink;
      }

      @keyframes cursor-blink {
        from {
          opacity: 0;
        }
        25% {
          opacity: 1;
        }
        75% {
          opacity: 1;
        }
        to {
          opacity: 0;
        }
      }
    `}get panelHeight(){return this.rows*5.75}get pinInfo(){let{panelHeight:e}=this,t=87.5+e*mt;return this.pins===`i2c`?[{name:`GND`,x:4,y:32,number:1,signals:[{type:`power`,signal:`GND`}]},{name:`VCC`,x:4,y:41.5,number:2,signals:[{type:`power`,signal:`VCC`}]},{name:`SDA`,x:4,y:51,number:3,signals:[_t(`SDA`)]},{name:`SCL`,x:4,y:60.5,number:4,signals:[_t(`SCL`)]}]:[{name:`VSS`,x:32,y:t,number:1,signals:[{type:`power`,signal:`GND`}]},{name:`VDD`,x:41.5,y:t,number:2,signals:[{type:`power`,signal:`VCC`}]},{name:`V0`,x:51.5,y:t,number:3,signals:[]},{name:`RS`,x:60.5,y:t,number:4,signals:[]},{name:`RW`,x:70.5,y:t,number:5,signals:[]},{name:`E`,x:80,y:t,number:6,signals:[]},{name:`D0`,x:89.5,y:t,number:7,signals:[]},{name:`D1`,x:99.5,y:t,number:8,signals:[]},{name:`D2`,x:109,y:t,number:9,signals:[]},{name:`D3`,x:118.5,y:t,number:10,signals:[]},{name:`D4`,x:128,y:t,number:11,signals:[]},{name:`D5`,x:137.5,y:t,number:12,signals:[]},{name:`D6`,x:147,y:t,number:13,signals:[]},{name:`D7`,x:156.5,y:t,number:14,signals:[]},{name:`A`,x:166.5,y:t,number:15,signals:[]},{name:`K`,x:176,y:t,number:16,signals:[]}]}get cols(){return this.numCols}get rows(){return this.numRows}update(e){e.has(`pins`)&&this.dispatchEvent(new CustomEvent(`pininfo-change`)),super.update(e)}path(e){let t=[],{cols:n}=this;for(let r=0;r<e.length;r++){let i=r%n*ri,a=Math.floor(r/n)*ii;for(let n=0;n<8;n++){let o=this.font[e[r]*8+n];for(let e=0;e<5;e++)if(o&1<<e){let r=(i+e*.6).toFixed(2),o=(a+n*.7).toFixed(2);t.push(`M ${r} ${o}h0.55v0.65h-0.55Z`)}}}return t.join(` `)}renderCursor(){let{cols:e,rows:t,cursor:n,cursorX:r,cursorY:i,blink:a,color:o}=this,s=12.45+r*ri,c=12.55+i*ii;if(r<0||r>=e||i<0||i>=t)return null;let l=[];if(a&&l.push(O`
        <rect x="${s}" y="${c}" width="2.95" height="5.55" fill="${o}">
          <animate
            attributeName="opacity"
            values="0;0;0;0;1;1;0;0;0;0"
            dur="1s"
            fill="freeze"
            repeatCount="indefinite"
          />
        </rect>
      `),n){let e=c+.7*7;l.push(O`<rect x="${s}" y="${e}" width="2.95" height="0.65" fill="${o}" />`)}return l}renderI2CPins(){return O`
      <rect x="7.55" y="-2.5" height="2.5" width="10.16" fill="url(#pins)" transform="rotate(90)" />
      <text fill="white" font-size="1.5px" font-family= "monospace">
      <tspan y="6.8" x="0.7" fill="white">1</tspan>
      <tspan y="8.9" x="2.3" fill="white">GND</tspan>
      <tspan y="11.4" x="2.3" fill="white">VCC</tspan>
      <tspan y="14" x="2.3" fill="white">SDA</tspan>
      <tspan y="16.6" x="2.3" fill="white">SCL</tspan>
      </text>
    `}renderPins(e){return O`
      <g transform="translate(0, ${e+21.1})">
        <rect x="7.55" y="1" height="2.5" width="40.64" fill="url(#pins)" />
        <text fill="white" font-size="1.5px" font-family= "monospace">
          <tspan x="6" y="2.7">1</tspan>
          <tspan x="7.2" y="0.7">VSS</tspan>
          <tspan x="9.9" y="0.7">VDD</tspan>
          <tspan x="12.7" y="0.7">V0</tspan>
          <tspan x="15.2" y="0.7">RS</tspan>
          <tspan x="17.8" y="0.7">RW</tspan>
          <tspan x="20.8" y="0.7">E</tspan>
          <tspan x="22.7" y="0.7">D0</tspan>
          <tspan x="25.3" y="0.7">D1</tspan>
          <tspan x="27.9" y="0.7">D2</tspan>
          <tspan x="30.4" y="0.7">D3</tspan>
          <tspan x="33" y="0.7">D4</tspan>
          <tspan x="35.6" y="0.7">D5</tspan>
          <tspan x="38.2" y="0.7">D6</tspan>
          <tspan x="40.8" y="0.7">D7</tspan>
          <tspan x="43.6" y="0.7">A</tspan>
          <tspan x="46.2" y="0.7">K</tspan>
          <tspan x="48" y="2.7">16</tspan>
        </text>
      </g>
    `}render(){let{color:e,characters:t,background:n,pins:r,panelHeight:i,cols:a}=this,o=this.backlight?0:.5,s=n in ai?ai[n]:ai,c=a*3.5125,l=this.screenOnly?c:c+23.8,u=this.screenOnly?i:i+24.5,d=12.45,f=12.55;return D`
      <svg
        width="${l}mm"
        height="${u}mm"
        version="1.1"
        viewBox="${this.screenOnly?`${d} ${f} ${c} ${i}`:`0 0 ${l} ${u}`}"
        style="font-size: 1.5px; font-family: monospace"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="characters"
            width="3.55"
            height="5.95"
            patternUnits="userSpaceOnUse"
            x="12.45"
            y="12.55"
          >
            <rect width="2.95" height="5.55" fill-opacity="0.05" />
          </pattern>
          <pattern id="pins" width="2.54" height="3.255" patternUnits="userSpaceOnUse" y="1.1">
            <path
              fill="#92926d"
              d="M0,0.55c0,0 0.21,-0.52 0.87,-0.52 0.67,0 0.81,0.51 0.81,0.51v1.81h-1.869z"
            />
            <circle r="0.45" cx="0.827" cy="0.9" color="black" />
          </pattern>
        </defs>
        <rect width="${l}" height="${u}" fill="#087f45" />
        <rect x="4.95" y="5.7" width="${c+15}" height="${i+13.7}" />
        <rect
          x="7.55"
          y="10.3"
          width="${c+9.8}"
          height="${i+4.5}"
          rx="1.5"
          ry="1.5"
          fill="${s}"
        />
        <rect
          x="7.55"
          y="10.3"
          width="${c+9.8}"
          height="${i+4.5}"
          rx="1.5"
          ry="1.5"
          opacity="${o}"
        />
        ${r===`i2c`?this.renderI2CPins():null}
        ${r===`full`?this.renderPins(i):null}
        <rect
          x="${d}"
          y="${f}"
          width="${c}"
          height="${i}"
          fill="url(#characters)"
        />
        <path
          d="${this.path(t)}"
          transform="translate(${d}, ${f})"
          fill="${e}"
        />
        ${this.renderCursor()}
      </svg>
    `}};ni([j()],oi.prototype,`color`,void 0),ni([j()],oi.prototype,`background`,void 0),ni([j({type:Array})],oi.prototype,`characters`,void 0),ni([j()],oi.prototype,`font`,void 0),ni([j()],oi.prototype,`cursor`,void 0),ni([j()],oi.prototype,`blink`,void 0),ni([j()],oi.prototype,`cursorX`,void 0),ni([j()],oi.prototype,`cursorY`,void 0),ni([j()],oi.prototype,`backlight`,void 0),ni([j()],oi.prototype,`pins`,void 0),ni([j()],oi.prototype,`screenOnly`,void 0),ni([j()],oi.prototype,`text`,null),oi=ni([A(`wokwi-lcd1602`)],oi),new Uint8Array([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,6,14,30,14,6,2,0,8,12,14,15,14,12,8,0,18,9,27,0,0,0,0,0,27,18,9,0,0,0,0,0,4,14,31,0,4,14,31,0,31,14,4,0,31,14,4,0,0,14,31,31,31,14,0,0,16,16,20,18,31,2,4,0,4,14,21,4,4,4,4,0,4,4,4,4,21,14,4,0,0,4,8,31,8,4,0,0,0,4,2,31,2,4,0,0,8,4,2,4,8,0,31,0,2,4,8,4,2,0,31,0,0,4,4,14,14,31,0,0,0,31,14,14,4,4,0,0,0,0,0,0,0,0,0,0,4,4,4,4,0,0,4,0,10,10,10,0,0,0,0,0,10,10,31,10,31,10,10,0,4,30,5,14,20,15,4,0,3,19,8,4,2,25,24,0,6,9,5,2,21,9,22,0,6,4,2,0,0,0,0,0,8,4,2,2,2,4,8,0,2,4,8,8,8,4,2,0,0,4,21,14,21,4,0,0,0,4,4,31,4,4,0,0,0,0,0,0,6,4,2,0,0,0,0,31,0,0,0,0,0,0,0,0,0,6,6,0,0,16,8,4,2,1,0,0,14,17,25,21,19,17,14,0,4,6,4,4,4,4,14,0,14,17,16,8,4,2,31,0,31,8,4,8,16,17,14,0,8,12,10,9,31,8,8,0,31,1,15,16,16,17,14,0,12,2,1,15,17,17,14,0,31,17,16,8,4,4,4,0,14,17,17,14,17,17,14,0,14,17,17,30,16,8,6,0,0,6,6,0,6,6,0,0,0,6,6,0,6,4,2,0,8,4,2,1,2,4,8,0,0,0,31,0,31,0,0,0,2,4,8,16,8,4,2,0,14,17,16,8,4,0,4,0,14,17,16,22,21,21,14,0,4,10,17,17,31,17,17,0,15,17,17,15,17,17,15,0,14,17,1,1,1,17,14,0,7,9,17,17,17,9,7,0,31,1,1,15,1,1,31,0,31,1,1,15,1,1,1,0,14,17,1,29,17,17,30,0,17,17,17,31,17,17,17,0,14,4,4,4,4,4,14,0,28,8,8,8,8,9,6,0,17,9,5,3,5,9,17,0,1,1,1,1,1,1,31,0,17,27,21,21,17,17,17,0,17,17,19,21,25,17,17,0,14,17,17,17,17,17,14,0,15,17,17,15,1,1,1,0,14,17,17,17,21,9,22,0,15,17,17,15,5,9,17,0,14,17,1,14,16,17,14,0,31,4,4,4,4,4,4,0,17,17,17,17,17,17,14,0,17,17,17,17,17,10,4,0,17,17,17,21,21,21,10,0,17,17,10,4,10,17,17,0,17,17,17,10,4,4,4,0,31,16,8,4,2,1,31,0,14,2,2,2,2,2,14,0,0,1,2,4,8,16,0,0,14,8,8,8,8,8,14,0,4,10,17,0,0,0,0,0,0,0,0,0,0,0,31,0,2,4,8,0,0,0,0,0,0,0,14,16,30,17,30,0,1,1,13,19,17,17,15,0,0,0,14,1,1,17,14,0,16,16,22,25,17,17,30,0,0,0,14,17,31,1,14,0,12,18,2,7,2,2,2,0,0,0,30,17,30,16,14,0,1,1,13,19,17,17,17,0,4,0,4,6,4,4,14,0,8,0,12,8,8,9,6,0,1,1,9,5,3,5,9,0,6,4,4,4,4,4,14,0,0,0,11,21,21,21,21,0,0,0,13,19,17,17,17,0,0,0,14,17,17,17,14,0,0,0,15,17,15,1,1,0,0,0,22,25,30,16,16,0,0,0,13,19,1,1,1,0,0,0,14,1,14,16,15,0,2,2,7,2,2,18,12,0,0,0,17,17,17,25,22,0,0,0,17,17,17,10,4,0,0,0,17,17,21,21,10,0,0,0,17,10,4,10,17,0,0,0,17,17,30,16,14,0,0,0,31,8,4,2,31,0,8,4,4,2,4,4,8,0,4,4,4,4,4,4,4,0,2,4,4,8,4,4,2,0,0,0,0,22,9,0,0,0,4,10,17,17,17,31,0,0,31,17,1,15,17,17,15,30,20,20,18,17,31,17,17,0,21,21,21,14,21,21,21,0,15,16,16,12,16,16,15,0,17,17,25,21,19,17,17,10,4,17,17,25,21,19,17,0,30,20,20,20,20,21,18,0,31,17,17,17,17,17,17,0,17,17,17,10,4,2,1,0,17,17,17,17,17,31,16,0,17,17,17,30,16,16,16,0,0,21,21,21,21,21,31,0,21,21,21,21,21,31,16,0,3,2,2,14,18,18,14,0,17,17,17,19,21,21,19,0,14,17,20,26,16,17,14,0,0,0,18,21,9,9,22,0,4,12,20,20,4,7,7,0,31,17,1,1,1,1,1,0,0,0,31,10,10,10,25,0,31,1,2,4,2,1,31,0,0,0,30,9,9,9,6,12,20,28,20,20,23,27,24,0,0,16,14,5,4,4,8,0,4,14,14,14,31,4,0,0,14,17,17,31,17,17,14,0,0,14,17,17,17,10,27,0,12,18,4,10,17,17,14,0,0,0,26,21,11,0,0,0,0,10,31,31,31,14,4,0,0,0,14,1,6,17,14,0,14,17,17,17,17,17,17,0,27,27,27,27,27,27,27,0,4,0,0,4,4,4,4,0,4,14,5,5,21,14,4,0,12,2,2,7,2,18,13,0,0,17,14,10,14,17,0,0,17,10,31,4,31,4,4,0,4,4,4,0,4,4,4,0,12,18,4,10,4,9,6,0,8,20,4,31,4,5,2,0,31,17,21,29,21,17,31,0,14,16,30,17,30,0,31,0,0,20,10,5,10,20,0,0,9,21,21,23,21,21,9,0,30,17,17,30,20,18,17,0,31,17,21,17,25,21,31,0,4,2,6,0,0,0,0,6,9,9,9,6,0,0,0,0,4,4,31,4,4,0,31,6,9,4,2,15,0,0,0,7,8,6,8,7,0,0,0,7,9,7,1,9,29,9,24,0,17,17,17,25,23,1,1,0,30,25,25,30,24,24,24,0,0,0,0,6,6,0,0,0,0,0,10,17,21,21,10,2,3,2,2,7,0,0,0,0,14,17,17,17,14,0,31,0,0,5,10,20,10,5,0,17,9,5,10,13,10,30,8,17,9,5,10,21,16,8,28,3,2,3,18,27,20,28,16,0,4,0,4,2,1,17,14,2,4,4,10,17,31,17,17,8,4,4,10,17,31,17,17,4,10,0,14,17,31,17,17,22,9,0,14,17,31,17,17,10,0,4,10,17,31,17,17,4,10,4,14,17,31,17,17,0,28,6,5,29,7,5,29,14,17,1,1,17,14,8,12,2,4,0,31,1,15,1,31,8,4,0,31,1,15,1,31,4,10,0,31,1,15,1,31,0,10,0,31,1,15,1,31,2,4,0,14,4,4,4,14,8,4,0,14,4,4,4,14,4,10,0,14,4,4,4,14,0,10,0,14,4,4,4,14,0,14,18,18,23,18,18,14,22,9,0,17,19,21,25,17,2,4,14,17,17,17,17,14,8,4,14,17,17,17,17,14,4,10,0,14,17,17,17,14,22,9,0,14,17,17,17,14,10,0,14,17,17,17,17,14,0,0,17,10,4,10,17,0,0,14,4,14,21,14,4,14,2,4,17,17,17,17,17,14,8,4,17,17,17,17,17,14,4,10,0,17,17,17,17,14,10,0,17,17,17,17,17,14,8,4,17,10,4,4,4,4,3,2,14,18,18,14,2,7,0,12,18,18,14,18,18,13,2,4,0,14,16,30,17,30,8,4,0,14,16,30,17,30,4,10,0,14,16,30,17,30,22,9,0,14,16,30,17,30,0,10,0,14,16,30,17,30,4,10,4,14,16,30,17,30,0,0,11,20,30,5,21,10,0,0,14,1,17,14,4,6,2,4,0,14,17,31,1,14,8,4,0,14,17,31,1,14,4,10,0,14,17,31,1,14,0,10,0,14,17,31,1,14,2,4,0,4,6,4,4,14,8,4,0,4,6,4,4,14,4,10,0,4,6,4,4,14,0,10,0,4,6,4,4,14,0,5,2,5,8,30,17,14,22,9,0,13,19,17,17,17,2,4,0,14,17,17,17,14,8,4,0,14,17,17,17,14,0,4,10,0,14,17,17,14,0,22,9,0,14,17,17,14,0,10,0,14,17,17,17,14,0,0,4,0,31,0,4,0,0,8,4,14,21,14,4,2,2,4,0,17,17,17,25,22,8,4,0,17,17,17,25,22,4,10,0,17,17,17,25,22,0,10,0,17,17,17,25,22,0,8,4,17,17,30,16,14,0,6,4,12,20,12,4,14,0,10,0,17,17,30,16,14]);var si=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ci=class extends oi{constructor(){super(...arguments),this.numCols=20,this.numRows=4}};ci=si([A(`wokwi-lcd2004`)],ci);var li=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ui=[0,1,2,3,4,5,6,7,8,9],di=mt,fi=1.27*di,pi=8.83*di,mi=`#9eff3c`,hi=`#6cf9dc`,gi=`#f1d73c`,_i=`#dc012d`,vi={GYR:[mi,mi,mi,mi,mi,gi,gi,gi,_i,_i],BCYR:[`#2c95fa`,hi,hi,hi,hi,gi,gi,gi,_i,_i]},yi=class extends k{constructor(){super(...arguments),this.color=`red`,this.offColor=`#444`,this.pinInfo=[{name:`A1`,x:fi,y:1.27*di,number:1,description:`Anode 1`,signals:[]},{name:`A2`,x:fi,y:3.81*di,number:2,description:`Anode 2`,signals:[]},{name:`A3`,x:fi,y:6.35*di,number:3,description:`Anode 3`,signals:[]},{name:`A4`,x:fi,y:8.89*di,number:4,description:`Anode 4`,signals:[]},{name:`A5`,x:fi,y:11.43*di,number:5,description:`Anode 5`,signals:[]},{name:`A6`,x:fi,y:13.97*di,number:6,description:`Anode 6`,signals:[]},{name:`A7`,x:fi,y:16.51*di,number:7,description:`Anode 7`,signals:[]},{name:`A8`,x:fi,y:19.05*di,number:8,description:`Anode 8`,signals:[]},{name:`A9`,x:fi,y:21.59*di,number:9,description:`Anode 9`,signals:[]},{name:`A10`,x:fi,y:24.13*di,number:10,description:`Anode 10`,signals:[]},{name:`C1`,x:pi,y:1.27*di,number:20,description:`Cathode 1`,signals:[]},{name:`C2`,x:pi,y:3.81*di,number:19,description:`Cathode 2`,signals:[]},{name:`C3`,x:pi,y:6.35*di,number:18,description:`Cathode 3`,signals:[]},{name:`C4`,x:pi,y:8.89*di,number:17,description:`Cathode 4`,signals:[]},{name:`C5`,x:pi,y:11.43*di,number:16,description:`Cathode 5`,signals:[]},{name:`C6`,x:pi,y:13.97*di,number:15,description:`Cathode 6`,signals:[]},{name:`C7`,x:pi,y:16.51*di,number:14,description:`Cathode 7`,signals:[]},{name:`C8`,x:pi,y:19.05*di,number:13,description:`Cathode 8`,signals:[]},{name:`C9`,x:pi,y:21.59*di,number:12,description:`Cathode 9`,signals:[]},{name:`C10`,x:pi,y:24.13*di,number:11,description:`Cathode 10`,signals:[]}],this.values=[0,0,0,0,0,0,0,0,0,0]}render(){let{values:e,color:t,offColor:n}=this,r=vi[t];return D`
      <svg
        width="10.1mm"
        height="25.5mm"
        version="1.1"
        viewBox="0 0 10.1 25.5"
        xmlns="http://www.w3.org/2000/svg"
      >
        <pattern id="pin-pattern" height="2.54" width="10.1" patternUnits="userSpaceOnUse">
          <circle cx="1.27" cy="1.27" r="0.5" fill="#aaa" />
          <circle cx="8.83" cy="1.27" r="0.5" fill="#aaa" />
        </pattern>
        <path d="m1.4 0h8.75v25.5h-10.1v-24.2z" />
        <rect width="10.1" height="25.4" fill="url(#pin-pattern)" />
        ${ui.map(i=>O`<rect x="2.5" y="${.4+i*2.54}" width="5" height="1.74" fill="${e[i]?r?.[i]??t:n}"/>`)}
      </svg>
    `}};li([j()],yi.prototype,`color`,void 0),li([j()],yi.prototype,`offColor`,void 0),li([j({type:Array})],yi.prototype,`values`,void 0),yi=li([A(`wokwi-led-bar-graph`)],yi);var bi=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},xi={red:`#ff8080`,green:`#80ff80`,blue:`#8080ff`,yellow:`#ffff80`,orange:`#ffcf80`,white:`#ffffff`,purple:`#ff80ff`},Si=class extends k{constructor(){super(...arguments),this.value=!1,this.brightness=1,this.color=`red`,this.lightColor=null,this.label=``,this.flip=!1}get pinInfo(){let e=this.flip?15:25,t=this.flip?25:15;return[{name:`A`,x:e,y:42,signals:[],description:`Anode`},{name:`C`,x:t,y:42,signals:[],description:`Cathode`}]}static get styles(){return s`
      :host {
        display: inline-block;
      }

      .led-container {
        display: flex;
        flex-direction: column;
        width: 40px;
      }

      .led-label {
        font-size: 10px;
        text-align: center;
        color: gray;
        position: relative;
        line-height: 1;
        top: -8px;
      }
    `}update(e){e.has(`flip`)&&this.dispatchEvent(new CustomEvent(`pininfo-change`)),super.update(e)}renderSVG(){let{color:e,lightColor:t,flip:n}=this,r=t||xi[e?.toLowerCase()]||e,i=this.brightness?.3+this.brightness*.7:0,a=this.value&&this.brightness>2**-52;return D`<svg
      width="40"
      height="50"
      transform="scale(${n?-1:1} 1)"
      version="1.2"
      viewBox="-10 -5 35.456 39.618"
      xmlns="http://www.w3.org/2000/svg"
    >
      <filter id="light1" x="-0.8" y="-0.8" height="2.2" width="2.8">
        <feGaussianBlur stdDeviation="2" />
      </filter>
      <filter id="light2" x="-0.8" y="-0.8" height="2.2" width="2.8">
        <feGaussianBlur stdDeviation="4" />
      </filter>
      <rect x="2.5099" y="20.382" width="2.1514" height="9.8273" fill="#8c8c8c" />
      <path
        d="m12.977 30.269c0-1.1736-0.86844-2.5132-1.8916-3.4024-0.41616-0.3672-1.1995-1.0015-1.1995-1.4249v-5.4706h-2.1614v5.7802c0 1.0584 0.94752 1.8785 1.9462 2.7482 0.44424 0.37584 1.3486 1.2496 1.3486 1.7694"
        fill="#8c8c8c"
      />

      <path
        d="m14.173 13.001v-5.9126c0-3.9132-3.168-7.0884-7.0855-7.0884-3.9125 0-7.0877 3.1694-7.0877 7.0884v13.649c1.4738 1.651 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8594v-1.5235c-7.4e-4 -1.1426-0.47444-2.2039-1.283-3.1061z"
        opacity=".3"
      />
      <path
        d="m14.173 13.001v-5.9126c0-3.9132-3.168-7.0884-7.0855-7.0884-3.9125 0-7.0877 3.1694-7.0877 7.0884v13.649c1.4738 1.651 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8594v-1.5235c-7.4e-4 -1.1426-0.47444-2.2039-1.283-3.1061z"
        fill="#e6e6e6"
        opacity=".5"
      />
      <path
        d="m14.173 13.001v3.1054c0 2.7389-3.1658 4.9651-7.0855 4.9651-3.9125 2e-5 -7.0877-2.219-7.0877-4.9651v4.6296c1.4738 1.6517 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8586l-4e-5 -1.5235c-7e-4 -1.1419-0.4744-2.2032-1.283-3.1054z"
        fill="#d1d1d1"
        opacity=".9"
      />
      <g>
        <path
          d="m14.173 13.001v3.1054c0 2.7389-3.1658 4.9651-7.0855 4.9651-3.9125 2e-5 -7.0877-2.219-7.0877-4.9651v4.6296c1.4738 1.6517 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8586l-4e-5 -1.5235c-7e-4 -1.1419-0.4744-2.2032-1.283-3.1054z"
          opacity=".7"
        />
        <path
          d="m14.173 13.001v3.1054c0 2.7389-3.1658 4.9651-7.0855 4.9651-3.9125 2e-5 -7.0877-2.219-7.0877-4.9651v3.1054c1.4738 1.6502 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8586-7.4e-4 -1.1412-0.47444-2.2025-1.283-3.1047z"
          opacity=".25"
        />
        <ellipse cx="7.0877" cy="16.106" rx="7.087" ry="4.9608" opacity=".25" />
      </g>
      <polygon
        points="2.2032 16.107 3.1961 16.107 3.1961 13.095 6.0156 13.095 10.012 8.8049 3.407 8.8049 2.2032 9.648"
        fill="#666666"
      />
      <polygon
        points="11.215 9.0338 7.4117 13.095 11.06 13.095 11.06 16.107 11.974 16.107 11.974 8.5241 10.778 8.5241"
        fill="#666666"
      />
      <path
        d="m14.173 13.001v-5.9126c0-3.9132-3.168-7.0884-7.0855-7.0884-3.9125 0-7.0877 3.1694-7.0877 7.0884v13.649c1.4738 1.651 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8594v-1.5235c-7.4e-4 -1.1426-0.47444-2.2039-1.283-3.1061z"
        fill="${e}"
        opacity=".65"
      />
      <g fill="#ffffff">
        <path
          d="m10.388 3.7541 1.4364-0.2736c-0.84168-1.1318-2.0822-1.9577-3.5417-2.2385l0.25416 1.0807c0.76388 0.27072 1.4068 0.78048 1.8511 1.4314z"
          opacity=".5"
        />
        <path
          d="m0.76824 19.926v1.5199c0.64872 0.5292 1.4335 0.97632 2.3076 1.3169v-1.525c-0.8784-0.33624-1.6567-0.78194-2.3076-1.3118z"
          opacity=".5"
        />
        <path
          d="m11.073 20.21c-0.2556 0.1224-0.52992 0.22968-0.80568 0.32976-0.05832 0.01944-0.11736 0.04032-0.17784 0.05832-0.56376 0.17928-1.1614 0.31896-1.795 0.39456-0.07488 0.0094-0.1512 0.01872-0.22464 0.01944-0.3204 0.03024-0.64368 0.05832-0.97056 0.05832-0.14832 0-0.30744-0.01512-0.4716-0.02376-1.2002-0.05688-2.3306-0.31464-3.2976-0.73944l-2e-5 -8.3895v-4.8254c0-1.471 0.84816-2.7295 2.0736-3.3494l-0.02232-0.05328-1.2478-1.512c-1.6697 1.003-2.79 2.8224-2.79 4.9118v11.905c-0.04968-0.04968-0.30816-0.30888-0.48024-0.52992l-0.30744 0.6876c1.4011 1.4818 3.8088 2.4617 6.5426 2.4617 1.6798 0 3.2371-0.37368 4.5115-1.0022l-0.52704-0.40896-0.01006 0.0072z"
          opacity=".5"
        />
      </g>
      <g class="light" style="display: ${a?``:`none`}">
        <ellipse
          cx="8"
          cy="10"
          rx="10"
          ry="10"
          fill="${r}"
          filter="url(#light2)"
          style="opacity: ${i}"
        ></ellipse>
        <ellipse cx="8" cy="10" rx="2" ry="2" fill="white" filter="url(#light1)"></ellipse>
        <ellipse
          cx="8"
          cy="10"
          rx="3"
          ry="3"
          fill="white"
          filter="url(#light1)"
          style="opacity: ${i}"
        ></ellipse>
      </g>
    </svg> `}render(){return D`
      <div class="led-container">
        ${this.renderSVG()}
        <span class="led-label">${this.label}</span>
      </div>
    `}};bi([j()],Si.prototype,`value`,void 0),bi([j()],Si.prototype,`brightness`,void 0),bi([j()],Si.prototype,`color`,void 0),bi([j()],Si.prototype,`lightColor`,void 0),bi([j()],Si.prototype,`label`,void 0),bi([j({type:Boolean})],Si.prototype,`flip`,void 0),Si=bi([A(`wokwi-led`)],Si);var Ci=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},wi=3,Ti=6,Ei=class extends k{constructor(){super(...arguments),this.pixels=16,this.pixelSpacing=0,this.background=`#363`,this.animation=!1,this.pixelElements=null,this.animationFrame=null,this.animateStep=()=>{let e=new Date().getTime(),{pixels:t}=this,n=e=>e%2e3>1e3?1-e%1e3/1e3:e%1e3/1e3;for(let r=0;r<t;r++)this.setPixel(r,{r:n(r*100+e),g:n(r*100+e+200),b:n(r*100+e+400)});this.animationFrame=requestAnimationFrame(this.animateStep)}}get radius(){return(this.pixelSpacing+5)*this.pixels/2/Math.PI+Ti}get pinInfo(){let{radius:e}=this,t=(e*2+wi)*mt,n=e*mt,r=2.54*mt;return[{name:`GND`,x:n-1.5*r,y:t,signals:[{type:`power`,signal:`GND`}]},{name:`VCC`,x:n-.5*r,y:t,signals:[{type:`power`,signal:`VCC`}]},{name:`DIN`,x:n+.5*r,y:t,signals:[]},{name:`DOUT`,x:n+1.5*r,y:t,signals:[]}]}getPixelElements(){return this.shadowRoot?(this.pixelElements||=Array.from(this.shadowRoot.querySelectorAll(`rect.pixel`)),this.pixelElements):null}setPixel(e,{r:t,g:n,b:r}){let i=this.getPixelElements();i&&(e<0||e>=i.length||(i[e].style.fill=`rgb(${t*255},${n*255},${r*255})`))}reset(){let e=this.getPixelElements();for(let t of e??[])t.style.fill=``}update(e){(e.has(`pixels`)||e.has(`pixelSpacing`))&&this.dispatchEvent(new CustomEvent(`pininfo-change`)),super.update(e)}updated(){this.animation&&!this.animationFrame?this.animationFrame=requestAnimationFrame(this.animateStep):!this.animation&&this.animationFrame&&(cancelAnimationFrame(this.animationFrame),this.animationFrame=null)}render(){let{pixels:e,radius:t,background:n}=this,r=[],i=t*2,a=t*2+wi;for(let n=0;n<e;n++){let i=n/e*360;r.push(O`<rect
          class="pixel"
          x="${t-2.5}"
          y="${Ti/2-2.5}"
          width="5"
          height="5"
          fill="white"
          stroke="black"
          stroke-width="0.25"
          transform="rotate(${i} ${t} ${t})"/>`)}return this.pixelElements=null,D`
      <svg
        width="${i}mm"
        height="${a}mm"
        version="1.1"
        viewBox="0 0 ${i} ${a}"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="pin-pattern" height="2" width="2.54" patternUnits="userSpaceOnUse">
            <rect x="1.02" y="0" height="2" width="0.5" fill="#aaa" />
          </pattern>
        </defs>
        <rect
          fill="url(#pin-pattern)"
          height="${4}"
          width=${10.16}
          transform="translate(${t-5.08}, ${t*2-1})"
        />
        <circle
          cx="${t}"
          cy="${t}"
          r="${t-Ti/2}"
          fill="transparent"
          stroke-width="${Ti}"
          stroke="${n}"
        />
        ${r}
      </svg>
    `}};Ci([j()],Ei.prototype,`pixels`,void 0),Ci([j({type:Number})],Ei.prototype,`pixelSpacing`,void 0),Ci([j()],Ei.prototype,`background`,void 0),Ci([j()],Ei.prototype,`animation`,void 0),Ei=Ci([A(`wokwi-led-ring`)],Ei);var ea=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ta=[10.7,25,39.3,53.6],na=[7,22,37,52];function ra(e){return!isNaN(parseFloat(e))}var ia=class extends k{constructor(){super(...arguments),this.columns=`4`,this.connector=!1,this.keys=[`1`,`2`,`3`,`A`,`4`,`5`,`6`,`B`,`7`,`8`,`9`,`C`,`*`,`0`,`#`,`D`],this.pressedKeys=new Set}get pinInfo(){return this.columns===`3`?[{name:`R1`,x:76.5,y:338,signals:[]},{name:`R2`,x:86,y:338,signals:[]},{name:`R3`,x:95.75,y:338,signals:[]},{name:`R4`,x:105.25,y:338,signals:[]},{name:`C1`,x:115,y:338,signals:[]},{name:`C2`,x:124.5,y:338,signals:[]},{name:`C3`,x:134,y:338,signals:[]}]:[{name:`R1`,x:100,y:338,signals:[]},{name:`R2`,x:110,y:338,signals:[]},{name:`R3`,x:119.5,y:338,signals:[]},{name:`R4`,x:129,y:338,signals:[]},{name:`C1`,x:138.5,y:338,signals:[]},{name:`C2`,x:148,y:338,signals:[]},{name:`C3`,x:157.75,y:338,signals:[]},{name:`C4`,x:167.5,y:338,signals:[]}]}static get styles(){return s`
      text {
        fill: #dfe2e5;
        user-select: none;
      }

      g[tabindex] {
        cursor: pointer;
      }

      g[tabindex]:focus,
      g[tabindex]:active {
        stroke: white;
        outline: none;
      }

      .blue-key:focus,
      .red-key:focus {
        filter: url(#shadow);
      }

      .blue-key:active,
      .blue-key.pressed {
        fill: #4e50d7;
      }

      .red-key:active,
      .red-key.pressed {
        fill: #ab040b;
      }

      g[tabindex]:focus text {
        stroke: none;
      }

      g[tabindex]:active text,
      .blue-key.pressed text,
      .red-key.pressed text {
        fill: white;
        stroke: none;
      }
    `}update(e){e.has(`columns`)&&this.dispatchEvent(new CustomEvent(`pininfo-change`)),super.update(e)}renderKey(e,t){let n=this.keys[e*4+t]??``,r=ra(n)?`blue-key`:`red-key`,i=n.toUpperCase();return O`<g
      transform="translate(${na[t]} ${ta[e]})"
      tabindex="0"
      class=${r}
      data-key-name=${i}
      @blur=${e=>{this.up(n,e.currentTarget)}}
      @mousedown=${()=>this.down(n)}
      @mouseup=${()=>this.up(n)}
      @touchstart=${()=>this.down(n)}
      @touchend=${()=>this.up(n)}
      @keydown=${e=>xt.includes(e.key)&&this.down(n,e.currentTarget)}
      @keyup=${e=>xt.includes(e.key)&&this.up(n,e.currentTarget)}
    >
      <rect width="11.2" height="11" rx="1.4" ry="1.4" stroke="#b1b5b9" stroke-width=".75" />
      <text x="5.6" y="8.1">${n}</text>
    </g>`}render(){let{connector:e}=this,t=this.columns===`4`,n=2.54,r=t?70.336:55.336,i=t?n*8:n*7,a=76+(e?15:0);return D`
      <svg
        width="${r}mm"
        height="${a}mm"
        version="1.1"
        viewBox="0 0 ${r} ${a}"
        font-family="sans-serif"
        font-size="8.2px"
        text-anchor="middle"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        @keydown=${e=>this.keyStrokeDown(e.key)}
        @keyup=${e=>this.keyStrokeUp(e.key)}
      >
        <defs>
          <pattern id="wires" width="2.54" height="8" patternUnits="userSpaceOnUse">
            <rect width="2.54" height="8" fill="#eee" />
            <rect x="0.77" width="1" height="6" fill="#d9d5bc" />
            <circle cx="1.27" cy="6" r="0.75" fill="#d9d5bc" />
            <rect x="0.52" y="6" width="1.5" height="2" fill="#d9d5bc" />
          </pattern>
          <pattern id="wires-marks" width="2.54" height="8" patternUnits="userSpaceOnUse">
            <rect x="0.52" y="6" width="1.5" height="2" fill="#746d41" />
          </pattern>
          ${Tt}
          <filter id="shadow">
            <feDropShadow dx="0" dy="0" stdDeviation="0.5" flood-color="#ffff99" />
          </filter>
        </defs>

        <!-- Keypad outline -->
        <rect x="0" y="0" width="${r}" height="76" rx="5" ry="5" fill="#454449" />
        <rect
          x="2.78"
          y="3.25"
          width="${t?65:50}"
          height="68.6"
          rx="3.5"
          ry="3.5"
          fill="none"
          stroke="#b1b5b9"
          stroke-width="1"
        />

        <!-- Connector -->
        ${e?O`
            <g transform="translate(${(r-i)/2}, 76)">
              <rect width="${i}" height="8" fill="url(#wires)" />
              <rect width="10.16" height="8" fill="url(#wires-marks)" />
              <rect y="8" width="${i}" height="7" fill="#333" />
              <rect transform="translate(0, 12)" width="${i}" height="2.54" fill="url(#pins-female)" />
            </g>
          `:null}

        <!-- Blue keys -->
        <g fill="#4e90d7">
          <g>${this.renderKey(0,0)}</g>
          <g>${this.renderKey(0,1)}</g>
          <g>${this.renderKey(0,2)}</g>
          <g>${this.renderKey(1,0)}</g>
          <g>${this.renderKey(1,1)}</g>
          <g>${this.renderKey(1,2)}</g>
          <g>${this.renderKey(2,0)}</g>
          <g>${this.renderKey(2,1)}</g>
          <g>${this.renderKey(2,2)}</g>
          <g>${this.renderKey(3,1)}</g>
        </g>

        <!-- Red keys -->
        <g fill="#e94541">
          <g>${this.renderKey(3,0)}</g>
          <g>${this.renderKey(3,2)}</g>
          ${t&&O`
              <g>${this.renderKey(0,3)}</g>
              <g>${this.renderKey(1,3)}</g>
              <g>${this.renderKey(2,3)}</g>
              <g>${this.renderKey(3,3)}</g>
          `}
        </g>
      </svg>
    `}keyIndex(e){let t=this.keys.indexOf(e);return{row:Math.floor(t/4),column:t%4}}down(e,t){this.pressedKeys.has(e)||(t&&t.classList.add(`pressed`),this.pressedKeys.add(e),this.dispatchEvent(new CustomEvent(`button-press`,{detail:{key:e,...this.keyIndex(e)}})))}up(e,t){this.pressedKeys.has(e)&&(t&&t.classList.remove(`pressed`),this.pressedKeys.delete(e),this.dispatchEvent(new CustomEvent(`button-release`,{detail:{key:e,...this.keyIndex(e)}})))}keyStrokeDown(e){let t=e.toUpperCase(),n=this.shadowRoot?.querySelector(`[data-key-name="${t}"]`);n&&this.down(t,n)}keyStrokeUp(e){let t=e.toUpperCase(),n=this.shadowRoot?.querySelector(`[data-key-name="${t}"]`),r=this.shadowRoot?.querySelectorAll(`.pressed`);e===`Shift`&&r?.forEach(e=>{let t=e.dataset.keyName;t&&this.up(t,e)}),n&&this.up(t,n)}};ea([j()],ia.prototype,`columns`,void 0),ea([j()],ia.prototype,`connector`,void 0),ea([j({type:Array})],ia.prototype,`keys`,void 0),ia=ea([A(`wokwi-membrane-keypad`)],ia);var aa=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},oa=class extends k{constructor(){super(...arguments),this.pinInfo=[{name:`CD`,x:76.734,y:9.3744,signals:[]},{name:`DO`,x:76.734,y:18.8622,signals:[N(`MISO`)]},{name:`GND`,x:76.734,y:28.4634,signals:[{type:`power`,signal:`GND`}]},{name:`SCK`,x:76.734,y:38.178,signals:[N(`SCK`)]},{name:`VCC`,x:76.734,y:47.628,signals:[{type:`power`,signal:`VCC`}]},{name:`DI`,x:76.734,y:57.456,signals:[N(`MOSI`)]},{name:`CS`,x:76.734,y:66.906,signals:[N(`SS`)]}]}render(){return D`
      <svg
        width="21.6mm"
        height="20.4mm"
        version="1.1"
        viewBox="0 0 21.6 20.4"
        xmlns="http://www.w3.org/2000/svg"
      >
        <!-- Board -->
        <rect width="21.6" height="20.4" fill="#a1111b" />

        <!-- Card and socket -->
        <rect
          x="1.32"
          y="4.59"
          width="3.13"
          height="8.06"
          fill="#262626"
          stroke="#d5b7b5"
          stroke-width=".232"
        />
        <rect x="4.08" y=".0367" width="10.7" height="17.8" rx=".772" ry=".772" fill="#262626" />
        <path
          d="m3.79 2.49-1.62 0.0292v1.38c0.474 0.0438 0.486 0.0027 0.489 0.197 0.0026 0.194-0.0698 0.237-1.2 0.257v0.939c0.388 0.0184 0.665-0.0702 0.679 0.211l0.176 3.66-0.413 0.434 0.0207 0.733 0.103 0.114 1.15 0.031 0.114-0.114-0.031-0.764-0.361-0.403 0.0413-3.62c0.0103-0.258 0.176-0.283 0.176-0.283h0.34c0.109 0 0.197 0.0689 0.197 0.154v5.29c0 0.0856-0.088 0.154-0.197 0.154h-1.99v6.96h5.2c-0.0402-1.41-0.191-5.31-0.0968-6 0.0155-0.114 0.263-0.0662 0.272-0.0303 0.0551 0.222 0.0216 2.55 0.234 5.65 0.431 0.234 0.17-0.655 0.423-0.635 0.242 0.0186-0.0802 0.81 0.394 0.635 0.384-4 0.0656-5.8 0.365-5.71 0.299 0.0904-0.204 5.36 0.0438 6.09h4.18s-0.17-4.16-0.285-5.96c-0.0099-0.155 0.473-0.156 0.467 0-0.0653 1.63 0.0803 5.67 0.0803 5.67 0.533 0.0657 0.168-0.755 0.46-0.745 0.279 0.0104-0.0511 0.854 0.387 0.745 0 0 0.218-4.08 0.226-5.69 7.07e-4 -0.146 0.375-0.139 0.372 0.0073-0.0227 1.42-0.131 5.97-0.131 5.97h1.01l-0.0656-14.3s-0.24-0.0383-0.352 0.0012c-3.96 1.4-7.81 1.06-10.7-0.0304-0.175-0.212-0.146-0.993-0.146-0.993z"
          fill="#dbded9"
        />
        <rect
          x="5.84"
          y="6.42"
          width="3.97"
          height="1.97"
          rx=".3"
          ry=".3"
          fill="#262626"
          stroke="#ebebeb"
          stroke-width=".08"
        />
        <rect
          x="10.4"
          y="6.42"
          width="3.97"
          height="1.97"
          rx=".3"
          ry=".3"
          fill="#262626"
          stroke="#ebebeb"
          stroke-width=".08"
        />
        <path
          d="m4.08 1.21s2.37 0.327 5.27 0.327c2.9 0 5.42-0.327 5.42-0.327v0.57s-0.949 0.331-5.42 0.327c-4.47-0.0037-5.27-0.327-5.27-0.327z"
          fill="#020202"
          stroke="#000"
          stroke-width=".027"
        />
        <g fill="#fcfff9">
          <rect x="1.19" y="10.9" width=".275" height="6.95" />
          <rect x="1.19" y="4.36" width=".275" height=".945" />
          <rect x="1.84" y="2.52" width=".33" height="1.38" />
        </g>

        <!-- Pins & labels -->
        <text font-family="sans-serif" fill="#ffffff" font-size="1.6px" stroke-width=".0327">
          <tspan x="16.61" y="2.90">CD</tspan>
          <tspan x="16.45" y="5.45">DO</tspan>
          <tspan x="15.39" y="7.98">GND</tspan>
          <tspan x="15.65" y="10.62">SCK</tspan>
          <tspan x="15.68" y="13.06">VCC</tspan>
          <tspan x="16.88" y="15.57">DI</tspan>
          <tspan x="16.67" y="18.24">CS</tspan>
        </text>
        <g fill="#fff" stroke="#d9cb97" stroke-width=".381">
          <ellipse cx="20.3" cy="2.48" rx=".814" ry=".814" />
          <ellipse cx="20.3" cy="4.99" rx=".814" ry=".814" />
          <ellipse cx="20.3" cy="7.53" rx=".814" ry=".814" />
          <ellipse cx="20.3" cy="10.1" rx=".814" ry=".814" />
          <ellipse cx="20.3" cy="12.6" rx=".814" ry=".814" />
          <ellipse cx="20.3" cy="15.2" rx=".814" ry=".814" />
          <ellipse cx="20.3" cy="17.7" rx=".814" ry=".814" />
        </g>
      </svg>
    `}};oa=aa([A(`wokwi-microsd-card`)],oa);var sa=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ca=class extends k{constructor(){super(...arguments),this.led1=!1,this.pinInfo=[{name:`INT`,x:7.28,y:5.78,signals:[]},{name:`AD0`,x:16.9,y:5.78,signals:[]},{name:`XCL`,x:26.4,y:5.78,signals:[]},{name:`XDA`,x:36,y:5.78,signals:[]},{name:`SDA`,x:45.6,y:5.78,signals:[_t(`SDA`)]},{name:`SCL`,x:55.2,y:5.78,signals:[_t(`SCL`)]},{name:`GND`,x:64.8,y:5.78,signals:[yt()]},{name:`VCC`,x:74.4,y:5.78,signals:[bt()]}]}render(){let{led1:e}=this;return D`
      <svg
        width="21.6mm"
        height="16.2mm"
        clip-rule="evenodd"
        fill-rule="evenodd"
        version="1.1"
        viewBox="0 0 81.6 61.2"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="pin-pattern" height="2.1" width="14" patternUnits="userSpaceOnUse">
            <path
              d=" m2.09 1.32c0.124 0 0.243-0.049 0.331-0.137 0.086-0.086 0.137-0.206 0.137-0.33v-0.387c0-0.124-0.050-0.242-0.137-0.33-0.087-0.087-0.207-0.137-0.331-0.137h-1.62v1.32z"
              fill="#f5f9f0"
            />
          </pattern>
        </defs>

        <!-- Board -->
        <path
          d="m81.6 0h-81.6v61.2h81.6zm-10 44.9c3.8 0 6.88 3.08 6.88 6.88 0 3.8-3.08 6.89-6.88 6.89-3.8 0-6.89-3.09-6.89-6.89 0-3.8 3.09-6.88 6.89-6.88zm-61.6 0c3.8 0 6.89 3.08 6.89 6.88 0 3.8-3.09 6.89-6.89 6.89-3.8 0-6.88-3.09-6.88-6.89 0-3.8 3.08-6.88 6.88-6.88zm-2.74-41.9c1.55 0 2.81 1.26 2.81 2.81s-1.26 2.8-2.81 2.8-2.8-1.26-2.8-2.8 1.26-2.81 2.8-2.81zm19.2 0c1.55 0 2.81 1.26 2.81 2.81s-1.26 2.8-2.81 2.8c-1.55 0-2.8-1.26-2.8-2.8s1.26-2.81 2.8-2.81zm-9.58 0c1.55 0 2.81 1.26 2.81 2.81s-1.26 2.8-2.81 2.8c-1.55 0-2.8-1.26-2.8-2.8s1.26-2.81 2.8-2.81zm19.2 0c1.55 0 2.81 1.26 2.81 2.81s-1.26 2.8-2.81 2.8c-1.55 0-2.8-1.26-2.8-2.8s1.26-2.81 2.8-2.81zm9.58 0c1.55 0 2.8 1.26 2.8 2.81s-1.26 2.8-2.8 2.8c-1.55 0-2.81-1.26-2.81-2.8s1.26-2.81 2.81-2.81zm19.2 0c1.55 0 2.8 1.26 2.8 2.81s-1.26 2.8-2.8 2.8-2.81-1.26-2.81-2.8 1.26-2.81 2.81-2.81zm-9.58 0c1.55 0 2.8 1.26 2.8 2.81s-1.26 2.8-2.8 2.8c-1.55 0-2.81-1.26-2.81-2.8s1.26-2.81 2.81-2.81zm19.2 0c1.55 0 2.8 1.26 2.8 2.81s-1.26 2.8-2.8 2.8c-1.55 0-2.81-1.26-2.81-2.8s1.26-2.81 2.81-2.81z"
          fill="#16619d"
        />

        <!-- Right Chip -->
        <g fill="#fefdf4">
          <rect x="74.5" y="23.1" width="2.01" height="4.81" />
          <rect x="67.8" y="33" width="2.01" height="4.81" />
          <rect x="71.2" y="23.1" width="2.01" height="4.81" />
          <rect x="67.8" y="23.1" width="2.01" height="4.81" />
          <rect x="74.5" y="33" width="2.01" height="4.81" />
        </g>
        <g fill="#31322e">
          <rect x="74.5" y="25.5" width="2.01" height="2.4" />
          <rect x="67.8" y="33" width="2.01" height="2.4" />
          <rect x="71.2" y="25.5" width="2.01" height="2.4" />
          <rect x="67.8" y="25.5" width="2.01" height="2.4" />
          <rect x="74.5" y="33" width="2.01" height="2.4" />
        </g>

        <!-- Resistors -->
        <g fill="#e5e5e5">
          <rect x="12" y="21.3" width="3.83" height="9.3" />
          <rect x="17.7" y="21.3" width="3.83" height="9.3" />
          <rect x="56.5" y="21.3" width="3.83" height="9.3" />
          <rect x="51.2" y="21.3" width="3.83" height="9.3" />
          <rect x="17.7" y="35.6" width="3.83" height="9.3" />
          <rect x="23.3" y="21.3" width="3.83" height="9.3" />
          <rect x="62.2" y="21.3" width="3.83" height="9.3" />
          <rect x="51.2" y="35.8" width="3.83" height="9.3" />
          <rect x="56.9" y="35.8" width="3.83" height="9.3" />
        </g>
        <path d="m76 42.6v-3.13h-7.59v3.13z" fill="#fefdf4" />
        <rect x="23.1" y="35.6" width="3.83" height="9.3" fill="#e5e5e5" />

        <g fill="#26232b">
          <rect x="17.7" y="23.4" width="3.83" height="5.31" />
          <rect x="56.5" y="23.4" width="3.83" height="5.31" />
          <rect x="51.2" y="23.4" width="3.83" height="5.31" />
          <rect x="17.7" y="37.7" width="3.83" height="5.31" />
        </g>
        <g fill="#d8c18d">
          <rect x="23.3" y="23.4" width="3.83" height="5.31" />
          <rect x="62.2" y="23.4" width="3.83" height="5.31" />
          <rect x="51.2" y="37.8" width="3.83" height="5.31" />
          <rect x="56.9" y="37.8" width="3.83" height="5.31" />
          <path d="m74.3 42.6v-3.13h-4.33v3.13z" />
        </g>
        <g>
          <rect x="23.1" y="37.7" width="3.83" height="5.31" fill="#a06352" />
          <rect x="31.8" y="47.1" width="15.6" height="6.03" fill="#f3c338" />
          <rect x="67.3" y="27.9" width="9.76" height="5.28" fill="#010303" />
        </g>

        <!-- MPU6050 Chip -->
        <rect transform="translate(47,26)" width="5" height="14.5" fill="url(#pin-pattern)" />
        <rect
          transform="translate(32.3,40) rotate(180)"
          width="5"
          height="14.5"
          fill="url(#pin-pattern)"
        />
        <rect
          transform="translate(46.5,40.7) rotate(90)"
          width="5"
          height="14.5"
          fill="url(#pin-pattern)"
        />
        <rect
          transform="translate(32.3,26) rotate(270)"
          width="5"
          height="14.5"
          fill="url(#pin-pattern)"
        />
        <rect x="31.8" y="25.4" width="15.6" height="15.6" />

        <!-- LED -->
        <rect x="12" y="23.4" width="3.83" height="5.31" fill="#f5ecde" />
        <filter id="ledFilter" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="2" />
        </filter>
        ${e&&O`<circle cx="13.9" cy="25.5" r="3.5" fill="#80ff80" filter="url(#ledFilter)" />`}

        <!-- PCB Pins-->
        <g fill="none" stroke="#d0ae88" stroke-width=".648px">
          <circle cx="64.8" cy="5.78" r="2.81" />
          <circle cx="55.2" cy="5.78" r="2.81" />
          <circle cx="45.6" cy="5.78" r="2.81" />
          <circle cx="36" cy="5.78" r="2.81" />
          <circle cx="26.4" cy="5.78" r="2.81" />
          <circle cx="16.9" cy="5.78" r="2.81" />
          <circle cx="7.28" cy="5.78" r="2.81" />
          <circle cx="74.4" cy="5.78" r="2.81" />
        </g>

        <!-- Text -->
        <text
          transform="rotate(90)"
          fill="#ffffff"
          font-family="sans-serif"
          font-size="3.6px"
          x="10.056"
        >
          <tspan x="10.056" y="-6">INT</tspan>
          <tspan x="10.056" y="-15.5">AD0</tspan>
          <tspan x="10.056" y="-25.157">XCL</tspan>
          <tspan x="10.056" y="-34.5">XDA</tspan>
          <tspan x="10.056" y="-44.38">SDA</tspan>
          <tspan x="9.911" y="-54">SCL</tspan>
          <tspan x="10.057" y="-63.54">GND</tspan>
          <tspan x="10.057" y="-73">VCC</tspan>
        </text>
      </svg>
    `}};sa([j()],ca.prototype,`led1`,void 0),ca=sa([A(`wokwi-mpu6050`)],ca);var la=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ua=class extends k{constructor(){super(...arguments),this.ledRed=0,this.ledGreen=0,this.ledBlue=0,this.ledBuiltIn=!1,this.ledPower=!1,this.pinInfo=[{name:`D12`,x:20.1,y:1,signals:[N(`MISO`),{type:`pwm`}],description:`GPIO04`},{name:`D11`,x:29.8,y:1,signals:[N(`MOSI`),{type:`pwm`}],description:`GPIO07`},{name:`D10`,x:39.3,y:1,signals:[{type:`pwm`}],description:`GPIO05`},{name:`D9`,x:48.9,y:1,signals:[{type:`pwm`}],description:`GPIO21`},{name:`D8`,x:58.5,y:1,signals:[{type:`pwm`}],description:`GPIO20`},{name:`D7`,x:68.1,y:1,signals:[{type:`pwm`}],description:`GPIO19`},{name:`D6`,x:77.7,y:1,signals:[{type:`pwm`}],description:`GPIO18`},{name:`D5`,x:87.3,y:1,signals:[{type:`pwm`}],description:`GPIO17`},{name:`D4`,x:96.9,y:1,signals:[{type:`pwm`}],description:`GPIO16`},{name:`D3`,x:106.5,y:1,signals:[{type:`pwm`}],description:`GPIO15`},{name:`D2`,x:116.1,y:1,signals:[{type:`pwm`}],description:`GPIO25`},{name:`GND.1`,x:125.2,y:1,signals:[{type:`power`,signal:`GND`}]},{name:`RESET`,x:135.3,y:1,signals:[]},{name:`RX`,x:153.9,y:1,signals:[vt(`RX`)],description:`GPIO1`},{name:`TX`,x:144.5,y:1,signals:[vt(`TX`)],description:`GPIO0`},{name:`D13`,x:20.1,y:67.5,signals:[N(`SCK`)],description:`GPIO6`},{name:`3.3V`,x:29.7,y:67.5,signals:[{type:`power`,signal:`VCC`,voltage:3.3}]},{name:`AREF`,x:39.3,y:67.5,signals:[]},{name:`A0`,x:48.8,y:67.5,signals:[M(0)],description:`GPIO26`},{name:`A1`,x:58.5,y:67.5,signals:[M(1)],description:`GPIO27`},{name:`A2`,x:68,y:67.5,signals:[M(2)],description:`GPIO28`},{name:`A3`,x:77.6,y:67.5,signals:[M(3)],description:`GPIO29`},{name:`A4`,x:87.3,y:67.5,signals:[M(4)],description:`GPIO12`},{name:`A5`,x:96.9,y:67.5,signals:[M(5)],description:`GPIO13`},{name:`A6`,x:106.5,y:67.5,signals:[M(6)]},{name:`A7`,x:116.1,y:67.5,signals:[M(7)]},{name:`5V`,x:125.5,y:67.5,signals:[{type:`power`,signal:`VCC`,voltage:5}]},{name:`RESET.2`,x:134.9,y:67.5,signals:[]},{name:`GND.2`,x:145.3,y:67.5,signals:[{type:`power`,signal:`GND`}]},{name:`VIN`,x:154.1,y:67.5,signals:[{type:`power`,signal:`VCC`}]}]}render(){let{ledPower:e,ledBuiltIn:t,ledRed:n,ledGreen:r,ledBlue:i}=this,a=Math.max(n,r,i),o=a?.3+a*.7:0;return D`
      <svg
        width="44.573mm"
        height="17.956mm"
        clip-rule="evenodd"
        fill-rule="evenodd"
        version="1.1"
        viewBox="0 0 168 67.9"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="pad-pattern" height="10" width="9.58" patternUnits="userSpaceOnUse">
            <path
              d="m5.88 0.00992v5.57c0 1.63-1.32 2.95-2.94 2.95h-0.0025c-1.63 0-2.94-1.32-2.94-2.95v-5.57h0.805c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14zm-2.95 7.65c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14z"
              fill="#ffdc8e"
              stroke-width="1.24"
            />
          </pattern>
          <pattern id="pin-pattern" height="10" width="1.3" patternUnits="userSpaceOnUse">
            <path
              d="m0.5 0c-0.205 0-0.37 0.165-0.37 0.37v1.08h0.739v-1.08c0-0.205-0.165-0.37-0.37-0.37z"
              fill="#eaecec"
            />
          </pattern>
        </defs>

        <!-- Board -->
        <path
          d="m156 0h12.2v67.9h-12.2c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.959-2.14-2.14-2.14-1.18 0-2.14 0.96-2.14 2.14h-5.29c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.29c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-12.2v-67.9h12.2v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.959 2.14 2.14 2.14 1.18 0 2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.959 2.14 2.14 2.14 1.18 0 2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.959 2.14 2.14 2.14 1.18 0 2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.959 2.14 2.14 2.14 1.18 0 2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.29v0.00992c0 1.18 0.959 2.14 2.14 2.14 1.18 0 2.14-0.96 2.14-2.14v-0.00992h5.29v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14zm7.38 58.8c1.97 0 3.56 1.6 3.56 3.56 0 1.97-1.6 3.56-3.56 3.56-1.97 0-3.56-1.6-3.56-3.56 0-1.97 1.6-3.56 3.56-3.56zm-153 0c1.97 0 3.56 1.6 3.56 3.56 0 1.97-1.6 3.56-3.56 3.56-1.97 0-3.56-1.6-3.56-3.56 0-1.97 1.6-3.56 3.56-3.56zm67 1.42c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm-9.58 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm-47.9 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm76.6 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm-67.1 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.959-2.14 2.14-2.14zm19.2 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm-9.58 0c1.18 0 2.14 0.96 2.14 2.14s-0.959 2.14-2.14 2.14c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14zm47.9 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.959-2.14 2.14-2.14zm-28.8 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.959-2.14 2.14-2.14zm86.3 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm-38.3 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm19.2 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm9.58 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm-19.2 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.959-2.14 2.14-2.14zm38.3 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm-144-58.3c1.97 0 3.56 1.6 3.56 3.56 0 1.97-1.6 3.56-3.56 3.56-1.97 0-3.56-1.6-3.56-3.56 0-1.97 1.6-3.56 3.56-3.56zm153 0c1.97 0 3.56 1.6 3.56 3.56 0 1.97-1.6 3.56-3.56 3.56-1.97 0-3.56-1.6-3.56-3.56 0-1.97 1.6-3.56 3.56-3.56zm-28.1 5.71c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14zm-19.2 0c-1.18 0-2.14-0.96-2.14-2.14s0.959-2.14 2.14-2.14c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14zm-9.58 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14zm-28.8 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14zm67.1 0c-1.18 0-2.14-0.96-2.14-2.14s0.959-2.14 2.14-2.14c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14zm9.57 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.959 2.14-2.14 2.14zm-57.5 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14zm-9.58 0c-1.18 0-2.14-0.96-2.14-2.14s0.959-2.14 2.14-2.14c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14zm-19.2 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14zm-9.58 0c-1.18 0-2.14-0.96-2.14-2.14s0.959-2.14 2.14-2.14c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14zm-9.58 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14zm76.7 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14zm-86.3 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.959 2.14-2.14 2.14zm-9.58 0c-1.18 0-2.14-0.96-2.14-2.14s0.959-2.14 2.14-2.14c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14zm-9.58 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14z"
          fill="#1a466b"
        />
        <path
          d="m148 67.9v-5.57c0-1.9-1.54-3.44-3.44-3.44h-2e-3c-1.9 0-3.44 1.54-3.44 3.44v5.57h-1.47v-9.55h9.88v9.55zm-0.756-6.78 7e-3 0.0161c-0.459-1.03-1.49-1.75-2.69-1.75h-2e-3c-0.661 0-1.27 0.218-1.76 0.587 0.492-0.368 1.1-0.587 1.76-0.587h2e-3c1.19 0 2.22 0.712 2.68 1.73zm-4.55-1.07c0.0186-0.0161 0.0372-0.031 0.0558-0.0459-0.0186 0.0149-0.0372 0.0298-0.0558 0.0459zm-0.0942 0.0794c0.0124-0.0112 0.026-0.0236 0.0397-0.0347l0.0136-0.0112c-0.0186 0.0149-0.036 0.031-0.0533 0.0459zm-0.343 0.36c0.0744-0.0918 0.154-0.18 0.239-0.263-0.0856 0.0831-0.165 0.171-0.239 0.263zm-0.0967 0.129c0.0236-0.0347 0.0496-0.0682 0.0756-0.1-0.026 0.0322-0.0521 0.0657-0.0756 0.1zm-0.0409 0.057c9e-3 -0.0124 0.0174-0.0248 0.026-0.036-9e-3 0.0112-0.0174 0.0236-0.026 0.036zm-0.18 0.301v-0.0012 0.0012l-7e-3 0.0124zm5.56 6.93v-5.57c0-0.423-0.0893-0.825-0.25-1.19 0.161 0.365 0.25 0.766 0.25 1.19zm-5.82-6.24c5e-3 -0.0223 0.01-0.0446 0.0161-0.067-6e-3 0.0223-0.0112 0.0446-0.0161 0.067zm-4e-3 0.0136v0.0037z"
          fill="#fff"
        />

        <!-- Flash memory chip -->
        <path
          d="m59.9 14.4c0-0.394-0.32-0.714-0.714-0.714h-0.738c-0.396 0-0.715 0.32-0.715 0.714v0.0012h2.17z"
          fill="#eaecec"
        />
        <path
          d="m59.9 14.4c0-0.394-0.32-0.714-0.714-0.714h-0.738c-0.396 0-0.715 0.32-0.715 0.714v0.0012h2.17z"
          fill="#1d1d1b"
        />
        <path
          d="m63 14.4c0-0.394-0.32-0.714-0.715-0.714h-0.738c-0.394 0-0.715 0.32-0.715 0.714v0.0012h2.17z"
          fill="#eaecec"
        />
        <path
          d="m63 14.4c0-0.394-0.32-0.714-0.715-0.714h-0.738c-0.394 0-0.715 0.32-0.715 0.714v0.0012h2.17z"
          fill="#1d1d1b"
        />
        <path
          d="m66 14.4c0-0.394-0.32-0.714-0.714-0.714h-0.739c-0.394 0-0.714 0.32-0.714 0.714v0.0012h2.17z"
          fill="#eaecec"
        />
        <path
          d="m66 14.4c0-0.394-0.32-0.714-0.714-0.714h-0.739c-0.394 0-0.714 0.32-0.714 0.714v0.0012h2.17z"
          fill="#1d1d1b"
        />
        <path
          d="m68.9 14.4c0-0.394-0.321-0.714-0.715-0.714h-0.738c-0.396 0-0.715 0.32-0.715 0.714v0.0012h2.17z"
          fill="#eaecec"
        />
        <path
          d="m68.9 14.4v-0.0012c0-0.394-0.321-0.714-0.715-0.714h-0.738c-0.396 0-0.715 0.32-0.715 0.714v0.0012z"
          fill="#1d1d1b"
        />
        <path
          d="m66.8 32.1c0 0.394 0.32 0.714 0.715 0.714h0.738c0.394 0 0.715-0.32 0.715-0.714z"
          fill="#eaecec"
        />
        <path
          d="m68.9 32.2c-0.0384 0.206-0.165 0.379-0.339 0.482 0.113-0.169 0.226-0.331 0.339-0.482z"
          fill="#1d1d1b"
        />
        <path
          d="m63.8 32.1c0 0.394 0.32 0.714 0.714 0.714h0.739c0.394 0 0.714-0.32 0.714-0.714z"
          fill="#eaecec"
        />
        <path
          d="m66 32.2c-0.0384 0.206-0.165 0.379-0.339 0.482 0.113-0.169 0.226-0.331 0.339-0.482z"
          fill="#1d1d1b"
        />
        <path
          d="m60.7 32.1c0 0.394 0.321 0.714 0.715 0.714h0.738c0.396 0 0.715-0.32 0.715-0.714z"
          fill="#eaecec"
        />
        <path
          d="m62.9 32.2c-0.0384 0.206-0.165 0.379-0.339 0.482 0.113-0.169 0.227-0.331 0.339-0.482z"
          fill="#1d1d1b"
        />
        <path
          d="m57.8 32.1c0 0.394 0.32 0.714 0.715 0.714h0.738c0.394 0 0.714-0.32 0.714-0.714z"
          fill="#eaecec"
        />
        <path
          d="m59.9 32.2c-0.0384 0.206-0.165 0.379-0.339 0.482 0.113-0.169 0.226-0.331 0.339-0.482z"
          fill="#1d1d1b"
        />
        <rect x="56.7" y="14.1" width="13.3" height="18.4" fill="#3b3838" />

        <!-- Mounting holes -->
        <g fill="none" stroke="#ffdc8e" stroke-width=".496px">
          <circle cx="10.4" cy="62.4" r="3.56" />
          <circle cx="163.5" cy="62.4" r="3.56" />
          <circle cx="10.2" cy="5.52" r="3.56" />
          <circle cx="163" cy="5.52" r="3.56" />
        </g>

        <!-- Pads -->
        <rect transform="translate(17, 0)" width="142" height="9.5" fill="url(#pad-pattern)" />
        <rect
          transform="translate(17, 68) scale(1,-1)"
          width="142"
          height="9.5"
          fill="url(#pad-pattern)"
        />

        <!-- RP2040 -->
        <rect
          transform="translate(79,37.8) scale(1,-1)"
          width="19.5"
          height="2"
          fill="url(#pin-pattern)"
        />
        <rect transform="translate(79,12.5)" width="19.5" height="2" fill="url(#pin-pattern)" />
        <rect
          transform="translate(102.3,15.5) rotate(90)"
          width="19.5"
          height="2"
          fill="url(#pin-pattern)"
        />
        <rect
          transform="translate(75.5,34.5) rotate(270)"
          width="19.5"
          height="2"
          fill="url(#pin-pattern)"
        />

        <!-- Accelerometer chip -->
        <rect transform="translate(90,42)" width="3.8" height="2" fill="url(#pin-pattern)" />
        <rect
          transform="translate(90,57.5) scale(1,-1)"
          width="3.8"
          height="2"
          fill="url(#pin-pattern)"
        />
        <rect
          transform="translate(100,47.5) rotate(90)"
          width="4.8"
          height="2"
          fill="url(#pin-pattern)"
        />
        <rect
          transform="translate(84,52.5) rotate(270)"
          width="4.8"
          height="2"
          fill="url(#pin-pattern)"
        />

        <!-- Crypto chip -->
        <rect transform="translate(104,40)" width="4.8" height="2" fill="url(#pin-pattern)" />
        <rect
          transform="translate(104,57) scale(1,-1)"
          width="4.8"
          height="2"
          fill="url(#pin-pattern)"
        />

        <rect x="85.3" y="43.7" width="13.4" height="12.4" fill="#3b3838" stroke-width="1.24" />

        <rect x="76.9" y="14.1" width="23.8" height="22.2" fill="#3b3838" />

        <!-- Microphone -->
        <g stroke-width="1.24">
          <path d="m52.7 25.8v-11.7h-16.1v11.7z" fill="#3b3838" />
          <circle cx="46.7" cy="19.9" r="2.77" fill="#3b3838" />
          <path
            d="m46.7 17.1c1.53 0 2.78 1.24 2.78 2.78 0 1.53-1.24 2.78-2.78 2.78-1.53 0-2.78-1.24-2.78-2.78 0-1.53 1.24-2.78 2.78-2.78zm0 3.72c-0.523 0-0.949-0.425-0.949-0.949s0.425-0.949 0.949-0.949 0.949 0.425 0.949 0.949-0.425 0.949-0.949 0.949z"
            fill="#ffdc8e"
          />
        </g>

        <path d="m111 55.5v-14h-9.03v14z" fill="#3b3838" />

        <!-- WiFi module -->
        <rect x="112" y="10.1" width="56" height="45.4" fill="#418e54" />
        <path
          d="m160 53.6h-3.05v-41.9h11.3v41.9h-2.36c0-0.764-0.308-1.38-0.687-1.38-0.378 0-0.686 0.619-0.686 1.38h-3.17c0-0.764-0.308-1.38-0.687-1.38s-0.687 0.619-0.687 1.38z"
          fill="#cecccb"
        />
        <rect x="115" y="11.7" width="41.9" height="41.9" fill="#e4e4e4" />
        <path d="m157 11.7h-41.9v41.9h41.9zm-0.868 0.868v40.2h-40.2v-40.2z" fill="#ffdc8e" />
        <path
          d="m165 11.2h-3.86v35.3c0 0.0868 0.0347 0.171 0.0967 0.233s0.146 0.098 0.234 0.098h3.19c0.0868 0 0.171-0.036 0.233-0.098s0.098-0.146 0.098-0.233v-35.3z"
          fill="#448f53"
        />

        <!-- USB connector -->
        <path
          d="m3.2 47.5-2.18 1.07c-0.138 0.0657-0.295 0.0756-0.439 0.026-0.145-0.0496-0.263-0.154-0.33-0.291-0.067-0.136-0.0769-0.295-0.0273-0.439s0.154-0.263 0.291-0.33l1.5-0.73h-0.203c-0.479 0-0.939-0.19-1.28-0.529-0.34-0.339-0.529-0.799-0.529-1.28v-21.8c0-0.48 0.19-0.939 0.529-1.28 0.339-0.339 0.799-0.529 1.28-0.529h0.203l-1.5-0.73c-0.138-0.067-0.242-0.185-0.291-0.33-0.0496-0.144-0.0397-0.301 0.0273-0.438v-0.0012c0.067-0.136 0.185-0.242 0.33-0.291 0.144-0.0496 0.301-0.0397 0.439 0.0273l2.18 1.06v-0.591h20.2v27.7h-20.2z"
          fill="#cecccb"
        />
        <path
          d="m23.4 41.7h-1.77c-0.0595 0-0.113 0.031-0.144 0.0806-0.316 0.516-2.04 3.34-2.04 3.34h-1.63v-1.71h-1.17v-2.58h1.17v-1.63h3.1c0.133 0 0.259-0.0521 0.352-0.145 0.093-0.0942 0.145-0.221 0.145-0.352v-1.55h-1.29v-6.34h1.29v-1.55c0-0.131-0.0521-0.258-0.145-0.351-0.093-0.0942-0.219-0.146-0.352-0.146h-3.1v-1.63h-1.17v-2.58h1.17v-1.71h1.63s1.73 2.83 2.04 3.34c0.031 0.0508 0.0843 0.0806 0.144 0.0806h1.77z"
          fill="#989898"
        />

        <!-- Reset button -->
        <g stroke-width="1.24">
          <rect x="42.9" y="32.7" width="11.1" height="9.96" fill="#cecccb" />
          <circle cx="48.5" cy="37.7" r="3.48" fill="#ffdc8e" />
          <g fill="#cecccb">
            <path d="m46 44.9h-1.34v1.64c0 0.734 0.595 1.33 1.33 1.33h0.0099z" />
            <path d="m46 30.7h-1.34v-1.64c0-0.734 0.595-1.33 1.33-1.33h0.0099z" />
            <rect x="46.2" y="45.2" width="5.23" height="2.59" />
            <rect x="46.2" y="27.7" width="5.23" height="2.59" />
            <path
              d="m49.7 30.6c0.062 0 0.122 0.0248 0.166 0.0682 0.0434 0.0446 0.0682 0.104 0.0682 0.167 0 0.134 0.0533 0.263 0.149 0.358 0.0955 0.0942 0.224 0.148 0.358 0.148h0.0236c0.141 0 0.277-0.0558 0.376-0.155s0.155-0.234 0.155-0.374v-0.564h2.16v3.09h-1.69v0.744h-2.16v-0.392h-1.87v0.392h-2.16v-0.744h-1.69v-3.09h2.16v0.564c0 0.14 0.0558 0.275 0.155 0.374s0.234 0.155 0.376 0.155h0.0236c0.135 0 0.263-0.0533 0.358-0.148 0.0955-0.0955 0.149-0.224 0.149-0.358 0-0.0632 0.0248-0.123 0.0682-0.167 0.0446-0.0434 0.104-0.0682 0.167-0.0682z"
            />
            <path
              d="m47.1 44.9c-0.0632 0-0.123-0.0248-0.167-0.0694-0.0434-0.0434-0.0682-0.103-0.0682-0.166 0-0.134-0.0533-0.263-0.149-0.358s-0.223-0.149-0.358-0.149h-0.0236c-0.141 0-0.277 0.0558-0.376 0.156-0.0992 0.0992-0.155 0.234-0.155 0.374v0.564h-2.16v-3.09h1.69v-0.745h2.16v0.393h1.87v-0.393h2.16v0.745h1.69v3.09h-2.16v-0.564c0-0.14-0.0558-0.275-0.155-0.374-0.0992-0.1-0.234-0.156-0.376-0.156h-0.0236c-0.134 0-0.263 0.0533-0.358 0.149s-0.149 0.224-0.149 0.358c0 0.0632-0.0248 0.123-0.0682 0.166-0.0446 0.0446-0.104 0.0694-0.166 0.0694z"
            />
          </g>
        </g>

        <!-- Arduino Logo -->
        <path
          d="m135 33.7c-0.911 0.472-2.46 1.57-3.14 2.23-0.718 0.699-1.3 1.49-1.5 2.49-0.219 1.13-0.187 2.26 0.207 3.35 0.642 1.77 2.29 3.03 4.09 3.09 1.95 0.0707 3.7-0.982 4.44-2.8 0.851-2.08 0.553-4.05-0.885-5.8-0.885-1.08-2.05-1.84-3.2-2.57m-0.0223-3.06c1.35-0.861 2.68-1.72 3.58-3.06 1.05-1.54 1.24-3.22 0.656-4.98-0.624-1.86-2.27-3.09-4.2-3.15-1.9-0.0583-3.48 1.03-4.28 2.68-0.391 0.808-0.495 1.67-0.505 2.55-0.0149 1.26 0.384 2.36 1.23 3.29 0.998 1.11 2.26 1.87 3.52 2.67m2.43 1.5c0.605 0.49 1.2 0.934 1.76 1.43 1.45 1.29 2.44 2.85 2.78 4.77 0.541 3.09-0.298 5.73-2.83 7.66-3.65 2.79-8.84 1.41-10.8-2.83-1.25-2.77-1.04-6.6 1.76-9.15 0.627-0.572 1.33-1.06 2-1.59 0.114-0.0905 0.239-0.167 0.403-0.28-0.186-0.13-0.336-0.238-0.49-0.341-1.01-0.686-1.96-1.44-2.73-2.41-1.21-1.51-1.72-3.24-1.66-5.17 0.0533-1.62 0.494-3.12 1.48-4.41 1.65-2.17 3.84-3.24 6.57-2.9 2.85 0.345 4.86 1.96 5.85 4.63 1.19 3.17 0.508 6.06-1.76 8.56-0.593 0.653-1.34 1.17-2.01 1.75-0.112 0.0955-0.238 0.174-0.379 0.275"
          fill-rule="nonzero"
        />
        <path d="m137 22.3v4.51h-1.44v-4.51z" />
        <path
          d="m137 37.4v1.34h1.34v1.62h-1.34v1.36h-1.62v-1.34h-1.35v-1.64h1.34v-1.35z"
          fill-rule="nonzero"
        />

        <!-- LEDs -->
        <g stroke-width="1.24">
          <rect x="8.47" y="12.6" width="11.9" height="4.06" fill="#a19e9e" />
          <rect x="8.47" y="50.9" width="11.9" height="4.06" fill="#a19e9e" />

          <!-- LED BUILTIN -->
          <rect x="11.9" y="12.6" width="4.94" height="4.06" fill="#f1d99f" />

          <filter id="ledFilter" x="-0.8" y="-0.8" height="5.2" width="5.8">
            <feGaussianBlur stdDeviation="2" />
          </filter>

          ${t&&O`<circle cx="14.5" cy="14.5" r="3" fill="red" filter="url(#ledFilter)" />`}

          <!-- LED POWER -->
          <rect x="11.9" y="50.9" width="4.94" height="4.06" fill="#f1d99f" />
          ${e&&O`<circle cx="14.5" cy="53" r="3" fill="#80ff80" filter="url(#ledFilter)" />`}

          <!-- LED RGB -->
          <g fill="#ffdc8e">
            <rect x="33.4" y="23.6" width="1.25" height="1.25" />
            <rect x="30.2" y="23.6" width="1.25" height="1.25" />
            <rect x="33.4" y="26.8" width="1.25" height="1.25" />
            <rect x="30.2" y="26.8" width="1.25" height="1.25" />
          </g>
          <rect x="30.8" y="24.1" width="3.4" height="3.4" fill="#cecccb" />

          <circle
            cx="32.4"
            cy="25.4"
            r="3"
            fill="rgb(${n*255}, ${r*255}, ${i*255})"
            filter="url(#ledFilter)"
            opacity="${o}"
          />

          <path
            d="m122 0.00992v5.57c0 1.9 1.54 3.44 3.44 3.44h1e-3c1.9 0 3.44-1.54 3.44-3.44v-5.57h1.47v9.55h-9.88v-9.55zm0.756 6.78-7e-3 -0.0161c0.459 1.03 1.49 1.75 2.69 1.75h1e-3c0.661 0 1.27-0.218 1.76-0.587-0.491 0.368-1.1 0.587-1.76 0.587h-1e-3c-1.2 0-2.22-0.712-2.69-1.73zm4.55 1.07c-0.0186 0.0161-0.0384 0.031-0.057 0.0459 0.0186-0.0149 0.0384-0.0298 0.057-0.0459zm0.0942-0.0794c-0.0136 0.0112-0.0273 0.0236-0.0397 0.0347l-0.0136 0.0112c0.0174-0.0149 0.036-0.031 0.0533-0.0459zm0.342-0.36c-0.0744 0.0918-0.154 0.18-0.239 0.263 0.0856-0.0831 0.165-0.171 0.239-0.263zm0.098-0.129c-0.0248 0.0347-0.0496 0.0682-0.0756 0.1 0.026-0.0322 0.0508-0.0657 0.0756-0.1zm0.0397-0.057c-9e-3 0.0124-0.0161 0.0248-0.0248 0.036 9e-3 -0.0112 0.0161-0.0236 0.0248-0.036zm0.181-0.301-1e-3 0.00124 1e-3 -0.00124 6e-3 -0.0124zm-5.56-6.93v5.57c0 0.424 0.0893 0.826 0.25 1.19-0.161-0.365-0.25-0.766-0.25-1.19zm5.82 6.24c-5e-3 0.0223-0.01 0.0446-0.0161 0.067 6e-3 -0.0223 0.0112-0.0446 0.0161-0.067zm4e-3 -0.0136 1e-3 -0.00372z"
            fill="#fff"
          />
        </g>
      </svg>
    `}};la([j()],ua.prototype,`ledRed`,void 0),la([j()],ua.prototype,`ledGreen`,void 0),la([j()],ua.prototype,`ledBlue`,void 0),la([j()],ua.prototype,`ledBuiltIn`,void 0),la([j()],ua.prototype,`ledPower`,void 0),ua=la([A(`wokwi-nano-rp2040-connect`)],ua);var da=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},fa=class extends k{constructor(){super(...arguments),this.r=0,this.g=0,this.b=0,this.pinInfo=[{name:`VDD`,y:3.5,x:1,number:1,signals:[bt()]},{name:`DOUT`,y:14,x:1,number:2,signals:[]},{name:`VSS`,y:14,x:21,number:3,signals:[{type:`power`,signal:`GND`}]},{name:`DIN`,y:3.5,x:21,number:4,signals:[yt()]}]}render(){let{r:e,g:t,b:n}=this,r=e=>e>.001?.7+e*.3:0,i=Math.max(e,t,n),a=i-Math.min(e,t,n),o=Math.max(1,2-a*20),s=.1+Math.max(i*2-a*5,0),c=e=>e>.005?.1+e*.9:0,l=e=>e>.005?s+e*(1-s):0,u=e=>i?Math.floor(Math.min(c(e/i)*o,1)*255):255,d=`rgb(${u(e)}, ${u(t)}, ${u(n)})`,f=242-(i>.1&&a<.2?Math.floor(i*50*(1-a/.2)):0),p=`rgb(${f}, ${f}, ${f})`;return D`
      <svg
        width="5.6631mm"
        height="5mm"
        version="1.1"
        viewBox="0 0 5.6631 5"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="light1" x="-0.8" y="-0.8" height="2.8" width="2.8">
          <feGaussianBlur stdDeviation="${Math.max(.1,i)}" />
        </filter>
        <filter id="light2" x="-0.8" y="-0.8" height="2.2" width="2.8">
          <feGaussianBlur stdDeviation="0.5" />
        </filter>
        <rect x=".33308" y="0" width="5" height="5" fill="${p}" />
        <rect x="0" y=".5" width=".35" height=".9" fill="#c3c2c3" />
        <rect x="0" y="3.1" width=".35" height=".9" fill="#c3c2c3" />
        <rect x="5.3" y="3.1" width=".35" height=".9" fill="#c3c2c3" />
        <rect x="5.3" y=".5" width=".35" height=".9" fill="#c3c2c3" />
        <circle cx="2.8331" cy="2.5" r="2.1" fill="#ddd" />
        <circle cx="2.8331" cy="2.5" r="1.7325" fill="#e6e6e6" />
        <g fill="#bfbfbf">
          <path
            d="m4.3488 3.3308s-0.0889-0.087-0.0889-0.1341c0-0.047-6e-3 -1.1533-6e-3 -1.1533s-0.0591-0.1772-0.2008-0.1772c-0.14174 0-0.81501 0.012-0.81501 0.012s-0.24805 0.024-0.23624 0.3071c0.0118 0.2835 0.032 2.0345 0.032 2.0345 0.54707-0.046 1.0487-0.3494 1.3146-0.8888z"
          />
          <path
            d="m4.34 1.6405h-1.0805s-0.24325 0.019-0.26204-0.2423l6e-3 -0.6241c0.57782 0.075 1.0332 0.3696 1.3366 0.8706z"
          />
          <path
            d="m2.7778 2.6103-0.17127 0.124-0.8091-0.012c-0.17122-0.019-0.17062-0.2078-0.17062-0.2078-1e-3 -0.3746 1e-3 -0.2831-9e-3 -0.8122l-0.31248-0.018s0.43453-0.9216 1.4786-0.9174c-1.1e-4 0.6144-4e-3 1.2289-6e-3 1.8434z"
          />
          <path
            d="m2.7808 3.0828-0.0915-0.095h-0.96857l-0.0915 0.1447-3e-3 0.1127c0 0.065-0.12108 0.08-0.12108 0.08h-0.20909c0.55906 0.9376 1.4867 0.9155 1.4867 0.9155 1e-3 -0.3845-2e-3 -0.7692-2e-3 -1.1537z"
          />
        </g>
        <path
          d="m4.053 1.8619c-0.14174 0-0.81494 0.013-0.81494 0.013s-0.24797 0.024-0.23616 0.3084c3e-3 0.077 5e-3 0.3235 9e-3 0.5514h1.247c-2e-3 -0.33-4e-3 -0.6942-4e-3 -0.6942s-0.0593-0.1781-0.20102-0.1781z"
          fill="#666"
        />
        <ellipse
          cx="2.5"
          cy="2.3"
          rx="0.3"
          ry="0.3"
          fill="red"
          opacity=${r(e)}
          filter="url(#light1)"
        ></ellipse>
        <ellipse
          cx="3.5"
          cy="3.2"
          rx="0.3"
          ry="0.3"
          fill="green"
          opacity=${r(t)}
          filter="url(#light1)"
        ></ellipse>
        <ellipse
          cx="3.3"
          cy="1.45"
          rx="0.3"
          ry="0.3"
          fill="blue"
          opacity=${r(n)}
          filter="url(#light1)"
        ></ellipse>
        <ellipse
          cx="3"
          cy="2.5"
          rx="2.2"
          ry="2.2"
          opacity="${l(i)}"
          fill="${d}"
          filter="url(#light2)"
        ></ellipse>
      </svg>
    `}};da([j()],fa.prototype,`r`,void 0),da([j()],fa.prototype,`g`,void 0),da([j()],fa.prototype,`b`,void 0),fa=da([A(`wokwi-neopixel`)],fa);var pa=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ma=5.66,ha=5,ga=class extends k{constructor(){super(...arguments),this.rows=8,this.cols=8,this.rowSpacing=1,this.colSpacing=1,this.blurLight=!1,this.animation=!1,this.pixelElements=null,this.animationFrame=null,this.animateStep=()=>{let e=new Date().getTime(),{rows:t,cols:n}=this,r=e=>e%2e3>1e3?1-e%1e3/1e3:e%1e3/1e3;for(let i=0;i<t;i++)for(let a=0;a<n;a++){let o=Math.sqrt((i-t/2+.5)**2+(a-n/2+.5)**2);this.setPixel(i,a,{r:r(o*100+e),g:r(o*100+e+200),b:r(o*100+e+400)})}this.animationFrame=requestAnimationFrame(this.animateStep)}}get pinInfo(){let{cols:e,rows:t,rowSpacing:n,colSpacing:r}=this,i=2.54*mt,a=e*(r+ma)/2*mt,o=t*(n+ha)*mt;return[{name:`GND`,x:a-1.5*i,y:o,signals:[yt()]},{name:`VCC`,x:a-.5*i,y:o,signals:[bt()]},{name:`DIN`,x:a+.5*i,y:o,signals:[]},{name:`DOUT`,x:a+1.5*i,y:o,signals:[]}]}static get styles(){return s`
      :host {
        display: flex;
      }
    `}getPixelElements(){return this.shadowRoot?(this.pixelElements||=Array.from(this.shadowRoot.querySelectorAll(`g.pixel`)).map(e=>Array.from(e.querySelectorAll(`ellipse`))),this.pixelElements):null}reset(){let e=this.getPixelElements();if(e)for(let[t,n,r,i]of e)t.style.opacity=`0`,n.style.opacity=`0`,r.style.opacity=`0`,i.style.opacity=`0`}setPixel(e,t,n){let r=this.getPixelElements();if(e<0||t<0||e>=this.rows||t>=this.cols||!r)return null;let{r:i,g:a,b:o}=n,s=e=>e>.001?.7+e*.3:0,c=Math.max(i,a,o),l=c-Math.min(i,a,o),u=Math.max(1,2-l*20),d=.1+Math.max(c*2-l*5,0),f=e=>e>.005?.1+e*.9:0,p=e=>e>.005?d+e*(1-d):0,m=e=>c?Math.floor(Math.min(f(e/c)*u,1)*255):255,h=`rgb(${m(i)}, ${m(a)}, ${m(o)})`,[g,_,v,y]=r[e*this.cols+t];g.style.opacity=s(i).toFixed(2),_.style.opacity=s(a).toFixed(2),v.style.opacity=s(o).toFixed(2),y.style.opacity=p(c).toFixed(2),y.style.fill=h}update(e){(e.has(`rows`)||e.has(`cols`)||e.has(`rowSpacing`)||e.has(`colSpacing`))&&this.dispatchEvent(new CustomEvent(`pininfo-change`)),super.update(e)}updated(){this.animation&&!this.animationFrame?this.animationFrame=requestAnimationFrame(this.animateStep):!this.animation&&this.animationFrame&&(cancelAnimationFrame(this.animationFrame),this.animationFrame=null)}renderPixels(){let e=[],{cols:t,rows:n,colSpacing:r,rowSpacing:i}=this,a=ma+r,o=ha+i;for(let r=0;r<n;r++)for(let n=0;n<t;n++)e.push(O`
        <g transform="translate(${a*n}, ${o*r})" class="pixel">
          <ellipse cx="2.5" cy="2.3" rx="0.3" ry="0.3" fill="red" opacity="0" />
          <ellipse cx="3.5" cy="3.2" rx="0.3" ry="0.3" fill="green" opacity="0" />
          <ellipse cx="3.3" cy="1.45" rx="0.3" ry="0.3" fill="blue" opacity="0" />
          <ellipse cx="3" cy="2.5" rx="2.2" ry="2.2" opacity="0" />
        </g>`);return this.pixelElements=null,e}render(){let{cols:e,rows:t,rowSpacing:n,colSpacing:r,blurLight:i}=this,a=ma+r,o=ha+n,s=ma*e+r*(e-1),c=ha*t+n*(t-1);return D`
      <svg
        width="${s}mm"
        height="${c}mm"
        version="1.1"
        viewBox="0 0 ${s} ${c}"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="blurLight" x="-0.8" y="-0.8" height="2.8" width="2.8">
          <feGaussianBlur stdDeviation="0.3" />
        </filter>

        <pattern id="pixel" width="${a}" height="${o}" patternUnits="userSpaceOnUse">
          <rect x=".33308" y="0" width="5" height="5" fill="#fff" />
          <rect x=".016709" y=".4279" width=".35114" height=".9" fill="#eaeaea" />
          <rect x="0" y="3.6518" width=".35114" height=".9" fill="#eaeaea" />
          <rect x="5.312" y="3.6351" width=".35114" height=".9" fill="#eaeaea" />
          <rect x="5.312" y=".3945" width=".35114" height=".9" fill="#eaeaea" />
          <circle cx="2.8331" cy="2.5" r="2.1" fill="#ddd" />
          <circle cx="2.8331" cy="2.5" r="1.7325" fill="#e6e6e6" />
          <g fill="#bfbfbf">
            <path
              d="m4.3488 3.3308s-0.0889-0.087-0.0889-0.1341c0-0.047-6e-3 -1.1533-6e-3 -1.1533s-0.0591-0.1772-0.2008-0.1772c-0.14174 0-0.81501 0.012-0.81501 0.012s-0.24805 0.024-0.23624 0.3071c0.0118 0.2835 0.032 2.0345 0.032 2.0345 0.54707-0.046 1.0487-0.3494 1.3146-0.8888z"
            />
            <path
              d="m4.34 1.6405h-1.0805s-0.24325 0.019-0.26204-0.2423l6e-3 -0.6241c0.57782 0.075 1.0332 0.3696 1.3366 0.8706z"
            />
            <path
              d="m2.7778 2.6103-0.17127 0.124-0.8091-0.012c-0.17122-0.019-0.17062-0.2078-0.17062-0.2078-1e-3 -0.3746 1e-3 -0.2831-9e-3 -0.8122l-0.31248-0.018s0.43453-0.9216 1.4786-0.9174c-1.1e-4 0.6144-4e-3 1.2289-6e-3 1.8434z"
            />
            <path
              d="m2.7808 3.0828-0.0915-0.095h-0.96857l-0.0915 0.1447-3e-3 0.1127c0 0.065-0.12108 0.08-0.12108 0.08h-0.20909c0.55906 0.9376 1.4867 0.9155 1.4867 0.9155 1e-3 -0.3845-2e-3 -0.7692-2e-3 -1.1537z"
            />
          </g>
          <path
            d="m4.053 1.8619c-0.14174 0-0.81494 0.013-0.81494 0.013s-0.24797 0.024-0.23616 0.3084c3e-3 0.077 5e-3 0.3235 9e-3 0.5514h1.247c-2e-3 -0.33-4e-3 -0.6942-4e-3 -0.6942s-0.0593-0.1781-0.20102-0.1781z"
            fill="#666"
          />
        </pattern>
        <rect width="${s}" height="${c}" fill="url(#pixel)"></rect>
        <g style="${i?`filter: url(#blurLight)`:``}">${this.renderPixels()}</g>
      </svg>
    `}};pa([j()],ga.prototype,`rows`,void 0),pa([j()],ga.prototype,`cols`,void 0),pa([j({attribute:`rowspacing`})],ga.prototype,`rowSpacing`,void 0),pa([j({attribute:`colspacing`})],ga.prototype,`colSpacing`,void 0),pa([j()],ga.prototype,`blurLight`,void 0),pa([j()],ga.prototype,`animation`,void 0),ga=pa([A(`wokwi-neopixel-matrix`)],ga);var _a=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},va=class extends k{constructor(){super(...arguments),this.pinInfo=[{name:`GND`,y:26.2,x:135,number:1,signals:[yt()]},{name:`VCC`,y:35.8,x:135,number:2,signals:[bt()]},{name:`OUT`,y:45.5,x:135,number:3,signals:[M(0)]}]}render(){return D`
      <svg
        width="35.826mm"
        height="19mm"
        version="1.1"
        viewBox="0 0 135.4 71.782"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id="a">
            <path
              d="m15.336 49.725c-0.945 0.682-2.127 1.088-3.411 1.088-3.104 0-5.612-2.374-5.612-5.281s2.508-5.281 5.612-5.281c1.038 0 2.009 0.266 2.842 0.728 2.108 0.79 3.314 1.004 5.699 0.917 0 0-2.134 1.335-1.968 2.97 0.149 1.458 3.053 2.494 3.053 2.494-2.438 0.388-4.177 1.403-6.215 2.365z"
            />
          </clipPath>
        </defs>
        <path
          d="m115.3 0h-90.421v71.782h90.421zm-66.145 56.313c3.27 0 5.925 2.608 5.925 5.878s-2.655 5.924-5.925 5.924-5.925-2.654-5.925-5.924 2.655-5.878 5.925-5.878zm16.013-7.96c3.27 0 5.925 2.654 5.925 5.924s-2.655 5.925-5.925 5.925-5.924-2.655-5.924-5.925 2.654-5.924 5.924-5.924zm-33.698 1.324c2.29 0 4.149 1.859 4.149 4.148 0 2.29-1.859 4.149-4.149 4.149-2.289 0-4.148-1.859-4.148-4.149 0-2.289 1.859-4.148 4.148-4.148zm59.914 0.635c2.041 0 3.698 1.657 3.698 3.698s-1.657 3.698-3.698 3.698-3.698-1.657-3.698-3.698 1.657-3.698 3.698-3.698zm-11.4-8.143c2.041 0 3.698 1.657 3.698 3.698s-1.657 3.698-3.698 3.698-3.698-1.657-3.698-3.698 1.657-3.698 3.698-3.698zm-14.816-1.811c2.041 0 3.698 1.657 3.698 3.698s-1.657 3.698-3.698 3.698-3.698-1.657-3.698-3.698 1.657-3.698 3.698-3.698zm0-15.974c2.041 0 3.698 1.657 3.698 3.698s-1.657 3.698-3.698 3.698-3.698-1.657-3.698-3.698 1.657-3.698 3.698-3.698zm14.816-3.203c2.041 0 3.698 1.657 3.698 3.698s-1.657 3.698-3.698 3.698-3.698-1.657-3.698-3.698 1.657-3.698 3.698-3.698zm-14.816-9.601c3.27 0 5.925 2.654 5.925 5.924s-2.655 5.925-5.925 5.925-5.924-2.655-5.924-5.925 2.654-5.924 5.924-5.924zm-33.698 2.228c2.29 0 4.149 1.859 4.149 4.148 0 2.29-1.859 4.149-4.149 4.149-2.289 0-4.148-1.859-4.148-4.149 0-2.289 1.859-4.148 4.148-4.148zm59.914 0.288c2.041 0 3.698 1.657 3.698 3.698s-1.657 3.698-3.698 3.698-3.698-1.657-3.698-3.698 1.657-3.698 3.698-3.698zm-48.154-5.701c0-1.635 2.963-4.729 5.925-4.729s5.925 3.094 5.925 4.729c0 3.27-2.655 7.121-5.925 7.121s-5.925-3.851-5.925-7.121z"
          fill="#0f3661"
        />
        <path
          d="m104.45 21.602v28.578h8.389v-28.578z"
          fill="none"
          stroke="#fff"
          stroke-width=".9px"
        />
        <g fill="#29261c">
          <path d="m105.37 42.328v6.554h6.554v-6.554z" />
          <path d="m105.37 32.604v6.554h6.554v-6.554z" />
          <path d="m105.37 22.865v6.554h6.554v-6.554z" />
        </g>
        <g fill="#9f9f9f">
          <path
            d="m108.85 44.165c-0.382 0-0.749 0.151-1.019 0.422-0.27 0.27-0.422 0.636-0.422 1.018v1e-3c0 0.382 0.152 0.748 0.422 1.018s0.637 0.422 1.019 0.422h26.131c0.234 0 0.424-0.189 0.424-0.423v-2.035c0-0.234-0.19-0.423-0.424-0.423h-26.131z"
          />
          <path
            d="m108.85 34.441c-0.382 0-0.749 0.151-1.019 0.422-0.27 0.27-0.422 0.636-0.422 1.018v1e-3c0 0.382 0.152 0.748 0.422 1.018s0.637 0.422 1.019 0.422h26.131c0.234 0 0.424-0.189 0.424-0.423v-2.035c0-0.234-0.19-0.423-0.424-0.423h-26.131z"
          />
          <path
            d="m108.85 24.701c-0.382 0-0.749 0.152-1.019 0.422-0.27 0.271-0.422 0.637-0.422 1.019s0.152 0.749 0.422 1.019 0.637 0.422 1.019 0.422h26.131c0.234 0 0.424-0.19 0.424-0.423v-2.035c0-0.234-0.19-0.424-0.424-0.424h-26.131z"
          />
        </g>
        <path d="m96.494 43.126v-14.495h-4.787v14.495z" fill="#bbb9b9" />
        <path d="m96.661 39.537v-7.317h-5.121v7.317z" fill="#29261c" />
        <g fill="none" stroke="#bbb9b9" stroke-linejoin="miter">
          <circle cx="31.465" cy="17.956" r="4.149" stroke-width="2.5px" />
          <circle cx="31.465" cy="53.825" r="4.149" stroke-width="2.5px" />
          <circle cx="65.163" cy="54.277" r="5.925" stroke-width=".95px" />
          <circle cx="65.163" cy="17.504" r="5.925" stroke-width=".95px" />
          <circle cx="65.163" cy="28.082" r="3.698" stroke-width="2.23px" />
          <circle cx="65.163" cy="44.056" r="3.698" stroke-width="2.23px" />
          <circle cx="49.15" cy="62.191" r="5.925" stroke-width=".75px" />
          <circle cx="49.15" cy="9.591" r="5.925" stroke-width=".75px" />
        </g>
        <ellipse cx="48.82" cy="25.397" rx="6.375" ry="4.839" fill="#bababa" />
        <ellipse cx="48.82" cy="46.384" rx="6.375" ry="4.839" fill="#bbb9b9" />
        <circle cx="48.82" cy="25.397" r="2.612" fill="#eceee9" />
        <circle cx="48.82" cy="46.384" r="2.612" fill="#eceee9" />
        <path
          d="m48.82 25.397c-8.828 4.288-19.813 9.008-38 11.393"
          fill="none"
          stroke="#d6d8d4"
          stroke-linejoin="miter"
          stroke-width=".95px"
        />
        <path
          d="m48.82 45.922c-9.482-5.223-20.452-6.013-38-4.789"
          fill="none"
          stroke="#d8d8d3"
          stroke-linejoin="miter"
          stroke-width=".95px"
        />
        <path
          d="m9.023 43.72c-0.945 0.682-2.127 1.088-3.411 1.088-3.104 0-5.612-2.374-5.612-5.281s2.508-5.281 5.612-5.281c1.038 0 2.009 0.266 2.842 0.728 2.108 0.79 3.314 1.004 5.699 0.917 0 0-2.134 1.335-1.968 2.97 0.149 1.458 3.053 2.494 3.053 2.494-2.438 0.388-4.177 1.403-6.215 2.365z"
          fill="#151312"
        />
        <g transform="translate(-6.313,-6.005)" clip-path="url(#a)">
          <path
            d="m16.648 41.782c-0.617 0-1.284-0.077-1.895 0-2.276 0.284-4.755 1.806-6.429 3.282-0.732 0.645-1.351 1.332-1.854 2.171-0.172 0.287-0.363 0.562-0.527 0.852-8e-3 0.012-0.215 0.396-0.248 0.362-0.152-0.151-0.044-0.995-0.044-1.151 0-1.394 0.015-2.694 0.341-4.059 0.435-1.827 0.867-4.205 2.407-5.497 0.593-0.497 1.419-0.714 2.138-0.941 0.989-0.311 2.096-0.55 3.145-0.406 1.754 0.241 3.113 2.109 3.428 3.768 0.08 0.421-0.08 0.892-0.08 1.31"
            fill="#615a59"
          />
        </g>
        <g r="3.698" fill="none" stroke="#bbb9b9" stroke-linejoin="miter" stroke-width="2.23px">
          <circle cx="91.379" cy="17.794" />
          <circle cx="91.379" cy="54.01" />
        </g>

        <path
          d="m79.979 41.028c3.519 0 6.375 2.168 6.375 4.839 0 2.67-2.856 4.839-6.375 4.839-3.518 0-6.375-2.169-6.375-4.839 0-2.671 2.857-4.839 6.375-4.839zm0 1.141c2.041 0 3.698 1.657 3.698 3.698s-1.657 3.698-3.698 3.698-3.698-1.657-3.698-3.698 1.657-3.698 3.698-3.698z"
          fill="#bbb9b9"
        />
        <path
          d="m79.979 20.04c3.519 0 6.375 2.169 6.375 4.839 0 2.671-2.856 4.839-6.375 4.839-3.518 0-6.375-2.168-6.375-4.839 0-2.67 2.857-4.839 6.375-4.839zm0 1.141c2.041 0 3.698 1.657 3.698 3.698s-1.657 3.698-3.698 3.698-3.698-1.657-3.698-3.698 1.657-3.698 3.698-3.698z"
          fill="#bbb9b9"
        />
        <path
          d="m89.905 44.462v-17.142h8.391v17.142z"
          fill="none"
          stroke="#fff"
          stroke-linejoin="miter"
          stroke-width=".65px"
        />
        <text fill="#fffefe" font-family="sans-serif" transform="rotate(-90)">
          <tspan x="-39.297 -37.036 -34.776" y="95.418" font-size="3.735px">103</tspan>
          <tspan x="-61.485" y="111.57" font-size="9.778px">S</tspan>
          <tspan x="-15.512" y="111.573" font-size="15.828px">-</tspan>
        </text>
      </svg>
    `}};va=_a([A(`wokwi-ntc-temperature-sensor`)],va);var ya=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ba=class extends k{constructor(){super(...arguments),this.ledDO=!1,this.ledPower=!1,this.pinInfo=[{name:`VCC`,x:172,y:16,signals:[bt()]},{name:`GND`,x:172,y:26,signals:[yt()]},{name:`DO`,x:172,y:35.8,signals:[]},{name:`AO`,x:172,y:45.5,signals:[M(0)]}]}render(){let{ledPower:e,ledDO:t}=this;return D`
      <svg
        width="45.95mm"
        height="16.267mm"
        version="1.1"
        viewBox="0 0 174 61.5"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <!-- board -->
        <path
          d="m153 0h-136v61.5h136zm-129 52c1.9 0 3.44 1.5 3.44 3.34s-1.54 3.34-3.44 3.34-3.44-1.5-3.44-3.34 1.54-3.34 3.44-3.34zm98.3-29.8c4.17 0 7.55 3.38 7.55 7.55 0 4.17-3.38 7.55-7.55 7.55s-7.55-3.38-7.55-7.55c0-4.17 3.38-7.55 7.55-7.55zm-98.3-19.4c1.9 0 3.44 1.5 3.44 3.34 0 1.84-1.54 3.34-3.44 3.34s-3.44-1.5-3.44-3.34c0-1.84 1.54-3.34 3.44-3.34z"
          fill="#1c2546"
        />

        <!--Photo sensor-->
        <rect
          x="18.9"
          y="20.1"
          width="11.2"
          height="22.2"
          fill="none"
          stroke="#fff"
          stroke-width="1.08px"
        />
        <circle cx="24.5" cy="25.6" r="3.14" fill="#dae3eb" />
        <circle cx="24.5" cy="36.8" r="3.14" fill="#dae3eb" />
        <path
          d="m24.5 25.7c0-0.199-0.079-0.39-0.22-0.53-0.14-0.141-0.331-0.22-0.529-0.22h-23c-0.199 0-0.389 0.079-0.53 0.22-0.14 0.14-0.219 0.331-0.219 0.53 0 0.198 0.079 0.389 0.219 0.53 0.141 0.14 0.331 0.219 0.53 0.219h23c0.198 0 0.389-0.079 0.529-0.219 0.141-0.141 0.22-0.332 0.22-0.53z"
          fill="#a8b6ba"
        />
        <path
          d="m24.5 36.7c0-0.198-0.079-0.389-0.22-0.53-0.14-0.14-0.331-0.219-0.529-0.219h-23c-0.199 0-0.389 0.079-0.53 0.219-0.14 0.141-0.219 0.332-0.219 0.53 0 0.199 0.079 0.39 0.219 0.53 0.141 0.141 0.331 0.22 0.53 0.22h23c0.198 0 0.389-0.079 0.529-0.22 0.141-0.14 0.22-0.331 0.22-0.53z"
          fill="#a8b6ba"
        />
        <path
          d="m8.64 22.8c0-0.375-0.304-0.679-0.679-0.679h-6.14c-0.375 0-0.679 0.304-0.679 0.679v16.8c0 0.375 0.304 0.679 0.679 0.679h6.14c0.375 0 0.679-0.304 0.679-0.679v-16.8z"
          fill="#cc4247"
        />
        <clipPath>
          <path
            d="m27.9 29c0-0.375-0.304-0.679-0.679-0.679h-6.14c-0.375 0-0.679 0.304-0.679 0.679v16.8c0 0.375 0.304 0.679 0.679 0.679h6.14c0.375 0 0.679-0.304 0.679-0.679v-16.8z"
          />
        </clipPath>

        <!-- Holes -->
        <g fill="none" stroke-width="1.08px">
          <ellipse cx="24.5" cy="6.11" rx="3.43" ry="3.34" stroke="#a8b6ba" />
          <ellipse cx="24.5" cy="55.4" rx="3.43" ry="3.34" stroke="#a8b6ba" />

          <!-- +/- -->
          <g stroke="#fff">
            <path d="m24 44.7v4.75" />
            <path d="m24 12.1v4.75" />
            <path d="m26.4 14.5h-4.75" />
          </g>
        </g>

        <!-- Resistors -->
        <g fill="#dae3eb">
          <rect x="37.7" y="8.69" width="16.7" height="5.52" />
          <rect x="37.7" y="22" width="16.7" height="5.52" />
          <rect x="37.7" y="34.5" width="16.7" height="5.52" />
        </g>
        <rect x="41.9" y="34.3" width="8.43" height="5.9" fill="#29261c" />
        <path d="m108 21.2v-16.7h-5.52v16.7z" fill="#dae3eb" />
        <path d="m108 17v-8.43h-5.9v8.43z" fill="#29261c" />
        <path d="m108 53.8v-16.7h-5.52v16.7z" fill="#dae3eb" />
        <path d="m108 49.7v-8.43h-5.9v8.43z" fill="#29261c" />
        <rect x="37.7" y="47.5" width="16.7" height="5.52" fill="#dae3eb" />
        <rect x="41.9" y="8.5" width="8.43" height="5.9" fill="#907463" />
        <rect x="41.9" y="21.8" width="8.43" height="5.9" fill="#907463" />
        <rect x="41.9" y="47.3" width="8.43" height="5.9" fill="#29261c" />

        <!-- LEDs -->
        <rect x="118" y="4.77" width="13" height="4.29" fill="#dae3eb" />
        <rect x="121" y="4.62" width="6.55" height="4.59" fill="#fffefe" />
        <filter id="ledFilter" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="2" />
        </filter>
        ${e&&O`<circle cx="124.5" cy="7" r="4" fill="green" filter="url(#ledFilter)" />`}

        <rect x="118" y="52.6" width="13" height="4.29" fill="#dae3eb" />
        <rect x="121" y="52.5" width="6.55" height="4.59" fill="#fffefe" />
        ${t&&O`<circle cx="124.5" cy="55" r="4" fill="red" filter="url(#ledFilter)" />`}

        <!-- Chip -->
        <g fill="#dae3eb">
          <path
            d="m72.7 34.6h-9.67c-0.407 0-0.796 0.162-1.08 0.449-0.287 0.287-0.448 0.677-0.448 1.08v1e-3c0 0.406 0.161 0.796 0.448 1.08 0.288 0.287 0.677 0.448 1.08 0.448h9.67z"
          />
          <path
            d="m72.7 40.4h-9.67c-0.407 0-0.796 0.162-1.08 0.449-0.287 0.287-0.448 0.677-0.448 1.08v1e-3c0 0.406 0.161 0.796 0.448 1.08 0.288 0.287 0.677 0.448 1.08 0.448h9.67z"
          />
          <path
            d="m72.7 46.2h-9.67c-0.407 0-0.796 0.162-1.08 0.449-0.287 0.287-0.448 0.677-0.448 1.08v1e-3c0 0.406 0.161 0.796 0.448 1.08 0.288 0.288 0.677 0.449 1.08 0.449h9.67z"
          />
          <path
            d="m72.7 52h-9.67c-0.407 0-0.796 0.162-1.08 0.449-0.287 0.287-0.448 0.677-0.448 1.08v1e-3c0 0.406 0.161 0.796 0.448 1.08 0.288 0.288 0.677 0.449 1.08 0.449h9.67z"
          />
          <path
            d="m84.4 55.1h9.67c0.406 0 0.796-0.161 1.08-0.449 0.288-0.287 0.449-0.677 0.449-1.08v-1e-3c0-0.406-0.161-0.796-0.449-1.08-0.287-0.287-0.677-0.449-1.08-0.449h-9.67z"
          />
          <path
            d="m84.4 49.3h9.67c0.406 0 0.796-0.161 1.08-0.449 0.288-0.287 0.449-0.677 0.449-1.08v-1e-3c0-0.406-0.161-0.796-0.449-1.08-0.287-0.287-0.677-0.449-1.08-0.449h-9.67z"
          />
          <path
            d="m84.4 43.5h9.67c0.406 0 0.796-0.161 1.08-0.448 0.288-0.288 0.449-0.678 0.449-1.08v-1e-3c0-0.406-0.161-0.796-0.449-1.08-0.287-0.287-0.677-0.449-1.08-0.449h-9.67z"
          />
          <path
            d="m84.4 37.7h9.67c0.406 0 0.796-0.161 1.08-0.448 0.288-0.288 0.449-0.678 0.449-1.08v-1e-3c0-0.406-0.161-0.796-0.449-1.08-0.287-0.287-0.677-0.449-1.08-0.449h-9.67z"
          />
        </g>
        <rect x="70.3" y="33.2" width="16.1" height="23.3" fill="#29261c" />

        <!-- Decorations -->
        <rect x="62.8" y="7.63e-9" width="32.1" height="32.1" fill="#466fb5" />
        <circle cx="78.9" cy="16" r="6.56" fill="#bcc2d5" />
        <path d="m78.9 6.72v18.6" fill="none" stroke="#3f3c40" stroke-width="2.5px" />
        <path d="m88.2 16h-18.6" fill="none" stroke="#3f3c40" stroke-width="2.5px" />
        <path
          d="m123 19.8c5.5 0 9.96 4.46 9.96 9.96s-4.46 9.96-9.96 9.96-9.96-4.46-9.96-9.96 4.46-9.96 9.96-9.96zm0 2.4c4.17 0 7.55 3.38 7.55 7.55 0 4.17-3.38 7.55-7.55 7.55s-7.55-3.38-7.55-7.55c0-4.17 3.38-7.55 7.55-7.55z"
          fill="#d4d0d1"
        />

        <!-- Text -->
        <text fill="#fffefe" font-size="4.4px" font-family="sans-serif">
          <tspan x="117.46" y="13.90">PWR</tspan>
          <tspan x="117.46" y="18.41">LED</tspan>
          <tspan x="133.16" y="17.37">VCC</tspan>
          <tspan x="133.16" y="26.87">GND</tspan>
          <tspan x="135.42" y="36.55">DO</tspan>
          <tspan x="135.42" y="46.359">AO</tspan>
          <tspan x="117.44" y="45.53">DO</tspan>
          <tspan x="117.44" y="50.036">LED</tspan>
        </text>

        <!-- Board pins -->
        <path
          d="m143 11.7v38h8.39v-38z"
          fill="none"
          stroke="#fff"
          stroke-linejoin="round"
          stroke-width=".4px"
        />
        <g fill="#433b38">
          <path d="m144 42.1v6.55h6.55v-6.55z" />
          <path d="m144 32.3v6.55h6.55v-6.55z" />
          <path d="m144 22.6v6.55h6.55v-6.55z" />
          <path d="m144 12.9v6.55h6.55v-6.55z" />
        </g>
        <g fill="#9f9f9f">
          <path
            d="m147 43.9c-0.382 0-0.748 0.152-1.02 0.422-0.27 0.27-0.421 0.636-0.421 1.02v1e-3c0 0.382 0.151 0.748 0.421 1.02 0.271 0.271 0.637 0.422 1.02 0.422h26.1c0.233 0 0.423-0.189 0.423-0.423v-2.04c0-0.234-0.19-0.423-0.423-0.423h-26.1z"
          />
          <path
            d="m147 34.2c-0.382 0-0.748 0.152-1.02 0.422-0.27 0.27-0.421 0.636-0.421 1.02v1e-3c0 0.382 0.151 0.748 0.421 1.02 0.271 0.271 0.637 0.422 1.02 0.422h26.1c0.233 0 0.423-0.189 0.423-0.423v-2.04c0-0.234-0.19-0.423-0.423-0.423h-26.1z"
          />
          <path
            d="m147 24.4c-0.382 0-0.748 0.151-1.02 0.422-0.27 0.27-0.421 0.636-0.421 1.02v1e-3c0 0.382 0.151 0.748 0.421 1.02 0.271 0.27 0.637 0.422 1.02 0.422h26.1c0.233 0 0.423-0.19 0.423-0.423v-2.04c0-0.234-0.19-0.423-0.423-0.423h-26.1z"
          />
          <path
            d="m147 14.7c-0.382 0-0.748 0.152-1.02 0.422-0.27 0.27-0.421 0.637-0.421 1.02s0.151 0.749 0.421 1.02c0.271 0.27 0.637 0.422 1.02 0.422h26.1c0.233 0 0.423-0.19 0.423-0.424v-2.03c0-0.234-0.19-0.424-0.423-0.424h-26.1z"
          />
        </g>
      </svg>
    `}};ya([j()],ba.prototype,`ledDO`,void 0),ya([j()],ba.prototype,`ledPower`,void 0),ba=ya([A(`wokwi-photoresistor-sensor`)],ba);var xa=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Sa=class extends k{constructor(){super(...arguments),this.pinInfo=[{name:`VCC`,y:92,x:36.178,number:1,signals:[bt()]},{name:`OUT`,y:92,x:45.9175,number:2,signals:[]},{name:`GND`,y:92,x:55.6415,number:3,signals:[yt()]}]}render(){return D`
      <svg
        width="24mm"
        height="24.448mm"
        version="1.1"
        viewBox="0 0 90.7 92.4"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g fill="#c6bf95">
          <path
            d="m54.2 91c0 0.383 0.151 0.749 0.422 1.02 0.27 0.27 0.636 0.422 1.02 0.422h1e-3c0.382 0 0.748-0.152 1.02-0.422s0.422-0.636 0.422-1.02v-26.1c0-0.234-0.189-0.423-0.423-0.423h-2.04c-0.234 0-0.423 0.189-0.423 0.423v26.1z"
          />
          <path
            d="m44.5 91c0 0.383 0.151 0.749 0.422 1.02 0.27 0.27 0.636 0.422 1.02 0.422h1e-3c0.382 0 0.748-0.152 1.02-0.422s0.422-0.636 0.422-1.02v-26.1c0-0.234-0.189-0.423-0.423-0.423h-2.04c-0.234 0-0.423 0.189-0.423 0.423v26.1z"
          />
          <path
            d="m34.7 91c0 0.383 0.152 0.749 0.422 1.02s0.637 0.422 1.02 0.422 0.749-0.152 1.02-0.422 0.422-0.636 0.422-1.02v-26.1c0-0.234-0.19-0.423-0.424-0.423h-2.03c-0.234 0-0.424 0.189-0.424 0.423v26.1z"
          />
        </g>
        <path
          d="m90.7 0h-90.7v74.3h90.7zm-5.38 32.1c2.09 0 3.78 1.7 3.78 3.78s-1.7 3.78-3.78 3.78c-2.09 0-3.78-1.7-3.78-3.78s1.7-3.78 3.78-3.78zm-77.1 0c2.09 0 3.78 1.7 3.78 3.78s-1.7 3.78-3.78 3.78c-2.09 0-3.78-1.7-3.78-3.78s1.7-3.78 3.78-3.78z"
          fill="#253674"
        />
        <rect x="14.3" y="1.28" width="65.5" height="65.5" fill="#dde5e3" />
        <rect x="17.1" y="4.14" width="59.8" height="59.8" fill="#d1dfe1" />
        <circle cx="46.7" cy="33.8" r="31" fill="#d3d5d6" />
        <circle cx="46.7" cy="33.8" r="28.2" fill="#d9e1e1" />
        <clipPath id="a">
          <circle cx="52.5" cy="39.2" r="28.2" />
        </clipPath>
        <g transform="translate(-5.81 -5.45)" clip-path="url(#a)" fill="#fbfcfb">
          <path
            d="m52.8 13.7c11.2 2.94 21.3 18.3 21.8 30.5 0 0 6.16-8.84-2.25-20.6-7.05-9.89-19.5-9.87-19.5-9.87z"
          />
          <path
            d="m52.2 64.8c-7.37 0.013-19.8-6.53-22.1-14 0 0-0.102 4.33 6.99 10.2 5.95 4.94 15.1 3.75 15.1 3.75z"
          />
          <g fill="none" stroke="#d2d8d8" stroke-width=".4px">
            <path d="m32.9 18-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m32.9 27.4-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m32.9 36.9-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m32.9 46.3-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m32.9 55.7-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m32.9 65.1-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m41.1 13.3-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m41.1 22.7-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m41.1 32.1-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m41.1 41.6-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m41.1 51-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m41.1 60.4-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />

            <path d="m49.3 18-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m49.3 27.4-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m49.3 36.9-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m49.3 46.3-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m49.3 55.7-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m49.3 65.1-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m57.4 13.3-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m57.4 22.7-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m57.4 32.1-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m57.4 41.6-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m57.4 51-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m57.4 60.4-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />

            <path d="m65.6 18-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m65.6 27.4-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m65.6 36.9-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m65.6 46.3-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m65.6 55.7-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m65.6 65.1-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m73.8 13.3-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m73.8 22.7-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m73.8 32.1-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m73.8 41.6-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m73.8 51-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m73.8 60.4-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />

            <path d="m81.9 18-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m81.9 27.4-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m81.9 36.9-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m81.9 46.3-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m81.9 55.7-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m81.9 65.1-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m90.1 13.3-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m90.1 22.7-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m90.1 32.1-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m90.1 41.6-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m90.1 51-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m90.1 60.4-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
          </g>
        </g>
        <text fill="#ffffff" font-family="sans-serif">
          <tspan x="33.293" y="73.864" font-size="9.88px">+</tspan>
          <tspan x="43.531" y="72.609" font-size="6.38px">D</tspan>
        </text>
        <path d="m57.9 70.8h-4.67v-0.81h4.67z" fill="#fff" />
      </svg>
    `}};Sa=xa([A(`wokwi-pir-motion-sensor`)],Sa);var Ca={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},wa=e=>(...t)=>({_$litDirective$:e,values:t}),Ta=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},Ea=`important`,eo=` !`+Ea,to=wa(class extends Ta{constructor(e){if(super(e),e.type!==Ca.ATTRIBUTE||e.name!==`style`||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{let r=e[n];return r==null?t:t+`${n=n.includes(`-`)?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,`-$&`).toLowerCase()}:${r};`},``)}update(e,[t]){let{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let e of this.ft)t[e]??(this.ft.delete(e),e.includes(`-`)?n.removeProperty(e):n[e]=null);for(let e in t){let r=t[e];if(r!=null){this.ft.add(e);let t=typeof r==`string`&&r.endsWith(eo);e.includes(`-`)||t?n.setProperty(e,t?r.slice(0,-11):r,t?Ea:``):n[e]=r}}return be}}),no=(e,t,n)=>Math.max(Math.min(n,t),e);function ro(e,t){let n=t.transformPoint({x:e.left,y:e.top}),r=t.transformPoint({x:e.right,y:e.top}),i=t.transformPoint({x:e.left,y:e.bottom}),a=t.transformPoint({x:e.right,y:e.bottom}),o=Math.min(n.x,r.x,i.x,a.x),s=Math.min(n.y,r.y,i.y,a.y),c=Math.max(n.x,r.x,i.x,a.x),l=Math.max(n.y,r.y,i.y,a.y);return new DOMRect(o,s,c-o,l-s)}function io(e,t,n){let{userAgent:r}=navigator;if(r.indexOf(`Epiphany`)>=0||r.indexOf(`Safari`)>=0){let r=e.getCTM(),i=t?.getCTM(),a=t?.getBoundingClientRect(),o=t?.ownerSVGElement?.getBoundingClientRect();if(!a||!o||!i||!r)return null;let s=o.x+o.width/2,c=o.y+o.height/2,l=s-(a.x+a.width/2),u=c-(a.y+a.height/2),d=Math.atan2(u,l)/Math.PI*180,f=new DOMMatrix().rotate(d),p=ro(n,f),m=p.width/a.width,h=p.height/a.height,g=i.inverse().multiply(r);return f.inverse().translate(p.left,p.top).multiply(g.inverse()).scale(m,h).translate(-a.left,-a.top)}return e.getScreenCTM()?.inverse()||null}var ao=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},oo={x:9.91,y:8.18},so=class extends k{constructor(){super(...arguments),this.min=0,this.max=1023,this.value=0,this.step=1,this.startDegree=-135,this.endDegree=135,this.pressed=!1,this.pageToKnobMatrix=null,this.pinInfo=[{name:`GND`,x:29,y:68.5,number:1,signals:[{type:`power`,signal:`GND`}]},{name:`SIG`,x:39,y:68.5,number:2,signals:[M(0)]},{name:`VCC`,x:49,y:68.5,number:3,signals:[{type:`power`,signal:`VCC`}]}]}static get styles(){return s`
      #rotating {
        transform-origin: 10px 8px;
        transform: rotate(var(--knob-angle, 0deg));
      }

      svg text {
        font-size: 1px;
        line-height: 1.25;
        letter-spacing: 0px;
        word-spacing: 0px;
        fill: #ffffff;
      }
      .hide-input {
        position: absolute;
        clip: rect(0 0 0 0);
        width: 1px;
        height: 1px;
        margin: -1px;
      }
      input:focus + svg #knob {
        stroke: #ccdae3;
        filter: url(#outline);
      }
    `}mapToMinMax(e,t,n){return e*(n-t)+t}percentFromMinMax(e,t,n){return(e-t)/(n-t)}renderSVG(){let e=no(0,1,this.percentFromMinMax(this.value,this.min,this.max)),t=(this.endDegree-this.startDegree)*e+this.startDegree;return D`<svg
      role="slider"
      width="20mm"
      height="20mm"
      version="1.1"
      viewBox="0 0 20 20"
      xmlns="http://www.w3.org/2000/svg"
      @click="${this.focusInput}"
      @mousedown=${this.down}
      @mousemove=${this.move}
      @mouseup=${this.up}
      @touchstart=${this.down}
      @touchmove=${this.move}
      @touchend=${this.up}
      style=${to({"--knob-angle":t+`deg`})}
    >
      <defs>
        <filter id="outline">
          <feDropShadow id="glow" dx="0" dy="0" stdDeviation="0.5" flood-color="cyan" />
        </filter>
      </defs>
      <rect
        x=".15"
        y=".15"
        width="19.5"
        height="19.5"
        ry="1.23"
        fill="#045881"
        stroke="#045881"
        stroke-width=".30"
      />
      <rect x="5.4" y=".70" width="9.1" height="1.9" fill="#ccdae3" stroke-width=".15" />
      <ellipse
        id="knob"
        cx=${oo.x}
        cy=${oo.y}
        rx="7.27"
        ry="7.43"
        fill="#e4e8eb"
        stroke-width=".15"
      />
      <rect x="6" y="17" width="8" height="2" fill-opacity="0" stroke="#fff" stroke-width=".30" />
      <g stroke-width=".15">
        <text x="6.21" y="16.6">GND</text>
        <text x="9.2" y="16.63">SIG</text>
        <text x="11.5" y="16.59">VCC</text>
      </g>
      <g fill="#fff" stroke-width=".15">
        <ellipse cx="1.68" cy="1.81" rx=".99" ry=".96" />
        <ellipse cx="1.48" cy="18.37" rx=".99" ry=".96" />
        <ellipse cx="17.97" cy="18.47" rx=".99" ry=".96" />
        <ellipse cx="18.07" cy="1.91" rx=".99" ry=".96" />
      </g>
      <g fill="#b3b1b0" stroke-width=".15">
        <ellipse cx="7.68" cy="18" rx=".61" ry=".63" />
        <ellipse cx="10.22" cy="18" rx=".61" ry=".63" />
        <ellipse cx="12.76" cy="18" rx=".61" ry=".63" />
      </g>
      <ellipse cx="9.95" cy="8.06" rx="6.60" ry="6.58" fill="#c3c2c3" stroke-width=".15" />
      <rect id="rotating" x="10" y="2" width=".42" height="3.1" stroke-width=".15" />
      <rect x="0" y="9.5" width="1" height="1" fill="none" id="firefox-workaround" />
    </svg>`}render(){return D`
      <input
        tabindex="0"
        type="range"
        class="hide-input"
        max="${this.max}"
        min="${this.min}"
        value="${this.value}"
        step="${this.step}"
        aria-valuemin="${this.min}"
        aria-valuenow="${this.value}"
        @input="${this.onValueChange}"
      />
      ${this.renderSVG()}
    `}focusInput(){(this.shadowRoot?.querySelector(`.hide-input`))?.focus()}onValueChange(e){let t=e.target;this.updateValue(parseFloat(t.value))}down(e){(e.button===0||window.navigator.maxTouchPoints)&&(this.pressed=!0,e.stopPropagation(),e.preventDefault(),this.updateKnobMatrix())}move(e){let{pressed:t}=this;t&&this.rotateHandler(e)}up(){this.pressed=!1}updateKnobMatrix(){let e=this.shadowRoot?.querySelector(`#knob`),t=this.shadowRoot?.querySelector(`#firefox-workaround`);this.pageToKnobMatrix=e&&t?io(e,t,new DOMRect(0,9.5,1,1)):null}rotateHandler(e){if(e.stopPropagation(),e.preventDefault(),!this.pageToKnobMatrix)return;let t=e.type===`touchmove`,n=t?e.touches[0].pageX:e.pageX,r=t?e.touches[0].pageY:e.pageY,i=new DOMPointReadOnly(n,r).matrixTransform(this.pageToKnobMatrix),a=oo.x-i.x,o=oo.y-i.y,s=Math.round(Math.atan2(o,a)*180/Math.PI);s<0&&(s+=360),s-=90,a>0&&o<=0&&s>0&&(s-=360),s=no(this.startDegree,this.endDegree,s);let c=this.percentFromMinMax(s,this.startDegree,this.endDegree),l=this.mapToMinMax(c,this.min,this.max);this.updateValue(l)}updateValue(e){let t=no(this.min,this.max,e),n=Math.round(t/this.step)*this.step;this.value=Math.round(n*100)/100,this.dispatchEvent(new InputEvent(`input`,{detail:this.value}))}};ao([j({type:Number})],so.prototype,`min`,void 0),ao([j({type:Number})],so.prototype,`max`,void 0),ao([j()],so.prototype,`value`,void 0),ao([j()],so.prototype,`step`,void 0),ao([j()],so.prototype,`startDegree`,void 0),ao([j()],so.prototype,`endDegree`,void 0),so=ao([A(`wokwi-potentiometer`)],so);var co=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},lo,uo=class extends k{static{lo=this}static{this.pushbuttonCounter=0}constructor(){super(),this.color=`red`,this.pressed=!1,this.label=``,this.xray=!1,this.pinInfo=[{name:`1.l`,x:0,y:2.2,signals:[]},{name:`2.l`,x:0,y:21,signals:[]},{name:`1.r`,x:28,y:2.2,signals:[]},{name:`2.r`,x:28,y:21,signals:[]}],this.uniqueId=`pushbutton`+lo.pushbuttonCounter++}static get styles(){return s`
      :host {
        display: inline-flex;
        flex-direction: column;
      }

      button {
        border: none;
        background: none;
        padding: 0;
        margin: 0;
        text-decoration: none;
        -webkit-appearance: none;
        -moz-appearance: none;
      }

      .button-active-circle {
        opacity: 0;
      }

      button:active .button-active-circle {
        opacity: 1;
      }

      .clickable-element {
        cursor: pointer;
      }

      .label {
        width: 0;
        min-width: 100%;
        font-size: 12px;
        text-align: center;
        color: gray;
        position: relative;
        line-height: 1;
        top: -2px;
      }
    `}renderSVG(){let{color:e,uniqueId:t,xray:n}=this;return D`<svg
      width="7.4129977mm"
      height="6mm"
      version="1.1"
      viewBox="-3 0 7.4954476 6"
      id="svg17"
      xmlns="http://www.w3.org/2000/svg"
      xmlns:svg="http://www.w3.org/2000/svg"
    >
      <defs id="defs8">
        <linearGradient id="grad-up-${t}" x1="0" x2="1" y1="0" y2="1">
          <stop stop-color="#ffffff" offset="0" id="stop1" />
          <stop stop-color="${e}" offset="0.3" id="stop2" />
          <stop stop-color="${e}" offset="0.5" id="stop3" />
          <stop offset="1" id="stop4" />
        </linearGradient>
        <linearGradient
          id="grad-down-${t}"
          x1="9.8219995"
          x2="2.178"
          y1="9.8219995"
          y2="2.178"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#ffffff" offset="0" id="stop5" />
          <stop stop-color="${e}" offset="0.3" id="stop6" />
          <stop stop-color="${e}" offset="0.5" id="stop7" />
          <stop offset="1" id="stop8" />
        </linearGradient>
      </defs>
      <rect
        x="-2.2698734"
        y="-0.033367086"
        width="6.0667338"
        height="6.0667338"
        rx="0.22244692"
        ry="0.22244692"
        fill="#464646"
        id="rect8"
        style="stroke-width:0.505561"
      />
      <rect
        x="-1.8907025"
        y="0.3458038"
        width="5.3083925"
        height="5.3083925"
        rx="0.1066734"
        ry="0.1066734"
        fill="#eaeaea"
        id="rect9"
        style="stroke-width:0.505561"
      />
      <g
        class="clickable-element"
        id="g17"
        transform="matrix(0.50556117,0,0,0.50556117,-2.2698734,-0.03336708)"
      >
        <circle cx="6" cy="6" r="3.822" fill="${this.pressed?`url(#grad-down-${t})`:`url(#grad-up-${t})`}" id="circle15" />
        <circle
          class="button-active-circle"
          cx="6"
          cy="6"
          r="3.822"
          fill="url(#grad-down-${t})"
          id="circle16"
          style="fill:url(#grad-down-$%7BuniqueId%7D)"
        />
        <circle
          cx="6"
          cy="6"
          r="2.9000001"
          fill="${e}"
          stroke="#2f2f2f"
          stroke-opacity="0.47"
          stroke-width="0.08"
          id="circle17"
        />
        <rect
          style="fill:#b3b3b3;stroke-width:1.72987;paint-order:stroke markers fill"
          id="rect18"
          width="1.455145"
          height="0.85429525"
          x="-1.4441905"
          y="0.59993488"
          rx="0.014974313"
        />
        ${n?O`
             <rect
       style="opacity:0.3;fill:#b3b3b3;stroke-width:3.86235;paint-order:stroke markers fill"
       id="rect18-7"
       width="12.124171"
       height="0.51113945"
       x="-0.047361366"
       y="0.90351838"
       rx="0.12476496" />
    <rect
       style="opacity:0.3;fill:#b3b3b3;stroke-width:3.86235;paint-order:stroke markers fill"
       id="rect18-7-4"
                width="12.124171"
                height="0.51113945"
                x="-0.098103404"
                y="10.614529"
                rx="0.12476496"
              />
            `:``}
        <rect
          style="fill:#b3b3b3;stroke-width:1.69238;paint-order:stroke markers fill"
          id="rect18-5"
          width="1.3927531"
          height="0.85429525"
          x="-1.3971666"
          y="10.694777"
          rx="0.014332262"
        />
        <rect
          style="fill:#b3b3b3;stroke-width:1.69238;paint-order:stroke markers fill"
          id="rect18-0"
          width="1.3927531"
          height="0.85429525"
          x="11.989052"
          y="0.59516686"
          rx="0.014332262"
        />
        <rect
          style="fill:#b3b3b3;stroke-width:1.69238;paint-order:stroke markers fill"
          id="rect18-0-4"
          width="1.3927531"
          height="0.85429525"
          x="11.985411"
          y="10.744086"
          rx="0.014332262"
        />
      </g>
    </svg>`}render(){let{color:e,label:t}=this;return D`
      <button
        aria-label="${t} ${e} pushbutton 6mm"
        @mousedown=${this.down}
        @mouseup=${this.up}
        @touchstart=${this.down}
        @touchend=${this.up}
        @pointerleave=${this.up}
        @keydown=${e=>xt.includes(e.key)&&this.down()}
        @keyup=${e=>xt.includes(e.key)&&this.up(e)}
      >
        ${this.renderSVG()}
      </button>
      <span class="label">${this.label}</span>
    `}down(){this.pressed||(this.pressed=!0,this.dispatchEvent(new Event(`button-press`)))}up(e){this.pressed&&!St(e)&&(this.pressed=!1,this.dispatchEvent(new Event(`button-release`)))}};co([j()],uo.prototype,`color`,void 0),co([j()],uo.prototype,`pressed`,void 0),co([j()],uo.prototype,`label`,void 0),co([j({type:Boolean,attribute:`xray`})],uo.prototype,`xray`,void 0),uo=lo=co([A(`wokwi-pushbutton-6mm`)],uo);var fo=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},po,mo=class extends k{static{po=this}static{this.pushbuttonCounter=0}constructor(){super(),this.color=`red`,this.pressed=!1,this.label=``,this.xray=!1,this.sticky=!1,this.pinInfo=[{name:`1.l`,x:0,y:13,signals:[]},{name:`2.l`,x:0,y:32,signals:[]},{name:`1.r`,x:67,y:13,signals:[]},{name:`2.r`,x:67,y:32,signals:[]}],this.uniqueId=`pushbutton`+po.pushbuttonCounter++}static get styles(){return s`
      :host {
        display: inline-flex;
        flex-direction: column;
      }

      button {
        border: none;
        background: none;
        padding: 0;
        margin: 0;
        text-decoration: none;
        -webkit-appearance: none;
        -moz-appearance: none;
      }

      .button-active-circle {
        opacity: 0;
      }

      button:active .button-active-circle {
        opacity: 1;
      }

      .clickable-element {
        cursor: pointer;
      }

      .label {
        width: 0;
        min-width: 100%;
        font-size: 12px;
        text-align: center;
        color: gray;
        position: relative;
        line-height: 1;
        top: -2px;
      }
    `}renderSVG(){let{color:e,uniqueId:t,xray:n}=this,r=this.pressed?`url(#grad-down-${t})`:`url(#grad-up-${t})`;return D`<svg
      width="17.802mm"
      height="12mm"
      version="1.1"
      viewBox="-3 0 18 12"
      xmlns="http://www.w3.org/2000/svg"
      xmlns:xlink="http://www.w3.org/1999/xlink"
    >
      <defs>
        <linearGradient id="grad-up-${t}" x1="0" x2="1" y1="0" y2="1">
          <stop stop-color="#ffffff" offset="0" />
          <stop stop-color="${e}" offset="0.3" />
          <stop stop-color="${e}" offset="0.5" />
          <stop offset="1" />
        </linearGradient>
        <linearGradient id="grad-down-${t}" x1="1" x2="0" y1="1" y2="0">
          <stop stop-color="#ffffff" offset="0" />
          <stop stop-color="${e}" offset="0.3" />
          <stop stop-color="${e}" offset="0.5" />
          <stop offset="1" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="12" height="12" rx=".44" ry=".44" fill="#464646" />
      <rect x=".75" y=".75" width="10.5" height="10.5" rx=".211" ry=".211" fill="#eaeaea" />
      ${n?O`
      <rect
        style="opacity:0.3;fill:#999999;stroke-width:0.563001;paint-order:stroke markers fill"
        id="rect17"
        width="12.087865"
        height="1.0371729"
        x="-0.00075517414"
        y="2.9106798"
      />
      <rect
        style="opacity:0.3;fill:#999999;stroke-width:0.534365;paint-order:stroke markers fill"
        id="rect17-3"
        width="12.087865"
        height="0.93434691"
        x="-0.071111664"
        y="8.0458994"
      />
    `:``}
      <g fill="#1b1b1">
        <circle cx="1.767" cy="1.7916" r=".37" />
        <circle cx="10.161" cy="1.7916" r=".37" />
        <circle cx="10.161" cy="10.197" r=".37" />
        <circle cx="1.767" cy="10.197" r=".37" />
      </g>
      <g fill="#999" stroke-width="1.0154">
        <path
          d="m12.365 2.426c0.06012 0 0.10849 0.0469 0.1085 0.10522v0.38698h2.2173c0.12023 0 0.217 0.0938 0.217 0.21045v0.50721c0 0.1166-0.09677 0.21045-0.217 0.21045h-2.2173v0.40101c0 0.0583-0.0484 0.10528-0.1085 0.10528h-0.36835v-1.9266z"
        />
        <path
          d="m12.365 7.5c0.06012 0 0.10849 0.0469 0.1085 0.10522v0.38698h2.2173c0.12023 0 0.217 0.0938 0.217 0.21045v0.50721c0 0.1166-0.09677 0.21045-0.217 0.21045h-2.2173v0.40101c0 0.0583-0.0484 0.10528-0.1085 0.10528h-0.36835v-1.9266z"
        />
        <path
          d="m-0.35085 4.3526c-0.06012 0-0.10849-0.0469-0.1085-0.10522v-0.38698h-2.2173c-0.12023 0-0.217-0.0938-0.217-0.21045v-0.50721c0-0.1166 0.09677-0.21045 0.217-0.21045h2.2173v-0.40101c0-0.0583 0.0484-0.10528 0.1085-0.10528h0.36835v1.9266z"
        />
        <path
          d="m-0.35085 9.4266c-0.06012 0-0.10849-0.0469-0.1085-0.10522v-0.38698h-2.2173c-0.12023 0-0.217-0.0938-0.217-0.21045v-0.50721c0-0.1166 0.09677-0.21045 0.217-0.21045h2.2173v-0.40101c0-0.0583 0.0484-0.10528 0.1085-0.10528h0.36835v1.9266z"
        />
      </g>
      <g class="clickable-element">
        <circle cx="6" cy="6" r="3.822" fill="${r}" />
        <circle
          class="button-active-circle"
          cx="6"
          cy="6"
          r="3.822"
          fill="url(#grad-down-${t})"
        />
        <circle
          cx="6"
          cy="6"
          r="2.9"
          fill="${e}"
          stroke="#2f2f2f"
          stroke-opacity=".47"
          stroke-width=".08"
        />
      </g>
    </svg>`}render(){let{color:e,label:t}=this;return D`
      <button
        aria-label="${t} ${e} pushbutton"
        @mousedown=${this.down}
        @mouseup=${this.up}
        @touchstart=${this.down}
        @touchend=${this.up}
        @pointerleave=${this.leave}
        @keydown=${e=>xt.includes(e.key)&&this.down()}
        @keyup=${e=>xt.includes(e.key)&&this.up(e)}
      >
        ${this.renderSVG()}
      </button>
      <span class="label">${this.label}</span>
    `}down(){this.pressed||(this.pressed=!0,this.dispatchEvent(new Event(`button-press`)))}up(e){this.pressed&&(St(e)?this.sticky=!0:(this.sticky=!1,this.pressed=!1,this.dispatchEvent(new Event(`button-release`))))}leave(e){this.sticky||this.up(e)}};fo([j()],mo.prototype,`color`,void 0),fo([j()],mo.prototype,`pressed`,void 0),fo([j()],mo.prototype,`label`,void 0),fo([j({type:Boolean,attribute:`xray`})],mo.prototype,`xray`,void 0),mo=po=fo([A(`wokwi-pushbutton`)],mo);var ho=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},go={[-2]:`#C3C7C0`,[-1]:`#F1D863`,0:`#000000`,1:`#8F4814`,2:`#FB0000`,3:`#FC9700`,4:`#FCF800`,5:`#00B800`,6:`#0000FF`,7:`#A803D6`,8:`#808080`,9:`#FCFCFC`},_o=class extends k{constructor(){super(...arguments),this.value=`1000`,this.pinInfo=[{name:`1`,x:0,y:5.65,signals:[]},{name:`2`,x:58.8,y:5.65,signals:[]}]}static get styles(){return s`
      :host {
        display: flex;
      }
    `}breakValue(e){let t=e>=1e10?9:e>=1e9?8:e>=1e8?7:e>=1e7?6:e>=1e6?5:e>=1e5?4:e>=1e4?3:e>=1e3?2:e>=100?1:e>=10?0:e>=1?-1:-2,n=Math.round(e/10**t);return e===0?[0,0]:[Math.round(n%100),t]}render(){let{value:e}=this,t=parseFloat(e),[n,r]=this.breakValue(t);return D`
      <svg
        width="15.645mm"
        height="3mm"
        version="1.1"
        viewBox="0 0 15.645 3"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <linearGradient
            id="a"
            x2="0"
            y1="22.332"
            y2="38.348"
            gradientTransform="matrix(.14479 0 0 .14479 -23.155 -4.0573)"
            gradientUnits="userSpaceOnUse"
            spreadMethod="reflect"
          >
            <stop stop-color="#323232" offset="0" />
            <stop stop-color="#fff" stop-opacity=".42268" offset="1" />
          </linearGradient>
        </defs>
        <rect y="1.1759" width="15.558" height=".63826" fill="#aaa" />
        <g stroke-width=".14479" fill="#d5b597">
          <path
            id="body"
            d="m4.6918 0c-1.0586 0-1.9185 0.67468-1.9185 1.5022 0 0.82756 0.85995 1.4978 1.9185 1.4978 0.4241 0 0.81356-0.11167 1.1312-0.29411h4.0949c0.31802 0.18313 0.71075 0.29411 1.1357 0.29411 1.0586 0 1.9185-0.67015 1.9185-1.4978 0-0.8276-0.85995-1.5022-1.9185-1.5022-0.42499 0-0.81773 0.11098-1.1357 0.29411h-4.0949c-0.31765-0.18244-0.7071-0.29411-1.1312-0.29411z"
          />
          <use xlink:href="#body" fill="url(#a)" opacity=".44886" />
          <rect x="4" y="0" width="1" height="3" fill="${go[Math.floor(n/10)]}" clip-path="url(#g)" />

          <path d="m6 0.29411v2.4117h0.96v-2.4117z" fill="${go[n%10]}" />
          <path d="m7.8 0.29411v2.4117h0.96v-2.4117z" fill="${go[r]}" />

          <rect x="10.69" y="0" width="1" height="3" fill="#F1D863" clip-path="url(#g)" />
          <clippath id="g">
            <use xlink:href="#body" />
          </clippath>
        </g>
      </svg>
    `}};ho([j()],_o.prototype,`value`,void 0),_o=ho([A(`wokwi-resistor`)],_o);var vo=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},yo=class extends k{constructor(){super(...arguments),this.ledRed=0,this.ledGreen=0,this.ledBlue=0,this.pinInfo=[{name:`R`,x:8.5,y:44,signals:[]},{name:`COM`,x:18,y:54,signals:[]},{name:`G`,x:26.4,y:44,signals:[]},{name:`B`,x:35.7,y:44,signals:[]}]}render(){let{ledRed:e,ledGreen:t,ledBlue:n}=this,r=Math.max(e,t,n),i=r?.2+r*.6:0;return D`
      <svg
        width="42.129"
        height="72.582"
        version="1.2"
        viewBox="-17 -10 37.3425 57.5115"
        xmlns="http://www.w3.org/2000/svg"
      >
        <!-- LED Legs -->
        <g fill="none" stroke="#9D9999" stroke-linecap="round" stroke-width="1.5px">
          <path d="m4.1 15.334 3.0611 9.971" />
          <path d="m8 14.4 5.9987 4.0518 1.1777 6.5679" stroke-linejoin="round" />
          <path d="m-4.3 14.184-5.0755 5.6592-0.10206 6.1694" stroke-linejoin="round" />
          <path d="m-1.1 15.607-0.33725 18.4" />
        </g>

        <!-- LED Body -->
        <path
          d="m8.3435 5.65v-5.9126c0-3.9132-3.168-7.0884-7.0855-7.0884-3.9125 0-7.0877 3.1694-7.0877 7.0884v13.649c1.4738 1.651 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8594v-1.5235c-7.4e-4 -1.1426-0.47444-2.2039-1.283-3.1061z"
          opacity=".3"
        />
        <path
          d="m8.3435 5.65v-5.9126c0-3.9132-3.168-7.0884-7.0855-7.0884-3.9125 0-7.0877 3.1694-7.0877 7.0884v13.649c1.4738 1.651 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8594v-1.5235c-7.4e-4 -1.1426-0.47444-2.2039-1.283-3.1061z"
          fill="#e6e6e6"
          opacity=".5"
        />
        <path
          d="m8.3435 5.65v3.1054c0 2.7389-3.1658 4.9651-7.0855 4.9651-3.9125 2e-5 -7.0877-2.219-7.0877-4.9651v4.6296c1.4738 1.6517 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8586l-4e-5 -1.5235c-7e-4 -1.1419-0.4744-2.2032-1.283-3.1054z"
          fill="#d1d1d1"
          opacity=".9"
        />
        <g transform="translate(-5.8295 -7.351)">
          <path
            d="m14.173 13.001v3.1054c0 2.7389-3.1658 4.9651-7.0855 4.9651-3.9125 2e-5 -7.0877-2.219-7.0877-4.9651v4.6296c1.4738 1.6517 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8586l-4e-5 -1.5235c-7e-4 -1.1419-0.4744-2.2032-1.283-3.1054z"
            opacity=".7"
          />
          <path
            d="m14.173 13.001v3.1054c0 2.7389-3.1658 4.9651-7.0855 4.9651-3.9125 2e-5 -7.0877-2.219-7.0877-4.9651v3.1054c1.4738 1.6502 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8586-7.4e-4 -1.1412-0.47444-2.2025-1.283-3.1047z"
            opacity=".25"
          />
          <ellipse cx="7.0877" cy="16.106" rx="7.087" ry="4.9608" opacity=".25" />
        </g>
        <polygon
          transform="translate(-5.8295 -7.351)"
          points="3.1961 13.095 6.0156 13.095 10.012 8.8049 3.407 8.8049 2.2032 9.648 2.2032 16.107 3.1961 16.107"
          fill="#666"
        />
        <polygon
          transform="translate(-5.8295 -7.351)"
          points="11.06 13.095 11.06 16.107 11.974 16.107 11.974 8.5241 10.778 8.5241 11.215 9.0338 7.4117 13.095"
          fill="#666"
        />
        <path
          d="m8.3435 5.65v-5.9126c0-3.9132-3.168-7.0884-7.0855-7.0884-3.9125 0-7.0877 3.1694-7.0877 7.0884v13.649c1.4738 1.651 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8594v-1.5235c-7.4e-4 -1.1426-0.47444-2.2039-1.283-3.1061z"
          fill="white"
          opacity=".65"
        />
        <g transform="translate(-5.8295 -7.351)" fill="#fff">
          <path
            d="m10.388 3.7541 1.4364-0.2736c-0.84168-1.1318-2.0822-1.9577-3.5417-2.2385l0.25416 1.0807c0.76388 0.27072 1.4068 0.78048 1.8511 1.4314z"
            opacity=".5"
          />
          <path
            d="m0.76824 19.926v1.5199c0.64872 0.5292 1.4335 0.97632 2.3076 1.3169v-1.525c-0.8784-0.33624-1.6567-0.78194-2.3076-1.3118z"
            opacity=".5"
          />
          <path
            d="m11.073 20.21c-0.2556 0.1224-0.52992 0.22968-0.80568 0.32976-0.05832 0.01944-0.11736 0.04032-0.17784 0.05832-0.56376 0.17928-1.1614 0.31896-1.795 0.39456-0.07488 0.0094-0.1512 0.01872-0.22464 0.01944-0.3204 0.03024-0.64368 0.05832-0.97056 0.05832-0.14832 0-0.30744-0.01512-0.4716-0.02376-1.2002-0.05688-2.3306-0.31464-3.2976-0.73944l-2e-5 -8.3895v-4.8254c0-1.471 0.84816-2.7295 2.0736-3.3494l-0.02232-0.05328-1.2478-1.512c-1.6697 1.003-2.79 2.8224-2.79 4.9118v11.905c-0.04968-0.04968-0.30816-0.30888-0.48024-0.52992l-0.30744 0.6876c1.4011 1.4818 3.8088 2.4617 6.5426 2.4617 1.6798 0 3.2371-0.37368 4.5115-1.0022l-0.52704-0.40896-0.01006 0.0072z"
            opacity=".5"
          />
        </g>

        <filter id="ledFilter" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id="ledFilterRed" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="${e*3}" />
        </filter>
        <filter id="ledFilterGreen" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="${t*3}" />
        </filter>
        <filter id="ledFilterBlue" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="${n*3}" />
        </filter>

        <circle
          cx="1.7"
          cy="3"
          r="${e*5+2}"
          fill="rgb(255, 0, 0)"
          opacity="${Math.min(e*20,.3)}"
          filter="url(#ledFilterRed)"
        />
        <circle
          cx="2.7"
          cy="5"
          r="${t*5+2}"
          fill="rgb(0, 255, 0)"
          opacity="${Math.min(t*20,.3)}"
          filter="url(#ledFilterGreen)"
        />
        <circle
          cx="0.7"
          cy="5"
          r="${n*5+2}"
          fill="rgb(1,85,253)"
          opacity="${Math.min(n*20,.3)}"
          filter="url(#ledFilterBlue)"
        />

        <circle
          cx="1.7"
          cy="4"
          r="10"
          fill="rgb(${e*255}, ${t*255+n*90}, ${n*255})"
          filter="url(#ledFilter)"
          opacity="${i}"
        />

        <!-- Grey hollow around the LED -->
        <circle
          cx="1.7"
          cy="4"
          r="13"
          stroke="#666"
          stroke-width="1"
          fill="none"
          filter="url(#ledFilter)"
          opacity="${i}"
        />
      </svg>
    `}};vo([j()],yo.prototype,`ledRed`,void 0),vo([j()],yo.prototype,`ledGreen`,void 0),vo([j()],yo.prototype,`ledBlue`,void 0),yo=vo([A(`wokwi-rgb-led`)],yo);var bo=wa(class extends Ta{constructor(e){if(super(e),e.type!==Ca.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return be}}),xo=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},So=class extends k{constructor(){super(...arguments),this.pinInfo=[{name:`GND`,x:122,y:286,signals:[yt()]},{name:`DIAL`,x:131.6,y:286,signals:[]},{name:`PULSE`,x:141.2,y:286,signals:[]}],this.digit=``,this.stylesMapping={},this.classes={"rotate-path":!0},this.degrees=[320,56,87,115,143,173,204,232,260,290]}static get styles(){return s`
      .text {
        cursor: grab;
        user-select: none;
      }
      input:focus + svg #container {
        stroke: #4e50d7;
        stroke-width: 3;
      }
      .hide-input {
        position: absolute;
        clip: rect(0 0 0 0);
        width: 1px;
        height: 1px;
        margin: -1px;
      }
      .rotate-path {
        transform-origin: 133px 133px;
        transition: transform 1000ms ease-in;
      }
      .dialer-anim {
        transform: rotate(var(--angle));
      }
    `}removeDialerAnim(){this.classes={...this.classes,"dialer-anim":!1},this.stylesMapping={"--angle":0},this.requestUpdate()}dial(e){this.digit=e,this.addDialerAnim(e)}onValueChange(e){let t=e.target;this.digit=parseInt(t.value),this.dial(this.digit),t.value=``}addDialerAnim(e){requestAnimationFrame(()=>{this.dispatchEvent(new CustomEvent(`dial-start`,{detail:{digit:this.digit}})),this.classes={...this.classes,"dialer-anim":!0};let t=this.degrees[e];this.stylesMapping={"--angle":t+`deg`},this.requestUpdate()})}focusInput(){(this.shadowRoot?.querySelector(`.hide-input`))?.focus()}renderSVG(){return D`<svg
      width="266"
      height="286"
      @click="${this.focusInput}"
      xmlns="http://www.w3.org/2000/svg"
    >
      <!-- Pins -->
      <g fill="#9f9f9f" stroke-width=".987">
        <path
          d="m123.4 266c0-0.377-0.149-0.739-0.416-1.01-0.268-0.267-0.629-0.417-1.01-0.417-0.377 0-0.739 0.15-1.01 0.417s-0.417 0.629-0.417 1.01v25.8c0 0.231 0.188 0.419 0.418 0.419h2.01c0.231 0 0.418-0.188 0.418-0.419v-25.8z"
        />
        <path
          d="m133 266c0-0.377-0.149-0.739-0.416-1.01-0.268-0.267-0.629-0.417-1.01-0.417-0.377 0-0.739 0.15-1.01 0.417s-0.417 0.629-0.417 1.01v25.8c0 0.231 0.188 0.419 0.418 0.419h2.01c0.231 0 0.418-0.188 0.418-0.419v-25.8z"
        />
        <path
          d="m142.6 266c0-0.377-0.15-0.739-0.417-1.01s-0.629-0.417-1.01-0.417c-0.377 0-0.739 0.15-1.01 0.417s-0.417 0.629-0.417 1.01v25.8c0 0.231 0.188 0.419 0.419 0.419h2.01c0.231 0 0.419-0.188 0.419-0.419v-25.8z"
        />
      </g>
      <g transform="translate(1 1)">
        <circle stroke="#979797" stroke-width="3" fill="#1F1F1F" cx="133" cy="133" r="131" />
        <circle stroke="#fff" stroke-width="2" fill="#D8D8D8" cx="133" cy="133" r="72" />
        <path
          class=${bo(this.classes)}
          @transitionstart="${()=>{this.classes[`dialer-anim`]||this.dispatchEvent(new CustomEvent(`dial`,{detail:{digit:this.digit}}))}}"
          @transitionend="${()=>{this.classes[`dialer-anim`]||this.dispatchEvent(new CustomEvent(`dial-end`,{detail:{digit:this.digit}})),this.removeDialerAnim()}}"
          d="M133.5,210 C146.478692,210 157,220.521308 157,233.5 C157,246.478692 146.478692,257 133.5,257 C120.521308,257 110,246.478692 110,233.5 C110,220.521308 120.521308,210 133.5,210 Z M83.5,197 C96.4786916,197 107,207.521308 107,220.5 C107,233.478692 96.4786916,244 83.5,244 C70.5213084,244 60,233.478692 60,220.5 C60,207.521308 70.5213084,197 83.5,197 Z M45.5,163 C58.4786916,163 69,173.521308 69,186.5 C69,199.478692 58.4786916,210 45.5,210 C32.5213084,210 22,199.478692 22,186.5 C22,173.521308 32.5213084,163 45.5,163 Z M32.5,114 C45.4786916,114 56,124.521308 56,137.5 C56,150.478692 45.4786916,161 32.5,161 C19.5213084,161 9,150.478692 9,137.5 C9,124.521308 19.5213084,114 32.5,114 Z M234.5,93 C247.478692,93 258,103.521308 258,116.5 C258,129.478692 247.478692,140 234.5,140 C221.521308,140 211,129.478692 211,116.5 C211,103.521308 221.521308,93 234.5,93 Z M41.5,64 C54.4786916,64 65,74.5213084 65,87.5 C65,100.478692 54.4786916,111 41.5,111 C28.5213084,111 18,100.478692 18,87.5 C18,74.5213084 28.5213084,64 41.5,64 Z M214.5,46 C227.478692,46 238,56.5213084 238,69.5 C238,82.4786916 227.478692,93 214.5,93 C201.521308,93 191,82.4786916 191,69.5 C191,56.5213084 201.521308,46 214.5,46 Z M76.5,26 C89.4786916,26 100,36.5213084 100,49.5 C100,62.4786916 89.4786916,73 76.5,73 C63.5213084,73 53,62.4786916 53,49.5 C53,36.5213084 63.5213084,26 76.5,26 Z M173.5,15 C186.478692,15 197,25.5213084 197,38.5 C197,51.4786916 186.478692,62 173.5,62 C160.521308,62 150,51.4786916 150,38.5 C150,25.5213084 160.521308,15 173.5,15 Z M123.5,7 C136.478692,7 147,17.5213084 147,30.5 C147,43.4786916 136.478692,54 123.5,54 C110.521308,54 100,43.4786916 100,30.5 C100,17.5213084 110.521308,7 123.5,7 Z"
          id="slots"
          stroke="#fff"
          fill-opacity="0.5"
          fill="#D8D8D8"
          style=${to(this.stylesMapping)}
        ></path>
      </g>
      <circle id="container" fill-opacity=".5" fill="#070707" cx="132.5" cy="132.5" r="132.5" />
      <g class="text" font-family="Marker Felt, monospace" font-size="21" fill="#FFF">
        <text @mouseup=${()=>this.dial(0)} x="129" y="243">0</text>
        <text @mouseup=${()=>this.dial(9)} x="78" y="230">9</text>
        <text @mouseup=${()=>this.dial(8)} x="40" y="194">8</text>
        <text @mouseup=${()=>this.dial(7)} x="28" y="145">7</text>
        <text @mouseup=${()=>this.dial(6)} x="35" y="97">6</text>
        <text @mouseup=${()=>this.dial(5)} x="72" y="58">5</text>
        <text @mouseup=${()=>this.dial(4)} x="117" y="41">4</text>
        <text @mouseup=${()=>this.dial(3)} x="168" y="47">3</text>
        <text @mouseup=${()=>this.dial(2)} x="210" y="79">2</text>
        <text @mouseup=${()=>this.dial(1)} x="230" y="126">1</text>
      </g>
      <path
        d="M182.738529,211.096297 L177.320119,238.659185 L174.670528,252.137377 L188.487742,252.137377 L182.738529,211.096297 Z"
        stroke="#979797"
        fill="#D8D8D8"
        transform="translate(181.562666, 230.360231) rotate(-22.000000) translate(-181.562666, -230.360231)"
      ></path>
    </svg>`}render(){return D`
      <input
        tabindex="0"
        type="number"
        class="hide-input"
        value="${this.digit}"
        @input="${this.onValueChange}"
      />
      ${this.renderSVG()}
    `}};So=xo([A(`wokwi-rotary-dialer`)],So);var Co=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},wo=class extends k{constructor(){super(...arguments),this.angle=0,this.horn=`single`,this.hornColor=`#ccc`,this.pinInfo=[{name:`GND`,x:0,y:50,signals:[{type:`power`,signal:`GND`}]},{name:`V+`,x:0,y:59.5,signals:[{type:`power`,signal:`VCC`}]},{name:`PWM`,x:0,y:69,signals:[{type:`pwm`}]}]}hornPath(){switch(this.horn){case`cross`:return`m119.54 50.354h-18.653v-18.653a8.4427 8.4427 0 0 0-8.4427-8.4427h-1.9537a8.4427 8.4427 0 0 0-8.4427 8.4427v18.653h-18.653a8.4427 8.4427 0 0 0-8.4427 8.4427v1.9537a8.4427 8.4427 0 0 0 8.4427 8.4427h18.653v18.653a8.4427 8.4427 0 0 0 8.4427 8.4427h1.9537a8.4427 8.4427 0 0 0 8.4427-8.4427v-18.653h18.653a8.4427 8.4427 0 0 0 8.4426-8.4427v-1.9537a8.4427 8.4427 0 0 0-8.4426-8.4427zm-57.447 12.136a2.7165 2.7165 0 1 1 2.7119-2.7165 2.7165 2.7165 0 0 1-2.7165 2.7165zm8.7543 0a2.7165 2.7165 0 1 1 2.7119-2.7165 2.7165 2.7165 0 0 1-2.7165 2.7165zm20.621-34.813a2.7165 2.7165 0 1 1-2.7165 2.7165 2.7165 2.7165 0 0 1 2.7165-2.7165zm0 8.7543a2.7165 2.7165 0 1 1-2.7165 2.7165 2.7165 2.7165 0 0 1 2.7165-2.7165zm0 55.438a2.7165 2.7165 0 1 1 2.7165-2.7165 2.7165 2.7165 0 0 1-2.7165 2.7165zm0-8.7543a2.7165 2.7165 0 1 1 2.7165-2.7165 2.7165 2.7165 0 0 1-2.7165 2.7165zm5.9215-17.42a8.3729 8.3729 0 1 1 0-11.843 8.3729 8.3729 0 0 1 0 11.843zm14.704-3.205a2.7165 2.7165 0 1 1 2.7165-2.7165 2.7165 2.7165 0 0 1-2.7165 2.7165zm8.7543 0a2.7165 2.7165 0 1 1 2.7165-2.7165 2.7165 2.7165 0 0 1-2.7165 2.7165z`;case`double`:return`m101.63 57.808c-0.0768-0.48377-0.16978-0.8838-0.23258-1.1629l-4.112-51.454c0-2.8654-2.6026-5.1912-5.8145-5.1912s-5.8145 2.3258-5.8145 5.1912l-4.1004 51.447c-0.07443 0.28607-0.16746 0.69774-0.24421 1.1629a12.473 12.473 0 0 0 0 3.9306c0.07675 0.48377 0.16978 0.8838 0.24421 1.1629l4.1004 51.461c0 2.8654 2.6026 5.1912 5.8145 5.1912s5.8145-2.3258 5.8145-5.1912l4.1004-51.447c0.0744-0.28607 0.16746-0.69774 0.23258-1.1629a12.473 12.473 0 0 0 0.0116-3.9376zm-4.2376 7.8868a8.3426 8.3426 0 0 1-3.5375 2.1072c-0.25816 0.07443-0.52098 0.13955-0.7838 0.19072a8.7217 8.7217 0 0 1-1.1978 0.1442c-0.26747 0.01163-0.53726 0.01163-0.80473 0a8.7217 8.7217 0 0 1-1.1978-0.1442c-0.26282-0.05117-0.52563-0.11629-0.78379-0.19072a8.3729 8.3729 0 0 1 0-16.048c0.25816-0.07675 0.52098-0.13955 0.78379-0.19072a8.7217 8.7217 0 0 1 1.1978-0.1442c0.26747-0.01163 0.53726-0.01163 0.80473 0a8.7217 8.7217 0 0 1 1.1978 0.1442c0.26282 0.05117 0.52563 0.11396 0.7838 0.19072a8.3729 8.3729 0 0 1 3.5375 13.955zm-5.9215-54.996a2.791 2.791 0 1 1-2.791 2.791 2.791 2.791 0 0 1 2.791-2.791zm0 8.6055a2.791 2.791 0 1 1-2.791 2.791 2.791 2.791 0 0 1 2.791-2.791zm0 8.3729a2.791 2.791 0 1 1-2.791 2.791 2.791 2.791 0 0 1 2.791-2.791zm0 8.6055a2.791 2.791 0 1 1-2.791 2.791 2.791 2.791 0 0 1 2.791-2.791zm0 72.565a2.791 2.791 0 1 1 2.791-2.791 2.791 2.791 0 0 1-2.791 2.791zm0-8.6055a2.791 2.791 0 1 1 2.791-2.791 2.791 2.791 0 0 1-2.791 2.791zm0-8.3729a2.791 2.791 0 1 1 2.791-2.791 2.791 2.791 0 0 1-2.791 2.791zm0-8.6055a2.791 2.791 0 1 1 2.791-2.791 2.791 2.791 0 0 1-2.791 2.791z`;default:return`m101.6 59.589-4.3167-54.166c0-2.8654-2.6026-5.1912-5.8145-5.1912s-5.8145 2.3258-5.8145 5.1912l-4.3167 54.166a8.3264 8.3264 0 0 0-0.10234 1.2792c0 5.047 4.5818 9.1381 10.234 9.1381s10.234-4.0911 10.234-9.1381a8.3264 8.3264 0 0 0-0.10233-1.2792zm-10.131-48.658a2.791 2.791 0 1 1-2.791 2.791 2.791 2.791 0 0 1 2.791-2.791zm0 8.6055a2.791 2.791 0 1 1-2.791 2.791 2.791 2.791 0 0 1 2.791-2.791zm0 8.3729a2.791 2.791 0 1 1-2.791 2.791 2.791 2.791 0 0 1 2.791-2.791zm0 8.6055a2.791 2.791 0 1 1-2.791 2.791 2.791 2.791 0 0 1 2.791-2.791zm5.9215 29.412a8.3729 8.3729 0 1 1 0-11.843 8.3729 8.3729 0 0 1 0 11.843z`}}render(){return D`
      <svg
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        width="45mm"
        height="31.63mm"
        version="1.1"
        viewBox="0 0 170.08 119.55"
      >
        <defs>
          <g id="pin">
            <rect x="0" y="-1.91" width="3.72" height="3.71" />
            <path d="m2.026 -1.91h13.532l-13.425 0.51865z" />
            <path d="m2.026 1.80h13.532l-13.425-0.50702z" />
            <rect fill="#ccc" x="0.33" y="-1.23" width="3.04" height="2.46" rx=".15" />
          </g>
        </defs>
        <g stroke-width="2.7" fill="none">
          <path
            stroke="#b44200"
            d="m 83.32,56.6 c0,0 -32.99,0.96 -43.32,0 -6.20,-0.58 -10.60,-6.20 -14.87,-6.31"
          />
          <path stroke="#ff2300" d="m83.326 59.6h-62.971" />
          <path
            stroke="#f47b00"
            d="m 83.32,62.6 c0,0 -32.60,-0.61 -43.33,-0.15 -6.87,0.29 -12.01,6.82 -14.77,6.73"
          />
        </g>
        <rect fill="#666" y="45.5" width="25.71" height="28" rx="1.14" />
        <use xlink:href="#pin" x="4.7" y="50.06" />
        <use xlink:href="#pin" x="4.7" y="59.66" />
        <use xlink:href="#pin" x="4.7" y="69.26" />
        <path
          fill="#4d4d4d"
          d="m163.92 66.867a7.09 7.09 0 1 1 5.8145-11.136 0.18 0.18 0 0 0 0.33-0.10234v-14.346h-17.664v36.98h17.676v-14.346a0.18 0.18 0 0 0-0.333-0.107 7.08 7.08 0 0 1-5.83 3.06z"
        />
        <path
          fill="#4d4d4d"
          d="m55.068 66.75a7.09 7.09 0 1 0-5.8261-11.136 0.18 0.18 0 0 1-0.33-0.10234v-14.346h17.676v36.98h-17.676v-14.346a0.18 0.18 0 0 1 0.333-0.107 7.08 7.08 0 0 0 5.83 3.06z"
        />
        <rect fill="#666" x="64.255" y="37.911" width="90.241" height="43.725" rx="5.3331" />
        <path fill="gray" d="m110.07 50.005h-14.42v19.537h14.42a9.7684 9.7684 0 0 0 0-19.537z" />
        <circle fill="#999" cx="91.467" cy="59.773" r="18.606" />
        <path
          fill=${this.hornColor}
          transform="translate(91.467 59.773) rotate(${this.angle??0}) translate(-91.467 -59.773)"
          d="${this.hornPath()}"
        />
        <circle fill="gray" cx="91.467" cy="59.773" r="8.3729" />
        <circle fill="#ccc" cx="91.467" cy="59.773" r="6.2494" />
        <path
          fill="#666"
          d="m94.911 62.543-2.3839-2.4165a0.42562 0.42562 0 0 1 0-0.60471l2.4281-2.3863a0.64657 0.64657 0 0 0 0.06512-0.8652 0.62797 0.62797 0 0 0-0.93032-0.05117l-2.4351 2.4049a0.4326 0.4326 0 0 1-0.60703 0l-2.3863-2.4165a0.6489 0.6489 0 0 0-0.8652-0.06512 0.63262 0.63262 0 0 0-0.05117 0.93032l2.4049 2.4328a0.42795 0.42795 0 0 1 0 0.60703l-2.4142 2.3863a0.65122 0.65122 0 0 0-0.06745 0.8652 0.63029 0.63029 0 0 0 0.93032 0.05117l2.4351-2.4049a0.42562 0.42562 0 0 1 0.60471 0l2.3863 2.4398a0.63262 0.63262 0 0 0 0.93032-0.04186 0.64657 0.64657 0 0 0-0.04419-0.8652z"
        />
      </svg>
    `}};Co([j()],wo.prototype,`angle`,void 0),Co([j()],wo.prototype,`horn`,void 0),Co([j()],wo.prototype,`hornColor`,void 0),wo=Co([A(`wokwi-servo`)],wo);var To=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Eo=class extends k{constructor(){super(...arguments),this.travelLength=30,this.value=0,this.min=0,this.max=100,this.step=2,this.isPressed=!1,this.zoom=1,this.pageToLocalTransformationMatrix=null,this.up=()=>{this.isPressed&&=!1},this.mouseMove=e=>{this.isPressed&&this.updateValueFromXCoordinate(new DOMPointReadOnly(e.pageX,e.pageY))}}get pinInfo(){return[{name:`VCC`,x:1,y:43,number:1,signals:[{type:`power`,signal:`VCC`}]},{name:`SIG`,x:1,y:63,number:2,signals:[M(0)]},{name:`GND`,x:93.6+this.travelLength*mt,y:43,number:3,signals:[{type:`power`,signal:`GND`}]}]}static get styles(){return s`
      .hide-input {
        position: absolute;
        clip: rect(0 0 0 0);
        width: 1px;
        height: 1px;
        margin: -1px;
      }
      input:focus + svg #tip {
        /* some style to add when the element has focus */
        filter: url(#outline);
      }
    `}update(e){e.has(`travelLength`)&&this.dispatchEvent(new CustomEvent(`pininfo-change`)),super.update(e)}renderSVG(){let{value:e,min:t,max:n,travelLength:r}=this,i=e/(n-t)*r+-15;return D`<svg
      width="${r+25}mm"
      height="29mm"
      version="1.1"
      viewBox="0 0 ${r+25} 29"
      xmlns="http://www.w3.org/2000/svg"
      xmlns:xlink="http://www.w3.org/1999/xlink"
    >
      <defs>
        <filter id="outline">
          <feDropShadow dx="0" dy="0" stdDeviation="1" flood-color="#4faaff" />
        </filter>
        <linearGradient
          id="tipGradient"
          x1="36.482"
          x2="50.447"
          y1="91.25"
          y2="91.25"
          gradientTransform="matrix(.8593 0 0 1.1151 -14.849 -92.256)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#1a1a1a" offset="0" />
          <stop stop-color="#595959" offset=".4" />
          <stop stop-color="#595959" offset=".6" />
          <stop stop-color="#1a1a1a" offset="1" />
        </linearGradient>
        <radialGradient
          id="bodyGradient"
          cx="62.59"
          cy="65.437"
          r="22.5"
          gradientTransform="matrix(1.9295 3.7154e-8 0 .49697 -98.268 -23.02)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#d2d2d2" offset="0" />
          <stop stop-color="#7a7a7a" offset="1" />
        </radialGradient>
        <g id="screw">
          <circle cx="0" cy="0" r="1" fill="#858585" stroke="#000" stroke-width=".05" />
          <path d="m0 1 0-2" fill="none" stroke="#000" stroke-width=".151" />
        </g>
      </defs>
      <!-- pins -->
      <g fill="#ccc">
        <rect x="0" y="11" width="5" height="0.75" />
        <rect x="${r+20}" y="11" width="5" height="0.75" />
        <rect x="0" y="16.25" width="5" height="0.75" />
      </g>
      <g transform="translate(5 5)">
        <!-- Body -->
        <rect
          id="sliderCase"
          x="0"
          y="5"
          width="${r+15}"
          height="9"
          rx=".2"
          ry=".2"
          fill="url(#bodyGradient)"
          fill-rule="evenodd"
        />
        <rect
          x="3.25"
          y="8"
          width="${r+8.5}"
          height="3"
          rx=".1"
          ry=".1"
          fill="#3f1e1e"
        />
        <!-- Screw Left -->
        <g transform="translate(1.625 9.5) rotate(45)">
          <use href="#screw" />
        </g>
        <!-- Screw Right -->
        <g transform="translate(${r+13.375} 9.5) rotate(45)">
          <use href="#screw" />
        </g>
        <!-- Tip -->
        <g
          id="tip"
          transform="translate(${i} 0)"
          @mousedown=${this.down}
          @touchstart=${this.down}
          @touchmove=${this.touchMove}
          @touchend=${this.up}
          @keydown=${this.down}
          @keyup=${this.up}
          @click="${this.focusInput}"
        >
          <rect x="19.75" y="8.6" width="5.5" height="1.8" />
          <rect
            x="16.5"
            y="0"
            width="12"
            height="19"
            fill="url(#tipGradient)"
            stroke-width="2.6518"
            rx=".1"
            ry=".1"
          />
          <rect x="22.2" y="0" width=".6" height="19" fill="#efefef" />
        </g>
      </g>
      <rect x="0" y="14" width="1" height="1" fill="none" id="firefox-workaround" />
    </svg>`}render(){return D`
      <input
        tabindex="0"
        type="range"
        min="${this.min}"
        max="${this.max}"
        value="${this.value}"
        step="${this.step}"
        aria-valuemin="${this.min}"
        aria-valuenow="${this.value}"
        aria-valuemax="${this.max}"
        @input="${this.onInputValueChange}"
        class="hide-input"
      />
      ${this.renderSVG()}
    `}connectedCallback(){super.connectedCallback(),window.addEventListener(`mouseup`,this.up),window.addEventListener(`mousemove`,this.mouseMove),window.addEventListener(`mouseleave`,this.up)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(`mouseup`,this.up),window.removeEventListener(`mousemove`,this.mouseMove),window.removeEventListener(`mouseleave`,this.up)}focusInput(){(this.shadowRoot?.querySelector(`.hide-input`))?.focus()}down(){this.isPressed||this.updateCaseDisplayProperties(),this.isPressed=!0}updateCaseDisplayProperties(){let e=this.shadowRoot?.querySelector(`#sliderCase`),t=this.shadowRoot?.querySelector(`#firefox-workaround`);e&&t&&(this.pageToLocalTransformationMatrix=io(e,t,new DOMRect(0,14,1,1)));let n=getComputedStyle(window.document.body)?.zoom;this.zoom=n===void 0?1:Number(n)}onInputValueChange(e){let t=e.target;t.value&&this.updateValue(Number(t.value))}touchMove(e){if(this.isPressed&&e.targetTouches.length>0){let t=e.targetTouches[0];this.updateValueFromXCoordinate(new DOMPointReadOnly(t.pageX,t.pageY))}}updateValueFromXCoordinate(e){if(this.pageToLocalTransformationMatrix){let t=new DOMPointReadOnly(e.x/this.zoom,e.y/this.zoom);t=t.matrixTransform(this.pageToLocalTransformationMatrix);let n=t.x-7.5,r=this.travelLength/(this.max-this.min);this.updateValue(Math.round(n/r))}}updateValue(e){this.value=no(this.min,this.max,e),this.dispatchEvent(new InputEvent(`input`,{detail:this.value}))}};To([j({type:Number})],Eo.prototype,`travelLength`,void 0),To([j({type:Number})],Eo.prototype,`value`,void 0),To([j({type:Number})],Eo.prototype,`min`,void 0),To([j({type:Number})],Eo.prototype,`max`,void 0),To([j({type:Number})],Eo.prototype,`step`,void 0),Eo=To([A(`wokwi-slide-potentiometer`)],Eo);var es=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ts=class extends k{constructor(){super(...arguments),this.value=0,this.pinInfo=[{name:`1`,number:1,y:34,x:6.5,signals:[]},{name:`2`,number:2,y:34,x:16,signals:[]},{name:`3`,number:3,y:34,x:25.5,signals:[]}]}static get styles(){return s`
      .hide-input {
        position: absolute;
        clip: rect(0 0 0 0);
        width: 1px;
        height: 1px;
        margin: -1px;
      }
      svg #handle {
        transition: transform 0.2s linear;
      }
      input:checked + svg #handle {
        transform: translate(2px, 0);
      }
      input:focus + svg #handle {
        stroke-width: 0.4px;
        stroke: #8080ff;
      }
    `}onClick(){let e=this.shadowRoot?.querySelector(`.hide-input`);e&&(e.checked=!e.checked,this.onValueChange(e),e?.focus())}onValueChange(e){this.value=+!!e.checked,this.dispatchEvent(new InputEvent(`input`,{detail:this.value}))}renderSVG(){return D`<svg
      width="8.5mm"
      height="9.23mm"
      version="1.1"
      viewBox="0 0 8.5 9.23"
      xmlns="http://www.w3.org/2000/svg"
      xmlns:xlink="http://www.w3.org/1999/xlink"
      @click="${this.onClick}"
    >
      <defs>
        <radialGradient
          id="a"
          cx="9.33"
          cy="122"
          r="4.25"
          gradientTransform="matrix(1.75 -.511 .28 .959 -41.2 8.15)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#808080" offset="0" />
          <stop stop-color="#b5b5b5" offset="1" />
        </radialGradient>
      </defs>
      <g fill="#aaa" stroke-width=".0673">
        <rect x="4" y="5" width=".5" height="4.2" rx=".25" ry=".25" />
        <rect x="1.54" y="5" width=".5" height="4.2" rx=".25" ry=".25" />
        <rect x="6.5" y="5" width=".5" height="4.2" rx=".25" ry=".25" />
      </g>
      <path
        id="handle"
        d="m2.74 0.128 0.145-0.128 0.177 0.0725 0.174-0.0725 0.151 0.0725 0.154-0.0725 0.151 0.0725 0.128-0.0725 0.134 0.0725 0.123-0.0725 0.145 0.128 2e-5 2h-1.48z"
        stroke-width=".0623"
      />
      <rect x="0" y="2.06" width="8.5" height="3.48" fill="url(#a)" stroke-width=".0548" />
      <rect x=".0322" y="4.74" width="1.55" height=".805" stroke-width=".0637" />
      <rect x="6.95" y="4.74" width="1.55" height=".805" stroke-width=".0637" />
      <rect x="2.55" y="4.74" width="3.47" height=".805" stroke-width=".0955" />
    </svg>`}render(){let{value:e}=this;return D`
      <input
        tabindex="0"
        type="checkbox"
        class="hide-input"
        .checked=${e}
        @input="${e=>this.onValueChange(e.target)}"
      />
      ${this.renderSVG()}
    `}};es([j()],ts.prototype,`value`,void 0),ts=es([A(`wokwi-slide-switch`)],ts);var ns=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},rs=class extends k{constructor(){super(...arguments),this.ledPower=!1,this.ledSignal=!1,this.pinInfo=[{name:`AOUT`,y:11,x:0,number:1,signals:[]},{name:`GND`,y:20.5,x:0,number:2,signals:[yt()]},{name:`VCC`,y:30.5,x:0,number:3,signals:[bt()]},{name:`DOUT`,y:40.5,x:0,number:4,signals:[]}]}render(){let{ledPower:e,ledSignal:t}=this;return D`
      <svg
        width="35.211mm"
        height="13.346mm"
        clip-rule="evenodd"
        fill-rule="evenodd"
        version="1.1"
        viewBox="0 0 133 50.4"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <pattern id="pin-pattern" height="3.6" width="14" patternUnits="userSpaceOnUse">
            <path
              d="m5.09 1.3c0-0.618-0.502-1.12-1.12-1.12h-3.97v2.6h3.97c0.618 0 1.12-0.502 1.12-1.12z"
              fill="#eaecec"
            />
            <path
              d="m5.09 1.3c0-0.297-0.118-0.582-0.328-0.792-0.211-0.21-0.496-0.328-0.793-0.328h-1.14v2.6h1.14c0.297 0 0.582-0.118 0.793-0.328 0.21-0.21 0.328-0.495 0.328-0.793z"
              fill="#adafb0"
            />
          </pattern>
          <g id="header-pin">
            <path d="m3.4 1.8v-6.55h-6.55v6.55z" fill="#433b38" />
            <path
              d="m0 0c0.382 0 0.748-0.152 1.02-0.422 0.27-0.27 0.421-0.637 0.421-1.02s-0.151-0.748-0.421-1.02c-0.271-0.27-0.637-0.422-1.02-0.422h-26.1c-0.233 0-0.423 0.19-0.423 0.424v2.04c0 0.233 0.19 0.423 0.423 0.423h26.1z"
              fill="#9f9f9f"
            />
          </g>
        </defs>

        <!-- Board -->
        <path
          d="m133 8.69v-8.69h-113v50.4h113v-8.69h-10.9c-0.444 0-0.804-0.36-0.804-0.804v-31.5c0-0.444 0.36-0.804 0.804-0.804zm-84.3 8.1c4.65 0 8.43 3.78 8.43 8.43 0 4.65-3.78 8.43-8.43 8.43s-8.43-3.78-8.43-8.43c0-4.65 3.78-8.43 8.43-8.43z"
          fill="#931917"
        />

        <!-- Chip  -->
        <rect transform="translate(87,26)" width="5" height="14.5" fill="url(#pin-pattern)" />
        <rect
          transform="translate(74,40) rotate(180)"
          width="5"
          height="14.5"
          fill="url(#pin-pattern)"
        />

        <rect x="73.5" y="25.2" width="13.9" height="15.6" fill="#3b3838" />
        <path
          d="m88.7 40.9v3.24h-6.63c0-1.02-0.721-1.85-1.61-1.85s-1.61 0.827-1.61 1.85h-6.62v-3.24"
          fill="none"
          stroke="#fff"
          stroke-width=".4px"
        />
        <path d="m72.2 25.2v-1.74h16.5v1.74" fill="none" stroke="#fff" stroke-width=".4px" />

        <!-- PCB pins -->
        <path d="m31 44.6v-38h-8.39v38z" fill="none" stroke="#fff" stroke-width=".4px" />
        <use xlink:href="#header-pin" x="26.6" y="12.4" />
        <use xlink:href="#header-pin" x="26.6" y="22.1" />
        <use xlink:href="#header-pin" x="26.6" y="31.9" />
        <use xlink:href="#header-pin" x="26.6" y="41.6" />

        <path
          d="m48.8 13.9c6.24 0 11.3 5.07 11.3 11.3 0 6.24-5.07 11.3-11.3 11.3s-11.3-5.07-11.3-11.3c0-6.24 5.07-11.3 11.3-11.3zm0 2.88c4.65 0 8.43 3.78 8.43 8.43 0 4.65-3.78 8.43-8.43 8.43s-8.43-3.78-8.43-8.43c0-4.65 3.78-8.43 8.43-8.43z"
          fill="#d6d6d2"
        />
        <rect x="65.3" y="2.76" width="28.2" height="14.2" fill="#4875ce" />
        <path
          d="m94.9 2.1c0-0.221-0.179-0.4-0.4-0.4h-30.1c-0.221 0-0.4 0.179-0.4 0.4v15.5c0 0.221 0.179 0.4 0.4 0.4h30.1c0.221 0 0.4-0.179 0.4-0.4zm-0.4 0h-30.1v15.5h30.1z"
          fill="#fff"
        />
        <circle cx="69.9" cy="6.54" r="2.31" fill="#f1d99f" />
        <path
          d="m69.3 4.34c0.196-0.066 0.405-0.096 0.622-0.096 0.216 0 0.426 0.03 0.622 0.096v4.42c-0.196 0.066-0.406 0.096-0.622 0.096-0.217 0-0.426-0.03-0.622-0.096z"
          fill="#a4987a"
        />

        <!-- LEDs -->
        <rect
          x="50.5"
          y="1.4"
          width="11.5"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="51.5" y="2.12" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="54.3" y="2.12" width="3.98" height="3.28" fill="#f1d99f" />

        <filter id="ledFilter" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="2" />
        </filter>
        ${e&&O`<circle cx="56" cy="4" r="7" fill="#80ff80" filter="url(#ledFilter)" />`}

        <rect
          x="50.5"
          y="44.4"
          width="11.5"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="51.5" y="45.1" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="54.3" y="45.1" width="3.98" height="3.28" fill="#f1d99f" />

        ${t&&O`<circle cx="56" cy="47" r="7" fill="#80ff80" filter="url(#ledFilter)" />`}

        <!-- Resistors -->
        <rect
          x="32.3"
          y="1.4"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="33.2" y="2.12" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="36" y="2.52" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="97.1"
          y="1.92"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="98.1" y="2.64" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="101" y="3.05" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="97.1"
          y="43.9"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="98.1" y="44.6" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="101" y="45" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="97.1"
          y="9"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="98.1" y="9.72" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="101" y="10.1" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="97.1"
          y="36.8"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="98.1" y="37.6" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="101" y="38" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="32.3"
          y="44.4"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="33.2" y="45.1" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="36" y="45.5" width="3.97" height="2.47" fill="#171514" />

        <text fill="#ffffff" font-family="sans-serif" font-size="3.72px">
          <tspan x="33.049" y="12.085">AO</tspan>
          <tspan x="33.049" y="41.951">DO</tspan>
          <tspan x="33.049" y="22.067">G</tspan>
          <tspan x="32.964001" y="32.418999" font-size="5.25px">+</tspan>
          <tspan x="52.675778" y="9.31008">PWR</tspan>
          <tspan x="52.675778" y="13.100851">LED</tspan>
          <tspan x="52.675778" y="40">DO</tspan>
          <tspan x="52.675778" y="43.4">LED</tspan>
        </text>

        <path
          d="m110 24.7c0-1.29-1.05-2.34-2.34-2.34h-1e-3c-1.29 0-2.34 1.05-2.34 2.34v0.989c0 1.3 1.05 2.34 2.34 2.34h1e-3c1.29 0 2.34-1.05 2.34-2.34v-0.989z"
          fill="#f8f3e9"
        />
        <circle cx="108" cy="25.2" r="1.14" fill="#3b3838" />
        <path
          d="m115 6.29c1.29 0 2.34-1.05 2.34-2.34v-1e-3c0-1.29-1.05-2.34-2.34-2.34h-0.99c-1.29 0-2.34 1.05-2.34 2.34v1e-3c0 1.29 1.05 2.34 2.34 2.34h0.99z"
          fill="#f8f3e9"
        />
        <path
          d="m116 3.95c0 0.631-0.513 1.14-1.14 1.14s-1.14-0.512-1.14-1.14c0-0.632 0.512-1.14 1.14-1.14s1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
        <path
          d="m129 47.7c0.621 0 1.22-0.247 1.66-0.686 0.439-0.44 0.686-1.04 0.686-1.66 0-0.621-0.247-1.22-0.686-1.66-0.44-0.44-1.04-0.687-1.66-0.687h-3.03c-0.621 0-1.22 0.247-1.66 0.687-0.44 0.439-0.687 1.04-0.687 1.66 0 0.622 0.247 1.22 0.687 1.66 0.439 0.439 1.04 0.686 1.66 0.686z"
          fill="#f8f3e9"
        />
        <path
          d="m128 45.4c0 0.631-0.513 1.14-1.14 1.14s-1.14-0.513-1.14-1.14 0.512-1.14 1.14-1.14 1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
        <path
          d="m129 6.29c0.621 0 1.22-0.247 1.66-0.687 0.439-0.439 0.686-1.04 0.686-1.66v-1e-3c0-0.621-0.247-1.22-0.686-1.66-0.44-0.439-1.04-0.686-1.66-0.686h-3.03c-0.621 0-1.22 0.247-1.66 0.686-0.44 0.44-0.687 1.04-0.687 1.66v1e-3c0 0.621 0.247 1.22 0.687 1.66 0.439 0.44 1.04 0.687 1.66 0.687z"
          fill="#f8f3e9"
        />
        <path
          d="m128 3.95c0 0.631-0.513 1.14-1.14 1.14s-1.14-0.512-1.14-1.14c0-0.632 0.512-1.14 1.14-1.14s1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
        <path
          d="m117 41.4c0.621 0 1.22-0.247 1.66-0.686 0.439-0.44 0.686-1.04 0.686-1.66s-0.247-1.22-0.686-1.66c-0.44-0.44-1.04-0.687-1.66-0.687h-3.03c-0.621 0-1.22 0.247-1.66 0.687-0.44 0.439-0.687 1.04-0.687 1.66s0.247 1.22 0.687 1.66c0.439 0.439 1.04 0.686 1.66 0.686z"
          fill="#dddcdb"
        />
        <path
          d="m117 9.6c0.621 0 1.22 0.247 1.66 0.686 0.439 0.44 0.686 1.04 0.686 1.66 0 0.621-0.247 1.22-0.686 1.66-0.44 0.44-1.04 0.687-1.66 0.687h-3.03c-0.621 0-1.22-0.247-1.66-0.687-0.44-0.439-0.687-1.04-0.687-1.66 0-0.622 0.247-1.22 0.687-1.66 0.439-0.439 1.04-0.686 1.66-0.686z"
          fill="#f8f3e9"
        />
        <path
          d="m114 11.9c0-0.631-0.512-1.14-1.14-1.14-0.631 0-1.14 0.513-1.14 1.14s0.512 1.14 1.14 1.14c0.632 0 1.14-0.512 1.14-1.14z"
          fill="#3b3838"
        />
        <circle cx="122" cy="23.7" r="11.3" fill="#d6d6d2" />
        <circle cx="122" cy="23.7" r="10.2" fill="#3b3838" />
        <path
          d="m114 39.1c0 0.631-0.512 1.14-1.14 1.14-0.631 0-1.14-0.513-1.14-1.14s0.512-1.14 1.14-1.14c0.632 0 1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
      </svg>
    `}};ns([j()],rs.prototype,`ledPower`,void 0),ns([j()],rs.prototype,`ledSignal`,void 0),rs=ns([A(`wokwi-small-sound-sensor`)],rs);var is=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},as=class extends k{static get styles(){return s`
      .container {
        position: relative;
      }

      .container > canvas {
        position: absolute;
        left: 11.5px;
        top: 27px;
      }

      .pixelated {
        image-rendering: crisp-edges; /* firefox */
        image-rendering: pixelated; /* chrome/webkit */
      }
    `}constructor(){super(),this.width=150,this.height=116,this.screenWidth=128,this.screenHeight=64,this.canvas=void 0,this.ctx=null,this.pinInfo=[{name:`DATA`,x:36.5,y:12.5,signals:[_t(`SDA`)]},{name:`CLK`,x:45.5,y:12.5,signals:[_t(`SCL`)]},{name:`DC`,x:54.5,y:12.5,signals:[]},{name:`RST`,x:64.5,y:12.5,signals:[]},{name:`CS`,x:74.5,y:12.5,signals:[]},{name:`3V3`,x:83.5,y:12.5,signals:[{type:`power`,signal:`VCC`,voltage:3.3}]},{name:`VIN`,x:93.5,y:12.5,signals:[{type:`power`,signal:`VCC`}]},{name:`GND`,x:103.5,y:12,signals:[{type:`power`,signal:`GND`}]}],this.imageData=new ImageData(this.screenWidth,this.screenHeight)}redraw(){this.ctx?.putImageData(this.imageData,0,0)}initContext(){this.canvas=this.shadowRoot?.querySelector(`canvas`),this.ctx=this.canvas?.getContext(`2d`)}firstUpdated(){this.initContext(),this.ctx?.putImageData(this.imageData,0,0)}updated(){this.imageData&&this.redraw()}renderSVG(){let{width:e,height:t,screenWidth:n,screenHeight:r}=this;return D`<svg width="${e}" height="${t}" xmlns="http://www.w3.org/2000/svg">
      <rect stroke="#BE9B72" fill="#025CAF" x=".5" y=".5" width="148" height="114" rx="13" />

      <g transform="translate(6 6)" fill="#59340A" stroke="#BE9B72" stroke-width="0.6px">
        <circle cx="130" cy="6" r="5.5" />
        <circle cx="6" cy="6" r="5.5" />
        <circle cx="130" cy="96" r="5.5" />
        <circle cx="6" cy="96" r="5.5" />
      </g>

      <!-- 128 x 64 screen -->
      <rect x="11.4" y="26" fill="#1A1A1A" width="${n}" height="${r}" />

      <!-- All texts -->
      <text
        fill="#FFF"
        text-anchor="middle"
        font-size="5"
        font-weight="300"
        font-family="monospace"
      >
        <tspan x="37" y="8">Data</tspan>
        <tspan x="56" y="8">SA0</tspan>
        <tspan x="78" y="8">CS</tspan>
        <tspan x="97" y="8">Vin</tspan>
        <tspan x="41" y="23">C1k</tspan>
        <tspan x="53" y="23">DC</tspan>
        <tspan x="64" y="23">Rst</tspan>
        <tspan x="80" y="23">3v3</tspan>
        <tspan x="99" y="23">Gnd</tspan>
      </text>

      <!-- Star -->
      <path
        fill="#FFF"
        d="M115.5 10.06l-1.59 2.974-3.453.464 2.495 2.245-.6 3.229 3.148-1.528 3.148 1.528-.6-3.23 2.495-2.244-3.453-.464-1.59-2.974z"
        stroke="#FFF"
      />

      <!-- PINS -->
      <g transform="translate(33 9)" fill="#9D9D9A" stroke-width="0.4">
        <circle stroke="#262626" cx="70.5" cy="3.5" r="3.5" />
        <circle stroke="#007ADB" cx="60.5" cy="3.5" r="3.5" />
        <circle stroke="#9D5B96" cx="50.5" cy="3.5" r="3.5" />
        <circle stroke="#009E9B" cx="41.5" cy="3.5" r="3.5" />
        <circle stroke="#E8D977" cx="31.5" cy="3.5" r="3.5" />
        <circle stroke="#C08540" cx="21.5" cy="3.5" r="3.5" />
        <circle stroke="#B4AEAB" cx="12.5" cy="3.5" r="3.5" />
        <circle stroke="#E7DBDB" cx="3.5" cy="3.5" r="3.5" />
      </g>
    </svg>`}render(){let{screenWidth:e,screenHeight:t}=this;return D` <div class="container">
      ${this.renderSVG()}
      <canvas width="${e}" height="${t}" class="pixelated"></canvas>
    </div>`}};is([j()],as.prototype,`imageData`,void 0),as=is([A(`wokwi-ssd1306`)],as);var os=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ss=23,cs=class extends k{constructor(){super(...arguments),this.angle=0,this.arrow=``,this.value=``,this.units=``,this.size=ss,this.nemaSpecMap={8:{id:8,frameSize:20.4,holeRadius:.5,shaftRadius:3.5,cornerRadius:2.5,cornerOffset:2.5,bodyRadius:7.7,textSize:10,valueYPosition:16.5,unitsYPosition:19.7},11:{id:11,frameSize:28.2,holeRadius:1.25,shaftRadius:5,cornerRadius:2.5,cornerOffset:2.5,bodyRadius:11,textSize:12,valueYPosition:21.5,unitsYPosition:24},14:{id:14,frameSize:35.2,holeRadius:1.5,shaftRadius:5,cornerRadius:4.5,cornerOffset:4.5,bodyRadius:11,textSize:14,valueYPosition:26,unitsYPosition:32},17:{id:17,frameSize:42.3,holeRadius:1.5,shaftRadius:5,cornerRadius:5,cornerOffset:5.5,bodyRadius:14,textSize:16,valueYPosition:30.5,unitsYPosition:33.7},23:{id:23,frameSize:57.3,holeRadius:2.5,shaftRadius:6.35,cornerRadius:5,cornerOffset:5.5,bodyRadius:19.5,textSize:24,valueYPosition:41,unitsYPosition:46},34:{id:34,frameSize:86,holeRadius:3.25,shaftRadius:14,cornerRadius:3.25,cornerOffset:8.4,bodyRadius:36.5,textSize:32,valueYPosition:68,unitsYPosition:75}}}get pinInfo(){let e=this.nemaSpecMap[this.size]??this.nemaSpecMap[ss],t=(e.frameSize/2-3.75)*mt+1,n=(e.frameSize+5)*mt;return[{name:`A-`,y:n,x:t,number:1,signals:[]},{name:`A+`,y:n,x:t+2.54*mt,number:2,signals:[]},{name:`B+`,y:n,x:t+5.08*mt,number:3,signals:[]},{name:`B-`,y:n,x:t+7.62*mt,number:4,signals:[]}]}update(e){e.has(`size`)&&this.dispatchEvent(new CustomEvent(`pininfo-change`)),super.update(e)}render(){let e=this.nemaSpecMap[this.size]??this.nemaSpecMap[ss],t=e.cornerRadius,n=e.holeRadius,r=e.shaftRadius,i=e.frameSize,a=e.cornerOffset,o=e.bodyRadius,s=r/2,c=i/2,l=n*.9,u=n*1.1,d=Math.sqrt(.75*r**2);return D`<svg
      width="${i+1}mm"
      height="${i+5}mm"
      version="1.1"
      viewBox="0 0 ${(1+i)*mt} ${(5+i)*mt}"
      xmlns="http://www.w3.org/2000/svg"
      xmlns:xlink="http://www.w3.org/1999/xlink"
    >
      <defs>
        <linearGradient
          id="frame-gradient"
          x1="-${i*.2}"
          x2="${i*2}"
          y1="${i}"
          y2="${i}"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#666" offset="0" />
          <stop stop-color="#fff" offset="1" />
        </linearGradient>
        <linearGradient
          id="shaft-gradient"
          x1="0"
          x2="0"
          y1="-5"
          y2="5"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#9d9d9d" offset="0" />
          <stop stop-color="#9d9d9d" stop-opacity="0" offset="1" />
        </linearGradient>
        <linearGradient
          id="body-gradient"
          x1="${i*.1}"
          x2="${i*.7}"
          y1="${i}"
          y2="${i}"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#9d9d9d" offset="0" />
          <stop stop-color="#fdfafa" offset=".29501" />
          <stop offset="1" stop-color="#2a2a2a" />
        </linearGradient>
      </defs>
      <!-- Body -->
      <g transform="translate(1,1)">
        <g transform="scale(${mt})">
          <!-- Pins -->
          <path
            id="pin"
            transform="translate(${c-3.75} ${i})"
            fill="#9f9f9f"
            d="m 0 0 c .5 0 .5 0 .5 .5 v 4.55 c -.5 .5 -.5 .5 -1 0 v -4.5 c 0 -.5 0 -.5 .5 -.5"
          />
          <use xlink:href="#pin" x="2.54" />
          <use xlink:href="#pin" x="5.08" />
          <use xlink:href="#pin" x="7.62" />

          <g stroke-linecap="round" stroke-linejoin="round">
            <rect
              width="${i}"
              height="${i}"
              rx="${t}"
              ry="${t}"
              fill="url(#frame-gradient)"
              stroke="#000"
              stroke-width=".3245"
            />
            <circle cx="${a}" cy="${a}" r="${u}" fill="#666" />
            <circle
              cx="${a}"
              cy="${a}"
              r="${l}"
              fill="#e6e6e6"
            />
            <circle
              cx="${i-a}"
              cy="${a}"
              r="${u}"
              fill="#666"
            />
            <circle
              cx="${i-a}"
              cy="${a}"
              r="${l}"
              fill="#e6e6e6"
            />
            <circle
              cx="${a}"
              cy="${i-a}"
              r="${u}"
              fill="#666"
            />
            <circle
              cx="${a}"
              cy="${i-a}"
              r="${l}"
              fill="#e6e6e6"
            />
            <circle
              cx="${i-a}"
              cy="${i-a}"
              r="${u}"
              fill="#666"
            />
            <circle
              cx="${i-a}"
              cy="${i-a}"
              r="${l}"
              fill="#e6e6e6"
            />
          </g>

          <!-- motor body -->
          <circle
            cx="${c}"
            cy="${c}"
            r="${o}"
            fill="#868686"
            fill-opacity=".89602"
            opacity=".73"
            stroke="url(#body-gradient)"
            stroke-width="1.41429"
          />
          <!-- Rotator -->
          <g>
            <path
              id="arrow-path"
              transform="
                rotate(${this.angle}, ${c},${c}) 
                translate(${c} ${c})"
              fill="${this.arrow||`transparent`}"
              d="m 0 0 l -${r} 0 l ${r} 
                -${c-3} l ${r} ${c-3} z"
            />
            <path
              id="shaft-path"
              transform="
                translate(${c}, ${c}) 
                rotate(${this.angle}) 
                translate(0, 0)"
              d="m -${s} -${d} a ${r} ${r} 0 1 0 ${r} 0 z"
              fill="#4d4d4d"
              stroke="url(#shaft-gradient)"
              stroke-width=".57968"
            />
          </g>

          <!-- Text -->
          <text font-family="arial" font-size="14.667px" text-align="center" text-anchor="middle">
            <tspan
              x="${c}"
              y="${e.valueYPosition}"
              font-size="${e.textSize/mt}px"
            >
              ${this.value}
            </tspan>
            <tspan
              x="${c}"
              y="${e.unitsYPosition}"
              font-size="${.7*e.textSize/mt}px"
            >
              ${this.units}
            </tspan>
          </text>
        </g>
      </g>
    </svg>`}};os([j({type:Number})],cs.prototype,`angle`,void 0),os([j()],cs.prototype,`arrow`,void 0),os([j()],cs.prototype,`value`,void 0),os([j()],cs.prototype,`units`,void 0),os([j()],cs.prototype,`size`,void 0),cs=os([A(`wokwi-stepper-motor`)],cs);var ls=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},us=class extends k{constructor(){super(...arguments),this.pinInfo=[{name:`GND`,y:18,x:88,number:1,signals:[yt()]},{name:`VCC`,y:27.8,x:88,number:2,signals:[bt()]},{name:`OUT`,y:37.5,x:88,number:3,signals:[]}]}render(){return D`
      <svg
        width="23.4mm"
        height="14.7mm"
        version="1.1"
        viewBox="0 0 88.4 55.6"
        font-family="sans-serif"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="m71.2 0h-71.2v55.6h71.2zm-54.1 43.8c2.66 0 4.82 2.22 4.82 4.96s-2.16 4.96-4.82 4.96-4.82-2.22-4.82-4.96 2.16-4.96 4.82-4.96zm13.8-3.78c2.03 0 3.68 1.7 3.68 3.78s-1.65 3.78-3.68 3.78-3.68-1.7-3.68-3.78 1.65-3.78 3.68-3.78zm0-31.5c2.03 0 3.68 1.7 3.68 3.78 0 2.09-1.65 3.78-3.68 3.78s-3.68-1.7-3.68-3.78c0-2.09 1.65-3.78 3.68-3.78zm-13.8-6.6c2.66 0 4.82 2.22 4.82 4.96s-2.16 4.96-4.82 4.96-4.82-2.22-4.82-4.96 2.16-4.96 4.82-4.96z"
          fill="#19365e"
        />
        <clipPath id="g">
          <path
            d="m78.1 4.2h-71.2v55.6h71.2zm-54.1 43.8c2.66 0 4.82 2.22 4.82 4.96s-2.16 4.96-4.82 4.96-4.82-2.22-4.82-4.96 2.16-4.96 4.82-4.96zm13.8-3.78c2.03 0 3.68 1.7 3.68 3.78s-1.65 3.78-3.68 3.78-3.68-1.7-3.68-3.78 1.65-3.78 3.68-3.78zm0-31.5c2.03 0 3.68 1.7 3.68 3.78 0 2.09-1.65 3.78-3.68 3.78s-3.68-1.7-3.68-3.78c0-2.09 1.65-3.78 3.68-3.78zm-13.8-6.6c2.66 0 4.82 2.22 4.82 4.96s-2.16 4.96-4.82 4.96-4.82-2.22-4.82-4.96 2.16-4.96 4.82-4.96z"
          />
        </clipPath>
        <g transform="translate(-6.88 -4.2)" clip-path="url(#g)">
          <path
            d="m49.8 12.7c-0.256-0.299-0.705-0.334-1-0.078-3.3 2.82-20.7 17.7-24 20.5-0.299 0.255-0.334 0.705-0.078 1 1.83 2.14 8.55 9.99 10.4 12.1 0.255 0.299 0.705 0.334 1 0.078 3.3-2.82 20.7-17.7 24-20.5 0.299-0.255 0.334-0.705 0.079-1-1.83-2.14-8.55-9.99-10.4-12.1z"
            fill="#1b2f4c"
          />
        </g>
        <text
          transform="rotate(-90 31 151)"
          x="132.20"
          y="184.995"
          fill="#fffefe"
          font-size="10.3px"
        >
          s
        </text>
        <g fill="#bbb9b9">
          <ellipse cx="18.5" cy="18.5" rx="5.21" ry="3.44" />
          <ellipse cx="42.3" cy="18.5" rx="5.21" ry="3.44" />
          <ellipse cx="18.5" cy="37.2" rx="5.21" ry="3.44" />
          <ellipse cx="42.3" cy="37.2" rx="5.21" ry="3.44" />
        </g>
        <path d="m57.5 13.5v28.6h8.39v-28.6z" fill="none" stroke="#fff" stroke-width=".9px" />
        <g fill="#29261c">
          <path d="m58.4 34.2v6.55h6.55v-6.55z" />
          <path d="m58.4 24.5v6.55h6.55v-6.55z" />
          <path d="m58.4 14.8v6.56h6.55v-6.56z" />
        </g>
        <g fill="#9f9f9f">
          <path
            d="m61.9 36.1c-0.382 0-0.748 0.152-1.02 0.422s-0.422 0.637-0.422 1.02 0.152 0.748 0.422 1.02c0.27 0.27 0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.19 0.423-0.424v-2.04c0-0.233-0.189-0.423-0.423-0.423h-26.1z"
          />
          <path
            d="m61.9 26.3c-0.382 0-0.748 0.152-1.02 0.422s-0.422 0.637-0.422 1.02 0.152 0.748 0.422 1.02c0.27 0.27 0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.19 0.423-0.424v-2.04c0-0.233-0.189-0.423-0.423-0.423h-26.1z"
          />
          <path
            d="m61.9 16.6c-0.382 0-0.748 0.152-1.02 0.422s-0.422 0.636-0.422 1.02v1e-3c0 0.382 0.152 0.748 0.422 1.02s0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.189 0.423-0.423v-2.04c0-0.234-0.189-0.423-0.423-0.423h-26.1z"
          />
        </g>
        <g fill="#0e0f0d" stroke="#bbb9b9" stroke-linejoin="miter" stroke-width="1.83px" r="2.59">
          <circle cx="42.2" cy="18.4" />
          <circle cx="18.4" cy="18.4" />
          <circle cx="18.4" cy="37.1" />
          <circle cx="42.2" cy="37.1" />
        </g>
        <ellipse
          cx="17.1"
          cy="48.7"
          rx="4.82"
          ry="4.96"
          fill="none"
          stroke="#bbb9b9"
          stroke-linejoin="miter"
          stroke-width="1.12px"
        />
        <path
          d="m30.8 39.6c-2.26 0-4.1 1.88-4.1 4.21 0 2.33 1.84 4.21 4.1 4.21s4.1-1.88 4.1-4.21c0-2.33-1.84-4.21-4.1-4.21zm0 0.855c1.8 0 3.25 1.51 3.25 3.36s-1.45 3.36-3.25 3.36-3.25-1.51-3.25-3.36 1.45-3.36 3.25-3.36z"
          fill="#bbb9b9"
        />
        <clipPath id="f">
          <path
            d="m37.7 43.8c-2.26 0-4.1 1.88-4.1 4.21 0 2.33 1.84 4.21 4.1 4.21s4.1-1.88 4.1-4.21c0-2.33-1.84-4.21-4.1-4.21zm0 0.855c1.8 0 3.25 1.51 3.25 3.36s-1.45 3.36-3.25 3.36-3.25-1.51-3.25-3.36 1.45-3.36 3.25-3.36z"
          />
        </clipPath>
        <g transform="translate(-6.88 -4.2)" clip-path="url(#f)">
          <path
            d="m49.8 12.7c-0.256-0.299-0.705-0.334-1-0.078-3.3 2.82-20.7 17.7-24 20.5-0.299 0.255-0.334 0.705-0.078 1 1.83 2.14 8.55 9.99 10.4 12.1 0.255 0.299 0.705 0.334 1 0.078 3.3-2.82 20.7-17.7 24-20.5 0.299-0.255 0.334-0.705 0.079-1-1.83-2.14-8.55-9.99-10.4-12.1z"
            fill="#8e8e8e"
          />
        </g>
        <ellipse
          cx="30.8"
          cy="12.3"
          rx="3.68"
          ry="3.78"
          fill="none"
          stroke="#bbb9b9"
          stroke-linejoin="miter"
          stroke-width=".86px"
        />
        <ellipse
          cx="17.1"
          cy="6.86"
          rx="4.82"
          ry="4.96"
          fill="none"
          stroke="#bbb9b9"
          stroke-linejoin="miter"
          stroke-width="1.12px"
        />
        <path
          d="m24.6 33.6-1.62-1.89s-3.45 2.95-5.16 4.41c-0.251 0.215-0.407 0.521-0.432 0.85-0.026 0.329 0.08 0.655 0.295 0.906v1e-3c0.215 0.25 0.521 0.406 0.85 0.431 0.329 0.026 0.655-0.08 0.906-0.295 1.72-1.47 5.16-4.42 5.16-4.42z"
          fill="#d2d2d2"
        />
        <clipPath id="e">
          <path
            d="m31.5 37.8-1.62-1.89s-3.45 2.95-5.16 4.41c-0.251 0.215-0.407 0.521-0.432 0.85-0.026 0.329 0.08 0.655 0.295 0.906v1e-3c0.215 0.25 0.521 0.406 0.85 0.431 0.329 0.026 0.655-0.08 0.906-0.295 1.72-1.47 5.16-4.42 5.16-4.42z"
          />
        </clipPath>
        <g transform="translate(-6.88 -4.2)" clip-path="url(#e)">
          <path
            d="m31 36.9c-0.189 0.025-0.301 0.185-0.449 0.294-0.418 0.309-0.808 0.635-1.19 0.985-1 0.927-2.03 1.82-3.05 2.73-0.259 0.231-0.576 0.388-0.836 0.617-0.587 0.517-1.13 1.14-1.91 1.35-0.089 0.025-0.25 0.124-0.334 0.124-0.057 0 0.112-6e-3 0.168 0 0.093 9e-3 0.179 0.032 0.275 0.037 0.342 0.017 0.701 0.016 1.04-5e-3 0.994-0.062 2.05-0.419 3.01-0.675 1.54-0.411 2.9-1.01 4.09-2.12 0.52-0.486 0.938-1.08 1.38-1.64 0.582-0.723 1.1-1.47 1.41-2.35 0.018-0.052-0.326-0.106-0.365-0.114-0.472-0.095-0.911-0.123-1.4-0.123-0.655 0-1.44 0.626-2 0.894-0.412 0.196-1.25 0.443-1.56 0.866"
            fill="#ececec"
          />
        </g>
        <g transform="translate(-6.88 -4.2)">
          <path d="m56.6 33.8v10.9h3.6v-10.9z" fill="#bbb9b9" />
          <path d="m56.5 36.5v5.5h3.85v-5.5z" fill="#29261c" />
        </g>
        <g transform="translate(-6.88 -4.2)">
          <path d="m56.6 19.7v10.9h3.6v-10.9z" fill="#bbb9b9" />
          <clipPath id="d">
            <path d="m56.6 19.7v10.9h3.6v-10.9z" />
          </clipPath>
          <g clip-path="url(#d)">
            <path
              d="m49.8 12.7c-0.256-0.299-0.705-0.334-1-0.078-3.3 2.82-20.7 17.7-24 20.5-0.299 0.255-0.334 0.705-0.078 1 1.83 2.14 8.55 9.99 10.4 12.1 0.255 0.299 0.705 0.334 1 0.078 3.3-2.82 20.7-17.7 24-20.5 0.299-0.255 0.334-0.705 0.079-1-1.83-2.14-8.55-9.99-10.4-12.1z"
              fill="#9c9b9b"
            />
          </g>
          <path d="m56.5 22.4v5.5h3.85v-5.5z" fill="#29261c" />
          <clipPath id="c">
            <path d="m56.5 22.4v5.5h3.85v-5.5z" />
          </clipPath>
          <g clip-path="url(#c)">
            <path
              d="m49.8 12.7c-0.256-0.299-0.705-0.334-1-0.078-3.3 2.82-20.7 17.7-24 20.5-0.299 0.255-0.334 0.705-0.078 1 1.83 2.14 8.55 9.99 10.4 12.1 0.255 0.299 0.705 0.334 1 0.078 3.3-2.82 20.7-17.7 24-20.5 0.299-0.255 0.334-0.705 0.079-1-1.83-2.14-8.55-9.99-10.4-12.1z"
            />
          </g>
        </g>
        <path
          d="m54.7 28.6v12.9h-6.3v-12.9z"
          fill="none"
          stroke="#fff"
          stroke-linejoin="miter"
          stroke-width=".49px"
        />
        <path d="m48.2 14.3v13.4h6.79v-13.4zm0.489 5.11v-4.62h5.81v4.62 7.76h-5.81z" fill="#fff" />
        <clipPath id="b">
          <path d="m55 18.5v13.4h6.79v-13.4zm0.489 5.11v-4.62h5.81v4.62 7.76h-5.81z" />
        </clipPath>
        <g transform="translate(-6.88 -4.2)" clip-path="url(#b)">
          <path
            d="m49.8 12.7c-0.256-0.299-0.705-0.334-1-0.078-3.3 2.82-20.7 17.7-24 20.5-0.299 0.255-0.334 0.705-0.078 1 1.83 2.14 8.55 9.99 10.4 12.1 0.255 0.299 0.705 0.334 1 0.078 3.3-2.82 20.7-17.7 24-20.5 0.299-0.255 0.334-0.705 0.079-1-1.83-2.14-8.55-9.99-10.4-12.1z"
            fill="#d4d4d4"
          />
        </g>
        <path
          d="m61.6 10.4v-4.68"
          fill="none"
          stroke="#fffefe"
          stroke-linejoin="miter"
          stroke-width=".85px"
        />
        <g fill="#a19e9e">
          <circle cx="4.64" cy="41.4" r="2.88" />
          <circle cx="4.64" cy="14.2" r="2.88" />
          <circle cx="51.4" cy="8.74" r="2.88" />
          <circle cx="51.4" cy="45.6" r="2.88" />
        </g>
        <g fill="#29261c">
          <circle cx="51.4" cy="45.6" r="1.47" />
          <circle cx="4.64" cy="41.4" r="1.47" />
          <circle cx="4.64" cy="14.2" r="1.47" />
          <circle cx="51.4" cy="8.74" r="1.47" />
        </g>
        <path
          d="m45.4 12.3 1.65 1.86s3.4-3 5.09-4.5c0.247-0.219 0.397-0.527 0.417-0.857 0.02-0.329-0.091-0.653-0.31-0.901h-1e-3c-0.218-0.247-0.527-0.398-0.856-0.418-0.33-0.02-0.654 0.092-0.901 0.311-1.69 1.5-5.09 4.5-5.09 4.5z"
          fill="#d2d2d2"
        />
        <clipPath id="a">
          <path
            d="m52.2 16.5 1.65 1.86s3.4-3 5.09-4.5c0.247-0.219 0.397-0.527 0.417-0.857 0.02-0.329-0.091-0.653-0.31-0.901h-1e-3c-0.218-0.247-0.527-0.398-0.856-0.418-0.33-0.02-0.654 0.092-0.901 0.311-1.69 1.5-5.09 4.5-5.09 4.5z"
          />
        </clipPath>
        <g transform="translate(-6.88 -4.2)" clip-path="url(#a)">
          <path
            d="m52.8 17.4c0.188-0.028 0.297-0.19 0.444-0.302 0.413-0.316 0.797-0.648 1.17-1 0.986-0.943 2-1.86 3-2.78 0.255-0.235 0.569-0.398 0.825-0.63 0.579-0.527 1.11-1.16 1.89-1.38 0.088-0.026 0.248-0.127 0.332-0.129 0.057-1e-3 -0.112 8e-3 -0.168 3e-3 -0.093-7e-3 -0.18-0.03-0.276-0.033-0.342-0.011-0.701-4e-3 -1.04 0.023-0.993 0.079-2.04 0.453-2.99 0.725-1.53 0.437-2.89 1.06-4.05 2.19-0.512 0.494-0.92 1.1-1.36 1.66-0.569 0.733-1.08 1.49-1.37 2.37-0.017 0.053 0.328 0.101 0.367 0.108 0.474 0.088 0.913 0.107 1.4 0.099 0.654-0.011 1.42-0.649 1.98-0.927"
            fill="#ececec"
          />
        </g>
        <path
          d="m42.2 6.32c-0.256-0.299-0.705-0.334-1-0.078-3.3 2.82-20.7 17.7-24 20.5-0.299 0.255-0.334 0.705-0.078 1 1.83 2.14 8.55 9.99 10.4 12.1 0.256 0.299 0.706 0.334 1 0.078 3.3-2.82 20.7-17.7 24-20.5 0.299-0.256 0.334-0.705 0.078-1-1.83-2.14-8.55-9.99-10.4-12.1z"
          fill="#4a91ce"
        />
      </svg>
    `}};us=ls([A(`wokwi-tilt-switch`)],us);var ds=e((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,ne());else{var t=n(l);t!==null&&E(x,t.startTime-e)}}}var S=!1,C=-1,w=5,ee=-1;function te(){return g?!0:!(e.unstable_now()-ee<w)}function T(){if(g=!1,S){var t=e.unstable_now();ee=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&te());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&E(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ne():S=!1}}}var ne;if(typeof y==`function`)ne=function(){y(T)};else if(typeof MessageChannel<`u`){var re=new MessageChannel,ie=re.port2;re.port1.onmessage=T,ne=function(){ie.postMessage(null)}}else ne=function(){_(T,0)};function E(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,E(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,ne()))),r},e.unstable_shouldYield=te,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),fs=e(((e,t)=>{t.exports=ds()})),ps=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator,h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var S=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},ee=Object.prototype.hasOwnProperty;function te(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function T(e){return typeof e==`object`&&!!e&&e.$$typeof===t}var ne=/\/+/g;function re(e,t){return typeof e==`object`&&e&&e.key!=null?function(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}(``+e.key):t.toString(36)}function ie(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(C,C):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function E(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,E(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+re(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(ne,`$&/`)+`/`),E(o,r,i,``,function(e){return e})):o!=null&&(T(o)&&(o=function(e,t){return te(e.type,t,e.props)}(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ne,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+re(a,u),c+=E(a,r,i,s,o);else if(typeof(u=function(e){return typeof e!=`object`||!e?null:typeof(e=m&&e[m]||e[`@@iterator`])==`function`?e:null}(e))==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+re(a,u++),c+=E(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return E(ie(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ae(e,t,n){if(e==null)return e;var r=[],i=0;return E(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function oe(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var se=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function ce(e){var t=w.T,n={};n.types=t===null?null:t.types,w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(C,se)}catch(e){se(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}}function le(e){var t=w.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else ce(le.bind(null,e))}var ue={map:ae,forEach:function(e,t,n){ae(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ae(e,function(){t++}),t},toArray:function(e){return ae(e,function(e){return e})||[]},only:function(e){if(!T(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=ue,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.addTransitionType=le,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!ee.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return te(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)ee.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps)i[r]===void 0&&(i[r]=o[r]);return te(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=T,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:oe}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=ce,e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.3.1`})),ms=e(((e,t)=>{t.exports=ps()})),hs=e((e=>{var t=ms();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`),c=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function l(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return function(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}(e,t,null,r)},e.flushSync=function(e){var t=c.T,n=i.p;try{if(c.T=null,i.p=2,e)return e()}finally{c.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=l(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=l(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return c.H.useFormState(e,t,n)},e.useFormStatus=function(){return c.H.useHostTransitionStatus()},e.version=`19.3.1`})),gs=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=hs()})),_s=e((e=>{var t=fs(),n=ms(),r=gs();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){for(var t=e,n=t;n&&!n.alternate;)(t=n).flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function o(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function s(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function c(e){if(a(e)!==e)throw Error(i(188))}function l(e){var t=e.alternate;if(!t){if((t=a(e))===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var s=o.alternate;if(s===null){if((r=o.return)!==null){n=r;continue}break}if(o.child===s.child){for(s=o.child;s;){if(s===n)return c(o),e;if(s===r)return c(o),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=o,r=s;else{for(var l=!1,u=o.child;u;){if(u===n){l=!0,n=o,r=s;break}if(u===r){l=!0,r=o,n=s;break}u=u.sibling}if(!l){for(u=s.child;u;){if(u===n){l=!0,n=s,r=o;break}if(u===r){l=!0,r=s,n=o;break}u=u.sibling}if(!l)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function u(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if((t=u(e))!==null)return t;e=e.sibling}return null}function d(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&d(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function f(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function p(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function m(e){var t=[null,null],n=f(e);return n===null||h(t,e,n.child,{foundSelf:!1}),t}function h(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&h(e,t,n.child,r))return!0;n=n.sibling}return!1}function g(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var _=null,v=null;function y(e,t,n){return e===n||e===t&&(_=e,!0)}function b(e,t,n){return e===n?(v=e,!1):e===t&&(v!==null&&(_=e),!0)}function x(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function S(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var C=Object.assign,w=Symbol.for(`react.element`),ee=Symbol.for(`react.transitional.element`),te=Symbol.for(`react.portal`),T=Symbol.for(`react.fragment`),ne=Symbol.for(`react.strict_mode`),re=Symbol.for(`react.profiler`),ie=Symbol.for(`react.consumer`),E=Symbol.for(`react.context`),ae=Symbol.for(`react.forward_ref`),oe=Symbol.for(`react.suspense`),se=Symbol.for(`react.suspense_list`),ce=Symbol.for(`react.memo`),le=Symbol.for(`react.lazy`),ue=Symbol.for(`react.activity`),de=Symbol.for(`react.legacy_hidden`),fe=Symbol.for(`react.memo_cache_sentinel`),pe=Symbol.for(`react.view_transition`),me=Symbol.for(`react.recoverable`),he=Symbol.iterator;function ge(e){return typeof e!=`object`||!e?null:typeof(e=he&&e[he]||e[`@@iterator`])==`function`?e:null}var _e=Symbol.for(`react.client.reference`);function ve(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===_e?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case T:return`Fragment`;case re:return`Profiler`;case ne:return`StrictMode`;case oe:return`Suspense`;case se:return`SuspenseList`;case ue:return`Activity`;case pe:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case te:return`Portal`;case E:return e.displayName||`Context`;case ie:return(e._context.displayName||`Context`)+`.Consumer`;case ae:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``)===``?`ForwardRef`:`ForwardRef(`+e+`)`;case ce:return(t=e.displayName||null)===null?ve(e.type)||`Memo`:t;case le:t=e._payload,e=e._init;try{return ve(e(t))}catch{}}return null}var ye=Array.isArray,D=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,O=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,be={pending:!1,data:null,method:null,action:null},xe=[],Se=-1;function Ce(e){return{current:e}}function we(e){0>Se||(e.current=xe[Se],xe[Se]=null,Se--)}function Te(e,t){Se++,xe[Se]=e.current,e.current=t}var Ee=Ce(null),et=Ce(null),tt=Ce(null),nt=Ce(null);function rt(e,t){switch(Te(tt,t),Te(et,e),Te(Ee,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?ib(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=ib(t),e=ab(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}we(Ee),Te(Ee,e)}function it(){we(Ee),we(et),we(tt)}function at(e){var t=e.memoizedState;t!==null&&(_5._currentValue=t.memoizedState,Te(nt,e)),t=Ee.current;var n=ab(t,e.type);t!==n&&(Te(et,e),Te(Ee,n))}function ot(e){et.current===e&&(we(Ee),we(et)),nt.current===e&&(we(nt),_5._currentValue=be)}var st,ct;function lt(e){if(st===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);st=t&&t[1]||``,ct=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+st+e+ct}var k=!1;function A(e,t){if(!e||k)return``;k=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{k=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?lt(n):``}function ut(e,t){switch(e.tag){case 26:case 27:case 5:return lt(e.type);case 16:return lt(`Lazy`);case 13:return e.child!==t&&t!==null?lt(`Suspense Fallback`):lt(`Suspense`);case 19:return lt(`SuspenseList`);case 0:case 15:return A(e.type,!1);case 11:return A(e.type.render,!1);case 1:return A(e.type,!0);case 31:return lt(`Activity`);case 30:return lt(`ViewTransition`);default:return``}}function dt(e){try{var t=``,n=null;do t+=ut(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var j=Object.prototype.hasOwnProperty,ft=t.unstable_scheduleCallback,pt=t.unstable_cancelCallback,mt=t.unstable_shouldYield,ht=t.unstable_requestPaint,gt=t.unstable_now,M=t.unstable_getCurrentPriorityLevel,_t=t.unstable_ImmediatePriority,N=t.unstable_UserBlockingPriority,vt=t.unstable_NormalPriority,yt=t.unstable_LowPriority,bt=t.unstable_IdlePriority,xt=t.log,St=t.unstable_setDisableYieldValue,Ct=null,wt=null;function Tt(e){if(typeof xt==`function`&&St(e),wt&&typeof wt.setStrictMode==`function`)try{wt.setStrictMode(Ct,e)}catch{}}var Et=Math.clz32?Math.clz32:function(e){return(e>>>=0)==0?32:31-(en(e)/tn|0)|0},en=Math.log,tn=Math.LN2,nn=256,rn=262144,an=4194304;function on(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function sn(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a)===0?o===0?n||(n=r&~e)!==0&&(i=on(n)):i=on(o):i=on(s):(r=s&~a)===0?(o&=s)===0?n||(n=s&~e)!==0&&(i=on(n)):i=on(o):i=on(r),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function cn(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ln(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-Et(n),i=1<<r;t|=e[r],n&=~i}return t}function un(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function dn(){var e=an;return!((an<<=1)&62914560)&&(an=4194304),e}function fn(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function pn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function mn(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Et(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&hn(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function hn(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Et(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function gn(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Et(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function _n(e,t){var n=t&-t;return((n=n&42?1:vn(n))&(e.suspendedLanes|t))===0?n:0}function vn(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function yn(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function bn(){var e=O.p;return e===0?(e=window.event)===void 0?32:a7(e.type):e}function xn(e,t){var n=O.p;try{return O.p=e,t()}finally{O.p=n}}var Sn=Math.random().toString(36).slice(2),Cn=`__reactFiber$`+Sn,wn=`__reactProps$`+Sn,Tn=`__reactContainer$`+Sn,En=`__reactEvents$`+Sn,er=`__reactListeners$`+Sn,tr=`__reactHandles$`+Sn,nr=`__reactResources$`+Sn,rr=`__reactMarker$`+Sn,ir=`__reactLoad$`+Sn;function ar(e){delete e[Cn],delete e[wn],delete e[er],delete e[tr]}function or(e){var t;if(t=e[Cn])return t;for(var n=e.parentNode;n;){if(t=n[Tn]||n[Cn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ax(e);e!==null;){if(n=e[Cn])return n;e=ax(e)}return t}e=n,n=e.parentNode}return null}function sr(e){if(e=e[Cn]||e[Tn]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function cr(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function lr(e){var t=e[nr];return t||=e[nr]={hoistableStyles:new Map,hoistableScripts:new Map}}function ur(e){e[rr]=!0}function dr(e){e[ir]=void 0}var fr=new Set,pr={};function mr(e,t){hr(e,t),hr(e+`Capture`,t)}function hr(e,t){for(pr[e]=t,e=0;e<t.length;e++)fr.add(t[e])}var gr=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),_r={},vr={};function yr(e){return j.call(vr,e)?!0:j.call(_r,e)?!1:gr.test(e)?vr[e]=!0:(_r[e]=!0,!1)}var P=!1;function br(){var e=P;return P=!1,e}function xr(e,t,n){if(yr(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function Sr(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function Cr(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function wr(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function Tr(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function Er(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ei(e){if(!e._valueTracker){var t=Tr(e)?`checked`:`value`;e._valueTracker=Er(e,t,``+e[t])}}function ti(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Tr(e)?e.checked?`true`:`false`:e.value),(e=r)!==n&&(t.setValue(e),!0)}var ni=/[\n"\\]/g;function ri(e){return e.replace(ni,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function ii(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+wr(t)):e.value!==``+wr(t)&&(e.value=``+wr(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):oi(e,wr(n)):o===`number`&&e.value==t?oi(e,wr(e.value)):oi(e,wr(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+wr(s):e.removeAttribute(`name`)}function ai(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){ei(e);return}n=n==null?``:``+wr(n),t=t==null?n:``+wr(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),ei(e)}function oi(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function si(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+wr(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function ci(e,t,n){t!=null&&((t=``+wr(t))!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+wr(n)}function li(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(ye(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}t=n??=``}n=wr(t),e.defaultValue=n,(r=e.textContent)===n&&r!==``&&r!==null&&(e.value=r),ei(e)}function ui(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var di=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function fi(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||di.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function pi(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,P=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(fi(e,a,r),P=!0)}else for(var o in t)t.hasOwnProperty(o)&&fi(e,o,t[o])}function mi(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var hi=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),gi=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function _i(e){return gi.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function vi(){}var yi=null;function bi(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var xi=null,Si=null;function Ci(e){var t=sr(e);if(t&&(e=t.stateNode)){var n=e[wn]||null;switch(e=t.stateNode,t.type){case`input`:if(ii(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+ri(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[wn]||null;if(!a)throw Error(i(90));ii(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)(r=n[t]).form===e.form&&ti(r)}break;case`textarea`:ci(e,n.value,n.defaultValue);break;case`select`:(t=n.value)!=null&&si(e,!!n.multiple,t,!1)}}}var wi=!1;function Ti(e,t,n){if(wi)return e(t,n);wi=!0;try{return e(t)}finally{if(wi=!1,(xi!==null||Si!==null)&&(s4(),xi&&(t=xi,e=Si,Si=xi=null,Ci(t),e)))for(t=0;t<e.length;t++)Ci(e[t])}}function Ei(e,t){var n=e.stateNode;if(n===null)return null;var r=n[wn]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var ea=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,ta=!1;if(ea)try{var na={};Object.defineProperty(na,"passive",{get:function(){ta=!0}}),window.addEventListener(`test`,na,na),window.removeEventListener(`test`,na,na)}catch{ta=!1}var ra=null,ia=null,aa=null;function oa(){if(aa)return aa;var e,t=ia,n=t.length,r,i=`value`in ra?ra.value:ra.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return aa=i.slice(e,1<r?1-r:void 0)}function sa(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode)===0&&t===13&&(e=13):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ca(){return!0}function la(){return!1}function ua(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?ca:la,this.isPropagationStopped=la,this}return C(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=ca)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=ca)},persist:function(){},isPersistent:ca}),t}var da={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},fa=ua(da),pa=C({},da,{view:0,detail:0}),ma=ua(pa),ha,ga,_a,va=C({},pa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:no,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==_a&&(_a&&e.type===`mousemove`?(ha=e.screenX-_a.screenX,ga=e.screenY-_a.screenY):ga=ha=0,_a=e),ha)},movementY:function(e){return`movementY`in e?e.movementY:ga}}),ya=ua(va),ba=ua(C({},va,{dataTransfer:0})),xa=ua(C({},pa,{relatedTarget:0})),Sa=ua(C({},da,{animationName:0,elapsedTime:0,pseudoElement:0})),Ca=ua(C({},da,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),wa=ua(C({},da,{data:0})),Ta={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Ea={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},eo={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function to(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=eo[e])?!!t[e]:!1}function no(){return to}var ro=ua(C({},pa,{key:function(e){if(e.key){var t=Ta[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=sa(e))===13?`Enter`:String.fromCharCode(e):e.type===`keydown`||e.type===`keyup`?Ea[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:no,charCode:function(e){return e.type===`keypress`?sa(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?sa(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),io=ua(C({},va,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),ao=ua(C({},da,{submitter:0})),oo=ua(C({},pa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:no})),so=ua(C({},da,{propertyName:0,elapsedTime:0,pseudoElement:0})),co=ua(C({},va,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),lo=ua(C({},da,{newState:0,oldState:0,source:0})),uo=[9,13,27,32],fo=ea&&`CompositionEvent`in window,po=null;ea&&`documentMode`in document&&(po=document.documentMode);var mo=ea&&`TextEvent`in window&&!po,ho=ea&&(!fo||po&&8<po&&11>=po),go=` `,_o=!1;function vo(e,t){switch(e){case`keyup`:return uo.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function yo(e){return typeof(e=e.detail)==`object`&&`data`in e?e.data:null}var bo=!1;function xo(e,t){switch(e){case`compositionend`:return yo(t);case`keypress`:return t.which===32?(_o=!0,go):null;case`textInput`:return(e=t.data)===go&&_o?null:e;default:return null}}function So(e,t){if(bo)return e===`compositionend`||!fo&&vo(e,t)?(e=oa(),aa=ia=ra=null,bo=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return ho&&t.locale!==`ko`?null:t.data;default:return null}}var Co={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Co[e.type]:t===`textarea`}function To(e,t,n,r){xi?Si?Si.push(r):Si=[r]:xi=r,t=m6(t,`onChange`),0<t.length&&(n=new fa(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Eo=null,es=null;function ts(e){s6(e,0)}function ns(e){if(ti(cr(e)))return e}function rs(e,t){if(e===`change`)return t}var is=!1;if(ea){var as;if(ea){var os=`oninput`in document;if(!os){var ss=document.createElement(`div`);ss.setAttribute(`oninput`,`return;`),os=typeof ss.oninput==`function`}as=os}else as=!1;is=as&&(!document.documentMode||9<document.documentMode)}function cs(){Eo&&(Eo.detachEvent(`onpropertychange`,ls),es=Eo=null)}function ls(e){if(e.propertyName===`value`&&ns(es)){var t=[];To(t,es,e,bi(e)),Ti(ts,t)}}function us(e,t,n){e===`focusin`?(cs(),Eo=t,es=n,Eo.attachEvent(`onpropertychange`,ls)):e===`focusout`&&cs()}function ds(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return ns(es)}function ps(e,t){if(e===`click`)return ns(t)}function hs(e,t){if(e===`input`||e===`change`)return ns(t)}var _s=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t};function vs(e,t){if(_s(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!j.call(t,i)||!_s(e[i],t[i]))return!1}return!0}function F(e){if((e||=typeof document<`u`?document:void 0)===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function ys(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function bs(e,t){var n=ys(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ys(n)}}function xs(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?xs(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ss(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=F(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=F(e.document)}return t}function Cs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var ws=ea&&`documentMode`in document&&11>=document.documentMode,Ts=null,Es=null,ec=null,tc=!1;function nc(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;tc||Ts==null||Ts!==F(r)||(r=Ts,`selectionStart`in r&&Cs(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ec&&vs(ec,r)||(ec=r,r=m6(Es,`onSelect`),0<r.length&&(t=new fa(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Ts)))}function rc(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ic={animationend:rc(`Animation`,`AnimationEnd`),animationiteration:rc(`Animation`,`AnimationIteration`),animationstart:rc(`Animation`,`AnimationStart`),transitionrun:rc(`Transition`,`TransitionRun`),transitionstart:rc(`Transition`,`TransitionStart`),transitioncancel:rc(`Transition`,`TransitionCancel`),transitionend:rc(`Transition`,`TransitionEnd`)},ac={},oc={};ea&&(oc=document.createElement(`div`).style,`AnimationEvent`in window||(delete ic.animationend.animation,delete ic.animationiteration.animation,delete ic.animationstart.animation),`TransitionEvent`in window||delete ic.transitionend.transition);function sc(e){if(ac[e])return ac[e];if(!ic[e])return e;var t=ic[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in oc)return ac[e]=t[n];return e}var cc=sc(`animationend`),lc=sc(`animationiteration`),uc=sc(`animationstart`),dc=sc(`transitionrun`),fc=sc(`transitionstart`),pc=sc(`transitioncancel`),mc=sc(`transitionend`),hc=new Map,gc=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);gc.push(`scrollEnd`);function _c(e,t){hc.set(e,t),mr(t,[e])}var I=0;function vc(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=h2.identifierPrefix;var n=I++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function yc(e){if(e==null||typeof e==`string`)return e;var t=null,n=C2;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function bc(e,t){return e=yc(e),(t=yc(t))==null?e===`auto`?null:e:t===`auto`?null:t}var xc=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Sc=[],Cc=0,wc=0;function Tc(){for(var e=Cc,t=wc=Cc=0;t<e;){var n=Sc[t];Sc[t++]=null;var r=Sc[t];Sc[t++]=null;var i=Sc[t];Sc[t++]=null;var a=Sc[t];if(Sc[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&tl(n,i,a)}}function L(e,t,n,r){Sc[Cc++]=e,Sc[Cc++]=t,Sc[Cc++]=n,Sc[Cc++]=r,wc|=r,e.lanes|=r,(e=e.alternate)!==null&&(e.lanes|=r)}function Ec(e,t,n,r){return L(e,t,n,r),nl(e)}function el(e,t){return L(e,null,null,t),nl(e)}function tl(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,(r=a.alternate)!==null&&(r.childLanes|=n),a.tag===22&&((e=a.stateNode)===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Et(n),e=a.hiddenUpdates,(r=e[i])===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function nl(e){if(50<w2)throw w2=0,T2=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var rl={};function il(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function al(e,t,n,r){return new il(e,t,n,r)}function ol(e){return!(!(e=e.prototype)||!e.isReactComponent)}function sl(e,t){var n=e.alternate;return n===null?(n=al(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function cl(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ll(e,t,n,r,a,o){var s=0;if(typeof(r=e)==`function`)ol(r)&&(s=1);else if(typeof r==`string`)s=r5(e,n,Ee.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case ue:return e=al(31,n,t,a),e.elementType=ue,e.lanes=o,e;case T:return ul(n.children,a,o,t);case ne:s=8,a|=24;break;case re:return e=al(12,n,t,a|2),e.elementType=re,e.lanes=o,e;case oe:return e=al(13,n,t,a),e.elementType=oe,e.lanes=o,e;case se:return e=al(19,n,t,a),e.elementType=se,e.lanes=o,e;case de:case pe:return e=a|32,e=al(30,n,t,e),e.elementType=pe,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case E:s=10;break e;case ie:s=9;break e;case ae:s=11;break e;case ce:s=14;break e;case le:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=al(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function ul(e,t,n,r){return e=al(7,e,r,t),e.lanes=n,e}function dl(e,t,n){return e=al(6,e,null,t),e.lanes=n,e}function fl(e){var t=al(18,null,null,0);return t.stateNode=e,t}function pl(e,t,n){return t=al(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var ml=new WeakMap;function hl(e,t){if(typeof e==`object`&&e){var n=ml.get(e);return n===void 0?(t={value:e,source:t,stack:dt(t)},ml.set(e,t),t):n}return{value:e,source:t,stack:dt(t)}}var gl=[],_l=0,vl=null,yl=0,bl=[],xl=0,Sl=null,Cl=1,wl=``;function Tl(e,t){gl[_l++]=yl,gl[_l++]=vl,vl=e,yl=t}function El(e,t,n){bl[xl++]=Cl,bl[xl++]=wl,bl[xl++]=Sl,Sl=e;var r=Cl;e=wl;var i=32-Et(r)-1;r&=~(1<<i),n+=1;var a=32-Et(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Cl=1<<32-Et(t)+i|n<<i|r,wl=a+e}else Cl=1<<a|n<<i|r,wl=e}function eu(e){e.return!==null&&(Tl(e,1),El(e,1,0))}function tu(e){for(;e===vl;)vl=gl[--_l],gl[_l]=null,yl=gl[--_l],gl[_l]=null;for(;e===Sl;)Sl=bl[--xl],bl[xl]=null,wl=bl[--xl],bl[xl]=null,Cl=bl[--xl],bl[xl]=null}function nu(e,t){bl[xl++]=Cl,bl[xl++]=wl,bl[xl++]=Sl,Cl=t.id,wl=t.overflow,Sl=e}var ru=null,iu=null,R=!1,au=null,ou=!1,su=Error(i(519));function cu(e){throw mu(hl(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),su}function lu(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Cn]=e,t[wn]=r,n){case`dialog`:$(`cancel`,t),$(`close`,t);break;case`iframe`:case`object`:case`embed`:$(`load`,t);break;case`video`:case`audio`:for(n=0;n<a6.length;n++)$(a6[n],t);break;case`source`:$(`error`,t);break;case`img`:case`image`:case`link`:$(`error`,t),$(`load`,t);break;case`details`:$(`toggle`,t);break;case`input`:$(`invalid`,t),ai(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:$(`invalid`,t);break;case`textarea`:$(`invalid`,t),li(t,r.value,r.defaultValue,r.children)}typeof(n=r.children)!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||b6(t.textContent,n)?(r.popover!=null&&($(`beforetoggle`,t),$(`toggle`,t)),r.onScroll!=null&&$(`scroll`,t),r.onScrollEnd!=null&&$(`scrollend`,t),r.onClick!=null&&(t.onclick=vi),t=!0):t=!1,t||cu(e,!0)}function uu(e){for(ru=e.return;ru;)switch(ru.tag){case 5:case 31:case 13:ou=!1;return;case 27:case 3:ou=!0;return;default:ru=ru.return}}function du(e){if(e!==ru)return!1;if(!R)return uu(e),R=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||sb(e.type,e.memoizedProps)),n=!n),n&&iu&&cu(e),uu(e),t===13){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));iu=ix(e)}else if(t===31){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));iu=ix(e)}else t===27?(t=iu,hb(e.type)?(e=rx,rx=null,iu=e):iu=t):iu=ru?nx(e.stateNode.nextSibling):null;return!0}function fu(){iu=ru=null,R=!1}function pu(){var e=au;return e!==null&&(s2===null?s2=e:s2.push.apply(s2,e),au=null),e}function mu(e){au===null?au=[e]:au.push(e)}var hu=Ce(null),gu=null,_u=null;function vu(e,t,n){Te(hu,t._currentValue),t._currentValue=n}function yu(e){e._currentValue=hu.current,we(hu)}function bu(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function xu(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,(c=o.alternate)!==null&&(c.lanes|=n),bu(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if((s=a.return)===null)throw Error(i(341));s.lanes|=n,(o=s.alternate)!==null&&(o.lanes|=n),bu(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,(s=a.alternate)!==null&&(s.lanes|=n),bu(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if((a=s.sibling)!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Su(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if((s=s.memoizedProps)!==null){var c=a.type;_s(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===nt.current){if((s=a.alternate)===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[_5]:e.push(_5))}a=a.return}return e!==null&&xu(t,e,n,r),t.flags|=262144,e!==null}function Cu(e){for(e=e.firstContext;e!==null;){if(!_s(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function wu(e){gu=e,_u=null,(e=e.dependencies)!==null&&(e.firstContext=null)}function Tu(e){return ed(gu,e)}function Eu(e,t){return gu===null&&wu(e),ed(e,t)}function ed(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},_u===null){if(e===null)throw Error(i(308));_u=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else _u=_u.next=t;return n}var td=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},nd=t.unstable_scheduleCallback,rd=t.unstable_NormalPriority,id={$$typeof:E,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ad(){return{controller:new td,data:new Map,refCount:0}}function od(e){e.refCount--,e.refCount===0&&nd(rd,function(){e.controller.abort()})}function sd(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var z=null,cd=null,ld=0,ud=0,dd=null;function fd(e,t){if(cd===null){var n=cd=[];ld=0,ud=e6(),dd={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return ld++,t.then(pd,pd),t}function pd(){if(--ld===0&&(z=null,cd!==null)){dd!==null&&(dd.status=`fulfilled`);var e=cd;cd=null,ud=0,dd=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function md(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var hd=D.S;D.S=function(e,t){if(u2=gt(),typeof t==`object`&&t&&typeof t.then==`function`&&fd(e,t),z!==null)for(var n=m3;n!==null;)sd(n,z),n=n.next;if((n=e.types)!==null){for(var r=m3;r!==null;)sd(r,n),r=r.next;if(ud!==0){(r=z)===null&&(r=z=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}hd!==null&&hd(e,t)};var B=Ce(null);function V(){var e=B.current;return e===null?xy.pooledCache:e}function gd(e,t){t===null?Te(B,B.current):Te(B,t.pool)}function _d(){var e=V();return e===null?null:{parent:id._currentValue,pool:e}}var vd=Error(i(460)),yd=Error(i(474)),bd=Error(i(542)),xd={then:function(){}};function Sd(e){return(e=e.status)===`fulfilled`||e===`rejected`}function Cd(e,t,n){switch((n=e[n])===void 0?e.push(t):n!==t&&(t.then(vi,vi),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ef(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(vi,vi);else{if((e=xy)!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ef(e),e}throw Td=t,vd}}function wd(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Td=e,vd):e}}var Td=null;function Ed(){if(Td===null)throw Error(i(459));var e=Td;return Td=null,e}function ef(e){if(e===vd||e===bd)throw Error(i(483))}var tf=null,nf=0;function rf(e){var t=nf;return nf+=1,tf===null&&(tf=[]),Cd(tf,e,t)}function af(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function of(e,t){throw t.$$typeof===w?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function sf(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=sl(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate)===null?(t.flags|=0x8000002,n):(r=r.index)<n?(t.flags|=2,n):r:(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=dl(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===T?(e=d(e,t,n.props.children,r,n.key),af(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===le&&wd(i)===t.type)?(t=a(t,n.props),af(t,n),t.return=e,t):(t=ll(n.type,n.key,n.props,null,e.mode,r),af(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=pl(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=ul(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=dl(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ee:return n=ll(t.type,t.key,t.props,null,e.mode,n),af(n,t),n.return=e,n;case te:return t=pl(t,e.mode,n),t.return=e,t;case le:return t=wd(t),f(e,t,n)}if(ye(t)||ge(t))return t=ul(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,rf(t),n);if(t.$$typeof===E)return f(e,Eu(e,t),n);of(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ee:return n.key===i?l(e,t,n,r):null;case te:return n.key===i?u(e,t,n,r):null;case le:return n=wd(n),p(e,t,n,r)}if(ye(n)||ge(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,rf(n),r);if(n.$$typeof===E)return p(e,t,Eu(e,n),r);of(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ee:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case te:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case le:return r=wd(r),m(e,t,n,r,i)}if(ye(r)||ge(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,rf(r),i);if(r.$$typeof===E)return m(e,t,n,Eu(t,r),i);of(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),R&&Tl(i,h),l;if(d===null){for(;h<s.length;h++)(d=f(i,s[h],c))!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return R&&Tl(i,h),l}for(d=r(d);h<s.length;h++)(g=m(d,i,h,s[h],c))!==null&&(e&&(_=g.alternate)!==null&&d.delete(_.key===null?h:_.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),R&&Tl(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),R&&Tl(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())(v=f(a,v.value,l))!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return R&&Tl(a,g),u}for(h=r(h);!v.done;g++,v=c.next())(v=m(h,a,g,v.value,l))!==null&&(e&&(_=v.alternate)!==null&&h.delete(_.key===null?g:_.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),R&&Tl(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===T&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case ee:e:{for(var l=o.key;r!==null;){if(r.key===l){if((l=o.type)===T){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),af(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===le&&wd(l)===r.type){n(e,r.sibling),c=a(r,o.props),af(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===T?(c=ul(o.props.children,e.mode,c,o.key),af(c,o),c.return=e,e=c):(c=ll(o.type,o.key,o.props,null,e.mode,c),af(c,o),c.return=e,e=c)}return s(e);case te:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=pl(o,e.mode,c),c.return=e,e=c}return s(e);case le:return o=wd(o),_(e,r,o,c)}if(ye(o))return h(e,r,o,c);if(ge(o)){if(typeof(l=ge(o))!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,rf(o),c);if(o.$$typeof===E)return _(e,r,Eu(e,o),c);of(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=dl(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{nf=0;var i=_(e,t,n,r);return tf=null,i}catch(t){if(t===vd||t===bd)throw t;var a=al(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var cf=sf(!0),lf=sf(!1),uf=!1;function df(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ff(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function pf(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function mf(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,Y&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=nl(e),tl(e,null,n),t}return L(e,r,t,n),nl(e)}function hf(e,t,n){if((t=t.updateQueue)!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,gn(e,n)}}function gf(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if((n=n.firstBaseUpdate)!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else(e=n.lastBaseUpdate)===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var _f=!1;function vf(){if(_f){var e=dd;if(e!==null)throw e}}function yf(e,t,n,r){_f=!1;var i=e.updateQueue;uf=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,(s=u.lastBaseUpdate)!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Z&f)===f:(r&f)===f){f!==0&&f===ud&&(_f=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(typeof(m=h.payload)==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,(f=typeof m==`function`?m.call(g,d,f):m)==null)break e;d=C({},d,f);break e;case 2:uf=!0}}(f=s.callback)!==null&&(e.flags|=64,p&&(e.flags|=8192),(p=i.callbacks)===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if((s=s.next)===null){if((s=i.shared.pending)===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),t2|=o,e.lanes=o,e.memoizedState=d}}function bf(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function xf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)bf(n[e],t)}var Sf=Ce(null),Cf=Ce(0);function wf(e,t){e=Ey,Te(Cf,e),Te(Sf,t),Ey=e|t.baseLanes}function Tf(){Te(Cf,Ey),Te(Sf,Sf.current)}function Ef(){Ey=Cf.current,we(Sf),we(Cf)}var ep=Ce(null),tp=null;function np(e){var t=e.alternate;Te(sp,sp.current&1),Te(ep,e),tp===null&&(t===null||Sf.current!==null||t.memoizedState!==null)&&(tp=e)}function rp(e){Te(sp,sp.current),Te(ep,e),tp===null&&(tp=e)}function ip(e){e.tag===22?(Te(sp,sp.current),Te(ep,e),tp===null&&(tp=e)):ap()}function ap(){Te(sp,sp.current),Te(ep,ep.current)}function op(e){we(ep),tp===e&&(tp=null),we(sp)}var sp=Ce(0);function cp(e,t){Te(ep,ep.current),Te(sp,t)}function lp(e){we(sp),we(ep),tp===e&&(tp=null)}function up(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&((n=n.dehydrated)===null||E8(n)||ex(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var dp=0,H=null,U=null,fp=null,pp=!1,mp=!1,hp=!1,gp=0,_p=0,vp=null,yp=0;function bp(){throw Error(i(321))}function xp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!_s(e[n],t[n]))return!1;return!0}function Sp(e,t,n,r,i,a){return dp=a,H=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,D.H=e===null||e.memoizedState===null?dg:fg,hp=!1,a=n(r,i),hp=!1,mp&&(a=wp(t,n,r,i)),Cp(e),a}function Cp(e){D.H=ug;var t=U!==null&&U.next!==null;if(dp=0,fp=U=H=null,pp=!1,_p=0,vp=null,t)throw Error(i(300));e===null||n_||(e=e.dependencies)!==null&&Cu(e)&&(n_=!0)}function wp(e,t,n,r){H=e;var a=0;do{if(mp&&(vp=null),_p=0,mp=!1,25<=a)throw Error(i(301));if(a+=1,fp=U=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}D.H=pg,o=t(n,r)}while(mp);return o}function Tp(){var e=D.H,t=e.useState()[0];return t=typeof t.then==`function`?im(t):t,e=e.useState()[0],(U===null?null:U.memoizedState)!==e&&(H.flags|=1024),t}function Ep(){var e=gp!==0;return gp=0,e}function em(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function tm(e){if(pp){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}pp=!1}dp=0,fp=U=H=null,mp=!1,_p=gp=0,vp=null}function nm(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fp===null?H.memoizedState=fp=e:fp=fp.next=e,fp}function rm(){if(U===null){var e=H.alternate;e=e===null?null:e.memoizedState}else e=U.next;var t=fp===null?H.memoizedState:fp.next;if(t!==null)fp=t,U=e;else{if(e===null)throw H.alternate===null?Error(i(467)):Error(i(310));U=e,e={memoizedState:U.memoizedState,baseState:U.baseState,baseQueue:U.baseQueue,queue:U.queue,next:null},fp===null?H.memoizedState=fp=e:fp=fp.next=e}return fp}function W(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function im(e){var t=_p;return _p+=1,vp===null&&(vp=[]),e=Cd(vp,e,t),t=H,(fp===null?t.memoizedState:fp.next)===null&&(t=t.alternate,D.H=t===null||t.memoizedState===null?dg:fg),e}function am(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return im(e);if(e.$$typeof===me)return;if(e.$$typeof===E)return Tu(e)}throw Error(i(438,String(e)))}function om(e){var t=null,n=H.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=H.alternate;r!==null&&(r=r.updateQueue)!==null&&(r=r.memoCache)!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})}if(t??={data:[],index:0},n===null&&(n=W(),H.updateQueue=n),n.memoCache=t,(n=t.data[t.index])===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=fe;return t.index++,n}function sm(e,t){return typeof t==`function`?t(e):t}function cm(e){return lm(rm(),U,e)}function lm(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(dp&f)===f:(Z&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===ud&&(d=!0);else if((dp&p)===p){u=u.next,p===ud&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,H.lanes|=p,t2|=p;f=u.action,hp&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,H.lanes|=f,t2|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!_s(o,e.memoizedState)&&(n_=!0,d&&(n=dd)!==null))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function um(e){var t=rm(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);_s(o,t.memoizedState)||(n_=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function dm(e,t,n){var r=H,a=rm(),o=R;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!_s((U||a).memoizedState,n);if(s&&(a.memoizedState=n,n_=!0),a=a.queue,lh(mm.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||fp!==null&&!!(fp.memoizedState.tag&1),ih(e?9:8,{destroy:void 0},pm.bind(null,r,a,n,t),null),e){if(r.flags|=2048,xy===null)throw Error(i(349));o||dp&127||fm(r,t,n)}return n}function fm(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},(t=H.updateQueue)===null?(t=W(),H.updateQueue=t,t.stores=[e]):(n=t.stores)===null?t.stores=[e]:n.push(e)}function pm(e,t,n,r){t.value=n,t.getSnapshot=r,hm(t)&&gm(e)}function mm(e,t,n){return n(function(){hm(t)&&gm(e)})}function hm(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!_s(e,n)}catch{return!0}}function gm(e){var t=el(e,2);t!==null&&n4(t,e,2)}function _m(e){var t=nm();if(typeof e==`function`){var n=e;if(e=n(),hp){Tt(!0);try{n()}finally{Tt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:sm,lastRenderedState:e},t}function vm(e,t,n,r){return e.baseState=n,lm(e,U,typeof r==`function`?r:sm)}function ym(e,t,n,r,a){if(sg(e))throw Error(i(485));if((e=t.action)!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};D.T===null?o.isTransition=!1:n(!0),r(o),(n=t.pending)===null?(o.next=t.pending=o,bm(t,o)):(o.next=n.next,t.pending=n.next=o)}}function bm(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=D.T,o={};o.types=a===null?null:a.types,D.T=o;try{var s=n(i,r),c=D.S;c!==null&&c(o,s),xm(e,t,s)}catch(n){Cm(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),D.T=a}}else try{a=n(i,r),xm(e,t,a)}catch(n){Cm(e,t,n)}}function xm(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Sm(e,t,n)},function(n){return Cm(e,t,n)}):Sm(e,t,n)}function Sm(e,t,n){t.status=`fulfilled`,t.value=n,wm(t),e.state=n,(t=e.pending)!==null&&((n=t.next)===t?e.pending=null:(n=n.next,t.next=n,bm(e,n)))}function Cm(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,wm(t),t=t.next;while(t!==r)}e.action=null}function wm(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Tm(e,t){return t}function Em(e,t){if(R){var n=xy.formState;if(n!==null){e:{var r=H;if(R){if(iu){t:{for(var i=iu,a=ou;i.nodeType!==8;)if(!a||(i=nx(i.nextSibling))===null){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){iu=nx(i.nextSibling),r=i.data===`F!`;break e}}cu(r)}r=!1}r&&(t=n[0])}}return n=nm(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Tm,lastRenderedState:t},n.queue=r,n=ig.bind(null,H,r),r.dispatch=n,r=_m(!1),a=og.bind(null,H,!1,r.queue),r=nm(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=ym.bind(null,H,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function eh(e){return th(rm(),U,e)}function th(e,t,n){if(t=lm(e,t,Tm)[0],e=cm(sm)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=im(t)}catch(e){throw e===vd?bd:e}else r=t;t=rm();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(H.flags|=2048,ih(9,{destroy:void 0},nh.bind(null,i,n),null)),[r,a,e]}function nh(e,t){e.action=t}function rh(e){var t=rm(),n=U;if(n!==null)return th(t,n,e);rm(),t=t.memoizedState,n=rm();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function ih(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},(t=H.updateQueue)===null&&(t=W(),H.updateQueue=t),(n=t.lastEffect)===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function ah(){return rm().memoizedState}function oh(e,t,n,r){var i=nm();H.flags|=e,i.memoizedState=ih(1|t,{destroy:void 0},n,r===void 0?null:r)}function sh(e,t,n,r){var i=rm();r=r===void 0?null:r;var a=i.memoizedState.inst;U!==null&&r!==null&&xp(r,U.memoizedState.deps)?i.memoizedState=ih(t,a,n,r):(H.flags|=e,i.memoizedState=ih(1|t,a,n,r))}function ch(e,t){oh(8390656,8,e,t)}function lh(e,t){sh(2048,8,e,t)}function uh(e){H.flags|=4;var t=H.updateQueue;if(t===null)t=W(),H.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function dh(e){var t=rm().memoizedState;return uh({ref:t,nextImpl:e}),function(){if(Y&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function fh(e,t){return sh(4,2,e,t)}function ph(e,t){return sh(4,4,e,t)}function mh(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function hh(e,t,n){n=n==null?null:n.concat([e]),sh(4,4,mh.bind(null,t,e),n)}function gh(){}function _h(e,t){var n=rm();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&xp(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function vh(e,t){var n=rm();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&xp(t,r[1]))return r[0];if(r=e(),hp){Tt(!0);try{e()}finally{Tt(!1)}}return n.memoizedState=[r,t],r}function yh(e,t,n){return n===void 0||dp&0x40000000&&!(Z&261930)?e.memoizedState=t:(e.memoizedState=n,e=e4(),H.lanes|=e,t2|=e,n)}function bh(e,t,n,r){return _s(n,t)?n:Sf.current===null?!(dp&106)||dp&0x40000000&&!(Z&261930)?(n_=!0,e.memoizedState=n):(e=e4(),H.lanes|=e,t2|=e,t):(e=yh(e,n,r),_s(e,t)||(n_=!0),e)}function xh(e,t,n,r,i){var a=O.p;O.p=a!==0&&8>a?a:8;var o=D.T,s={};s.types=o===null?null:o.types,D.T=s,og(e,!1,t,n);try{var c=i(),l=D.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?ag(e,t,md(c,r),E2(e)):ag(e,t,r,E2(e))}catch(n){ag(e,t,{then:function(){},status:`rejected`,reason:n},E2())}finally{O.p=a,o!==null&&s.types!==null&&(o.types=s.types),D.T=o}}function Sh(){}function Ch(e,t,n,r){if(e.tag!==5)throw Error(i(476));xh(e,wh(e).queue,t,be,n===null?Sh:function(){return Th(e),n(r)})}function wh(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:be,baseState:be,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:sm,lastRenderedState:be},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:sm,lastRenderedState:n},next:null},e.memoizedState=t,(e=e.alternate)!==null&&(e.memoizedState=t),t}function Th(e){var t=wh(e);t.next===null&&(t=e.alternate.memoizedState),ag(e,t.next.queue,{},E2())}function Eh(){return Tu(_5)}function eg(){return rm().memoizedState}function tg(){return rm().memoizedState}function ng(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=E2();e=pf(n);var r=mf(t,e,n);r!==null&&(n4(r,t,n),hf(r,t,n)),t={cache:ad()},e.payload=t;return}t=t.return}}function rg(e,t,n){var r=E2();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},sg(e)?cg(t,n):(n=Ec(e,t,n,r))!==null&&(n4(n,e,r),lg(n,t,r))}function ig(e,t,n){ag(e,t,n,E2())}function ag(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(sg(e))cg(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer)!==null)try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,_s(s,o))return L(e,t,i,0),xy===null&&Tc(),!1}catch{}if((n=Ec(e,t,i,r))!==null)return n4(n,e,r),lg(n,t,r),!0}return!1}function og(e,t,n,r){if(r={lane:2,revertLane:e6(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},sg(e)){if(t)throw Error(i(479))}else(t=Ec(e,n,r,2))!==null&&n4(t,e,2)}function sg(e){var t=e.alternate;return e===H||t!==null&&t===H}function cg(e,t){mp=pp=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function lg(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,gn(e,n)}}var ug={readContext:Tu,use:am,useCallback:bp,useContext:bp,useEffect:bp,useImperativeHandle:bp,useLayoutEffect:bp,useInsertionEffect:bp,useMemo:bp,useReducer:bp,useRef:bp,useState:bp,useDebugValue:bp,useDeferredValue:bp,useTransition:bp,useSyncExternalStore:bp,useId:bp,useHostTransitionStatus:bp,useFormState:bp,useActionState:bp,useOptimistic:bp,useMemoCache:bp,useCacheRefresh:bp,useEffectEvent:bp},dg={readContext:Tu,use:am,useCallback:function(e,t){return nm().memoizedState=[e,t===void 0?null:t],e},useContext:Tu,useEffect:ch,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),oh(4194308,4,mh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return oh(4194308,4,e,t)},useInsertionEffect:function(e,t){oh(4,2,e,t)},useMemo:function(e,t){var n=nm();t=t===void 0?null:t;var r=e();if(hp){Tt(!0);try{e()}finally{Tt(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=nm();if(n!==void 0){var i=n(t);if(hp){Tt(!0);try{n(t)}finally{Tt(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=rg.bind(null,H,e),[r.memoizedState,e]},useRef:function(e){var t=nm();return e={current:e},t.memoizedState=e},useState:function(e){e=_m(e);var t=e.queue,n=ig.bind(null,H,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:gh,useDeferredValue:function(e,t){return yh(nm(),e,t)},useTransition:function(){var e=_m(!1);return e=xh.bind(null,H,e.queue,!0,!1),nm().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=H,a=nm();if(R){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),xy===null)throw Error(i(349));Z&127||fm(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,ch(mm.bind(null,r,o,e),[e]),r.flags|=2048,ih(9,{destroy:void 0},pm.bind(null,r,o,n,t),null),n},useId:function(){var e=nm(),t=xy.identifierPrefix;if(R){var n=wl,r=Cl;n=(r&~(1<<32-Et(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=gp++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=yp++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Eh,useFormState:Em,useActionState:Em,useOptimistic:function(e){var t=nm();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=og.bind(null,H,!0,n),n.dispatch=t,[e,t]},useMemoCache:om,useCacheRefresh:function(){return nm().memoizedState=ng.bind(null,H)},useEffectEvent:function(e){var t=nm(),n={impl:e};return t.memoizedState=n,function(){if(Y&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},fg={readContext:Tu,use:am,useCallback:_h,useContext:Tu,useEffect:lh,useImperativeHandle:hh,useInsertionEffect:fh,useLayoutEffect:ph,useMemo:vh,useReducer:cm,useRef:ah,useState:function(){return cm(sm)},useDebugValue:gh,useDeferredValue:function(e,t){return bh(rm(),U.memoizedState,e,t)},useTransition:function(){var e=cm(sm)[0],t=rm().memoizedState;return[typeof e==`boolean`?e:im(e),t]},useSyncExternalStore:dm,useId:eg,useHostTransitionStatus:Eh,useFormState:eh,useActionState:eh,useOptimistic:function(e,t){return vm(rm(),U,e,t)},useMemoCache:om,useCacheRefresh:tg,useEffectEvent:dh},pg={readContext:Tu,use:am,useCallback:_h,useContext:Tu,useEffect:lh,useImperativeHandle:hh,useInsertionEffect:fh,useLayoutEffect:ph,useMemo:vh,useReducer:um,useRef:ah,useState:function(){return um(sm)},useDebugValue:gh,useDeferredValue:function(e,t){var n=rm();return U===null?yh(n,e,t):bh(n,U.memoizedState,e,t)},useTransition:function(){var e=um(sm)[0],t=rm().memoizedState;return[typeof e==`boolean`?e:im(e),t]},useSyncExternalStore:dm,useId:eg,useHostTransitionStatus:Eh,useFormState:rh,useActionState:rh,useOptimistic:function(e,t){var n=rm();return U===null?(n.baseState=e,[e,n.queue.dispatch]):vm(n,U,e,t)},useMemoCache:om,useCacheRefresh:tg,useEffectEvent:dh};function mg(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:C({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var hg={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=E2(),i=pf(r);i.payload=t,n!=null&&(i.callback=n),(t=mf(e,i,r))!==null&&(n4(t,e,r),hf(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=E2(),i=pf(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),(t=mf(e,i,r))!==null&&(n4(t,e,r),hf(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=E2(),r=pf(n);r.tag=2,t!=null&&(r.callback=t),(t=mf(e,r,n))!==null&&(n4(t,e,n),hf(t,e,n))}};function gg(e,t,n,r,i,a,o){return typeof(e=e.stateNode).shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!vs(n,r)||!vs(i,a):!0}function _g(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&hg.enqueueReplaceState(t,t.state,null)}function vg(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=C({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function yg(e){xc(e)}function bg(e){console.error(e)}function xg(e){xc(e)}function Sg(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Cg(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function wg(e,t,n){return n=pf(n),n.tag=3,n.payload={element:null},n.callback=function(){Sg(e,t)},n}function Tg(e){return e=pf(e),e.tag=3,e}function Eg(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Cg(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Cg(t,n,r),typeof i!=`function`&&(p2===null?p2=new Set([this]):p2.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function e_(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if((t=n.alternate)!==null&&Su(t,n,a,!0),(n=ep.current)!==null){switch(n.tag){case 31:case 13:case 19:return tp===null?m4():n.alternate===null&&e2===0&&(e2=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===xd?n.flags|=16384:((t=n.updateQueue)===null?n.updateQueue=new Set([r]):t.add(r),l3(e,r,a)),!1;case 22:return n.flags|=65536,r===xd?n.flags|=16384:((t=n.updateQueue)===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue)===null?t.retryQueue=new Set([r]):n.add(r),l3(e,r,a)),!1}throw Error(i(435,n.tag))}return l3(e,r,a),m4(),!1}if(R)return(t=ep.current)===null?(r!==su&&(t=Error(i(423),{cause:r}),mu(hl(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=hl(r,n),a=wg(e.stateNode,r,a),gf(e,a),e2!==4&&(e2=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==su&&(e=Error(i(422),{cause:r}),mu(hl(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=hl(o,n),o2===null?o2=[o]:o2.push(o),e2!==4&&(e2=2),t===null)return!0;r=hl(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=wg(n.stateNode,r,e),gf(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(p2===null||!p2.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Tg(a),Eg(a,e,n,r),gf(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var t_=Error(i(461)),n_=!1;function r_(e,t,n,r){t.child=e===null?lf(t,null,n,r):cf(t,e.child,n,r)}function i_(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return wu(t),r=Sp(e,t,n,o,a,i),s=Ep(),e!==null&&!n_?(em(e,t,i),a1(e,t,i)):(R&&s&&eu(t),t.flags|=1,r_(e,t,r,i),t.child)}function a_(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!ol(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,o_(e,t,a,r,i)):(e=ll(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!o1(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?vs:n,n(o,r)&&e.ref===t.ref)return a1(e,t,i)}return t.flags|=1,e=sl(a,r),e.ref=t.ref,e.return=t,t.child=e}function o_(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(vs(a,r)&&e.ref===t.ref){if(n_=!1,t.pendingProps=r=a,o1(e,i))e.flags&131072&&(n_=!0);else return t.lanes=e.lanes,a1(e,t,i)}}return m_(e,t,n,r,i)}function s_(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return l_(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&gd(t,a===null?null:a.cachePool),a===null?Tf():wf(t,a),ip(t);else return r=t.lanes=536870912,l_(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&gd(t,null),Tf(),ap()):(gd(t,a.cachePool),wf(t,a),ap(),t.memoizedState=null);return r_(e,t,i,n),t.child}function c_(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function l_(e,t,n,r,i){var a=V();return a=a===null?null:{parent:id._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&gd(t,null),Tf(),ip(t),e!==null&&Su(e,t,r,!0),t.childLanes=i,null}function u_(e,t){return t=C_({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function d_(e,t,n){return cf(t,e.child,null,n),e=u_(t,t.pendingProps),e.flags|=2,op(t),t.memoizedState=null,e}function f_(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(R){if(r.mode===`hidden`)return e=u_(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},c_(null,e);if(rp(t),(e=iu)?(e=T8(e,ou),(e=e!==null&&e.data===`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:Sl===null?null:{id:Cl,overflow:wl},retryLane:536870912,hydrationErrors:null},n=fl(e),n.return=t,t.child=n,ru=t,iu=null)):e=null,e===null)throw cu(t);return t.lanes=536870912,null}return u_(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(rp(t),a){if(t.flags&256)t.flags&=-257,t=d_(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(n_||Su(e,t,n,!1),a=(n&e.childLanes)!==0,n_||a){if(Sf.current===null){if((r=xy)!==null&&(s=_n(r,n))!==0&&s!==o.retryLane)throw o.retryLane=s,el(e,s),n4(r,e,s),t_;m4()}t=d_(e,t,n)}else e=o.treeContext,iu=nx(s.nextSibling),ru=t,R=!0,au=null,ou=!1,e!==null&&nu(t,e),t=u_(t,r),t.flags|=0x8001000;return t}return e=sl(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function p_(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function m_(e,t,n,r,i){return wu(t),n=Sp(e,t,n,r,void 0,i),r=Ep(),e!==null&&!n_?(em(e,t,i),a1(e,t,i)):(R&&r&&eu(t),t.flags|=1,r_(e,t,n,i),t.child)}function h_(e,t,n,r,i,a){return wu(t),t.updateQueue=null,n=wp(t,r,n,i),Cp(e),r=Ep(),e!==null&&!n_?(em(e,t,a),a1(e,t,a)):(R&&r&&eu(t),t.flags|=1,r_(e,t,n,a),t.child)}function g_(e,t,n,r,i){if(wu(t),t.stateNode===null){var a=rl,o=n.contextType;typeof o==`object`&&o&&(a=Tu(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=hg,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},df(t),o=n.contextType,a.context=typeof o==`object`&&o?Tu(o):rl,a.state=t.memoizedState,typeof(o=n.getDerivedStateFromProps)==`function`&&(mg(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&hg.enqueueReplaceState(a,a.state,null),yf(t,r,a,i),vf(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=vg(n,s);a.props=c;var l=a.context,u=n.contextType;o=rl,typeof u==`object`&&u&&(o=Tu(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&_g(t,a,r,o),uf=!1;var f=t.memoizedState;a.state=f,yf(t,r,a,i),vf(),l=t.memoizedState,s||f!==l||uf?(typeof d==`function`&&(mg(t,n,d,r),l=t.memoizedState),(c=uf||gg(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,ff(e,t),o=t.memoizedProps,u=vg(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=rl,typeof l==`object`&&l&&(c=Tu(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&_g(t,a,r,c),uf=!1,f=t.memoizedState,a.state=f,yf(t,r,a,i),vf();var p=t.memoizedState;o!==d||f!==p||uf||e!==null&&e.dependencies!==null&&Cu(e.dependencies)?(typeof s==`function`&&(mg(t,n,s,r),p=t.memoizedState),(u=uf||gg(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Cu(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,p_(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=cf(t,e.child,null,i),t.child=cf(t,null,n,i)):r_(e,t,n,i),t.memoizedState=a.state,e=t.child):e=a1(e,t,i),e}function __(e,t,n,r){return fu(),t.flags|=256,r_(e,t,n,r),t.child}var v_={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function y_(e){return{baseLanes:e,cachePool:_d()}}function b_(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=i2),e}function x_(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(sp.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(R){if(i?np(t):ap(),(e=iu)?(e=T8(e,ou),(e=e!==null&&e.data!==`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:Sl===null?null:{id:Cl,overflow:wl},retryLane:536870912,hydrationErrors:null},n=fl(e),n.return=t,t.child=n,ru=t,iu=null)):e=null,e===null)throw cu(t);return t.lanes=ex(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(ap(),i=t.mode,a=C_({mode:`hidden`,children:a},i),r=ul(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=y_(n),r.childLanes=b_(e,o,n),t.memoizedState=v_,c_(null,r)):(np(t),S_(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return T_(e,t,a,o,r,c,s,n)}return i?(ap(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=sl(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=ul(i,a,n,null),i.flags|=2):i=sl(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,c_(null,r),r=t.child,(i=e.child.memoizedState)===null?i=y_(n):((a=i.cachePool)===null?a=_d():(s=id._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=b_(e,o,n),t.memoizedState=v_,c_(e.child,r)):(np(t),n=e.child,e=n.sibling,n=sl(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&((o=t.deletions)===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function S_(e,t){return t=C_({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function C_(e,t){return e=al(22,e,null,t),e.lanes=0,e}function w_(e,t,n){return cf(t,e.child,null,n),e=S_(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function T_(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(np(t),t.flags&=-257,w_(e,t,c)):t.memoizedState===null?(ap(),o=a.fallback,s=t.mode,a=C_({mode:`visible`,children:a.children},s),o=ul(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,cf(t,e.child,null,c),a=t.child,a.memoizedState=y_(c),a.childLanes=b_(e,r,c),t.memoizedState=v_,c_(null,a)):(ap(),t.child=e.child,t.flags|=128,null);if(np(t),ex(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return(r=l)!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,mu({value:a,source:null,stack:null})),w_(e,t,c)}if(n_||Su(e,t,c,!1),r=(c&e.childLanes)!==0,n_||r){if(Sf.current!==null)return w_(e,t,c);if((r=xy)!==null&&(a=_n(r,c))!==0&&a!==s.retryLane)throw s.retryLane=a,el(e,a),n4(r,e,a),t_;return E8(o)||m4(),w_(e,t,c)}return E8(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,iu=nx(o.nextSibling),ru=t,R=!0,au=null,ou=!1,e!==null&&nu(t,e),t=S_(t,a.children),t.flags|=0x8001000,t)}function E_(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),bu(e.return,t,n)}function e1(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&up(n)===null&&(t=e),e=e.sibling}return t}function t1(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function n1(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function r1(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=sp.current;if(t.flags&128)return cp(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,cp(t,o),i===`backwards`&&e!==null?(n1(e),r_(e,t,r,n),n1(e)):r_(e,t,r,n),r=R?yl:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&E_(e,n,t);else if(e.tag===19)E_(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:(n=e1(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,n1(t)),t1(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if((e=i.alternate)!==null&&up(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}t1(t,!0,n,null,a,r);break;case`together`:t1(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:(n=e1(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),t1(t,!1,i,n,a,r)}return t.child}function i1(e,t,n){var r=t.pendingProps;return vu(t,t.type,r.value),r_(e,t,r.children,n),t.child}function a1(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),t2|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Su(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=sl(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=sl(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function o1(e,t){return(e.lanes&t)!==0||!!((e=e.dependencies)!==null&&Cu(e))}function s1(e,t,n){switch(t.tag){case 3:rt(t,t.stateNode.containerInfo),vu(t,id,e.memoizedState.cache),fu();break;case 27:case 5:at(t);break;case 4:rt(t,t.stateNode.containerInfo);break;case 10:vu(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,rp(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return np(t),t.flags|=128,null;r=Su(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?x_(e,t,n):(np(t),(e=a1(e,t,n))===null?null:e.sibling)}np(t);break;case 19:if(t.flags&128)return r1(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Su(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return r1(e,t,n);t.flags|=128}if((i=t.memoizedState)!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),cp(t,sp.current),r)break;return null;case 22:return t.lanes=0,s_(e,t,n,t.pendingProps);case 24:vu(t,id,e.memoizedState.cache)}return a1(e,t,n)}function c1(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)n_=!0;else{if(!o1(e,n)&&!(t.flags&128))return n_=!1,s1(e,t,n);n_=!!(e.flags&131072)}}else n_=!1,R&&t.flags&1048576&&El(t,yl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=wd(t.elementType),t.type=e,typeof e==`function`)ol(e)?(r=vg(e,r),t.tag=1,t=g_(null,t,e,r,n)):(t.tag=0,t=m_(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===ae){t.tag=11,t=i_(null,t,e,r,n);break e}if(a===ce){t.tag=14,t=a_(null,t,e,r,n);break e}if(a===E){t.tag=10,t.type=e,t=i1(null,t,n);break e}}throw t=ve(e)||e,Error(i(306,t,``))}}return t;case 0:return m_(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=vg(r,t.pendingProps),g_(e,t,r,a,n);case 3:e:{if(rt(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,ff(e,t),yf(t,r,null,n);var s=t.memoizedState;if(r=s.cache,vu(t,id,r),r!==o.cache&&xu(t,[id],n,!0),vf(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=__(e,t,r,n);break e}if(r!==a){a=hl(Error(i(424)),t),mu(a),t=__(e,t,r,n);break e}for(e=(e=t.stateNode.containerInfo).nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,iu=nx(e.firstChild),ru=t,R=!0,au=null,ou=!0,n=lf(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(fu(),r===a){t=a1(e,t,n);break e}r_(e,t,r,n)}t=t.child}return t;case 26:return p_(e,t),e===null?(n=gx(t.type,null,t.pendingProps,null))?t.memoizedState=n:R||(t.stateNode=ob(t.type,t.pendingProps,tt.current,t)):t.memoizedState=gx(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return at(t),e===null&&R&&(r=t.stateNode=sx(t.type,t.pendingProps,tt.current),ru=t,ou=!0,a=iu,hb(t.type)?(rx=a,iu=nx(r.firstChild)):iu=a),r_(e,t,t.pendingProps.children,n),p_(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&R&&((a=r=iu)&&((r=C8(r,t.type,t.pendingProps,ou))===null?a=!1:(t.stateNode=r,ru=t,iu=nx(r.firstChild),ou=!1,a=!0)),a||cu(t)),at(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,sb(a,o)?r=null:s!==null&&sb(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=Sp(e,t,Tp,null,null,n),_5._currentValue=a),p_(e,t),r_(e,t,r,n),t.child;case 6:return e===null&&R&&((e=n=iu)&&((n=w8(n,t.pendingProps,ou))===null?e=!1:(t.stateNode=n,ru=t,iu=null,e=!0)),e||cu(t)),null;case 13:return x_(e,t,n);case 4:return rt(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=cf(t,null,r,n):r_(e,t,r,n),t.child;case 11:return i_(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,p_(e,t),r_(e,t,r,n),t.child;case 8:case 12:return r_(e,t,t.pendingProps.children,n),t.child;case 10:return i1(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,wu(t),a=Tu(a),r=r(a),t.flags|=1,r_(e,t,r,n),t.child;case 14:return a_(e,t,t.type,t.pendingProps,n);case 15:return o_(e,t,t.type,t.pendingProps,n);case 19:return r1(e,t,n);case 31:return f_(e,t,n);case 22:return s_(e,t,n,t.pendingProps);case 24:return wu(t),r=Tu(id),e===null?((a=V())===null&&(a=xy,o=ad(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},df(t),vu(t,id,a)):((e.lanes&n)!==0&&(ff(e,t),yf(t,null,null,n),vf()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,vu(t,id,r),r!==a.cache&&xu(t,[id],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),vu(t,id,r))),r_(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),(r=t.pendingProps).name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:R&&eu(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:p_(e,t),r_(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function l1(e){e.flags|=4}function u1(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?i5(t,r):i5(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(d4())e.flags|=8192;else throw Td=xd,yd}}else e.flags&=-16777217}function d1(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!a5(t)){if(d4())e.flags|=8192;else throw Td=xd,yd}}function f1(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:dn(),e.lanes|=t,a2|=t)}function G(e,t){if(!R)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function K(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function p1(e,t,n){var r=t.pendingProps;switch(tu(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return K(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),yu(id),it(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(du(t)?l1(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,pu())),K(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(l1(t),o===null?(K(t),u1(t,a,null,r,n)):(K(t),d1(t,o))):o?o===e.memoizedState?(K(t),t.flags&=-16777217):(l1(t),K(t),d1(t,o)):((e=e.memoizedProps)!==r&&l1(t),K(t),u1(t,a,e,r,n)),null;case 27:if(ot(t),n=tt.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&l1(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return K(t),t.subtreeFlags&=-33554433,null}e=Ee.current,du(t)?lu(t,e):(e=sx(a,r,n),t.stateNode=e,l1(t))}return K(t),t.subtreeFlags&=-33554433,null;case 5:if(ot(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&l1(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return K(t),t.subtreeFlags&=-33554433,null}if(o=Ee.current,du(t))lu(t,o);else{var s=rb(tt.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[Cn]=t,o[wn]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,C6(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&l1(t)}}return K(t),t.subtreeFlags&=-33554433,u1(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&l1(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=tt.current,du(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,(a=ru)!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[Cn]=t,(e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||b6(e.nodeValue,n)))||cu(t,!0)}else e=rb(e).createTextNode(r),e[Cn]=t,t.stateNode=e}return K(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=du(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(557));e[Cn]=t}else fu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;K(t),e=!1}else n=pu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(op(t),t):(op(t),null);if(t.flags&128)throw Error(i(558))}return K(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=du(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,!(a=a===null?null:a.dehydrated))throw Error(i(317));a[Cn]=t}else fu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;K(t),a=!1}else a=pu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(op(t),t):(op(t),null)}return op(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),f1(t,t.updateQueue),K(t),null);case 4:return it(),e===null&&u6(t.stateNode.containerInfo),t.flags|=67108864,K(t),null;case 10:return yu(t.type),K(t),null;case 19:if(lp(t),(r=t.memoizedState)===null)return K(t),null;if(a=!!(t.flags&128),(o=r.rendering)===null){if(a)G(r,!1);else{if(e2!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if((o=up(e))!==null){for(t.flags|=128,G(r,!1),e=o.updateQueue,t.updateQueue=e,f1(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)cl(n,e),n=n.sibling;return cp(t,sp.current&1|2),R&&Tl(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&gt()>d2&&(t.flags|=128,a=!0,G(r,!1),t.lanes=4194304)}}else{if(!a){if((e=up(o))!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,f1(t,e),G(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!R)return K(t),null}else 2*gt()-r.renderingStartTime>d2&&n!==536870912&&(t.flags|=128,a=!0,G(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):((e=r.last)===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=gt(),e.sibling=null,o=sp.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||R?cp(t,o):(n=o,Te(ep,t),Te(sp,n),tp===null&&(tp=t)),R&&Tl(t,r.treeForkCount),e}return K(t),null;case 22:case 23:return op(t),Ef(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(K(t),t.subtreeFlags&6&&(t.flags|=8192)):K(t),(n=t.updateQueue)!==null&&f1(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&we(B),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),yu(id),K(t),null;case 25:return null;case 30:return t.flags|=33554432,K(t),null}throw Error(i(156,t.tag))}function m1(e,t){switch(tu(t),t.tag){case 1:return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 3:return yu(id),it(),(e=t.flags)&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ot(t),null;case 31:if(t.memoizedState!==null){if(op(t),t.alternate===null)throw Error(i(340));fu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 13:if(op(t),(e=t.memoizedState)!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));fu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 19:return lp(t),(e=t.flags)&65536?(t.flags=e&-65537|128,(e=t.memoizedState)!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return it(),null;case 10:return yu(t.type),null;case 22:case 23:return op(t),Ef(),e!==null&&we(B),(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 24:return yu(id),null;default:return null}}function h1(e,t){switch(tu(t),t.tag){case 3:yu(id),it();break;case 26:case 27:case 5:ot(t);break;case 4:it();break;case 31:t.memoizedState!==null&&op(t);break;case 13:op(t);break;case 19:lp(t);break;case 10:yu(t.type);break;case 22:case 23:op(t),Ef(),e!==null&&we(B);break;case 24:yu(id)}}function g1(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){c3(t,t.return,e)}}function _1(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){c3(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){c3(t,t.return,e)}}function v1(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{xf(t,n)}catch(t){c3(e,e.return,t)}}}function y1(e,t,n){n.props=vg(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){c3(e,t,n)}}function b1(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=vc(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=e8(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new t8(e);d(e.child,!1,v8,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){c3(e,t,n)}}function x1(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){c3(e,t,n)}finally{e.refCleanup=null,(e=e.alternate)!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){c3(e,t,n)}else n.current=null}}function S1(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)b8(e.stateNode,t[n])}function C1(e){for(var t=e.return;t!==null&&(E1(t)&&b8(e.stateNode,t.stateNode),!T1(t));)t=t.return}function w1(e){for(var t=e.return;t!==null&&(E1(t)&&x8(e.stateNode,t.stateNode),!T1(t));)t=t.return}function T1(e){return e.tag===5||e.tag===3||e.tag===27}function E1(e){return e&&e.tag===7&&e.stateNode!==null}function e0(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){c3(e,e.return,t)}}function t0(e,t,n){try{var r=e.stateNode;T6(r,e.type,n,t),r[wn]=t}catch(t){c3(e,e.return,t)}}function n0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&hb(e.type)||e.tag===4}function r0(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||n0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&hb(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function i0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):((t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).appendChild(i),(n=n._reactRootContainer)!=null||t.onclick!==null||(t.onclick=vi)),S1(e,r),P=!0;else if(i!==4&&(i===27&&(S1(e,r),r=null,hb(e.type)&&(n=e.stateNode,t=null)),(e=e.child)!==null))for(i0(e,t,n,r),e=e.sibling;e!==null;)i0(e,t,n,r),e=e.sibling}function a0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),S1(e,r),P=!0;else if(i!==4&&(i===27&&(S1(e,r),r=null,hb(e.type)&&(n=e.stateNode)),(e=e.child)!==null))for(a0(e,t,n,r),e=e.sibling;e!==null;)a0(e,t,n,r),e=e.sibling}function q(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);C6(t,r,n),t[Cn]=e,t[wn]=n}catch(t){c3(e,e.return,t)}}var o0=!1,s0=null;function c0(e){(e.tag===30||e.subtreeFlags&33554432)&&(o0=!0)}var l0=null;function u0(){var e=l0;return l0=null,e}var d0=0;function f0(e,t,n,r,i){return d0=0,p0(e.child,t,n,r,i)}function p0(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=xb(o);r.push(s),s.view&&(a=!0)}else a||xb(o).view&&(a=!0);o0=!0,vb(o,d0===0?t:t+`_`+d0,n),d0++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||p0(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function m0(e,t){for(;e!==null;)e.tag===5?yb(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||m0(e.child,t),e=e.sibling}function h0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(h0(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;(t=bc(t.default,t.share))!==`none`&&(f0(e,n,t,null,!1)||m0(e.child,!1))}e=e.sibling}}function g0(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=vc(r,n),a=bc(r.default,n.paired?r.share:r.enter);a===`none`?h0(e):f0(e,i,a,null,!1)?(h0(e),n.paired||t||t4(e,r.onEnter)):m0(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)g0(e,t),e=e.sibling;else h0(e)}function _0(e){if(s0!==null&&s0.size!==0){var t=s0;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=bc(n.default,n.share);if(a!==`none`&&(f0(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,t4(e,n.onShare)):m0(e.child,!1)),t.delete(r),t.size===0)break}}}_0(e)}e=e.sibling}}}function v0(e){if(e.tag===30){var t=e.memoizedProps,n=vc(t,e.stateNode),r=s0===null?void 0:s0.get(n),i=bc(t.default,r===void 0?t.exit:t.share);i!==`none`&&(f0(e,n,i,null,!1)?r===void 0?t4(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,s0.delete(n),t4(e,t.onShare)):m0(e.child,!1)),s0!==null&&_0(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)v0(e),e=e.sibling;else s0!==null&&_0(e)}function y0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=vc(t,e.stateNode);t=bc(t.default,t.update),e.flags&=-5,t!==`none`&&f0(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&y0(e);e=e.sibling}}function b0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,m0(e.child,!1))}b0(e)}e=e.sibling}}function x0(e){if(e.tag===30)e.stateNode.paired=null,m0(e.child,!1),b0(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)x0(e),e=e.sibling;else b0(e)}function S0(e){for(e=e.child;e!==null;)e.tag===30?m0(e.child,!1):e.subtreeFlags&33554432&&S0(e),e=e.sibling}function C0(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&d0<a.length){var l=a[d0],u=xb(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&vb(c,d0===0?n:n+`_`+d0,i),s&&e.flags&4||(l0===null&&(l0=[]),l0.push(c,d0===0?r:r+`_`+d0,t.memoizedProps)),d0++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:C0(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function w0(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=vc(n,r),a=bc(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(Sb)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;d0=0,i=C0(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||t4(e,n.onUpdate))}else e.subtreeFlags&33554432&&w0(e,t);e=e.sibling}}var T0=!1,J=!1,E0=!1,ev=!1,tv=typeof WeakSet==`function`?WeakSet:Set,nv=null,rv=!1,iv=!1,av=!1,ov=!1;function sv(e,t,n){if(e=e.containerInfo,tb=T5,e=Ss(e),Cs(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(nb={focusedElem:e,selectionRange:r},T5=!1,n=(n&335544064)===n,nv=t,t=n?9270:1024;nv!==null;){if(e=nv,n&&(r=e.deletions)!==null)for(a=0;a<r.length;a++)n&&v0(r[a]);if(e.alternate===null&&e.flags&2)n&&c0(e),cv(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&v0(r),cv(n);continue}if(r!==null&&r.memoizedState!==null){n&&c0(e),cv(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,nv=r):(n&&y0(e),cv(n))}}s0=null}function cv(e){for(;nv!==null;){var t=nv,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=vg(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){c3(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,(n=r.nodeType)===9)S8(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:S8(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=vc(r.memoizedProps,r.stateNode),a=t.memoizedProps,(a=bc(a.default,a.update))!==`none`&&f0(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if((r=t.sibling)!==null){r.return=t.return,nv=r;break}nv=t.return}}function lv(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:ny(e,n),r&4&&g1(5,n);break;case 1:if(ny(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){c3(n,n.return,e)}else{var i=vg(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){c3(n,n.return,e)}}}r&64&&v1(n),r&512&&b1(n,n.return);break;case 3:if(ny(e,n),r&64&&(e=n.updateQueue)!==null){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{xf(e,t)}catch(e){c3(n,n.return,e)}}break;case 27:t===null&&r&4&&q(n);case 26:case 5:ny(e,n),t===null&&r&4&&e0(n),r&512&&b1(n,n.return);break;case 12:ny(e,n);break;case 31:ny(e,n),r&4&&vv(e,n);break;case 13:ny(e,n),r&4&&yv(e,n),r&64&&(e=n.memoizedState)!==null&&(e=e.dehydrated)!==null&&(n=f3.bind(null,n),tx(e,n));break;case 22:if(!(r=n.memoizedState!==null||T0)){var a=t!==null&&t.memoizedState!==null||J;t=T0,i=J,T0=r,(J=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),iy(e,n,r)):ny(e,n),T0=t,J=i}break;case 30:ny(e,n),r&512&&b1(n,n.return);break;case 7:r&512&&b1(n,n.return);default:ny(e,n)}}function uv(e,t){for(e=e.child;e!==null;)dv(e,t),e=e.sibling}function dv(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){c3(e,e.return,t)}fv(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,P=!0}catch(t){c3(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?_b(s,!0):_b(e.stateNode,!1)}catch(t){c3(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&uv(e,t);break;default:uv(e,t)}}function fv(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:dv(n,r);break e;case 22:n.memoizedState===null&&fv(n,r);break e;default:fv(n,r)}}e=e.sibling}}function pv(e){var t=e.alternate;t!==null&&(e.alternate=null,pv(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode)!==null&&ar(t),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var mv=null,hv=!1;function gv(e,t,n){for(n=n.child;n!==null;)_v(e,t,n),n=n.sibling}function _v(e,t,n){if(wt&&typeof wt.onCommitFiberUnmount==`function`)try{wt.onCommitFiberUnmount(Ct,n)}catch{}switch(n.tag){case 26:J||x1(n,t),gv(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!J&&(n=n.stateNode).parentNode.removeChild(n);break;case 27:J||x1(n,t),w1(n);var r=mv,i=hv;hb(n.type)&&(mv=n.stateNode,hv=!1),gv(e,t,n),cx(n.stateNode,n.type,n.memoizedProps),mv=r,hv=i;break;case 5:J||x1(n,t),w1(n);case 6:if(n.tag===6&&w1(n),r=mv,i=hv,mv=null,gv(e,t,n),mv=r,hv=i,mv!==null){if(hv)try{(mv.nodeType===9?mv.body:mv.nodeName===`HTML`?mv.ownerDocument.body:mv).removeChild(n.stateNode),P=!0}catch(e){c3(n,t,e)}else try{mv.removeChild(n.stateNode),P=!0}catch(e){c3(n,t,e)}}break;case 18:mv!==null&&(hv?(e=mv,gb(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),w7(e)):gb(mv,n.stateNode));break;case 4:r=mv,i=hv,mv=n.stateNode.containerInfo,hv=!0,gv(e,t,n),mv=r,hv=i;break;case 0:case 11:case 14:case 15:_1(2,n,t),J||_1(4,n,t),gv(e,t,n);break;case 1:J||(x1(n,t),typeof(r=n.stateNode).componentWillUnmount==`function`&&y1(n,t,r)),gv(e,t,n);break;case 21:gv(e,t,n);break;case 22:J=(r=J)||n.memoizedState!==null,gv(e,t,n),J=r;break;case 30:x1(n,t),gv(e,t,n);break;case 7:J||x1(n,t),gv(e,t,n);break;default:gv(e,t,n)}}function vv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null){e=e.dehydrated;try{w7(e)}catch(e){c3(t,t.return,e)}}}function yv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null&&(e=e.dehydrated)!==null)try{w7(e)}catch(e){c3(t,t.return,e)}}function bv(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new tv),t;case 22:return e=e.stateNode,(t=e._retryCache)===null&&(t=e._retryCache=new tv),t;default:throw Error(i(435,e.tag))}}function xv(e,t){var n=bv(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=p3.bind(null,e,t);t.then(r,r)}})}function Sv(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(hb(l.type)){mv=l.stateNode,hv=!1;break e}break;case 5:mv=l.stateNode,hv=!1;break e;case 3:case 4:mv=l.stateNode.containerInfo,hv=!0;break e}l=l.return}if(mv===null)throw Error(i(160));_v(s,c,o),mv=null,hv=!1,(s=o.alternate)!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)wv(t,e,n),t=t.sibling}var Cv=null;function wv(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,(r=r===null?null:r.events)!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Sv(t,e,n),Tv(e),a&4&&(_1(3,e,e.return),g1(3,e),_1(5,e,e.return));break;case 1:Sv(t,e,n),Tv(e),a&512&&(J||r===null||x1(r,r.return)),a&64&&T0&&(e=e.updateQueue)!==null&&(t=e.callbacks)!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t));break;case 26:if(o=Cv,Sv(t,e,n),Tv(e),a&512&&(J||r===null||x1(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(T0)e.stateNode=ob(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:(!(r=a.getElementsByTagName(`title`)[0])||r[rr]||r[Cn]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),C6(r,t,n),r[Cn]=e,ur(r),t=r;break e;case`link`:if(o=t5(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),C6(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=t5(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),C6(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[Cn]=e,ur(r),t=r}e.stateNode=t}}else T0||n5(o,e.type,e.stateNode)}else e.stateNode=Cx(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&t0(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode)===null||J||t.parentNode.removeChild(t):a.count--,n===null?T0||n5(o,e.type,e.stateNode):Cx(o,n,e.memoizedProps))}break;case 27:Sv(t,e,n),Tv(e),a&512&&(J||r===null||x1(r,r.return)),r!==null&&a&4&&t0(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=E0,E0=!1,Sv(t,e,n),E0=o,Tv(e),a&512&&(J||r===null||x1(r,r.return)),e.flags&32){t=e.stateNode;try{ui(t,``),P=!0}catch(t){c3(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,t0(e,t,r===null?t:r.memoizedProps)),a&1024&&(ev=!0);break;case 6:if(Sv(t,e,n),Tv(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,P=!0}catch(t){c3(e,e.return,t)}}break;case 3:if(P=!1,e5=null,o=Cv,Cv=fx(t.containerInfo),Sv(t,e,n),Cv=o,Tv(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{w7(t.containerInfo)}catch(t){c3(e,e.return,t)}ev&&(ev=!1,Ev(e)),P=!1;break;case 4:a=E0,E0=T0,r=br(),o=Cv,Cv=fx(e.stateNode.containerInfo),Sv(t,e,n),Tv(e),Cv=o,P&&iv&&(av=!0),P=r,E0=a;break;case 12:Sv(t,e,n),Tv(e);break;case 31:Sv(t,e,n),Tv(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,xv(e,t));break;case 13:Sv(t,e,n),Tv(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(l2=gt()),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,xv(e,t));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=T0,l=J,u=E0;T0=c||o,E0=u||o,J=l||s,Sv(t,e,n),J=l,E0=u,T0=c,Tv(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||T0||J||(t=s||J,n=T0,r=J,T0=o||T0,J=t,ry(e,2),T0=n,J=r),!o&&E0||uv(e,o)),a&4&&(t=e.updateQueue)!==null&&(n=t.retryQueue)!==null&&(t.retryQueue=null,xv(e,n));break;case 19:Sv(t,e,n),Tv(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,xv(e,t));break;case 30:a&512&&(J||r===null||x1(r,r.return)),a=br(),o=iv,s=(n&335544064)===n,c=e.memoizedProps,iv=s&&bc(c.default,c.update)!==`none`,Sv(t,e,n),Tv(e),s&&r!==null&&P&&(e.flags|=4),iv=o,P=a;break;case 21:break;case 7:a&512&&(J||r===null||x1(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Sv(t,e,n),Tv(e)}}function Tv(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(n0(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(E1(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(T1(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;a0(e,r0(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(ui(l,``),n.flags&=-33),a0(e,r0(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;i0(e,r0(e),u,s);break;default:throw Error(i(161))}}catch(t){c3(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Ev(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Ev(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,T5=!0,t.reset(),T5=!1),e=e.sibling}}function ey(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)ty(t,e),t=t.sibling;else w0(t,!1)}function ty(e,t){var n=e.alternate;if(n===null)g0(e,!1);else switch(e.tag){case 3:if(ov=rv=!1,u0(),ey(t,e),!rv&&!av){if((e=l0)!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];yb(n,e[r+2]),(n=n.ownerDocument.documentElement)!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,(e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),ov=!0}l0=null;break;case 5:ey(t,e);break;case 4:r=rv,rv=!1,ey(t,e),rv&&(av=!0),rv=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?ey(t,e):g0(e,!1));break;case 30:r=rv,i=u0(),rv=!1,ey(t,e),rv&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=vc(a,o),o=vc(n.memoizedProps,o);var s=bc(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,d0=0,t=C0(e,n,t,o,s,a,!0),d0!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(t4(e,e.memoizedProps.onUpdate),l0=i):i!==null&&(i.push.apply(i,l0),l0=i),rv=e.flags&32?!0:r;break;default:ey(t,e)}}function ny(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)lv(e,t.alternate,t),t=t.sibling}function ry(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:_1(4,n,n.return),ry(n,r);break;case 1:x1(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&y1(n,n.return,i),ry(n,r);break;case 27:r&2&&cx(n.stateNode,n.type,n.memoizedProps);case 5:x1(n,n.return),n.tag!==5&&n.tag!==27||w1(n),ry(n,r);break;case 6:w1(n);break;case 26:x1(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||J||i.parentNode.removeChild(i),ry(n,r);break;case 22:n.memoizedState===null&&ry(n,r);break;case 30:x1(n,n.return),ry(n,r);break;case 7:x1(n,n.return);default:ry(n,r)}e=e.sibling}}function iy(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:iy(i,a,n),g1(4,a);break;case 1:if(iy(i,a,n),r=a,typeof(i=r.stateNode).componentDidMount==`function`)try{i.componentDidMount()}catch(e){c3(r,r.return,e)}if(r=a,(i=r.updateQueue)!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)bf(l[i],c)}catch(e){c3(r,r.return,e)}}s&&o&64&&v1(a),b1(a,a.return);break;case 27:n&2&&q(a);case 5:a.tag!==5&&a.tag!==27||C1(a),iy(i,a,n),s&&r===null&&o&4&&e0(a),b1(a,a.return);break;case 6:C1(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||T0||n5(fx(c.ownerDocument),a.type,c),iy(i,a,n),s&&r===null&&o&4&&e0(a),b1(a,a.return);break;case 12:iy(i,a,n);break;case 31:iy(i,a,n),s&&o&4&&vv(i,a);break;case 13:iy(i,a,n),s&&o&4&&yv(i,a);break;case 22:a.memoizedState===null&&iy(i,a,n),b1(a,a.return);break;case 30:iy(i,a,n),b1(a,a.return);break;case 7:b1(a,a.return);default:iy(i,a,n)}t=t.sibling}}function ay(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&od(n))}function oy(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,e!=null&&od(e))}function sy(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)cy(e,t,n,r),t=t.sibling;else i&&S0(t)}function cy(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&x0(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:sy(e,t,n,r),a&2048&&g1(9,t);break;case 1:sy(e,t,n,r);break;case 3:sy(e,t,n,r),i&&ov&&(e=e.containerInfo,(e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e).style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),(e=e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==a&&(t.refCount++,a!=null&&od(a)));break;case 12:if(a&2048){sy(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){c3(t,t.return,e)}}else sy(e,t,n,r);break;case 31:case 13:sy(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&x0(t),o._visibility&2?sy(e,t,n,r):(o._visibility|=2,ly(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&x0(s),o._visibility&2?sy(e,t,n,r):uy(e,t)),a&2048&&ay(s,t);break;case 24:sy(e,t,n,r),a&2048&&oy(t.alternate,t);break;case 30:i&&(a=t.alternate)!==null&&(m0(a.child,!0),m0(t.child,!0)),sy(e,t,n,r);break;default:sy(e,t,n,r)}}function ly(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:ly(a,o,s,c,i),g1(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,ly(a,o,s,c,i)):u._visibility&2?ly(a,o,s,c,i):uy(a,o),i&&l&2048&&ay(o.alternate,o);break;case 24:ly(a,o,s,c,i),i&&l&2048&&oy(o.alternate,o);break;default:ly(a,o,s,c,i)}t=t.sibling}}function uy(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:uy(n,r),i&2048&&ay(r.alternate,r);break;case 24:uy(n,r),i&2048&&oy(r.alternate,r);break;default:uy(n,r)}t=t.sibling}}var dy=8192;function fy(e,t,n){if(e.subtreeFlags&dy)for(e=e.child;e!==null;)py(e,t,n),e=e.sibling}function py(e,t,n){switch(e.tag){case 26:fy(e,t,n),e.flags&dy&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&s5(n,e)):c5(n,Cv,e.memoizedState,e.memoizedProps));break;case 5:fy(e,t,n),e.flags&dy&&(e=e.stateNode,(t&335544128)===t&&s5(n,e));break;case 3:case 4:var r=Cv;Cv=fx(e.stateNode.containerInfo),fy(e,t,n),Cv=r;break;case 22:e.memoizedState===null&&((r=e.alternate)!==null&&r.memoizedState!==null?(r=dy,dy=16777216,fy(e,t,n),dy=r):fy(e,t,n));break;case 30:if((e.flags&dy)!==0&&(r=e.memoizedProps.name)!=null&&r!==`auto`){var i=e.stateNode;i.paired=null,s0===null&&(s0=new Map),s0.set(r,i)}fy(e,t,n);break;default:fy(e,t,n)}}function my(e){var t=e.alternate;if(t!==null&&(e=t.child)!==null){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function hy(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];nv=r,vy(r,e)}my(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)gy(e),e=e.sibling}function gy(e){switch(e.tag){case 0:case 11:case 15:hy(e),e.flags&2048&&_1(9,e,e.return);break;case 3:case 12:hy(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,_y(e)):hy(e);break;default:hy(e)}}function _y(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];nv=r,vy(r,e)}my(e)}for(e=e.child;e!==null;){switch((t=e).tag){case 0:case 11:case 15:_1(8,t,t.return),_y(t);break;case 22:(n=t.stateNode)._visibility&2&&(n._visibility&=-3,_y(t));break;default:_y(t)}e=e.sibling}}function vy(e,t){for(;nv!==null;){var n=nv;switch(n.tag){case 0:case 11:case 15:_1(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:od(n.memoizedState.cache)}if((r=n.child)!==null)r.return=n,nv=r;else for(n=e;nv!==null;){r=nv;var i=r.sibling,a=r.return;if(pv(r),r===n){nv=null;break}if(i!==null){i.return=a,nv=i;break}nv=a}}}var yy={getCacheForType:function(e){var t=Tu(id),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Tu(id).controller.signal}},by=typeof WeakMap==`function`?WeakMap:Map,Y=0,xy=null,X=null,Z=0,Q=0,Sy=null,Cy=!1,wy=!1,Ty=!1,Ey=0,e2=0,t2=0,n2=0,r2=0,i2=0,a2=0,o2=null,s2=null,c2=!1,l2=0,u2=0,d2=1/0,f2=null,p2=null,m2=0,h2=null,g2=null,_2=0,v2=0,y2=null,b2=null,x2=null,S2=null,C2=null,w2=0,T2=null;function E2(){return Y&2&&Z!==0?Z&-Z:D.T===null?bn():e6()}function e4(){if(i2===0){if(!(Z&536870912)||R){var e=rn;!((rn<<=1)&3932160)&&(rn=262144),i2=e}else i2=536870912}return(e=ep.current)!==null&&(e.flags|=32),i2}function t4(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=e8(vc(e.memoizedProps,n))),S2===null&&(S2=[]),S2.push(t.bind(null,r))}}function n4(e,t,n){(e===xy&&(Q===2||Q===9)||e.cancelPendingCommit!==null)&&(l4(e,0),o4(e,Z,i2,!1)),pn(e,n),Y&2&&e===xy||(e===xy&&(!(Y&2)&&(n2|=n),e2===4&&o4(e,Z,i2,!1)),b3(e))}function r4(e,t,n){if(Y&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||cn(e,t),a=r?_4(e,t):h4(e,t,!0),o=r;do{if(a===0){wy&&!r&&o4(e,t,0,!1);break}if(n=e.current.alternate,o&&!a4(n))a=h4(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=o2;var l=c.current.memoizedState.isDehydrated;if(l&&(l4(c,s).flags|=256),(s=h4(c,s,!1))!==2&&s!==6){if(Ty&&!l){c.errorRecoveryDisabledLanes|=o,n2|=o,a=4;break e}o=s2,s2=a,o!==null&&(s2===null?s2=o:s2.push.apply(s2,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){l4(e,0),o4(e,t,0,!0);break}e:{switch(r=e,o=a){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:o4(r,t,i2,!Cy);break e;case 2:s2=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=l2+300-gt(),10<a)){if(o4(r,t,i2,!Cy),sn(r,0,!0)!==0)break e;_2=t,r.timeoutHandle=lb(i4.bind(null,r,n,s2,f2,c2,t,i2,n2,a2,Cy,o,`Throttled`,-0,0),a);break e}i4(r,n,s2,f2,c2,t,i2,n2,a2,Cy,o,null,-0,0)}break}}while(1);b3(e)}function i4(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:vi},s0=null,py(t,a,d),h&&(m=d,h=e.containerInfo,(h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition)!=null&&(m.count++,m.waitingForViewTransition=!0,m=f5.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?l2-gt():(a&4194048)===a?u2-gt():0,(m=u5(d,m))!==null)?(_2=a,e.cancelPendingCommit=m(w4.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),o4(e,a,o,!l)):w4(e,t,a,n,r,i,o,s,c,l,u,d)}function a4(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue)!==null&&(n=n.stores)!==null)for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!_s(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function o4(e,t,n,r){t=ln(e,t),t&=~r2,t&=~n2,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Et(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&hn(e,n,t)}function s4(){return Y&6?!0:(x3(0,!1),!1)}function c4(){if(X!==null){if(Q===0)var e=X.return;else e=X,_u=gu=null,tm(e),tf=null,nf=0,e=X;for(;e!==null;)h1(e.alternate,e),e=e.return;X=null}}function l4(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,ub(n)),(n=e.cancelPendingCommit)!==null&&(e.cancelPendingCommit=null,n()),_2=0,c4(),xy=e,X=n=sl(e.current,null),Z=t,Q=0,Sy=null,Cy=!1,wy=cn(e,t),Ty=!1,a2=i2=r2=n2=t2=e2=0,s2=o2=null,c2=!1,Ey=ln(e,t),Tc(),n}function u4(e,t){H=null,D.H=ug,t===vd||t===bd?(t=Ed(),Q=3):t===yd?(t=Ed(),Q=4):Q=t===t_?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Sy=t,X===null&&(e2=1,Sg(e,hl(t,e.current)))}function d4(){var e=ep.current;return e===null?!0:(Z&4194048)===Z?tp===null:(Z&62914560)===Z||Z&536870912?e===tp:!1}function f4(){var e=D.H;return D.H=ug,e===null?ug:e}function p4(){var e=D.A;return D.A=yy,e}function m4(){e2=4,Cy||(Z&4194048)!==Z&&ep.current!==null||(wy=!0),!(t2&0x7ffffff)&&!(n2&0x7ffffff)||xy===null||o4(xy,Z,i2,!1)}function h4(e,t,n){var r=Y;Y|=2;var i=f4(),a=p4();(xy!==e||Z!==t)&&(f2=null,l4(e,t)),t=!1;var o=e2;e:do try{if(Q!==0&&X!==null){var s=X,c=Sy;switch(Q){case 8:c4(),o=6;break e;case 3:case 2:case 9:case 6:ep.current===null&&(t=!0);var l=Q;if(Q=0,Sy=null,x4(e,s,c,l),n&&wy){o=0;break e}break;default:l=Q,Q=0,Sy=null,x4(e,s,c,l)}}g4(),o=e2;break}catch(t){u4(e,t)}while(1);return t&&e.shellSuspendCounter++,_u=gu=null,Y=r,D.H=i,D.A=a,X===null&&(xy=null,Z=0,Tc()),o}function g4(){for(;X!==null;)y4(X)}function _4(e,t){var n=Y;Y|=2;var r=f4(),a=p4();xy!==e||Z!==t?(f2=null,d2=gt()+500,l4(e,t)):wy=cn(e,t);e:do try{if(Q!==0&&X!==null){t=X;var o=Sy;t:switch(Q){case 1:Q=0,Sy=null,x4(e,t,o,1);break;case 2:case 9:if(Sd(o)){Q=0,Sy=null,b4(t);break}t=function(){Q!==2&&Q!==9||xy!==e||(Q=7),b3(e)},o.then(t,t);break e;case 3:Q=7;break e;case 4:Q=5;break e;case 7:Sd(o)?(Q=0,Sy=null,b4(t)):(Q=0,Sy=null,x4(e,t,o,7));break;case 5:var s=null;switch(X.tag){case 26:s=X.memoizedState;case 5:case 27:var c=X;if(s?a5(s):c.stateNode.complete){Q=0,Sy=null;var l=c.sibling;if(l!==null)X=l;else{var u=c.return;u===null?X=null:(X=u,S4(u))}break t}}Q=0,Sy=null,x4(e,t,o,5);break;case 6:Q=0,Sy=null,x4(e,t,o,6);break;case 8:c4(),e2=6;break e;default:throw Error(i(462))}}v4();break}catch(t){u4(e,t)}while(1);return _u=gu=null,D.H=r,D.A=a,Y=n,X===null?(xy=null,Z=0,Tc(),e2):0}function v4(){for(;X!==null&&!mt();)y4(X)}function y4(e){var t=c1(e.alternate,e,Ey);e.memoizedProps=e.pendingProps,t===null?S4(e):X=t}function b4(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=h_(n,t,t.pendingProps,t.type,void 0,Z);break;case 11:t=h_(n,t,t.pendingProps,t.type.render,t.ref,Z);break;case 5:tm(t);var r=t;r===ru&&(R?(uu(r),r.tag===5&&r.stateNode!=null&&(iu=r.stateNode)):(uu(r),R=!0));default:h1(n,t),t=X=cl(t,Ey),t=c1(n,t,Ey)}e.memoizedProps=e.pendingProps,t===null?S4(e):X=t}function x4(e,t,n,r){_u=gu=null,tm(t),tf=null,nf=0;var i=t.return;try{if(e_(e,i,t,n,Z)){e2=1,Sg(e,hl(n,e.current)),X=null;return}}catch(t){if(i!==null)throw X=i,t;e2=1,Sg(e,hl(n,e.current)),X=null;return}t.flags&32768?(R||r===1?e=!0:wy||Z&536870912?e=!1:(Cy=e=!0,(r===2||r===9||r===3||r===6)&&(r=ep.current)!==null&&r.tag===13&&(r.flags|=16384)),C4(t,e)):S4(t)}function S4(e){var t=e;do{if(t.flags&32768){C4(t,Cy);return}e=t.return;var n=p1(t.alternate,t,Ey);if(n!==null){X=n;return}if((t=t.sibling)!==null){X=t;return}X=t=e}while(t!==null);e2===0&&(e2=5)}function C4(e,t){do{var n=m1(e.alternate,e);if(n!==null){n.flags&=32767,X=n;return}if((n=e.return)!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling)!==null){X=e;return}X=e=n}while(e!==null);e2=6,X=null}function w4(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do a3();while(m2!==0);if(Y&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===xy&&(X=xy=null,Z=0),g2=t,h2=e,_2=n,y2=a,b2=r,T4(e,t,n,s,c,l,f)}}function T4(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(v2=s,s|=wc,mn(e,n,s,r,i,a),S2=null,(n&335544064)===n?(C2=function(e){var t=e.transitionTypes;return e.transitionTypes=null,t}(e),r=10262):(C2=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,function(e,t){return ft(e,t)}(vt,function(){return o3(),null})):(e.callbackNode=null,e.callbackPriority=0),o0=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=D.T,D.T=null,i=O.p,O.p=2,a=Y,Y|=4;try{sv(e,t,n)}finally{Y=a,O.p=i,D.T=r}}m2=1,o0?x2=Tb(o,e.containerInfo,C2,t3,n3,e3,r3,o3,E4,null,null):(t3(),n3(),r3())}function E4(e){m2!==0&&(0,h2.onRecoverableError)(e,{componentStack:null})}function e3(){m2===3&&(m2=0,ty(g2,h2),m2=4)}function t3(){if(m2===1){m2=0;var e=h2,t=g2,n=_2,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=D.T,D.T=null;var i=O.p;O.p=2;var a=Y;Y|=4;try{iv=av=!1,wv(t,e,n),n=nb;var o=Ss(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&xs(s.ownerDocument.documentElement,s)){if(c!==null&&Cs(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=bs(s,h),v=bs(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}T5=!!tb,nb=tb=null}finally{Y=a,O.p=i,D.T=r}}e.current=t,m2=2}}function n3(){if(m2===2){m2=0;var e=h2,t=g2,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=D.T,D.T=null;var r=O.p;O.p=2;var i=Y;Y|=4;try{lv(e,t.alternate,t)}finally{Y=i,O.p=r,D.T=n}}m2=3}}function r3(){if(m2===4||m2===3){m2=0;var e=x2;x2=null,ht();var t=h2,n=g2,r=_2,i=b2,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?m2=5:(m2=0,g2=h2=null,i3(t,t.pendingLanes)),(a=t.pendingLanes)===0&&(p2=null),yn(r),n=n.stateNode,wt&&typeof wt.onCommitFiberRoot==`function`)try{wt.onCommitFiberRoot(Ct,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=D.T,a=O.p,O.p=2,D.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{D.T=n,O.p=a}}if(i=S2,o=C2,C2=null,i!==null&&(S2=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)(n=(0,i[c])(o))!==void 0&&e.finished.finally(n);_2&3&&a3(),b3(t),a=t.pendingLanes,r&261930&&a&42?t===T2?w2++:(w2=0,T2=t):(w2=0,T2=null),x3(0,!1)}}function i3(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache)!=null&&(e.pooledCache=null,od(t))}function a3(){return x2!==null&&(x2.skipTransition(),x2=null),t3(),n3(),r3(),o3()}function o3(){if(m2!==5)return!1;var e=h2,t=v2;v2=0;var n=yn(_2),r=D.T,a=O.p;try{O.p=32>n?32:n,D.T=null,n=y2,y2=null;var o=h2,s=_2;if(m2=0,g2=h2=null,_2=0,Y&6)throw Error(i(331));var c=Y;if(Y|=4,gy(o.current),cy(o,o.current,s,n),Y=c,x3(0,!1),wt&&typeof wt.onPostCommitFiberRoot==`function`)try{wt.onPostCommitFiberRoot(Ct,o)}catch{}return!0}finally{O.p=a,D.T=r,i3(e,t)}}function s3(e,t,n){t=hl(n,t),t=wg(e.stateNode,t,2),(e=mf(e,t,2))!==null&&(pn(e,2),b3(e))}function c3(e,t,n){if(e.tag===3)s3(e,e,n);else for(;t!==null;){if(t.tag===3){s3(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(p2===null||!p2.has(r))){e=hl(n,e),n=Tg(2),(r=mf(t,n,2))!==null&&(Eg(n,r,t,e),pn(r,2),b3(r));break}}t=t.return}}function l3(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new by;var i=new Set;r.set(t,i)}else(i=r.get(t))===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Ty=!0,i.add(n),e=u3.bind(null,e,t,n),t.then(e,e))}function u3(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,xy===e&&(Z&n)===n&&(e2===4||e2===3&&(Z&62914560)===Z&&300>gt()-l2?Y&2?r2|=n:l4(e,0):r2|=n,a2===Z&&(a2=0)),b3(e)}function d3(e,t){t===0&&(t=dn()),(e=el(e,t))!==null&&(pn(e,t),b3(e))}function f3(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),d3(e,n)}function p3(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),d3(e,n)}var m3=null,h3=null,g3=!1,_3=!1,v3=!1,y3=0;function b3(e){e!==h3&&e.next===null&&(h3===null?m3=h3=e:h3=h3.next=e),_3=!0,g3||(g3=!0,pb(function(){Y&6?ft(_t,S3):C3()}))}function x3(e,t){if(!v3&&_3){v3=!0;do for(var n=!1,r=m3;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Et(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,E3(r,a))}else a=Z,!((a=sn(r,r===xy?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1))&3)||cn(r,a)||(n=!0,E3(r,a))}r=r.next}while(n);v3=!1}}function S3(){C3()}function C3(){_3=g3=!1;var e=0;y3!==0&&function(){var e=window.event;return e&&e.type===`popstate`?e!==cb&&(cb=e,!0):(cb=null,!1)}()&&(e=y3);for(var t=gt(),n=null,r=m3;r!==null;){var i=r.next,a=w3(r,t);a===0?(r.next=null,n===null?m3=i:n.next=i,i===null&&(h3=n)):(n=r,(e!==0||a&3)&&(_3=!0)),r=i}m2!==0&&m2!==5||x3(e,!1),y3!==0&&(y3=0)}function w3(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Et(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=un(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=xy,n=Z,n=sn(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Q===2||Q===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&pt(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||cn(e,n)){if((t=n&-n)===e.callbackPriority)return t;switch(r!==null&&pt(r),yn(n)){case 2:case 8:n=N;break;case 32:n=vt;break;case 268435456:n=bt;break;default:n=vt}return r=T3.bind(null,e),n=ft(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&pt(r),e.callbackPriority=2,e.callbackNode=null,2}function T3(e,t){if(m2!==0&&m2!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(a3()&&e.callbackNode!==n)return null;var r=Z;return(r=sn(e,e===xy?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1))===0?null:(r4(e,r,t),w3(e,gt()),e.callbackNode!=null&&e.callbackNode===n?T3.bind(null,e):null)}function E3(e,t){if(a3())return null;r4(e,t,!0)}function e6(){if(y3===0){var e=ud;e===0&&(e=nn,!((nn<<=1)&261888)&&(nn=256)),y3=e}return y3}function t6(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:_i(e)}function n6(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=t6((i[wn]||null).action),o=r.submitter;o&&(t=(t=o[wn]||null)?t6(t.formAction):o.getAttribute(`formAction`))!==null&&(a=t,o=null);var s=new fa(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(y3!==0){var e=new FormData(i,o);Ch(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),Ch(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var r6=0;r6<gc.length;r6++){var i6=gc[r6];_c(i6.toLowerCase(),`on`+(i6[0].toUpperCase()+i6.slice(1)))}_c(cc,`onAnimationEnd`),_c(lc,`onAnimationIteration`),_c(uc,`onAnimationStart`),_c(`dblclick`,`onDoubleClick`),_c(`focusin`,`onFocus`),_c(`focusout`,`onBlur`),_c(dc,`onTransitionRun`),_c(fc,`onTransitionStart`),_c(pc,`onTransitionCancel`),_c(mc,`onTransitionEnd`),hr(`onMouseEnter`,[`mouseout`,`mouseover`]),hr(`onMouseLeave`,[`mouseout`,`mouseover`]),hr(`onPointerEnter`,[`pointerout`,`pointerover`]),hr(`onPointerLeave`,[`pointerout`,`pointerover`]),mr(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),mr(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),mr(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),mr(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),mr(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),mr(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var a6=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),o6=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(a6));function s6(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){xc(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){xc(e)}i.currentTarget=null,a=c}}}}function $(e,t){var n=t[En];n===void 0&&(n=t[En]=new Set);var r=e+`__bubble`;n.has(r)||(d6(t,e,2,!1),n.add(r))}function c6(e,t,n){var r=0;t&&(r|=4),d6(n,e,r,t)}var l6=`_reactListening`+Math.random().toString(36).slice(2);function u6(e){if(!e[l6]){e[l6]=!0,fr.forEach(function(t){t!==`selectionchange`&&(o6.has(t)||c6(t,!1,e),c6(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[l6]||(t[l6]=!0,c6(`selectionchange`,!1,t))}}function d6(e,t,n,r){switch(a7(t)){case 2:var i=E5;break;case 8:i=e7;break;default:i=t7}n=i.bind(null,t,n,e),i=void 0,!ta||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function f6(e,t,n,r,i){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if((s=or(c))===null)return;if((l=s.tag)===5||l===6||l===26||l===27){r=o=s;continue e}c=c.parentNode}}r=r.return}Ti(function(){var r=o,i=bi(n),s=[];e:{var c=hc.get(e);if(c!==void 0){var l=fa,u=e;switch(e){case`keypress`:if(sa(n)===0)break e;case`keydown`:case`keyup`:l=ro;break;case`focusin`:u=`focus`,l=xa;break;case`focusout`:u=`blur`,l=xa;break;case`beforeblur`:case`afterblur`:l=xa;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=ya;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=ba;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=oo;break;case cc:case lc:case uc:l=Sa;break;case mc:l=so;break;case`scroll`:case`scrollend`:l=ma;break;case`wheel`:l=co;break;case`copy`:case`cut`:case`paste`:l=Ca;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=io;break;case`submit`:l=ao;break;case`toggle`:case`beforetoggle`:l=lo}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,(g=g.tag)!==5&&g!==26&&g!==27||h===null||p===null||(g=Ei(m,p))!=null&&d.push(p6(m,g,h)),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==yi&&(u=n.relatedTarget||n.fromElement)&&(or(u)||u[Tn]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,(l=l?or(l):null)!==null&&(f=a(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=ya,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=io,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:cr(c),h=l==null?u:cr(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,or(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?S(c,l,h6):null,c!==null&&g6(s,u,c,d,!1),l!==null&&f!==null&&g6(s,f,l,d,!0)))}e:{if(c=r?cr(r):window,(l=c.nodeName&&c.nodeName.toLowerCase())===`select`||l===`input`&&c.type===`file`)var _=rs;else if(wo(c)){if(is)_=hs;else{_=ds;var v=us}}else!(l=c.nodeName)||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&mi(r.elementType)&&(_=rs):_=ps;if(_&&=_(e,r)){To(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?cr(r):window,e){case`focusin`:(wo(v)||v.contentEditable===`true`)&&(Ts=v,Es=r,ec=null);break;case`focusout`:ec=Es=Ts=null;break;case`mousedown`:tc=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:tc=!1,nc(s,n,i);break;case`selectionchange`:if(ws)break;case`keydown`:case`keyup`:nc(s,n,i)}var y;if(fo)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else bo?vo(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(ho&&n.locale!==`ko`&&(bo||b!==`onCompositionStart`?b===`onCompositionEnd`&&bo&&(y=oa()):(ra=i,ia=`value`in ra?ra.value:ra.textContent,bo=!0)),v=m6(r,b),0<v.length&&(b=new wa(b,e,null,n,i),s.push({event:b,listeners:v}),(y||(y=yo(n))!==null)&&(b.data=y))),(y=mo?xo(e,n):So(e,n))&&(b=m6(r,`onBeforeInput`),0<b.length&&(v=new wa(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),n6(s,e,r,n,i)}s6(s,t)})}function p6(e,t,n){return{instance:e,listener:t,currentTarget:n}}function m6(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if((i=i.tag)!==5&&i!==26&&i!==27||a===null||((i=Ei(e,n))!=null&&r.unshift(p6(e,i,a)),(i=Ei(e,t))!=null&&r.push(p6(e,i,a))),e.tag===3)return r;e=e.return}return[]}function h6(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function g6(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Ei(n,a))!=null&&o.unshift(p6(n,l,c)):i||(l=Ei(n,a))!=null&&o.push(p6(n,l,c))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var _6=/\r\n?/g,v6=/\u0000|\uFFFD/g;function y6(e){return(typeof e==`string`?e:``+e).replace(_6,`
`).replace(v6,``)}function b6(e,t){return t=y6(t),y6(e)===t}function x6(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||ui(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&ui(e,``+r);else return;break;case`className`:Sr(e,`class`,r);break;case`tabIndex`:Sr(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Sr(e,n,r);break;case`style`:pi(e,r,o);return;case`data`:if(t!==`object`){Sr(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=_i(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&x6(e,t,`name`,a.name,a,null),x6(e,t,`formEncType`,a.formEncType,a,null),x6(e,t,`formMethod`,a.formMethod,a,null),x6(e,t,`formTarget`,a.formTarget,a,null)):(x6(e,t,`encType`,a.encType,a,null),x6(e,t,`method`,a.method,a,null),x6(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=_i(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=vi);return;case`onScroll`:r!=null&&$(`scroll`,e);return;case`onScrollEnd`:r!=null&&$(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=_i(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:$(`beforetoggle`,e),$(`toggle`,e),xr(e,`popover`,r);break;case`xlinkActuate`:Cr(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Cr(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Cr(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Cr(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Cr(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Cr(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Cr(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Cr(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Cr(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:xr(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=hi.get(n)||n,xr(e,n,r);else return}P=!0}function S6(e,t,n,r,a,o){switch(n){case`style`:pi(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)ui(e,r);else if(typeof r==`number`||typeof r==`bigint`)ui(e,``+r);else return;break;case`onScroll`:r!=null&&$(`scroll`,e);return;case`onScrollEnd`:r!=null&&$(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=vi);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!pr.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[wn]||null,typeof(t=t==null?null:t[n])==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}P=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):xr(e,n,r)}return}P=!0}function C6(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:$(`error`,e),$(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:x6(e,t,o,s,n,null)}}a&&x6(e,t,`srcSet`,n.srcSet,n,null),r&&x6(e,t,`src`,n.src,n,null);return;case`input`:$(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:x6(e,t,r,d,n,null)}}ai(e,o,c,l,u,s,a,!1);return;case`select`:for(a in $(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a])!=null)switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:x6(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&si(e,!!r,n,!0):si(e,!!r,t,!1);return;case`textarea`:for(s in $(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s])!=null)switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:x6(e,t,s,c,n,null)}li(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l])!=null&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:x6(e,t,l,r,n,null));return;case`dialog`:$(`beforetoggle`,e),$(`toggle`,e),$(`cancel`,e),$(`close`,e);break;case`iframe`:case`object`:$(`load`,e);break;case`video`:case`audio`:for(r=0;r<a6.length;r++)$(a6[r],e);break;case`image`:$(`error`,e),$(`load`,e);break;case`details`:$(`toggle`,e);break;case`embed`:case`source`:case`link`:$(`error`,e),$(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u])!=null)switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:x6(e,t,u,r,n,null)}return;default:if(mi(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d])!==void 0&&S6(e,t,d,r,n,void 0);return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c])!=null&&x6(e,t,c,r,n,null)}var w6={};function T6(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||x6(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(P=!0),o=m;break;case`name`:m!==f&&(P=!0),a=m;break;case`checked`:m!==f&&(P=!0),u=m;break;case`defaultChecked`:m!==f&&(P=!0),d=m;break;case`value`:m!==f&&(P=!0),s=m;break;case`defaultValue`:m!==f&&(P=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&x6(e,t,p,m,r,f)}}ii(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||x6(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(P=!0),p=o;break;case`defaultValue`:o!==l&&(P=!0),c=o;break;case`multiple`:o!==l&&(P=!0),s=o;default:o!==l&&x6(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?si(e,!!n,n?[]:``,!1):si(e,!!n,t,!0)):si(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:x6(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(P=!0),p=a;break;case`defaultValue`:a!==o&&(P=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&x6(e,t,s,a,r,o)}ci(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:x6(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(P=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):x6(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&x6(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:x6(e,t,u,p,r,m)}return;default:if(mi(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&S6(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||S6(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&x6(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||x6(e,t,f,p,r,m)}function E6(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function eb(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&E6(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&E6(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&typeof(e=navigator.connection.downlink)==`number`?e:5}var tb=null,nb=null;function rb(e){return e.nodeType===9?e:e.ownerDocument}function ib(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function ab(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function ob(e,t,n,r){return n=rb(n).createElement(e),n[Cn]=r,n[wn]=t,C6(n,e,t),ur(n),n}function sb(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var cb=null,lb=typeof setTimeout==`function`?setTimeout:void 0,ub=typeof clearTimeout==`function`?clearTimeout:void 0,db=typeof Promise==`function`?Promise:void 0,fb=typeof requestAnimationFrame==`function`?requestAnimationFrame:lb,pb=typeof queueMicrotask==`function`?queueMicrotask:db===void 0?lb:function(e){return db.resolve(null).then(e).catch(mb)};function mb(e){setTimeout(function(){throw e})}function hb(e){return e===`head`}function gb(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if((n=i.data)===`/$`||n===`/&`){if(r===0){e.removeChild(i),w7(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)lx(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,lx(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[rr]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&lx(e.ownerDocument.body)}n=i}while(n);w7(t)}function _b(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if((n=r.data)===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function vb(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),(n=getComputedStyle(e)).display===`inline`){if((t=e.getClientRects()).length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function yb(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,(n=t.margin)==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function bb(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function xb(e){return bb(e.getBoundingClientRect(),getComputedStyle(e),e)}function Sb(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return bb(t,n,e)}function Cb(e){return e.documentElement.clientHeight}function wb(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Tb(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Cb(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if((u+=o5(f))>l5){s.length=o;break}f=new Promise(wb.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),(s=getComputedStyle(r.target,r.pseudoElement)).width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Eb(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Eb.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:C({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Eb.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Eb.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function e8(e){return{name:e,group:new Eb(`group`,e),imagePair:new Eb(`image-pair`,e),old:new Eb(`old`,e),new:new Eb(`new`,e)}}function t8(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}t8.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null)!==null&&r.aborted)){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(o8(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=i8(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),d(this._fragmentFiber.child,!1,n8,e,s,r)}this._eventListeners=a}};function n8(e,t,n,r){return g(e).addEventListener(t,n,r),!1}t8.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=o8(r,e,t,n))!==-1){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=i8(i.optionsOrUseCapture),d(this._fragmentFiber.child,!1,r8,e,n,i),r.splice(t,1),a!==null&&a()}};function r8(e,t,n,r){return g(e).removeEventListener(t,n,r),!1}function i8(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function a8(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function o8(e,t,n,r){if(e.length===0)return-1;r=a8(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&a8(a.optionsOrUseCapture)===r)return i}return-1}t8.prototype.dispatchEvent=function(e){var t=f(this._fragmentFiber);if(t===null)return!0;t=g(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,i8(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,i8(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},t8.prototype.focus=function(e){d(this._fragmentFiber.child,!0,s8,e,void 0,void 0)};function s8(e,t){return e.tag!==6&&(e=g(e),ox(e,t))}t8.prototype.focusLast=function(e){var t=[];d(this._fragmentFiber.child,!0,c8,t,void 0,void 0);for(var n=t.length-1;0<=n&&!s8(t[n],e);n--);};function c8(e,t){return t.push(e),!1}t8.prototype.blur=function(){var e=f(this._fragmentFiber);e!==null&&(e=g(e),(e=rb(e).activeElement)!==null&&d(this._fragmentFiber.child,!1,l8,e,void 0,void 0))};function l8(e,t){return e.tag===6?!1:(e=g(e))===t||e.contains(t)?(t.blur(),!0):!1}t8.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),d(this._fragmentFiber.child,!1,u8,e,void 0,void 0)};function u8(e,t){return e.tag===6||(e=g(e),t.observe(e)),!1}t8.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),d(this._fragmentFiber.child,!1,d8,e,void 0,void 0);for(var n=t=0;n<f8.length;n++){var r=f8[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):f8[t++]=r}f8.length=t}};function d8(e,t){return e.tag===6||(e=g(e),t.unobserve(e)),!1}var f8=[],p8=!1;function m8(e,t,n){f8.push({fragmentInstance:e,observer:t,instance:n}),p8||(p8=!0,function(e){fb(function(){fb(function(t){return e(t)})})}(function(){p8=!1;var e=f8;f8=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}t8.prototype.getClientRects=function(){var e=[];return d(this._fragmentFiber.child,!1,h8,e,void 0,void 0),e};function h8(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=g(e),t.push.apply(t,e.getClientRects());return!1}t8.prototype.getRootNode=function(e){var t=f(this._fragmentFiber);return t===null?this:g(t).getRootNode(e)},t8.prototype.compareDocumentPosition=function(e){var t=f(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];d(this._fragmentFiber.child,!1,c8,n,void 0,void 0);var r=g(t);if(n.length===0){if(n=r,p(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&((n=m(t)[1])===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=g(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=g(n[0]),i=g(n[n.length-1]);var a=p(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,(t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o)&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||g8(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function g8(e,t,n,r,i){var a=or(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=f(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&((t=S(n,a,x))===null?t=!1:(d(t,!0,y,a,n),a=_,_=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&((t=S(r,a,x))===null?t=!1:(d(t,!0,b,a,r),a=_,v=_=null,t=a!==null)),t):!1}function _8(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}t8.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];d(this._fragmentFiber.child,!1,c8,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=m(this._fragmentFiber);if((r=n?r[1]||r[0]||f(this._fragmentFiber):r[0]||r[1])===null)return;if(r.tag===6){e=g(r),_8(e,n);return}if((r=g(r)).nodeType!==9){if(r.nodeType===11){(n=`host`in r?r.host:null)!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=g(a),_8(a,n)):g(a).scrollIntoView(e),r+=n?-1:1}};function v8(e,t){return e=g(e),y8(e,t),!1}function y8(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function b8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,i8(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){for(var r=0,i=0;i<f8.length;i++){var a=f8[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(f8[r++]=a)}f8.length=r,n.observe(e)}),y8(e,t))}function x8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,i8(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?m8(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function S8(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:S8(n),ar(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function C8(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[rr])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if((a=e.getAttribute(`rel`))===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(((a=e.getAttribute(`src`))!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if((e=nx(e.nextSibling))===null)break}return null}function w8(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=nx(e.nextSibling))===null)return null;return e}function T8(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=nx(e.nextSibling))===null)return null;return e}function E8(e){return e.data===`$?`||e.data===`$~`}function ex(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function tx(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function nx(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if((t=e.data)===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var rx=null;function ix(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return nx(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function ax(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ox(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function sx(e,t,n){switch(t=rb(n),e){case`html`:if(!(e=t.documentElement))throw Error(i(452));return e;case`head`:if(!(e=t.head))throw Error(i(453));return e;case`body`:if(!(e=t.body))throw Error(i(454));return e;default:throw Error(i(451))}}function cx(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&x6(e,t,r,null,w6,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===vi&&(e.onclick=null),ar(e)}function lx(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);ar(e)}var ux=new Map,dx=new Set;function fx(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var px=O.d;O.d={f:function(){var e=px.f(),t=s4();return e||t},r:function(e){var t=sr(e);t!==null&&t.tag===5&&t.type===`form`?Th(t):px.r(e)},D:function(e){px.D(e),hx(`dns-prefetch`,e,null)},C:function(e,t){px.C(e,t),hx(`preconnect`,e,t)},L:function(e,t,n){px.L(e,t,n);var r=mx;if(r&&e&&t){var i=`link[rel="preload"][as="`+ri(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+ri(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+ri(n.imageSizes)+`"]`)):i+=`[href="`+ri(e)+`"]`;var a=i;switch(t){case`style`:a=_x(e);break;case`script`:a=xx(e)}if(!(ux.has(a)||(e=C({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),ux.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(vx(a))||t===`script`&&r.querySelector(Sx(a))))){var o=r.createElement(`link`);C6(o,`link`,e),t===`style`&&(o[ir]=!0,o.onload=o.onerror=function(){dr(o)}),ur(o),r.head.appendChild(o)}}},m:function(e,t){px.m(e,t);var n=mx;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+ri(r)+`"][href="`+ri(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=xx(e)}if(!ux.has(a)&&(e=C({rel:`modulepreload`,href:e},t),ux.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Sx(a)))return}r=n.createElement(`link`),C6(r,`link`,e),ur(r),n.head.appendChild(r)}}},X:function(e,t){px.X(e,t);var n=mx;if(n&&e){var r=lr(n).hoistableScripts,i=xx(e),a=r.get(i);a||((a=n.querySelector(Sx(i)))||(e=C({src:e,async:!0},t),(t=ux.get(i))&&Ex(e,t),a=n.createElement(`script`),ur(a),C6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}},S:function(e,t,n){px.S(e,t,n);var r=mx;if(r&&e){var i=lr(r).hoistableStyles,a=_x(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(vx(a)))s.loading=5;else{e=C({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=ux.get(a))&&Tx(e,n);var c=o=r.createElement(`link`);ur(c),C6(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,wx(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}},M:function(e,t){px.M(e,t);var n=mx;if(n&&e){var r=lr(n).hoistableScripts,i=xx(e),a=r.get(i);a||((a=n.querySelector(Sx(i)))||(e=C({src:e,async:!0,type:`module`},t),(t=ux.get(i))&&Ex(e,t),a=n.createElement(`script`),ur(a),C6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}};var mx=typeof document>`u`?null:document;function hx(e,t,n){var r=mx;if(r&&typeof t==`string`&&t){var i=ri(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),dx.has(i)||(dx.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),C6(t,`link`,e),ur(t),r.head.appendChild(t)))}}function gx(e,t,n,r){var a=(a=tt.current)?fx(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=_x(n.href),t=lr(a).hoistableStyles,(r=t.get(n))||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=_x(n.href);var o=lr(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(vx(e)))?o._p||(s.instance=o,s.state.loading=5):((o=ux.get(e))||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ux.set(e,o)),bx(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,typeof(n=n.src)==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=xx(n),t=lr(a).hoistableScripts,(r=t.get(n))||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function _x(e){return`href="`+ri(e)+`"`}function vx(e){return`link[rel="stylesheet"][`+e+`]`}function yx(e){return C({},e,{"data-precedence":e.precedence,precedence:null})}function bx(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[ir]){r.loading=1;return}}else t=e.createElement(`link`),t[ir]=!0,t.onload=t.onerror=dr.bind(null,t),C6(t,`link`,n),ur(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function xx(e){return`[src="`+ri(e)+`"]`}function Sx(e){return`script[async]`+e}function Cx(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+ri(n.href)+`"]`);if(r)return t.instance=r,ur(r),r;var a=C({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),ur(r),C6(r,`style`,a),wx(r,n.precedence,e),t.instance=r;case`stylesheet`:a=_x(n.href);var o=e.querySelector(vx(a));if(o)return t.state.loading|=4,t.instance=o,ur(o),o;r=yx(n),(a=ux.get(a))&&Tx(r,a),o=(e.ownerDocument||e).createElement(`link`),ur(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),C6(o,`link`,r),t.state.loading|=4,wx(o,n.precedence,e),t.instance=o;case`script`:return o=xx(n.src),(a=e.querySelector(Sx(o)))?(t.instance=a,ur(a),a):(r=n,(a=ux.get(o))&&(r=C({},n),Ex(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),ur(a),C6(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,wx(r,n.precedence,e));return t.instance}function wx(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n).insertBefore(e,t.firstChild)}function Tx(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Ex(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var e5=null;function t5(e,t,n){if(e5===null){var r=new Map,i=e5=new Map;i.set(n,r)}else i=e5,(r=i.get(n))||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[rr]||a[Cn]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function n5(e,t,n){(e=e.ownerDocument||e).head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function r5(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function i5(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function a5(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function o5(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function s5(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=o5(t),e.suspenseyImages.push(t)),e=p5.bind(e),t.decode().then(e,e))}function c5(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=_x(r.href),a=t.querySelector(vx(i));if(a){typeof(t=a._p)==`object`&&t&&typeof t.then==`function`&&(e.count++,e=f5.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,ur(a);return}a=t.ownerDocument||t,r=yx(r),(i=ux.get(i))&&Tx(r,i),a=a.createElement(`link`),ur(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),C6(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=f5.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var l5=0;function u5(e,t){return e.stylesheets&&e.count===0&&h5(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&h5(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&l5===0&&(l5=62500*eb());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&h5(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>l5?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function d5(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)h5(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function f5(){this.count--,d5(this)}function p5(){this.imgCount--,d5(this)}var m5=null;function h5(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,m5=new Map,t.forEach(g5,e),m5=null,f5.call(e))}function g5(e,t){if(!(t.state.loading&4)){var n=m5.get(e);if(n)var r=n.get(null);else{n=new Map,m5.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),(a=n.get(o)||r)===r&&n.set(null,i),n.set(o,i),this.count++,r=f5.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e).insertBefore(i,e.firstChild),t.state.loading|=4}}var _5={$$typeof:E,Provider:null,Consumer:null,_currentValue:be,_currentValue2:be,_threadCount:0};function v5(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fn(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fn(0),this.hiddenUpdates=fn(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function y5(e,t,n,r,i,a,o,s,c,l,u,d){return e=new v5(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=al(3,null,null,t),e.current=a,a.stateNode=e,t=ad(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},df(a),e}function b5(e,t,n,r,i,a){i=function(e){return e?e=rl:rl}(i),r.context===null?r.context=i:r.pendingContext=i,r=pf(t),r.payload={element:n},(a=a===void 0?null:a)!==null&&(r.callback=a),(n=mf(e,r,t))!==null&&(n4(n,e,t),hf(n,e,t))}function x5(e,t){if((e=e.memoizedState)!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function S5(e,t){x5(e,t),(e=e.alternate)&&x5(e,t)}function C5(e){if(e.tag===13||e.tag===31){var t=el(e,67108864);t!==null&&n4(t,e,67108864),S5(e,67108864)}}function w5(e){if(e.tag===13||e.tag===31){var t=E2();t=vn(t);var n=el(e,t);n!==null&&n4(n,e,t),S5(e,t)}}var T5=!0;function E5(e,t,n,r){var i=D.T;D.T=null;var a=O.p;try{O.p=2,t7(e,t,n,r)}finally{O.p=a,D.T=i}}function e7(e,t,n,r){var i=D.T;D.T=null;var a=O.p;try{O.p=8,t7(e,t,n,r)}finally{O.p=a,D.T=i}}function t7(e,t,n,r){if(T5){var i=n7(r);if(i===null)f6(e,t,r,r7,n),m7(e,r);else if(g7(i,e,t,n,r))r.stopPropagation();else if(m7(e,r),t&4&&-1<p7.indexOf(e)){for(;i!==null;){var a=sr(i);if(a!==null)switch(a.tag){case 3:if((a=a.stateNode).current.memoizedState.isDehydrated){var o=on(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Et(o);s.entanglements[1]|=c,o&=~c}b3(a),!(Y&6)&&(d2=gt()+500,x3(0,!1))}}break;case 31:case 13:(s=el(a,2))!==null&&n4(s,a,2),s4(),S5(a,2)}if((a=n7(r))===null&&f6(e,t,r,r7,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else f6(e,t,r,null,n)}}function n7(e){return e=bi(e),i7(e)}var r7=null;function i7(e){if(r7=null,(e=or(e))!==null){var t=a(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if((e=o(t))!==null)return e;e=null}else if(n===31){if((e=s(t))!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return r7=e,null}function a7(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(M()){case _t:return 2;case N:return 8;case vt:case yt:return 32;case bt:return 268435456;default:return 32}default:return 32}}var o7=!1,s7=null,c7=null,l7=null,u7=new Map,d7=new Map,f7=[],p7=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function m7(e,t){switch(e){case`focusin`:case`focusout`:s7=null;break;case`dragenter`:case`dragleave`:c7=null;break;case`mouseover`:case`mouseout`:l7=null;break;case`pointerover`:case`pointerout`:u7.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:d7.delete(t.pointerId)}}function h7(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=sr(t))!==null&&C5(t),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function g7(e,t,n,r,i){switch(t){case`focusin`:return s7=h7(s7,e,t,n,r,i),!0;case`dragenter`:return c7=h7(c7,e,t,n,r,i),!0;case`mouseover`:return l7=h7(l7,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return u7.set(a,h7(u7.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,d7.set(a,h7(d7.get(a)||null,e,t,n,r,i)),!0}return!1}function _7(e){var t=or(e.target);if(t!==null){var n=a(t);if(n!==null){if((t=n.tag)===13){if((t=o(n))!==null){e.blockedOn=t,xn(e.priority,function(){w5(n)});return}}else if(t===31){if((t=s(n))!==null){e.blockedOn=t,xn(e.priority,function(){w5(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function v7(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=n7(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);yi=r,n.target.dispatchEvent(r),yi=null}else return(t=sr(n))!==null&&C5(t),e.blockedOn=n,!1;t.shift()}return!0}function y7(e,t,n){v7(e)&&n.delete(t)}function b7(){o7=!1,s7!==null&&v7(s7)&&(s7=null),c7!==null&&v7(c7)&&(c7=null),l7!==null&&v7(l7)&&(l7=null),u7.forEach(y7),d7.forEach(y7)}function x7(e,n){e.blockedOn===n&&(e.blockedOn=null,o7||(o7=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,b7)))}var S7=null;function C7(e){S7!==e&&(S7=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){S7===e&&(S7=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(i7(r||n)===null)continue;break}var a=sr(n);a!==null&&(e.splice(t,3),t-=3,Ch(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function w7(e){function t(t){return x7(t,e)}s7!==null&&x7(s7,e),c7!==null&&x7(c7,e),l7!==null&&x7(l7,e),u7.forEach(t),d7.forEach(t);for(var n=0;n<f7.length;n++){var r=f7[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<f7.length&&(n=f7[0]).blockedOn===null;)_7(n),n.blockedOn===null&&f7.shift();if((n=(e.ownerDocument||e).$$reactFormReplay)!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[wn]||null;if(typeof a==`function`)o||C7(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[wn]||null)s=o.formAction;else if(i7(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),C7(n)}}}function T7(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function E7(e){this._internalRoot=e}e9.prototype.render=E7.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));b5(t.current,E2(),e,t,null,null)},e9.prototype.unmount=E7.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;b5(e.current,2,null,e,null,null),s4(),t[Tn]=null}};function e9(e){this._internalRoot=e}e9.prototype.unstable_scheduleHydration=function(e){if(e){var t=bn();e={blockedOn:null,target:e,priority:t};for(var n=0;n<f7.length&&t!==0&&t<f7[n].priority;n++);f7.splice(n,0,e),n===0&&_7(e)}};var t9=n.version;if(t9!==`19.3.1`)throw Error(i(527,t9,`19.3.1`));O.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=l(t),e=e===null?null:u(e),e=e===null?null:e.stateNode};var n9={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:D,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var r9=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!r9.isDisabled&&r9.supportsFiber)try{Ct=r9.inject(n9),wt=r9}catch{}}e.createRoot=function(e,t){if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(i(299));var n=!1,r=``,a=yg,o=bg,s=xg;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=y5(e,1,!1,null,null,n,r,null,a,o,s,T7),e[Tn]=t.current,u6(e),new E7(t)}})),vs=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=_s()})),F=ms(),ys=vs(),bs=()=>({litSeen:!1,blinks:0,pressedEver:!1,litWhilePressed:!1,offAfterRelease:!1,greenSeen:!1,redSeen:!1}),xs={id:`uno`,kind:`uno`,need:!0,whyNeed:`חסר המוח של המוצר: בקר שמריץ את התוכנה.`},Ss={id:`led`,kind:`led`,need:!0,whyNeed:`חסר לד, הנורה הקטנה שתאיר.`},Cs={id:`r220`,kind:`resistor-220`,need:!0,whyNeed:`חסר משהו שמגביל את הזרם בלד. בלעדיו הלד נשרף.`},ws={id:`r10k`,kind:`resistor-10000`,need:!1,whyNot:`נגד של 10kΩ מגביל חזק מדי. עובר בלד כל כך מעט חשמל שהוא כמעט לא יידלק. מחפשים נגד קטן יותר.`},Ts=[{id:`s1m1`,title:`אור חירום`,short:`לד, נגד ובקר`,scene:[`תחנת החלל "אופק" נכנסה לצל של כוכב הלכת, וכל האורות כבו!`,`הצוות צריך אור חירום מהבהב שיראה לכולם איפה היציאה. אתם המהנדסים של התחנה, ותבנו אותו.`],requirements:[`אור קטן שמהבהב`,`בלי לשרוף שום דבר`],note:`פתק מהמהנדס הקודם: "התוכנה של התחנה שולחת חשמל לפין D8." החשמל יוצא מ-D8, עובר דרך הנגד אל הרגל הארוכה (A) של הלד, וחוזר מהרגל הקצרה (C) אל GND.`,drawer:[xs,Ss,Cs,ws,{id:`button`,kind:`button`,need:!1,whyNot:`לחצן יעזור בהמשך. הפעם אין מי שילחץ, האור צריך להבהב לבד.`},{id:`servo`,kind:`servo`,need:!1,whyNot:`סרבו הוא מנוע, והוא לא נותן אור.`},{id:`dht`,kind:`dht22`,need:!1,whyNot:`חיישן טמפרטורה מודד את האוויר, והוא לא מאיר.`}],program:{hex:`m1_emergency_light`,spec:{ledPin:`D8`},what:`התוכנה מדליקה את פין D8, מחכה חצי שנייה, מכבה, מחכה חצי שנייה, וחוזרת על זה בלי סוף.`,source:`// משימה 1: אור חירום מהבהב.
// הלד מחובר (דרך נגד) לפין 8.
const int LED_PIN = 8;

void setup() {
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_PIN, HIGH);  // להדליק
  delay(500);
  digitalWrite(LED_PIN, LOW);   // לכבות
  delay(500);
}
`},goals:[{id:`on`,text:`הלד נדלק`,done:e=>e.litSeen},{id:`blink`,text:`הלד כבה ונדלק שוב: הוא מהבהב!`,done:e=>e.blinks>=2}],finale:`האור הקטן הבהב בחושך, והצוות ראה את הדרך החוצה. המהנדסים של "אופק" גאים בכם.`,hasButton:!1},{id:`s1m2`,title:`כפתור האזעקה`,short:`לחצן קלט ולד פלט`,scene:[`האור עובד, אבל פתאום נשמעים רעשים מהמחסן. מישהו צריך להתריע!`,`בנו כפתור אזעקה: כשלוחצים עליו, אור האזעקה מהבהב מהר. כשמשחררים, הוא נכבה.`],requirements:[`לחצן שאפשר ללחוץ עליו`,`לד אזעקה שמהבהב רק בזמן לחיצה`],note:`פתק מהמהנדס: "התוכנה שולחת חשמל לפין D8 (אל הלד דרך הנגד) ובודקת את פין D2. הלחצן מחובר בין פין D2 ל-GND."`,drawer:[xs,Ss,Cs,{id:`button`,kind:`button`,need:!0,whyNeed:`חסר לחצן, הדבר שלוחצים עליו.`},ws,{id:`ldr`,kind:`ldr`,need:!1,whyNot:`נגד-אור מרגיש אור, לא לחיצה של אצבע.`},{id:`keypad`,kind:`keypad`,need:!1,whyNot:`לוח של 16 לחצנים. צריך רק אחד, והוא ידרוש הרבה יותר חוטים.`}],program:{hex:`m2_alarm_button`,spec:{ledPin:`D8`,buttonPin:`D2`},what:`התוכנה בודקת את פין D2. אם הוא מחובר ל-GND (כי לחצו), היא מהבהבת את הלד מהר. אם לא לחצו, הלד כבוי.`,extra:`למה "מחובר ל-GND" ולא "מחובר ל-5V"? התוכנה מחזיקה את D2 על "כן" בעצמה (זה נקרא INPUT_PULLUP). לחיצה על הלחצן מושכת אותו ל-GND, והבקר רואה "לא". כך לא צריך עוד נגד.`,source:`// משימה 2: כפתור אזעקה.
// הלחצן בין פין 2 ל-GND, הלד (דרך נגד) בפין 8.
const int BUTTON_PIN = 2;
const int LED_PIN = 8;

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP);  // הבקר מחזיק את הפין על "כן" בעצמו
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  if (digitalRead(BUTTON_PIN) == LOW) {   // לחצו: הפין מחובר ל-GND
    digitalWrite(LED_PIN, HIGH);
    delay(100);
    digitalWrite(LED_PIN, LOW);
    delay(100);
  } else {
    digitalWrite(LED_PIN, LOW);
  }
}
`},goals:[{id:`press`,text:`לחצו על הלחצן והלד התחיל להבהב`,done:e=>e.litWhilePressed},{id:`release`,text:`שחררו והלד כבה`,done:e=>e.offAfterRelease}],finale:`האזעקה הפחידה את החתול של התחנה, אבל הצוות ידע בדיוק מה קרה. עבודה מעולה!`,hasButton:!0},{id:`s1m3`,title:`לוח הבקרה`,short:`מטריצה של 64 לדים`,scene:[`במרכז השליטה יש קיר ריק. הצוות רוצה לוח בקרה צבעוני שאפשר לראות מרחוק.`,`כשהכול בסדר הוא יציג סימן V ירוק. כשלוחצים על כפתור האזעקה הוא יציג סימן קריאה אדום מהבהב.`],requirements:[`מטריצת לדים צבעונית`,`לחצן אזעקה`,`חוט נתונים אחד ללדים`],note:`פתק מהמהנדס: "התוכנה שולחת את הצבעים לפין D6 (DIN של המטריצה), ובודקת את פין D2 (הלחצן מחובר בין D2 ל-GND)." ואזהרה: המטריצה צמאה לחשמל, אז התוכנה מעמעמת אותה בכוונה.`,drawer:[xs,{id:`matrix`,kind:`matrix`,need:!0,whyNeed:`חסרה המטריצה, הלוח הצבעוני.`},{id:`button`,kind:`button`,need:!0,whyNeed:`חסר לחצן האזעקה.`},{id:`lcd`,kind:`lcd1602`,need:!1,whyNot:`המסך הזה מציג רק אותיות בצבע אחד. אנחנו רוצים תמונה צבעונית.`},{id:`led`,kind:`led`,need:!1,whyNot:`לד אחד לא מספיק כדי לצייר סימן V. צריך הרבה לדים בלוח אחד.`},{id:`esp32`,kind:`esp32`,need:!1,whyNot:`ESP32 הוא בקר אחר שעובד ב-3.3V. כבר יש לנו Uno, ואין צורך בשני מוחות.`}],program:{hex:`m3_control_panel`,wsPin:`D6`,spec:{dataPin:`D6`,buttonPin:`D2`},what:`התוכנה שולחת ל-64 הלדים את הצבעים בחוט אחד (D6), לד אחרי לד. אם לא לוחצים היא מציירת V ירוק, ואם לוחצים: סימן קריאה אדום שמהבהב.`,extra:`כל לד במטריצה יכול לצרוך עד 60mA. אם כולם דולקים בלבן מלא, זה יותר מ-3.5 אמפר, הרבה יותר ממה שהלוח יכול לתת. לכן התוכנה מעמעמת את הלדים.`,source:`// משימה 3: לוח הבקרה של התחנה (מטריצה 8x8 של WS2812B).
// DIN בפין 6, לחצן בפין 2. רגיל: סימן V ירוק. בלחיצה: סימן קריאה אדום מהבהב.
// הבהירות נמוכה בכוונה, כדי לא לצרוך יותר מדי זרם.
const int BUTTON_PIN = 2;
const uint8_t DATA_MASK = _BV(6);   // פין 6 = PD6
const uint8_t LEVEL = 24;           // בהירות (מתוך 255)

const uint8_t CHECK[8] = {
  0b00000000, 0b00000001, 0b00000010, 0b00000100,
  0b10001000, 0b01010000, 0b00100000, 0b00000000
};
const uint8_t ALERT[8] = {
  0b00011000, 0b00011000, 0b00011000, 0b00011000,
  0b00011000, 0b00000000, 0b00011000, 0b00011000
};

// שולח בית אחד לשרשרת הלדים: 1 = פולס ארוך, 0 = פולס קצר.
static void sendByte(uint8_t b) {
  for (uint8_t i = 0; i < 8; i++) {
    if (b & 0x80) {
      PORTD |= DATA_MASK;
      asm volatile("nop\\n nop\\n nop\\n nop\\n nop\\n nop\\n nop\\n nop\\n nop\\n nop\\n");
      PORTD &= ~DATA_MASK;
      asm volatile("nop\\n nop\\n");
    } else {
      PORTD |= DATA_MASK;
      asm volatile("nop\\n");
      PORTD &= ~DATA_MASK;
      asm volatile("nop\\n nop\\n nop\\n nop\\n nop\\n nop\\n");
    }
    b <<= 1;
  }
}

static void showFrame(const uint8_t *rows, uint8_t r, uint8_t g, uint8_t b) {
  noInterrupts();
  for (uint8_t row = 0; row < 8; row++) {
    for (uint8_t col = 0; col < 8; col++) {
      bool on = rows[row] & (0x80 >> col);
      sendByte(on ? g : 0);   // סדר הצבעים בלד: ירוק, אדום, כחול
      sendByte(on ? r : 0);
      sendByte(on ? b : 0);
    }
  }
  interrupts();
  delayMicroseconds(80);      // הפסקה קצרה: הלדים "נועלים" את התמונה
}

void setup() {
  pinMode(6, OUTPUT);
  pinMode(BUTTON_PIN, INPUT_PULLUP);
}

void loop() {
  if (digitalRead(BUTTON_PIN) == LOW) {
    bool blink = (millis() / 150) % 2;
    showFrame(ALERT, blink ? LEVEL : 0, 0, 0);
  } else {
    showFrame(CHECK, 0, LEVEL, 0);
  }
  delay(20);
}
`},goals:[{id:`green`,text:`המטריצה מציגה V ירוק`,done:e=>e.greenSeen},{id:`red`,text:`לחצו: סימן קריאה אדום`,done:e=>e.redSeen}],finale:`לוח הבקרה זוהר במרכז השליטה! כל הצוות רואה שהכול בסדר, ואם משהו קורה, הם יידעו מיד.`,hasButton:!0}];function Es(e,t,n,r){let i=0;for(let t of e)i=i*31+t.charCodeAt(0)>>>0;let a=i%3,o=[n,r];return o.splice(a,0,t),{prompt:e,options:o,answer:a}}function ec(e,t,n,r){return{value:e,quiz:Es(t,e,n,r)}}var tc=[],nc=191.5,rc={13:125,12:134.5,11:144,10:153.5,9:163,8:173,7:189,6:198.5,5:208,4:217.5,3:227,2:236.5,1:246,0:255.5},ic={0:`פין RX: מקבל נתונים ב-UART (מהמחשב או מרכיב). כשלא משתמשים בו, משאירים פנוי.`,1:`פין TX: שולח נתונים ב-UART (למחשב, או לרכיב כמו DFPlayer). כשלא משתמשים בו, משאירים פנוי.`,3:`פין דיגיטלי שיכול גם להפיק PWM (פולסים לשליטה במהירות).`,5:`פין דיגיטלי שיכול גם להפיק PWM (פולסים לשליטה במהירות).`,6:`פין דיגיטלי שיכול גם להפיק PWM (פולסים לשליטה במהירות).`,9:`פין דיגיטלי שיכול גם להפיק PWM (פולסים לשליטה במהירות).`,10:`פין דיגיטלי שיכול גם להפיק PWM (פולסים לשליטה במהירות).`,11:`פין דיגיטלי שיכול גם להפיק PWM (פולסים לשליטה במהירות).`,13:`פין דיגיטלי. מחובר גם ללד הקטן שעל הלוח.`};for(let e of Object.keys(rc).map(Number))tc.push({id:`D${e}`,label:`D${e}`,role:`digital`,x:rc[e],y:9,desc:ic[e]??`פין דיגיטלי: יכול לשלוח חשמל החוצה (5V) או לבדוק אם נכנס אליו חשמל.`});tc.push({id:`GND1`,label:`GND`,role:`gnd`,x:115.5,y:9,desc:`GND, "אדמה": הנקודה שאליה החשמל חוזר. כל ה-GND בלוח מחוברים זה לזה.`},{id:`AREF`,label:`AREF`,role:`other`,x:106,y:9,desc:`מתח ייחוס לקריאות אנלוגיות. לא צריך אותו בשלב הזה.`},{id:`3V3`,label:`3V3`,role:`power3`,x:150,y:nc,desc:`יציאת 3.3V, חלשה, לרכיבים שרגישים ל-5V.`},{id:`5V`,label:`5V`,role:`power5`,x:160,y:nc,desc:`יציאת 5V: חשמל קבוע לרכיבים שעובדים ב-5V.`},{id:`GND2`,label:`GND`,role:`gnd`,x:169.5,y:nc,desc:`GND, "אדמה": הנקודה שאליה החשמל חוזר.`},{id:`GND3`,label:`GND`,role:`gnd`,x:179,y:nc,desc:`GND, "אדמה": הנקודה שאליה החשמל חוזר.`},{id:`VIN`,label:`VIN`,role:`other`,x:188.5,y:nc,desc:`מתח הכניסה מהשקע העגול (7–12V). כשהלוח מוזן מ-12V יוצא מכאן 12V — לא מחברים אליו רכיבים של 5V או 3.3V!`},{id:`IOREF`,label:`IOREF`,role:`other`,x:131,y:nc,desc:`אומר לרכיבים באיזה מתח הלוח עובד. לא צריך אותו כאן.`},{id:`RESET`,label:`RESET`,role:`other`,x:140.5,y:nc,desc:`מאתחל את הלוח. לא צריך אותו כאן.`});for(let e=0;e<6;e++)tc.push({id:`A${e}`,label:`A${e}`,role:`analog`,x:208+e*9.5,y:nc,desc:`פין אנלוגי: מודד מתח ומחזיר הרבה מדרגות (0–1023). אפשר להשתמש בו גם כפין דיגיטלי.`});var ac={kind:`uno`,tag:`wokwi-arduino-uno`,w:274.4,h:201.6,name:`Arduino Uno`,nameEn:`Arduino Uno`,explain:`המוח של המוצר. הוא מריץ את התוכנה, וכל פין שלו מדבר בשפה דיגיטלית (שולח חשמל או בודק אם נכנס חשמל — כן/לא) או אנלוגית (מודד מספרים), ועוד שפות תקשורת שנלמד בהמשך. עובד ב-5V, ולא מחברים לפינים שלו 12V.`,reminder:`ה-Uno, המוח של המוצר. הפינים שלו עובדים ב-5V.`,pins:tc,card:{voltage:ec(`5V`,`באיזה מתח עובדים הפינים של ה-Uno?`,`3.3V`,`12V`),comms:ec(`דיגיטלי, אנלוגי ועוד שפות תקשורת`,`איך ה-Uno "מדבר" עם רכיבים?`,`רק בכבלי רשת`,`רק ב-Wi-Fi`),caution:ec(`הפינים 5V, ולא מחברים אליהם 12V`,`על מה חייבים לשים לב?`,`אפשר לחבר כל דבר לכל פין`,`אין שום דבר מסוכן בו`)}},oc={kind:`led`,tag:`wokwi-led`,elementProps:{color:`red`,label:``},w:40,h:50,name:`לד`,nameEn:`LED`,explain:`נורה קטנה שפועלת באופן דיגיטלי (דולקת או כבויה). החשמל עובר בה רק בכיוון אחד: הרגל הארוכה (A) בצד החיובי. חייבים לחבר אותה דרך נגד כדי שיעבור בה זרם בטוח של כ-10 עד 20 מיליאמפר — אחרת היא נשרפת.`,reminder:`לד: נורה קטנה. חייבים נגד, והרגל הארוכה (A) בצד החיובי.`,pins:[{id:`A`,label:`A (+)`,role:`signal`,x:25,y:42,desc:`אנודה (+): הרגל הארוכה. החשמל נכנס מכאן.`},{id:`C`,label:`C (−)`,role:`gnd`,x:15,y:42,desc:`קתודה (−): הרגל הקצרה. החשמל יוצא מכאן, בדרך כלל ל-GND.`}],card:{voltage:ec(`דרך נגד, כ-10 עד 20 מיליאמפר`,`איך מזינים לד?`,`ישר מ-5V, בלי כלום`,`ב-12V מהספק`),comms:ec(`דיגיטלי: דולק או כבוי`,`איזו "שפה" הלד מבין?`,`תמונות צבעוניות`,`הודעות ב-Wi-Fi`),caution:ec(`בלי נגד הוא נשרף, והרגל הארוכה בצד +`,`על מה חייבים לשים לב?`,`אפשר לחבר אותו לכל כיוון בלי נגד`,`הוא תמיד מחזיק מעמד`)}};function sc(e){let t=e>=1e3?`${e/1e3}kΩ`:`${e}Ω`;return{kind:`resistor-${e}`,tag:`wokwi-resistor`,elementProps:{value:String(e)},w:59.1,h:11.3,name:`נגד ${t}`,nameEn:`Resistor ${t}`,explain:`רכיב פסיבי (לא צריך חשמל משלו) שרק מגביל כמה זרם עובר לפי הערך שלו. בלי נגד הלד מקבל יותר מדי חשמל ונשרף. אין לו כיוון: אפשר לחבר אותו לכל צד.`,reminder:`נגד: מגביל את הזרם. אין לו כיוון.`,pins:[{id:`1`,label:`1`,role:`passive`,x:0,y:5.65,desc:`רגל של הנגד. אין כיוון, שתי הרגליים זהות.`},{id:`2`,label:`2`,role:`passive`,x:59.1,y:5.65,desc:`רגל של הנגד. אין כיוון, שתי הרגליים זהות.`}]}}var cc={voltage:ec(`לא צריך, הוא פסיבי`,`איזה מתח הנגד צריך?`,`5V`,`12V`),comms:ec(`אין, הוא רק מגביל זרם`,`באיזו שפה הנגד מדבר?`,`דיגיטלי`,`Wi-Fi`),caution:ec(`ערך הנגד קובע כמה זרם עובר`,`על מה חייבים לשים לב?`,`צריך לחבר אותו בכיוון הנכון`,`הוא מייצר חשמל`)},lc={...sc(220),card:cc},uc={...sc(1e4),card:cc},dc={kind:`button`,tag:`wokwi-pushbutton`,elementProps:{color:`red`},w:67.2,h:45,name:`לחצן`,nameEn:`Pushbutton`,explain:`רכיב פסיבי (לא צריך מתח משלו) שנותן אות דיגיטלי: לחוץ או לא לחוץ. מחברים צד אחד שלו לפין דיגיטלי וצד שני ל-GND. שתי הרגליים באותו צד מחוברות תמיד, והלחיצה מחברת בין הצד השמאלי לימני.`,reminder:`לחצן: לחיצה מחברת בין הצד השמאלי לימני.`,pins:[{id:`L1`,label:`L1`,role:`passive`,x:0,y:13,desc:`צד שמאלי, למעלה. מחובר תמיד לרגל השמאלית שמתחתיה.`},{id:`L2`,label:`L2`,role:`passive`,x:0,y:32,desc:`צד שמאלי, למטה. מחובר תמיד לרגל השמאלית שמעליה.`},{id:`R1`,label:`R1`,role:`passive`,x:67.2,y:13,desc:`צד ימני, למעלה. מחובר תמיד לרגל הימנית שמתחתיה.`},{id:`R2`,label:`R2`,role:`passive`,x:67.2,y:32,desc:`צד ימני, למטה. מחובר תמיד לרגל הימנית שמעליה.`}],card:{voltage:ec(`לא צריך, הוא פסיבי`,`איזה מתח לחצן צריך?`,`5V`,`3.3V`),comms:ec(`דיגיטלי: לחוץ או לא לחוץ`,`איזו "שפה" הלחצן מדבר?`,`אנלוגי, הרבה מדרגות`,`Wi-Fi`),caution:ec(`הרגליים באותו צד מחוברות תמיד`,`על מה חייבים לשים לב?`,`כל ארבע הרגליים מחוברות רק בלחיצה`,`הוא מפיק חשמל בעצמו`)}},fc=26.64*3.78,pc=181.44,mc=9.6012,hc={kind:`matrix`,tag:`wokwi-neopixel-matrix`,elementProps:{rows:8,cols:8},w:197.6,h:177.7,name:`מטריצת WS2812B`,nameEn:`WS2812B 8×8 matrix`,explain:`64 לדים צבעוניים בלוח אחד. אפשר לצבוע כל לד בנפרד, והכול נשלט בחוט נתונים אחד (DIN). כל לד צורך עד 60mA, והמטריצה עובדת ב-5V בלבד ולעולם לא ב-12V.`,reminder:`מטריצת WS2812B: 64 לדים, חוט נתונים אחד, 5V.`,pins:[{id:`GND`,label:`GND`,role:`gnd`,x:fc-1.5*mc,y:pc,desc:`GND: חוזר ל-GND של הבקר.`},{id:`VCC`,label:`5V`,role:`power5`,x:fc-.5*mc,y:pc,desc:`5V: הזנה. המטריצה עובדת ב-5V בלבד.`},{id:`DIN`,label:`DIN`,role:`signal`,x:105.4998,y:pc,desc:`DIN: כניסת הנתונים. מחברים לפין של הבקר שהתוכנה שולחת אליו.`},{id:`DOUT`,label:`DOUT`,role:`signal`,x:115.101,y:pc,desc:`DOUT: מעביר את הנתונים למטריצה הבאה בשרשרת. נשתמש בו בסיפור על האצטדיון.`}],card:{voltage:ec(`5V`,`באיזה מתח עובדת המטריצה?`,`3.3V`,`12V`),comms:ec(`חוט נתונים אחד (DIN)`,`איך הבקר שולט בלדים?`,`בשישה חוטים מקבילים`,`ב-Wi-Fi`),caution:ec(`כל לד עד 60mA, תמיד 5V ולעולם לא 12V`,`על מה חייבים לשים לב?`,`אפשר להזין אותה גם ב-12V`,`היא לא צורכת כמעט זרם`)}};function gc(e,t,n,r,i,a){return{kind:e,tag:t,elementProps:a,w:0,h:0,name:n,nameEn:r,explain:i,pins:[]}}var _c=[gc(`dht22`,`wokwi-dht22`,`חיישן טמפרטורה ולחות`,`DHT11`,`מודד טמפרטורה ולחות באוויר ושולח את שניהם בחוט נתונים אחד. עובד ב-3.3 עד 5V.`),gc(`servo`,`wokwi-servo`,`סרבו 360`,`Servo 360`,`מנוע שמסתובב ברציפות. לא קובעים לו זווית אלא מהירות וכיוון. עובד ב-4.8 עד 6V.`),gc(`lcd1602`,`wokwi-lcd1602`,`מסך LCD 1602`,`LCD 1602`,`מציג שתי שורות של 16 אותיות. עובד ב-5V.`),gc(`esp32`,`hwlab-esp32c3`,`ESP32-C3 SuperMini`,`ESP32-C3 SuperMini`,`בקר זעיר וחזק עם Wi-Fi. הפינים שלו עובדים ב-3.3V בלבד.`),gc(`ldr`,`wokwi-photoresistor-sensor`,`נגד-אור`,`LDR`,`נגד שההתנגדות שלו משתנה לפי כמות האור.`),gc(`keypad`,`wokwi-membrane-keypad`,`Keypad`,`Keypad 4×4`,`16 לחצנים בשורות ובעמודות, שמחוברים ב-8 חוטים.`)],I=Object.fromEntries([ac,oc,lc,uc,dc,hc,..._c].map(e=>[e.kind,e]));function vc(e){for(let t of e)I[t.kind]=t}function yc(e){return e.startsWith(`resistor-`)?`resistor`:e}function bc(e){let t=/^resistor-(\d+)$/.exec(e);return t?Number(t[1]):null}var xc={power5:`5V`,power3:`3.3V`,gnd:`GND`,digital:`דיגיטלי`,analog:`אנלוגי`,signal:`אות`,passive:`רגל`,other:`אחר`},Sc={VCC:20,RX:32,TX:44,SPK1:80,GND:92,SPK2:104};function Cc(e,t){if(typeof customElements>`u`||typeof HTMLElement>`u`||customElements.get(e))return;class n extends HTMLElement{_playing=!1;constructor(){super(),this.attachShadow({mode:`open`}).innerHTML=t}get playing(){return this._playing}set playing(e){this._playing=!!e,this.shadowRoot?.querySelector(`svg`)?.classList.toggle(`on`,this._playing)}}customElements.define(e,n)}Cc(`hwlab-dfplayer`,`
<style>
  :host { display: block; width: 112px; height: 118px; }
  svg { display: block; overflow: visible; }
  .busy { fill: #3a2a12; }
  :host(.playing) .busy, .on .busy { fill: #ffb703; filter: drop-shadow(0 0 4px #ffb703); }
  text { font-family: system-ui, Arial, sans-serif; }
</style>
<svg width="112" height="118" viewBox="0 0 112 118" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="6" width="100" height="108" rx="4" fill="#1f4f9c" stroke="#13336a" stroke-width="1.5"/>
  <rect x="48" y="9" width="58" height="26" rx="2" fill="#c9ced6" stroke="#8a919c"/>
  <rect x="52" y="13" width="50" height="18" rx="1" fill="#aab0ba"/>
  <text x="77" y="25" font-size="9" text-anchor="middle" fill="#3b424d" font-weight="700">SD</text>
  <rect x="54" y="48" width="44" height="34" rx="2" fill="#15171c"/>
  <text x="76" y="64" font-size="7" text-anchor="middle" fill="#9aa3b2">DFPlayer</text>
  <text x="76" y="74" font-size="6.5" text-anchor="middle" fill="#6d7686">Mini</text>
  <circle class="busy" cx="98" cy="102" r="4"/>
  ${[[`VCC`,20],[`RX`,32],[`TX`,44],[`DAC_R`,56],[`DAC_L`,68],[`SPK1`,80],[`GND`,92],[`SPK2`,104]].map(([e,t])=>{let n=!e.startsWith(`DAC`);return`<rect x="0" y="${t-4}" width="14" height="8" rx="2" fill="${n?`#e0b44c`:`#6f6a58`}"/>
  <text x="18" y="${t+2.5}" font-size="7" fill="${n?`#f4f7ff`:`#9fb4de`}">${e}</text>`}).join(`
  `)}
</svg>`),Cc(`hwlab-speaker`,`
<style>
  :host { display: block; width: 92px; height: 92px; }
  svg { display: block; overflow: visible; }
  .wave { opacity: 0; fill: none; stroke: #ffb703; stroke-width: 3; stroke-linecap: round; }
  .on .wave { animation: pulse 1.1s infinite ease-out; }
  .on .w2 { animation-delay: .25s; }
  .on .w3 { animation-delay: .5s; }
  .on .cone { animation: thump .18s infinite alternate; transform-origin: 56px 46px; }
  @keyframes pulse { 0% { opacity: .9; } 100% { opacity: 0; transform: translateX(8px); } }
  @keyframes thump { to { transform: scale(1.06); } }
  text { font-family: system-ui, Arial, sans-serif; }
</style>
<svg width="92" height="92" viewBox="0 0 92 92" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="26" width="16" height="8" rx="2" fill="#e0b44c"/>
  <rect x="0" y="58" width="16" height="8" rx="2" fill="#e0b44c"/>
  <circle cx="56" cy="46" r="34" fill="#2b2e36" stroke="#14161b" stroke-width="3"/>
  <circle class="cone" cx="56" cy="46" r="24" fill="#3c404b" stroke="#555a68" stroke-width="2"/>
  <circle class="cone" cx="56" cy="46" r="9" fill="#1b1d23" stroke="#555a68"/>
  <path class="wave w1" d="M 94 36 Q 99 46 94 56"/>
  <path class="wave w2" d="M 100 30 Q 107 46 100 62"/>
  <path class="wave w3" d="M 106 24 Q 115 46 106 68"/>
  <text x="56" y="90" font-size="9" text-anchor="middle" fill="#a9b8de">8Ω 0.5W</text>
</svg>`);function wc(e,t,n,r){let i=0;for(let t of e)i=i*31+t.charCodeAt(0)>>>0;let a=i%3,o=[n,r];return o.splice(a,0,t),{prompt:e,options:o,answer:a}}var Tc=(e,t,n,r)=>({value:e,quiz:wc(t,e,n,r)});vc([{kind:`ky037`,tag:`wokwi-big-sound-sensor`,w:140,h:50.4,name:`מיקרופון KY-037`,nameEn:`KY-037 sound sensor`,explain:`מיקרופון שעובד ב-3.3 עד 5V ומרגיש כמה רועש. קול הוא גל שעולה ויורד, והמיקרופון הופך אותו לחשמל שעולה ויורד. ככל שהקול חזק יותר, הגל גדול יותר. בפין AO יוצא הגל עצמו (אנלוגי), ובפין DO יוצא רק "כן" או "לא" (עבר סף שמכוונים בבורג הרגישות).`,reminder:`KY-037: מיקרופון. AO נותן את גל הקול, DO נותן רק כן או לא.`,pins:[{id:`AO`,label:`AO`,role:`signal`,x:0,y:11,desc:`AO: הגל של הקול, כמתח שעולה ויורד. מחברים לפין אנלוגי (A0) כדי למדוד כמה רועש.`},{id:`GND`,label:`GND`,role:`gnd`,x:0,y:20.5,desc:`GND: חוזר ל-GND של ה-Uno.`},{id:`VCC`,label:`VCC (+)`,role:`power5`,x:0,y:30.5,desc:`VCC: הזנה, 3.3 עד 5V. אנחנו משתמשים ב-5V.`},{id:`DO`,label:`DO`,role:`signal`,x:0,y:40.5,desc:`DO: דיגיטלי. נדלק כשהקול חזק יותר מהסף שמכוונים בבורג. הוא לא נותן עוצמה, רק כן או לא.`}],card:{voltage:Tc(`3.3 עד 5V`,`באיזה מתח עובד המיקרופון KY-037?`,`12V`,`בלי מתח בכלל`),comms:Tc(`אנלוגי (AO) או דיגיטלי (DO)`,`איך המיקרופון "מדבר" עם הבקר?`,`UART בקצב 9600`,`I2C`),caution:Tc(`בורג הרגישות קובע מתי DO נדלק`,`מה אפשר לכוון בבורג של המיקרופון?`,`את הצבע של הלד`,`את מתח ההזנה`)}},{kind:`dfplayer`,tag:`hwlab-dfplayer`,w:112,h:118,name:`נגן DFPlayer`,nameEn:`DFPlayer Mini`,explain:`נגן MP3 קטן עם כרטיס זיכרון (SD) ומגבר בתוכו. ההזנה שלו היא 3.2 עד 5V (ב-Uno מחברים ל-5V כי יציאת ה-3.3V חלשה מדי למגבר), אבל פין ה-RX שלו עובד ב-3.3V — לכן שמים נגד 1kΩ בינו לבין ה-Uno! הבקר שולח לו פקודות ב-UART (TX אל RX) בקצב 9600.`,reminder:`DFPlayer: נגן MP3 עם מגבר. פקודות ב-UART בקצב 9600, ונגד 1kΩ בקו ה-RX.`,pins:[{id:`VCC`,label:`VCC`,role:`power5`,x:0,y:Sc.VCC,desc:`VCC: הזנה, 3.2 עד 5V. ב-Uno מחברים ל-5V (יציאת 3.3V חלשה מדי למגבר).`},{id:`RX`,label:`RX`,role:`signal`,x:0,y:Sc.RX,desc:`RX: כאן ה-DFPlayer מקשיב (פין 3.3V). מחברים אליו את ה-TX של ה-Uno (פין D1) דרך נגד 1kΩ שמגביל זרם ומונע רעשים.`},{id:`TX`,label:`TX`,role:`signal`,x:0,y:Sc.TX,desc:`TX: כאן ה-DFPlayer מדבר בחזרה. בסיפור הזה התוכנה רק שולחת פקודות, אז לא צריך אותו.`},{id:`SPK1`,label:`SPK1`,role:`signal`,x:0,y:Sc.SPK1,desc:`SPK1: חיבור לרמקול. המגבר שבתוך ה-DFPlayer מפעיל את הרמקול דרך SPK1 ו-SPK2.`},{id:`GND`,label:`GND`,role:`gnd`,x:0,y:Sc.GND,desc:`GND: חוזר ל-GND של ה-Uno.`},{id:`SPK2`,label:`SPK2`,role:`signal`,x:0,y:Sc.SPK2,desc:`SPK2: הצד השני של הרמקול.`}],card:{voltage:Tc(`3.2 עד 5V (ב-Uno: 5V)`,`באיזה מתח עובד ה-DFPlayer?`,`12V`,`1.5V`),comms:Tc(`UART בקצב 9600`,`באיזו שפה ובאיזה קצב מדברים אל ה-DFPlayer?`,`I2C בקצב 400`,`UART בקצב 115200`),caution:Tc(`נגד 1kΩ בקו ה-RX מה-Uno`,`מה מחברים בקו ה-RX בין ה-Uno ל-DFPlayer?`,`כלום, ישר חוט`,`קבל גדול`)}},{kind:`speaker`,tag:`hwlab-speaker`,w:92,h:92,name:`רמקול 8Ω`,nameEn:`Speaker 8Ω 0.5W`,explain:`רכיב פסיבי (בלי מתח משלו) שמוציא את הקול (גל קול אנלוגי מהמגבר). הוא קטן וחלש (חצי וואט), והתנגדותו רק 8Ω, כך שב-5V הוא שואב 0.625A (יותר מחצי אמפר). פין של ה-Uno נותן רק 0.04A, ולכן מחברים אותו למגבר שבתוך ה-DFPlayer ומשאירים עוצמה נמוכה. אין לו כיוון.`,reminder:`רמקול 8Ω: רק דרך המגבר של ה-DFPlayer, בעוצמה נמוכה.`,pins:[{id:`1`,label:`1`,role:`passive`,x:0,y:30,desc:`צד של הרמקול. אין כיוון, שני הצדדים זהים.`},{id:`2`,label:`2`,role:`passive`,x:0,y:62,desc:`הצד השני של הרמקול. אין כיוון.`}],card:{voltage:Tc(`פסיבי, בלי מתח משלו`,`איזה מתח הרמקול צריך?`,`5V ישר מה-Uno`,`12V`),comms:Tc(`אנלוגי: גל קול מהמגבר`,`מה הרמקול מקבל?`,`פקודות UART`,`אות דיגיטלי של כן ולא`),caution:Tc(`רק דרך מגבר (DFPlayer), בעוצמה נמוכה`,`איך מחברים רמקול 8Ω?`,`ישר לפין של ה-Uno`,`ישר ל-5V`)}},{kind:`resistor-1000`,tag:`wokwi-resistor`,elementProps:{value:`1000`},w:59.1,h:11.3,name:`נגד 1kΩ`,nameEn:`Resistor 1kΩ`,explain:`רכיב פסיבי שמגביל כמה זרם עובר. בקו ה-RX של ה-DFPlayer הוא מגן על הפין (שעובד ב-3.3V מול 5V מה-Uno) ומונע רעשים ברמקול. אין לו כיוון: אפשר לחבר אותו לכל צד.`,reminder:`נגד: מגביל את הזרם. אין לו כיוון.`,pins:[{id:`1`,label:`1`,role:`passive`,x:0,y:5.65,desc:`רגל של הנגד. אין כיוון, שתי הרגליים זהות.`},{id:`2`,label:`2`,role:`passive`,x:59.1,y:5.65,desc:`רגל של הנגד. אין כיוון, שתי הרגליים זהות.`}],card:{voltage:Tc(`לא צריך, הוא פסיבי`,`איזה מתח הנגד צריך?`,`5V`,`12V`),comms:Tc(`אין, הוא רק מגביל זרם`,`באיזו שפה הנגד מדבר?`,`דיגיטלי`,`UART`),caution:Tc(`ערך הנגד קובע כמה זרם עובר`,`על מה חייבים לשים לב?`,`צריך לחבר אותו בכיוון הנכון`,`הוא מייצר חשמל`)}}]);var L=(e,t)=>`${e}.${t}`,Ec=class{parent=new Map;find(e){this.parent.has(e)||this.parent.set(e,e);let t=e;for(;this.parent.get(t)!==t;)t=this.parent.get(t);let n=e;for(;this.parent.get(n)!==t;){let e=this.parent.get(n);this.parent.set(n,t),n=e}return t}union(e,t){let n=this.find(e),r=this.find(t);n!==r&&this.parent.set(n,r)}},el=(e,t)=>t===e.v5||e.ext5.has(t);function tl(e){let t=new Ec;t.union(`uno.GND1`,`uno.GND2`),t.union(`uno.GND2`,`uno.GND3`);for(let n of e.parts)n.kind===`button`&&(t.union(L(n.id,`L1`),L(n.id,`L2`)),t.union(L(n.id,`R1`),L(n.id,`R2`)));for(let n of e.wires)t.union(n.a,n.b);return{net:e=>t.find(e),gnd:t.find(`uno.GND1`),v5:t.find(`uno.5V`),v3:t.find(`uno.3V3`),ext5:new Set(e.parts.filter(e=>e.kind===`psu5`).map(e=>t.find(L(e.id,`V5`))))}}var nl=2,rl=25,il=1,al=.03,ol=.04,sl=.5;function cl(e,t){let n=[];for(let r of e.parts){let e=bc(r.kind);e===null?r.kind===`led`?n.push({type:`LED`,id:r.id,a:t.net(L(r.id,`A`)),c:t.net(L(r.id,`C`))}):r.kind===`button`&&n.push({type:`SW`,id:r.id,a:t.net(L(r.id,`L1`)),b:t.net(L(r.id,`R1`))}):n.push({type:`R`,id:r.id,a:t.net(L(r.id,`1`)),b:t.net(L(r.id,`2`)),ohms:e})}return n}function ll(e,t,n,r){let i=[],a=(t,o,s)=>{if(t===n)i.push({elems:[...o]});else for(let n of e){let e=null;if(n.type===`R`)e=n.a===t?n.b:n.b===t?n.a:null;else if(n.type===`SW`){if(!r.pressed(n.id))continue;e=n.a===t?n.b:n.b===t?n.a:null}else if(n.type===`LED`){if(!r.allowLed)continue;e=r.reverseLed?n.c===t?n.a:null:n.a===t?n.c:null}e===null||s.has(e)||(s.add(e),o.push(n),a(e,o,s),o.pop(),s.delete(e))}};return a(t,[],new Set([t])),i}var ul=(e,t)=>e.net(L(`uno`,t)),dl=Array.from({length:12},(e,t)=>`D${t+2}`),fl=[...dl,`A0`,`A1`,`A2`,`A3`,`A4`,`A5`],pl=[],ml=[];function hl(e){let t=tl(e),n=cl(e,t),r=e.parts.filter(e=>e.id!==`uno`),i=[],a=[],o=new Set;for(let t of e.wires)o.add(t.a),o.add(t.b);let s=t=>I[e.parts.find(e=>e.id===t).kind].pins.map(e=>L(t,e.id)),c=r.filter(e=>!s(e.id).some(e=>o.has(e)));a.push({id:`wired`,title:`כל הרכיבים מחוברים בחוט`,ok:c.length===0,hint:c.length?`עוד לא חיברתם חוט ל: ${c.map(e=>I[e.kind].name).join(`, `)}.`:``});let l=r.some(e=>s(e.id).some(e=>t.net(e)===t.gnd));a.push({id:`gnd`,title:`GND מחובר`,ok:l,hint:`החשמל חייב לחזור ל-GND כדי לסגור מעגל. חברו אחד הרכיבים לפין GND של ה-Uno.`});let u=new Set([t.v5,t.v3,...fl.map(e=>ul(t,e))]),d=r.some(e=>s(e.id).some(e=>u.has(t.net(e))));a.push({id:`power`,title:`יש מתח או אות שמגיע לרכיבים`,ok:d,hint:`עוד לא מגיע חשמל לרכיבים. חברו אליהם פין של ה-Uno (דיגיטלי, או 5V).`});let f=t.gnd===t.v5||t.gnd===t.v3||t.v5===t.v3;if(a.push({id:`short`,title:`אין קצר בין 5V ל-GND`,ok:!f,hint:`חוט מחבר ישר בין 5V (או 3V3) ל-GND. זה קצר! החשמל עובר בלי שום רכיב בדרך.`}),f&&i.push({partId:`uno`,reason:`short`,message:`קצר! החשמל עבר ישר מ-5V ל-GND בלי שום רכיב בדרך, וזה מסוכן ללוח.`}),e.parts.filter(e=>e.kind===`led`).map(e=>e.id).length){let e=new Set,r=[t.v5,t.v3,...t.ext5,ul(t,`D1`),...fl.map(e=>ul(t,e))];for(let i of r)for(let r of ll(n,i,t.gnd,{pressed:()=>!0,allowLed:!0})){let t=r.elems.some(e=>e.type===`LED`),n=r.elems.some(e=>e.type===`R`);if(t&&!n)for(let t of r.elems)t.type===`LED`&&e.add(t.id)}a.push({id:`resistor`,title:`כל לד מוגן בנגד`,ok:e.size===0,hint:`יש לד שמחובר בלי נגד בדרך. בלי נגד עובר בלד יותר מדי חשמל והוא נשרף. הוסיפו נגד בין הפין ללד (או בין הלד ל-GND).`});for(let t of e)i.push({partId:t,reason:`no-resistor`,message:`הלד נשרף! עבר בו יותר מדי חשמל כי לא היה נגד שמגביל אותו.`})}for(let n of e.parts.filter(e=>e.kind===`matrix`)){let e=t.net(L(n.id,`VCC`)),r=t.net(L(n.id,`GND`)),o=e===t.gnd&&(el(t,r)||r===t.v3),s=o||e===t.gnd||el(t,r)||r===t.v3;a.push({id:`polarity-${n.id}`,title:`ה-5V וה-GND של המטריצה לא מוחלפים`,ok:!s,hint:`הזנת המטריצה הפוכה: פין 5V שלה חייב ללכת ל-5V, ופין GND ל-GND.`}),o&&i.push({partId:n.id,reason:`reverse-power`,message:`המטריצה התחממה ועלה ממנה עשן: חיברתם את ה-5V וה-GND הפוך.`})}for(let n of pl){let r=n(e,t);a.push(...r.items),i.push(...r.smoke)}for(let n of ml){let r=n(e,t);a.push(...r.items),i.push(...r.smoke)}return{items:a,smoke:i,ok:a.every(e=>e.ok)&&i.length===0}}function gl(e,t){let n=tl(e),r=cl(e,n),i=e=>!!t.pressed[e],a={led:{},smoke:[],inputLow:{},matrix:{}},o=e=>{a.smoke.some(t=>t.partId===e.partId&&t.reason===e.reason)||a.smoke.push(e)},s={},c=[{net:n.v5,volts:5,rout:il,isRail:!0,name:`5V`},{net:n.v3,volts:3.3,rout:il,isRail:!0,name:`3V3`}];for(let e of n.ext5)e!==n.v5&&c.push({net:e,volts:5,rout:il,isRail:!0,name:`ספק 5V`});for(let e of fl)t.pins[e]===`high`&&c.push({net:_l(n,e),volts:5,rout:rl,isRail:!1,name:e});for(let e of c){if(e.net===n.gnd){o({partId:`uno`,reason:e.isRail?`short`:`pin-overload`,message:`קצר! ${e.name} מחובר ישר ל-GND.`});continue}let t=ll(r,e.net,n.gnd,{pressed:i,allowLed:!0}),a=0;for(let n of t){let t=n.elems.reduce((e,t)=>e+(t.type===`R`?t.ohms:0),0)+e.rout,r=n.elems.filter(e=>e.type===`LED`),i=e.volts-r.length*nl,c=i>0?i/t:0;if(a+=c,r.length)for(let e of r)s[e.id]=(s[e.id]??0)+c;let l=!n.elems.some(e=>e.type===`R`);if(r.length&&c>al)for(let e of r)o({partId:e.id,reason:`no-resistor`,message:`הלד נשרף! עבר בו יותר מדי חשמל כי לא היה נגד שמגביל אותו.`});else!r.length&&l&&o({partId:`uno`,reason:e.isRail?`short`:`pin-overload`,message:`קצר! ${e.name} חובר ל-GND בלי שום דבר שמגביל את הזרם.`})}!e.isRail&&a>ol&&o({partId:`uno`,reason:`pin-overload`,message:`הפין ${e.name} קיבל עומס גדול מדי.`}),e.isRail&&a>sl&&o({partId:`uno`,reason:`short`,message:`הזרם מ-${e.name} גדול מדי.`})}for(let t of e.parts)if(t.kind===`led`){let e=s[t.id]??0;a.led[t.id]=e<=0?0:Math.min(1,Math.sqrt(e/.012))}for(let e of fl){if(t.pins[e]!==`in`)continue;let o=_l(n,e);if(o===n.gnd){a.inputLow[e]=!0;continue}let s=ll(r,o,n.gnd,{pressed:i,allowLed:!1});a.inputLow[e]=s.some(e=>e.elems.reduce((e,t)=>e+(t.type===`R`?t.ohms:0),0)<2e3)}for(let t of e.parts.filter(e=>e.kind===`matrix`)){let e=n.net(L(t.id,`VCC`)),r=n.net(L(t.id,`GND`)),i=n.net(L(t.id,`DIN`));e===n.gnd&&(el(n,r)||r===n.v3)&&o({partId:t.id,reason:`reverse-power`,message:`המטריצה התחממה ועלה ממנה עשן: חיברתם את ה-5V וה-GND הפוך.`});let s=dl.find(e=>_l(n,e)===i)??null;a.matrix[t.id]={powered:el(n,e)&&r===n.gnd,dinPin:s}}return a}function _l(e,t){return ul(e,t)}var vl=[];function yl(e,t){let n=tl(e),r=cl(e,n);for(let r of e.parts.filter(e=>e.kind===`matrix`)){let e=n.net(L(r.id,`VCC`)),i=n.net(L(r.id,`GND`));if(!el(n,e))return e===n.v3?`המטריצה מחוברת ל-3.3V, וזה חלש מדי. היא צריכה 5V.`:`לפין 5V של המטריצה לא מגיע מתח. חברו אותו לפין 5V של ה-Uno.`;if(i!==n.gnd)return`המטריצה לא חוזרת ל-GND. חברו את פין GND שלה ל-GND של ה-Uno.`;if(t.dataPin&&n.net(L(r.id,`DIN`))!==_l(n,t.dataPin))return`התוכנה שולחת את הצבעים בפין ${t.dataPin}, אבל DIN של המטריצה לא מחובר אליו. חברו ביניהם.`}for(let r of vl){let i=r(e,n,t);if(i)return i}if(t.ledPin){let i=bl(e,n,r,t.ledPin);if(i)return i}if(t.buttonPin&&!ll(r,_l(n,t.buttonPin),n.gnd,{pressed:()=>!0,allowLed:!1}).some(e=>e.elems.some(e=>e.type===`SW`))){let n=e.parts.find(e=>e.kind===`button`);if(n){let t=[`L1`,`L2`].some(t=>e.wires.some(e=>e.a===L(n.id,t)||e.b===L(n.id,t))),r=[`R1`,`R2`].some(t=>e.wires.some(e=>e.a===L(n.id,t)||e.b===L(n.id,t)));if(t&&!r)return`חיברתם רק צד אחד של הלחצן. הרגליים באותו צד מחוברות תמיד, אז צריך חוט גם לצד השני.`}return`הלחצן צריך לחבר בין הפין ${t.buttonPin} ל-GND: צד אחד של הלחצן ל-${t.buttonPin}, והצד השני ל-GND.`}return null}function bl(e,t,n,r){let i={pressed:()=>!0,allowLed:!0},a=L(`uno`,r);if(!e.wires.some(e=>e.a===a||e.b===a))return`התוכנה שולחת חשמל לפין ${r}, אבל לא מחובר אליו כלום. חברו לשם את הלד (דרך הנגד).`;let o=_l(t,r),s=ll(n,o,t.gnd,i).filter(e=>e.elems.some(e=>e.type===`LED`));return s.length?Math.min(...s.map(e=>e.elems.reduce((e,t)=>e+(t.type===`R`?t.ohms:0),0)))>=5e3?`הנגד גדול מדי, הוא כמעט לא נותן לחשמל לעבור. נסו נגד קטן יותר (220Ω).`:null:ll(n,o,t.gnd,{...i,reverseLed:!0}).some(e=>e.elems.some(e=>e.type===`LED`))?`הלד מחובר הפוך. הרגל הארוכה שלו (A) צריכה להיות בצד של הפין, והקצרה (C) בצד של GND.`:`הפין ${r} לא מגיע ללד, או שהלד לא חוזר ל-GND. עקבו אחרי הדרך: פין, נגד, לד, GND.`}var xl=`ky037`,Sl=`dfplayer`,Cl=`speaker`,wl=[...Array.from({length:14},(e,t)=>`D${t}`),...Array.from({length:6},(e,t)=>`A${t}`)];function Tl(e,t=tl(e)){let n=(e,n)=>t.net(L(e,n)),r=e=>wl.find(n=>t.net(L(`uno`,n))===e)??null,i={mic:null,dfp:null,speaker:null},a=e.parts.find(e=>e.kind===xl);if(a){let e=n(a.id,`VCC`),o=n(a.id,`GND`),s=e===t.v5||e===t.v3,c=o===t.gnd,l=e===t.gnd&&(o===t.v5||o===t.v3),u=r(n(a.id,`AO`)),d=r(n(a.id,`DO`)),f=s&&c,p=f&&u&&u.startsWith(`A`)?Number(u.slice(1)):null;i.mic={id:a.id,powered:f,reversed:l,vccOk:s,gndOk:c,ao:u,dout:d,channel:p}}let o=e.parts.find(e=>e.kind===Sl);if(o){let r=n(o.id,`VCC`),a=n(o.id,`GND`),s=n(o.id,`RX`),c=t.net(L(`uno`,`D1`)),l=t.net(L(`uno`,`D0`)),u=(t,r)=>e.parts.filter(e=>bc(e.kind)!==null).filter(e=>{let i=n(e.id,`1`),a=n(e.id,`2`);return i===t&&a===r||i===r&&a===t}).map(e=>bc(e.kind)),d=`open`,f=null,p=u(s,c);s===c?d=`no-resistor`:p.length?(f=p[0],d=f===1e3?`ok`:`wrong-resistor`):n(o.id,`TX`)===c||u(n(o.id,`TX`),c).length?d=`tx-to-tx`:(s===l||u(s,l).length)&&(d=`rx-to-rx`),i.dfp={id:o.id,powered:r===t.v5&&a===t.gnd,reversed:r===t.gnd&&(a===t.v5||a===t.v3),on3v3:r===t.v3,rx:d,ohms:f}}let s=e.parts.find(e=>e.kind===Cl);if(s){let e=[n(s.id,`1`),n(s.id,`2`)],r=!1,a=!1;if(o){let t=[n(o.id,`SPK1`),n(o.id,`SPK2`)];r=e[0]===t[0]&&e[1]===t[1]||e[0]===t[1]&&e[1]===t[0],a=!r&&e.some(e=>t.includes(e))}let c=new Set([t.v5,t.v3,...wl.map(e=>t.net(L(`uno`,e)))]),l=c.has(e[0])&&(c.has(e[1])||e[1]===t.gnd)||c.has(e[1])&&(c.has(e[0])||e[0]===t.gnd);i.speaker={id:s.id,onDfp:r,partial:a,direct:!r&&l}}return i}var El={"no-resistor":`חיברתם את פין ה-TX של ה-Uno (5V, פין D1) ישר לפין ה-RX של ה-DFPlayer שעובד ב-3.3V. צריך נגד 1kΩ בדרך (D1 → נגד → RX) כדי להגביל את הזרם, להגן על הפין ולמנוע רעשים ברמקול.`,"wrong-resistor":`הנגד בקו ה-RX לא בגודל הנכון. בקו הזה צריך נגד 1kΩ.`,"rx-to-rx":`חיברתם RX ל-RX. בתקשורת UART מחברים מוצלב: ה-TX של זה (D1 ב-Uno) ל-RX של זה (RX ב-DFPlayer).`,"tx-to-tx":`חיברתם TX ל-TX, ושניהם "מדברים" ואף אחד לא מקשיב. ה-TX של ה-Uno (D1) צריך ללכת ל-RX של ה-DFPlayer.`,open:`ה-Uno (פין D1, ה-TX) עוד לא מחובר ל-RX של ה-DFPlayer. החוט צריך לעבור דרך נגד 1kΩ.`},eu=`עומס יתר! חיברתם רמקול 8Ω ישר ל-Uno. ב-5V הוא מושך 0.625A (יותר מחצי אמפר!), בעוד פין של ה-Uno נותן רק 0.04A. רמקול חייב מגבר, והוא כבר בנוי בתוך ה-DFPlayer (פינים SPK1 ו-SPK2).`;function tu(e){let t=Tl(e);if(t.mic){let e=t.mic;if(!e.vccOk||!e.gndOk)return`המיקרופון לא מקבל חשמל. חברו VCC ל-5V ו-GND ל-GND.`;if(e.ao===null&&e.dout!==null)return`חיברתם את DO. הוא נותן רק "כן" או "לא" לפי בורג הרגישות, והתוכנה צריכה את הקול עצמו. השתמשו ב-AO.`;if(e.ao===null)return`AO של המיקרופון לא מחובר. התוכנה מקשיבה בפין A0.`;if(e.ao!==`A0`)return`AO מחובר לפין ${e.ao}, אבל התוכנה מקשיבה בפין A0 (אנלוגי). העבירו אותו ל-A0.`}if(t.dfp){let e=t.dfp;if(!e.powered)return e.on3v3?`ה-DFPlayer על 3.3V, וזה חלש מדי. עברו ל-5V.`:`ה-DFPlayer לא מקבל חשמל. חברו VCC ל-5V ו-GND ל-GND.`;if(e.rx!==`ok`)return El[e.rx]}return t.speaker&&t.dfp&&!t.speaker.onDfp?`ה-DFPlayer שולח צליל, אבל הרמקול לא מחובר ל-SPK1 ול-SPK2. בלי זה לא יוצא קול.`:null}(function(e){pl.includes(e)||pl.push(e)})(function(e,t){let n=Tl(e,t),r=[],i=[];if(n.mic){let e=n.mic,t=``;e.reversed?t=`ההזנה של המיקרופון הפוכה: VCC צריך ללכת ל-5V, ו-GND ל-GND.`:e.vccOk?e.gndOk||(t=`פין GND של המיקרופון צריך ללכת ל-GND של ה-Uno.`):t=`פין VCC של המיקרופון צריך 5V (או 3.3V) מה-Uno.`,r.push({id:`mic-power`,title:`המיקרופון מקבל חשמל ו-GND`,ok:e.powered,hint:t}),e.reversed&&i.push({partId:e.id,reason:`reverse-power`,message:`המיקרופון התחמם ועלה ממנו עשן: חיברתם את החשמל וה-GND הפוך.`}),r.push({id:`mic-signal`,title:`הקול של המיקרופון מגיע לבקר`,ok:e.ao!==null||e.dout!==null,hint:`פין AO של המיקרופון הוא החוט שמעביר את הקול. חברו אותו לפין אנלוגי של ה-Uno.`})}if(n.dfp){let e=n.dfp,t=``;t=e.reversed?`ההזנה של ה-DFPlayer הפוכה: VCC ל-5V ו-GND ל-GND.`:e.on3v3?`יציאת 3.3V חלשה מדי בשביל ה-DFPlayer. השתמשו ב-5V.`:`ה-DFPlayer צריך VCC ל-5V ו-GND ל-GND של ה-Uno.`,r.push({id:`dfp-power`,title:`ה-DFPlayer מקבל 5V ו-GND`,ok:e.powered,hint:t}),e.reversed&&i.push({partId:e.id,reason:`reverse-power`,message:`ה-DFPlayer התחמם ועלה ממנו עשן: חיברתם את החשמל וה-GND הפוך.`}),r.push({id:`dfp-uart`,title:`הפקודות מגיעות ל-DFPlayer: D1 (TX), נגד 1kΩ, RX`,ok:e.rx===`ok`,hint:e.rx===`ok`?``:El[e.rx]})}if(n.speaker){let e=n.speaker;r.push({id:`dfp-speaker`,title:`הרמקול מחובר ל-SPK1 ו-SPK2 של ה-DFPlayer`,ok:e.onDfp,hint:e.direct?`הרמקול לא יכול להתחבר ישר ל-Uno. הוא צריך את המגבר שבתוך ה-DFPlayer.`:e.partial?`חיברתם רק צד אחד של הרמקול. צריך חוט לכל אחד משני הצדדים: SPK1 ו-SPK2.`:`הרמקול עוד לא מחובר. חברו כל אחד משני הצדדים שלו לפין SPK של ה-DFPlayer.`}),e.direct&&i.push({partId:e.id,reason:`pin-overload`,message:eu})}return{items:r,smoke:i}});var nu=9600,ru=class{buf=[];frames=0;badFrames=0;noiseBytes=0;volume=30;device=null;track=null;playing=!1;plays=[];onFrame=null;push(e){for(this.buf.push(e&255);this.buf.length&&this.buf[0]!==126;)this.buf.shift(),this.noiseBytes++;if(this.buf.length<10)return null;let t=this.buf.slice(0,10),n=t[1]+t[2]+t[3]+t[4]+t[5]+t[6],r=t[7]<<8|t[8];if(t[1]!==255||t[2]!==6||t[9]!==239||n+r&65535)return this.badFrames++,this.buf.shift(),null;this.buf=this.buf.slice(10);let i={command:t[3],param:t[5]<<8|t[6]};return this.frames++,this.apply(i),this.onFrame?.(i),i}apply(e){switch(e.command){case 3:this.track=e.param,this.playing=!0,this.plays.push(e.param);break;case 6:this.volume=Math.min(30,e.param);break;case 9:this.device=e.param;break;case 12:this.playing=!1,this.track=null,this.volume=30;break;case 13:this.track!==null&&(this.playing=!0);break;case 14:case 22:this.playing=!1}}finish(){this.playing=!1}};function iu(e,t){let n=e.dataView.getUint16(93,!0);e.data[n]=e.pc&255,e.data[n-1]=e.pc>>8&255,e.pc22Bits&&(e.data[n-2]=e.pc>>16&255),e.dataView.setUint16(93,n-(e.pc22Bits?3:2),!0),e.data[95]&=127,e.cycles+=2,e.pc=t}var R=256,au=128,ou=class{constructor(e,t=8192){this.progMem=e,this.sramBytes=t,this.data=new Uint8Array(this.sramBytes+R),this.data16=new Uint16Array(this.data.buffer),this.dataView=new DataView(this.data.buffer),this.progBytes=new Uint8Array(this.progMem.buffer),this.readHooks=[],this.writeHooks=[],this.pendingInterrupts=Array(au),this.nextClockEvent=null,this.clockEventPool=[],this.pc22Bits=this.progBytes.length>131072,this.gpioPorts=new Set,this.gpioByPort=[],this.onWatchdogReset=()=>{},this.pc=0,this.cycles=0,this.nextInterrupt=-1,this.maxInterrupt=0,this.reset()}reset(){this.SP=this.data.length-1,this.pc=0,this.pendingInterrupts.fill(null),this.nextInterrupt=-1,this.nextClockEvent=null}readData(e){return e>=32&&this.readHooks[e]?this.readHooks[e](e):this.data[e]}writeData(e,t,n=255){let r=this.writeHooks[e];r&&r(t,this.data[e],e,n)||(this.data[e]=t)}get SP(){return this.dataView.getUint16(93,!0)}set SP(e){this.dataView.setUint16(93,e,!0)}get SREG(){return this.data[95]}get interruptsEnabled(){return!!(this.SREG&128)}setInterruptFlag(e){let{flagRegister:t,flagMask:n,enableRegister:r,enableMask:i}=e;e.inverseFlag?this.data[t]&=~n:this.data[t]|=n,this.data[r]&i&&this.queueInterrupt(e)}updateInterruptEnable(e,t){let{enableMask:n,flagRegister:r,flagMask:i,inverseFlag:a}=e;if(t&n){let t=this.data[r]&i;(a?!t:t)&&this.queueInterrupt(e)}else this.clearInterrupt(e,!1)}queueInterrupt(e){let{address:t}=e;this.pendingInterrupts[t]=e,(this.nextInterrupt===-1||this.nextInterrupt>t)&&(this.nextInterrupt=t),t>this.maxInterrupt&&(this.maxInterrupt=t)}clearInterrupt({address:e,flagRegister:t,flagMask:n},r=!0){r&&(this.data[t]&=~n);let{pendingInterrupts:i,maxInterrupt:a}=this;if(i[e]&&(i[e]=null,this.nextInterrupt===e)){this.nextInterrupt=-1;for(let t=e+1;t<=a;t++)if(i[t]){this.nextInterrupt=t;break}}}clearInterruptByFlag(e,t){let{flagRegister:n,flagMask:r}=e;t&r&&(this.data[n]&=~r,this.clearInterrupt(e))}addClockEvent(e,t){let{clockEventPool:n}=this;t=this.cycles+Math.max(1,t);let r=n.pop()??{cycles:t,callback:e,next:null};r.cycles=t,r.callback=e;let{nextClockEvent:i}=this,a=null;for(;i&&i.cycles<t;)a=i,i=i.next;return a?(a.next=r,r.next=i):(this.nextClockEvent=r,r.next=i),e}updateClockEvent(e,t){return this.clearClockEvent(e)?(this.addClockEvent(e,t),!0):!1}clearClockEvent(e){let{nextClockEvent:t}=this;if(!t)return!1;let{clockEventPool:n}=this,r=null;for(;t;){if(t.callback===e)return r?r.next=t.next:this.nextClockEvent=t.next,n.length<10&&n.push(t),!0;r=t,t=t.next}return!1}tick(){let{nextClockEvent:e}=this;e&&e.cycles<=this.cycles&&(e.callback(),this.nextClockEvent=e.next,this.clockEventPool.length<10&&this.clockEventPool.push(e));let{nextInterrupt:t}=this;if(this.interruptsEnabled&&t>=0){let e=this.pendingInterrupts[t];iu(this,e.address),e.constant||this.clearInterrupt(e)}}};function su(e){return(e&65039)==36864||(e&65039)==37376||(e&65038)==37902||(e&65038)==37900}function cu(e){let t=e.progMem[e.pc];if((t&64512)==7168){let n=e.data[(t&496)>>4],r=e.data[t&15|(t&512)>>5],i=n+r+(e.data[95]&1),a=i&255;e.data[(t&496)>>4]=a;let o=e.data[95]&192;o|=a?0:2,o|=128&a?4:0,o|=(a^r)&(n^a)&128?8:0,o|=o>>2&1^o>>3&1?16:0,o|=i&256?1:0,o|=1&(n&r|r&~a|~a&n)?32:0,e.data[95]=o}else if((t&64512)==3072){let n=e.data[(t&496)>>4],r=e.data[t&15|(t&512)>>5],i=n+r&255;e.data[(t&496)>>4]=i;let a=e.data[95]&192;a|=i?0:2,a|=128&i?4:0,a|=(i^r)&(i^n)&128?8:0,a|=a>>2&1^a>>3&1?16:0,a|=n+r&256?1:0,a|=1&(n&r|r&~i|~i&n)?32:0,e.data[95]=a}else if((t&65280)==38400){let n=2*((t&48)>>4)+24,r=e.dataView.getUint16(n,!0),i=r+(t&15|(t&192)>>2)&65535;e.dataView.setUint16(n,i,!0);let a=e.data[95]&224;a|=i?0:2,a|=32768&i?4:0,a|=~r&i&32768?8:0,a|=a>>2&1^a>>3&1?16:0,a|=~i&r&32768?1:0,e.data[95]=a,e.cycles++}else if((t&64512)==8192){let n=e.data[(t&496)>>4]&e.data[t&15|(t&512)>>5];e.data[(t&496)>>4]=n;let r=e.data[95]&225;r|=n?0:2,r|=128&n?4:0,r|=r>>2&1^r>>3&1?16:0,e.data[95]=r}else if((t&61440)==28672){let n=e.data[((t&240)>>4)+16]&(t&15|(t&3840)>>4);e.data[((t&240)>>4)+16]=n;let r=e.data[95]&225;r|=n?0:2,r|=128&n?4:0,r|=r>>2&1^r>>3&1?16:0,e.data[95]=r}else if((t&65039)==37893){let n=e.data[(t&496)>>4],r=n>>>1|128&n;e.data[(t&496)>>4]=r;let i=e.data[95]&224;i|=r?0:2,i|=128&r?4:0,i|=n&1,i|=i>>2&1^i&1?8:0,i|=i>>2&1^i>>3&1?16:0,e.data[95]=i}else if((t&65423)==38024)e.data[95]&=~(1<<((t&112)>>4));else if((t&65032)==63488){let n=t&7,r=(t&496)>>4;e.data[r]=~(1<<n)&e.data[r]|(e.data[95]>>6&1)<<n}else if((t&64512)==62464)e.data[95]&1<<(t&7)||(e.pc+=((t&504)>>3)-(t&512?64:0),e.cycles++);else if((t&64512)==61440)e.data[95]&1<<(t&7)&&(e.pc+=((t&504)>>3)-(t&512?64:0),e.cycles++);else if((t&65423)==37896)e.data[95]|=1<<((t&112)>>4);else if((t&65032)==64e3){let n=e.data[(t&496)>>4],r=t&7;e.data[95]=e.data[95]&191|(n>>r&1?64:0)}else if((t&65038)==37902){let n=e.progMem[e.pc+1]|(t&1)<<16|(t&496)<<13,r=e.pc+2,i=e.dataView.getUint16(93,!0),{pc22Bits:a}=e;e.data[i]=255&r,e.data[i-1]=r>>8&255,a&&(e.data[i-2]=r>>16&255),e.dataView.setUint16(93,i-(a?3:2),!0),e.pc=n-1,e.cycles+=a?4:3}else if((t&65280)==38912){let n=t&248,r=t&7,i=e.readData((n>>3)+32),a=1<<r;e.writeData((n>>3)+32,i&~a,a)}else if((t&65039)==37888){let n=(t&496)>>4,r=255-e.data[n];e.data[n]=r;let i=e.data[95]&225|1;i|=r?0:2,i|=128&r?4:0,i|=i>>2&1^i>>3&1?16:0,e.data[95]=i}else if((t&64512)==5120){let n=e.data[(t&496)>>4],r=e.data[t&15|(t&512)>>5],i=n-r,a=e.data[95]&192;a|=i?0:2,a|=128&i?4:0,a|=(n^r)&(n^i)&128?8:0,a|=a>>2&1^a>>3&1?16:0,a|=+(r>n),a|=1&(~n&r|r&i|i&~n)?32:0,e.data[95]=a}else if((t&64512)==1024){let n=e.data[(t&496)>>4],r=e.data[t&15|(t&512)>>5],i=e.data[95],a=n-r-(i&1);i=i&192|(!a&&i>>1&1?2:0)|r+(i&1)>n,i|=128&a?4:0,i|=(n^r)&(n^a)&128?8:0,i|=i>>2&1^i>>3&1?16:0,i|=1&(~n&r|r&a|a&~n)?32:0,e.data[95]=i}else if((t&61440)==12288){let n=e.data[((t&240)>>4)+16],r=t&15|(t&3840)>>4,i=n-r,a=e.data[95]&192;a|=i?0:2,a|=128&i?4:0,a|=(n^r)&(n^i)&128?8:0,a|=a>>2&1^a>>3&1?16:0,a|=+(r>n),a|=1&(~n&r|r&i|i&~n)?32:0,e.data[95]=a}else if((t&64512)==4096){if(e.data[(t&496)>>4]===e.data[t&15|(t&512)>>5]){let t=su(e.progMem[e.pc+1])?2:1;e.pc+=t,e.cycles+=t}}else if((t&65039)==37898){let n=e.data[(t&496)>>4],r=n-1;e.data[(t&496)>>4]=r;let i=e.data[95]&225;i|=r?0:2,i|=128&r?4:0,i|=n===128?8:0,i|=i>>2&1^i>>3&1?16:0,e.data[95]=i}else if(t===38169){let t=e.pc+1,n=e.dataView.getUint16(93,!0),r=e.data[92];e.data[n]=t&255,e.data[n-1]=t>>8&255,e.data[n-2]=t>>16&255,e.dataView.setUint16(93,n-3,!0),e.pc=(r<<16|e.dataView.getUint16(30,!0))-1,e.cycles+=3}else if(t===37913)e.pc=(e.data[92]<<16|e.dataView.getUint16(30,!0))-1,e.cycles++;else if(t===38360){let t=e.data[91];e.data[0]=e.progBytes[t<<16|e.dataView.getUint16(30,!0)],e.cycles+=2}else if((t&65039)==36870){let n=e.data[91];e.data[(t&496)>>4]=e.progBytes[n<<16|e.dataView.getUint16(30,!0)],e.cycles+=2}else if((t&65039)==36871){let n=e.data[91],r=e.dataView.getUint16(30,!0);e.data[(t&496)>>4]=e.progBytes[n<<16|r],e.dataView.setUint16(30,r+1,!0),r===65535&&(e.data[91]=(n+1)%(e.progBytes.length>>16)),e.cycles+=2}else if((t&64512)==9216){let n=e.data[(t&496)>>4]^e.data[t&15|(t&512)>>5];e.data[(t&496)>>4]=n;let r=e.data[95]&225;r|=n?0:2,r|=128&n?4:0,r|=r>>2&1^r>>3&1?16:0,e.data[95]=r}else if((t&65416)==776){let n=e.data[((t&112)>>4)+16],r=e.data[(t&7)+16],i=n*r<<1;e.dataView.setUint16(0,i,!0),e.data[95]=e.data[95]&252|(65535&i?0:2)|(n*r&32768?1:0),e.cycles++}else if((t&65416)==896){let n=e.dataView.getInt8(((t&112)>>4)+16),r=e.dataView.getInt8((t&7)+16),i=n*r<<1;e.dataView.setInt16(0,i,!0),e.data[95]=e.data[95]&252|(65535&i?0:2)|(n*r&32768?1:0),e.cycles++}else if((t&65416)==904){let n=e.dataView.getInt8(((t&112)>>4)+16),r=e.data[(t&7)+16],i=n*r<<1;e.dataView.setInt16(0,i,!0),e.data[95]=e.data[95]&252|(65535&i?2:0)|(n*r&32768?1:0),e.cycles++}else if(t===38153){let t=e.pc+1,n=e.dataView.getUint16(93,!0),{pc22Bits:r}=e;e.data[n]=t&255,e.data[n-1]=t>>8&255,r&&(e.data[n-2]=t>>16&255),e.dataView.setUint16(93,n-(r?3:2),!0),e.pc=e.dataView.getUint16(30,!0)-1,e.cycles+=r?3:2}else if(t===37897)e.pc=e.dataView.getUint16(30,!0)-1,e.cycles++;else if((t&63488)==45056){let n=e.readData((t&15|(t&1536)>>5)+32);e.data[(t&496)>>4]=n}else if((t&65039)==37891){let n=e.data[(t&496)>>4],r=n+1&255;e.data[(t&496)>>4]=r;let i=e.data[95]&225;i|=r?0:2,i|=128&r?4:0,i|=n===127?8:0,i|=i>>2&1^i>>3&1?16:0,e.data[95]=i}else if((t&65038)==37900)e.pc=(e.progMem[e.pc+1]|(t&1)<<16|(t&496)<<13)-1,e.cycles+=2;else if((t&65039)==37382){let n=(t&496)>>4,r=e.data[n],i=e.readData(e.dataView.getUint16(30,!0));e.writeData(e.dataView.getUint16(30,!0),i&255-r),e.data[n]=i}else if((t&65039)==37381){let n=(t&496)>>4,r=e.data[n],i=e.readData(e.dataView.getUint16(30,!0));e.writeData(e.dataView.getUint16(30,!0),i|r),e.data[n]=i}else if((t&65039)==37383){let n=e.data[(t&496)>>4],r=e.readData(e.dataView.getUint16(30,!0));e.writeData(e.dataView.getUint16(30,!0),n^r),e.data[(t&496)>>4]=r}else if((t&61440)==57344)e.data[((t&240)>>4)+16]=t&15|(t&3840)>>4;else if((t&65039)==36864){e.cycles++;let n=e.readData(e.progMem[e.pc+1]);e.data[(t&496)>>4]=n,e.pc++}else if((t&65039)==36876)e.cycles++,e.data[(t&496)>>4]=e.readData(e.dataView.getUint16(26,!0));else if((t&65039)==36877){let n=e.dataView.getUint16(26,!0);e.cycles++,e.data[(t&496)>>4]=e.readData(n),e.dataView.setUint16(26,n+1,!0)}else if((t&65039)==36878){let n=e.dataView.getUint16(26,!0)-1;e.dataView.setUint16(26,n,!0),e.cycles++,e.data[(t&496)>>4]=e.readData(n)}else if((t&65039)==32776)e.cycles++,e.data[(t&496)>>4]=e.readData(e.dataView.getUint16(28,!0));else if((t&65039)==36873){let n=e.dataView.getUint16(28,!0);e.cycles++,e.data[(t&496)>>4]=e.readData(n),e.dataView.setUint16(28,n+1,!0)}else if((t&65039)==36874){let n=e.dataView.getUint16(28,!0)-1;e.dataView.setUint16(28,n,!0),e.cycles++,e.data[(t&496)>>4]=e.readData(n)}else if((t&53768)==32776&&t&7|(t&3072)>>7|(t&8192)>>8)e.cycles++,e.data[(t&496)>>4]=e.readData(e.dataView.getUint16(28,!0)+(t&7|(t&3072)>>7|(t&8192)>>8));else if((t&65039)==32768)e.cycles++,e.data[(t&496)>>4]=e.readData(e.dataView.getUint16(30,!0));else if((t&65039)==36865){let n=e.dataView.getUint16(30,!0);e.cycles++,e.data[(t&496)>>4]=e.readData(n),e.dataView.setUint16(30,n+1,!0)}else if((t&65039)==36866){let n=e.dataView.getUint16(30,!0)-1;e.dataView.setUint16(30,n,!0),e.cycles++,e.data[(t&496)>>4]=e.readData(n)}else if((t&53768)==32768&&t&7|(t&3072)>>7|(t&8192)>>8)e.cycles++,e.data[(t&496)>>4]=e.readData(e.dataView.getUint16(30,!0)+(t&7|(t&3072)>>7|(t&8192)>>8));else if(t===38344)e.data[0]=e.progBytes[e.dataView.getUint16(30,!0)],e.cycles+=2;else if((t&65039)==36868)e.data[(t&496)>>4]=e.progBytes[e.dataView.getUint16(30,!0)],e.cycles+=2;else if((t&65039)==36869){let n=e.dataView.getUint16(30,!0);e.data[(t&496)>>4]=e.progBytes[n],e.dataView.setUint16(30,n+1,!0),e.cycles+=2}else if((t&65039)==37894){let n=e.data[(t&496)>>4],r=n>>>1;e.data[(t&496)>>4]=r;let i=e.data[95]&224;i|=r?0:2,i|=n&1,i|=i>>2&1^i&1?8:0,i|=i>>2&1^i>>3&1?16:0,e.data[95]=i}else if((t&64512)==11264)e.data[(t&496)>>4]=e.data[t&15|(t&512)>>5];else if((t&65280)==256){let n=2*(t&15),r=2*((t&240)>>4);e.data[r]=e.data[n],e.data[r+1]=e.data[n+1]}else if((t&64512)==39936){let n=e.data[(t&496)>>4]*e.data[t&15|(t&512)>>5];e.dataView.setUint16(0,n,!0),e.data[95]=e.data[95]&252|(65535&n?0:2)|(32768&n?1:0),e.cycles++}else if((t&65280)==512){let n=e.dataView.getInt8(((t&240)>>4)+16)*e.dataView.getInt8((t&15)+16);e.dataView.setInt16(0,n,!0),e.data[95]=e.data[95]&252|(65535&n?0:2)|(32768&n?1:0),e.cycles++}else if((t&65416)==768){let n=e.dataView.getInt8(((t&112)>>4)+16)*e.data[(t&7)+16];e.dataView.setInt16(0,n,!0),e.data[95]=e.data[95]&252|(65535&n?0:2)|(32768&n?1:0),e.cycles++}else if((t&65039)==37889){let n=(t&496)>>4,r=e.data[n],i=0-r;e.data[n]=i;let a=e.data[95]&192;a|=i?0:2,a|=128&i?4:0,a|=i===128?8:0,a|=a>>2&1^a>>3&1?16:0,a|=+!!i,a|=1&(i|r)?32:0,e.data[95]=a}else if(t!==0){if((t&64512)==10240){let n=e.data[(t&496)>>4]|e.data[t&15|(t&512)>>5];e.data[(t&496)>>4]=n;let r=e.data[95]&225;r|=n?0:2,r|=128&n?4:0,r|=r>>2&1^r>>3&1?16:0,e.data[95]=r}else if((t&61440)==24576){let n=e.data[((t&240)>>4)+16]|(t&15|(t&3840)>>4);e.data[((t&240)>>4)+16]=n;let r=e.data[95]&225;r|=n?0:2,r|=128&n?4:0,r|=r>>2&1^r>>3&1?16:0,e.data[95]=r}else if((t&63488)==47104)e.writeData((t&15|(t&1536)>>5)+32,e.data[(t&496)>>4]);else if((t&65039)==36879){let n=e.dataView.getUint16(93,!0)+1;e.dataView.setUint16(93,n,!0),e.data[(t&496)>>4]=e.data[n],e.cycles++}else if((t&65039)==37391){let n=e.dataView.getUint16(93,!0);e.data[n]=e.data[(t&496)>>4],e.dataView.setUint16(93,n-1,!0),e.cycles++}else if((t&61440)==53248){let n=(t&2047)-(t&2048?2048:0),r=e.pc+1,i=e.dataView.getUint16(93,!0),{pc22Bits:a}=e;e.data[i]=255&r,e.data[i-1]=r>>8&255,a&&(e.data[i-2]=r>>16&255),e.dataView.setUint16(93,i-(a?3:2),!0),e.pc+=n,e.cycles+=a?3:2}else if(t===38152){let{pc22Bits:t}=e,n=e.dataView.getUint16(93,!0)+(t?3:2);e.dataView.setUint16(93,n,!0),e.pc=(e.data[n-1]<<8)+e.data[n]-1,t&&(e.pc|=e.data[n-2]<<16),e.cycles+=t?4:3}else if(t===38168){let{pc22Bits:t}=e,n=e.dataView.getUint16(93,!0)+(t?3:2);e.dataView.setUint16(93,n,!0),e.pc=(e.data[n-1]<<8)+e.data[n]-1,t&&(e.pc|=e.data[n-2]<<16),e.cycles+=t?4:3,e.data[95]|=128}else if((t&61440)==49152)e.pc+=(t&2047)-(t&2048?2048:0),e.cycles++;else if((t&65039)==37895){let n=e.data[(t&496)>>4],r=n>>>1|(e.data[95]&1)<<7;e.data[(t&496)>>4]=r;let i=e.data[95]&224;i|=r?0:2,i|=128&r?4:0,i|=1&n?1:0,i|=i>>2&1^i&1?8:0,i|=i>>2&1^i>>3&1?16:0,e.data[95]=i}else if((t&64512)==2048){let n=e.data[(t&496)>>4],r=e.data[t&15|(t&512)>>5],i=e.data[95],a=n-r-(i&1);e.data[(t&496)>>4]=a,i=i&192|(!a&&i>>1&1?2:0)|r+(i&1)>n,i|=128&a?4:0,i|=(n^r)&(n^a)&128?8:0,i|=i>>2&1^i>>3&1?16:0,i|=1&(~n&r|r&a|a&~n)?32:0,e.data[95]=i}else if((t&61440)==16384){let n=e.data[((t&240)>>4)+16],r=t&15|(t&3840)>>4,i=e.data[95],a=n-r-(i&1);e.data[((t&240)>>4)+16]=a,i=i&192|(!a&&i>>1&1?2:0)|r+(i&1)>n,i|=128&a?4:0,i|=(n^r)&(n^a)&128?8:0,i|=i>>2&1^i>>3&1?16:0,i|=1&(~n&r|r&a|a&~n)?32:0,e.data[95]=i}else if((t&65280)==39424){let n=((t&248)>>3)+32,r=1<<(t&7);e.writeData(n,e.readData(n)|r,r),e.cycles++}else if((t&65280)==39168){if(!(e.readData(((t&248)>>3)+32)&1<<(t&7))){let t=su(e.progMem[e.pc+1])?2:1;e.cycles+=t,e.pc+=t}}else if((t&65280)==39680){if(e.readData(((t&248)>>3)+32)&1<<(t&7)){let t=su(e.progMem[e.pc+1])?2:1;e.cycles+=t,e.pc+=t}}else if((t&65280)==38656){let n=2*((t&48)>>4)+24,r=e.dataView.getUint16(n,!0),i=t&15|(t&192)>>2,a=r-i;e.dataView.setUint16(n,a,!0);let o=e.data[95]&192;o|=a?0:2,o|=32768&a?4:0,o|=r&~a&32768?8:0,o|=o>>2&1^o>>3&1?16:0,o|=+(i>r),o|=1&(~r&i|i&a|a&~r)?32:0,e.data[95]=o,e.cycles++}else if((t&65032)==64512){if(!(e.data[(t&496)>>4]&1<<(t&7))){let t=su(e.progMem[e.pc+1])?2:1;e.cycles+=t,e.pc+=t}}else if((t&65032)==65024){if(e.data[(t&496)>>4]&1<<(t&7)){let t=su(e.progMem[e.pc+1])?2:1;e.cycles+=t,e.pc+=t}}else if(t!==38280&&t!==38376&&t!==38392){if((t&65039)==37376){let n=e.data[(t&496)>>4],r=e.progMem[e.pc+1];e.writeData(r,n),e.pc++,e.cycles++}else if((t&65039)==37388)e.writeData(e.dataView.getUint16(26,!0),e.data[(t&496)>>4]),e.cycles++;else if((t&65039)==37389){let n=e.dataView.getUint16(26,!0);e.writeData(n,e.data[(t&496)>>4]),e.dataView.setUint16(26,n+1,!0),e.cycles++}else if((t&65039)==37390){let n=e.data[(t&496)>>4],r=e.dataView.getUint16(26,!0)-1;e.dataView.setUint16(26,r,!0),e.writeData(r,n),e.cycles++}else if((t&65039)==33288)e.writeData(e.dataView.getUint16(28,!0),e.data[(t&496)>>4]),e.cycles++;else if((t&65039)==37385){let n=e.data[(t&496)>>4],r=e.dataView.getUint16(28,!0);e.writeData(r,n),e.dataView.setUint16(28,r+1,!0),e.cycles++}else if((t&65039)==37386){let n=e.data[(t&496)>>4],r=e.dataView.getUint16(28,!0)-1;e.dataView.setUint16(28,r,!0),e.writeData(r,n),e.cycles++}else if((t&53768)==33288&&t&7|(t&3072)>>7|(t&8192)>>8)e.writeData(e.dataView.getUint16(28,!0)+(t&7|(t&3072)>>7|(t&8192)>>8),e.data[(t&496)>>4]),e.cycles++;else if((t&65039)==33280)e.writeData(e.dataView.getUint16(30,!0),e.data[(t&496)>>4]),e.cycles++;else if((t&65039)==37377){let n=e.dataView.getUint16(30,!0);e.writeData(n,e.data[(t&496)>>4]),e.dataView.setUint16(30,n+1,!0),e.cycles++}else if((t&65039)==37378){let n=e.data[(t&496)>>4],r=e.dataView.getUint16(30,!0)-1;e.dataView.setUint16(30,r,!0),e.writeData(r,n),e.cycles++}else if((t&53768)==33280&&t&7|(t&3072)>>7|(t&8192)>>8)e.writeData(e.dataView.getUint16(30,!0)+(t&7|(t&3072)>>7|(t&8192)>>8),e.data[(t&496)>>4]),e.cycles++;else if((t&64512)==6144){let n=e.data[(t&496)>>4],r=e.data[t&15|(t&512)>>5],i=n-r;e.data[(t&496)>>4]=i;let a=e.data[95]&192;a|=i?0:2,a|=128&i?4:0,a|=(n^r)&(n^i)&128?8:0,a|=a>>2&1^a>>3&1?16:0,a|=+(r>n),a|=1&(~n&r|r&i|i&~n)?32:0,e.data[95]=a}else if((t&61440)==20480){let n=e.data[((t&240)>>4)+16],r=t&15|(t&3840)>>4,i=n-r;e.data[((t&240)>>4)+16]=i;let a=e.data[95]&192;a|=i?0:2,a|=128&i?4:0,a|=(n^r)&(n^i)&128?8:0,a|=a>>2&1^a>>3&1?16:0,a|=+(r>n),a|=1&(~n&r|r&i|i&~n)?32:0,e.data[95]=a}else if((t&65039)==37890){let n=(t&496)>>4,r=e.data[n];e.data[n]=(15&r)<<4|(240&r)>>>4}else if(t===38312)e.onWatchdogReset();else if((t&65039)==37380){let n=(t&496)>>4,r=e.data[n],i=e.data[e.dataView.getUint16(30,!0)];e.data[e.dataView.getUint16(30,!0)]=r,e.data[n]=i}}}e.pc=(e.pc+1)%e.progMem.length,e.cycles++}var lu;{let e=lu||={};e[e.AVCC=0]=`AVCC`,e[e.AREF=1]=`AREF`,e[e.Internal1V1=2]=`Internal1V1`,e[e.Internal2V56=3]=`Internal2V56`,e[e.Reserved=4]=`Reserved`}var uu;{let e=uu||={};e[e.SingleEnded=0]=`SingleEnded`,e[e.Differential=1]=`Differential`,e[e.Constant=2]=`Constant`,e[e.Temperature=3]=`Temperature`}var du={0:{type:uu.SingleEnded,channel:0},1:{type:uu.SingleEnded,channel:1},2:{type:uu.SingleEnded,channel:2},3:{type:uu.SingleEnded,channel:3},4:{type:uu.SingleEnded,channel:4},5:{type:uu.SingleEnded,channel:5},6:{type:uu.SingleEnded,channel:6},7:{type:uu.SingleEnded,channel:7},8:{type:uu.Temperature},14:{type:uu.Constant,voltage:1.1},15:{type:uu.Constant,voltage:0}},fu={type:uu.Constant,voltage:0},pu={ADMUX:124,ADCSRA:122,ADCSRB:123,ADCL:120,ADCH:121,DIDR0:126,adcInterrupt:42,numChannels:8,muxInputMask:15,muxChannels:du,adcReferences:[lu.AREF,lu.AVCC,lu.Reserved,lu.Internal1V1]},mu=7,hu=8,gu=16,_u=64,vu=128,yu=31,bu=32,xu=8,Su=8,Cu=3,wu=6,Tu=class{constructor(e,t){this.cpu=e,this.config=t,this.channelValues=Array(this.config.numChannels),this.avcc=5,this.aref=5,this.onADCRead=e=>{let t=0;switch(e.type){case uu.Constant:t=e.voltage;break;case uu.SingleEnded:t=this.channelValues[e.channel]??0;break;case uu.Differential:t=e.gain*((this.channelValues[e.positiveChannel]||0)-(this.channelValues[e.negativeChannel]||0));break;case uu.Temperature:t=.378125}let n=t/this.referenceVoltage*1024,r=Math.min(Math.max(Math.floor(n),0),1023);this.cpu.addClockEvent(()=>this.completeADCRead(r),this.sampleCycles)},this.converting=!1,this.conversionCycles=25,this.ADC={address:this.config.adcInterrupt,flagRegister:this.config.ADCSRA,flagMask:gu,enableRegister:this.config.ADCSRA,enableMask:hu},e.writeHooks[t.ADCSRA]=(n,r)=>{if(n&vu&&!(r&vu)&&(this.conversionCycles=25),e.data[t.ADCSRA]=n,e.updateInterruptEnable(this.ADC,n),!this.converting&&n&_u){if(!(n&vu))return this.cpu.addClockEvent(()=>this.completeADCRead(0),this.sampleCycles),!0;let r=this.cpu.data[this.config.ADMUX]&yu;e.data[t.ADCSRB]&xu&&(r|=32),r&=t.muxInputMask;let i=t.muxChannels[r]??fu;return this.converting=!0,this.onADCRead(i),!0}}}completeADCRead(e){let{ADCL:t,ADCH:n,ADMUX:r,ADCSRA:i}=this.config;this.converting=!1,this.conversionCycles=13,this.cpu.data[r]&bu?(this.cpu.data[t]=e<<6&255,this.cpu.data[n]=e>>2):(this.cpu.data[t]=e&255,this.cpu.data[n]=e>>8&3),this.cpu.data[i]&=-65,this.cpu.setInterruptFlag(this.ADC)}get prescaler(){let{ADCSRA:e}=this.config;switch(this.cpu.data[e]&mu){case 0:case 1:return 2;case 2:return 4;case 3:return 8;case 4:return 16;case 5:return 32;case 6:return 64;default:return 128}}get referenceVoltageType(){let{ADMUX:e,adcReferences:t}=this.config,n=this.cpu.data[e]>>wu&Cu;return t.length>4&&this.cpu.data[e]&Su&&(n|=4),t[n]??lu.Reserved}get referenceVoltage(){switch(this.referenceVoltageType){case lu.AVCC:return this.avcc;case lu.AREF:return this.aref;case lu.Internal1V1:return 1.1;case lu.Internal2V56:return 2.56;default:return this.avcc}}get sampleCycles(){return this.conversionCycles*this.prescaler}},Eu={EICR:105,EIMSK:61,EIFR:60,index:0,iscOffset:0,interrupt:2},ed={EICR:105,EIMSK:61,EIFR:60,index:1,iscOffset:2,interrupt:4},td={PCIE:0,PCICR:104,PCIFR:59,PCMSK:107,pinChangeInterrupt:6,mask:255,offset:0},nd={PCIE:1,PCICR:104,PCIFR:59,PCMSK:108,pinChangeInterrupt:8,mask:255,offset:0},rd={PCIE:2,PCICR:104,PCIFR:59,PCMSK:109,pinChangeInterrupt:10,mask:255,offset:0},id={PIN:35,DDR:36,PORT:37,pinChange:td,externalInterrupts:[]},ad={PIN:38,DDR:39,PORT:40,pinChange:nd,externalInterrupts:[]},od={PIN:41,DDR:42,PORT:43,pinChange:rd,externalInterrupts:[null,null,Eu,ed]},sd;{let e=sd||={};e[e.Low=0]=`Low`,e[e.High=1]=`High`,e[e.Input=2]=`Input`,e[e.InputPullUp=3]=`InputPullUp`}var z;{let e=z||={};e[e.None=0]=`None`,e[e.Enable=1]=`Enable`,e[e.Set=2]=`Set`,e[e.Clear=3]=`Clear`,e[e.Toggle=4]=`Toggle`}var cd;{let e=cd||={};e[e.LowLevel=0]=`LowLevel`,e[e.Change=1]=`Change`,e[e.FallingEdge=2]=`FallingEdge`,e[e.RisingEdge=3]=`RisingEdge`}var ld=class{constructor(e,t){this.cpu=e,this.portConfig=t,this.externalClockListeners=[],this.listeners=[],this.pinValue=0,this.overrideMask=255,this.overrideValue=0,this.lastValue=0,this.lastDdr=0,this.lastPin=0,this.openCollector=0,e.gpioPorts.add(this),e.gpioByPort[t.PORT]=this,e.writeHooks[t.DDR]=n=>{let r=e.data[t.PORT];return e.data[t.DDR]=n,this.writeGpio(r,n),this.updatePinRegister(n),!0},e.writeHooks[t.PORT]=n=>{let r=e.data[t.DDR];return e.data[t.PORT]=n,this.writeGpio(n,r),this.updatePinRegister(r),!0},e.writeHooks[t.PIN]=(n,r,i,a)=>{let o=e.data[t.PORT],s=e.data[t.DDR],c=o^n&a;return e.data[t.PORT]=c,this.writeGpio(c,s),this.updatePinRegister(s),!0};let{externalInterrupts:n}=t;this.externalInts=n.map(e=>e?{address:e.interrupt,flagRegister:e.EIFR,flagMask:1<<e.index,enableRegister:e.EIMSK,enableMask:1<<e.index}:null);let r=new Set(n.map(e=>e?.EICR));for(let e of r)this.attachInterruptHook(e||0);let i=n.find(e=>e&&e.EIMSK)?.EIMSK??0;this.attachInterruptHook(i,`mask`);let a=n.find(e=>e&&e.EIFR)?.EIFR??0;this.attachInterruptHook(a,`flag`);let{pinChange:o}=t;if(this.PCINT=o?{address:o.pinChangeInterrupt,flagRegister:o.PCIFR,flagMask:1<<o.PCIE,enableRegister:o.PCICR,enableMask:1<<o.PCIE}:null,o){let{PCIFR:t,PCMSK:n}=o;e.writeHooks[t]=t=>{for(let n of this.cpu.gpioPorts){let{PCINT:r}=n;r&&e.clearInterruptByFlag(r,t)}return!0},e.writeHooks[n]=t=>{e.data[n]=t;for(let n of this.cpu.gpioPorts){let{PCINT:r}=n;r&&e.updateInterruptEnable(r,t)}return!0}}}addListener(e){this.listeners.push(e)}removeListener(e){this.listeners=this.listeners.filter(t=>t!==e)}pinState(e){let t=this.cpu.data[this.portConfig.DDR],n=this.cpu.data[this.portConfig.PORT],r=1<<e,i=n&r?sd.InputPullUp:sd.Input,a=this.openCollector&r?i:sd.High;return t&r?this.lastValue&r?a:sd.Low:i}setPin(e,t){let n=1<<e;this.pinValue&=~n,t&&(this.pinValue|=n),this.updatePinRegister(this.cpu.data[this.portConfig.DDR])}timerOverridePin(e,t){let{cpu:n,portConfig:r}=this,i=1<<e;if(t===z.None)this.overrideMask|=i,this.overrideValue&=~i;else switch(this.overrideMask&=~i,t){case z.Enable:this.overrideValue&=~i,this.overrideValue|=n.data[r.PORT]&i;break;case z.Set:this.overrideValue|=i;break;case z.Clear:this.overrideValue&=~i;break;case z.Toggle:this.overrideValue^=i}let a=n.data[r.DDR];this.writeGpio(n.data[r.PORT],a),this.updatePinRegister(a)}updatePinRegister(e){var t,n;let r=this.pinValue&~e|this.lastValue&e;if(this.cpu.data[this.portConfig.PIN]=r,this.lastPin!==r){for(let e=0;e<8;e++)if((r&1<<e)!=(this.lastPin&1<<e)){let i=!!(r&1<<e);this.toggleInterrupt(e,i),(n=(t=this.externalClockListeners)[e])==null||n.call(t,i)}this.lastPin=r}}toggleInterrupt(e,t){let{cpu:n,portConfig:r,externalInts:i,PCINT:a}=this,{externalInterrupts:o,pinChange:s}=r,c=o[e],l=i[e];if(l&&c){let{EIMSK:e,index:r,EICR:i,iscOffset:a}=c;if(n.data[e]&1<<r){let e=n.data[i]>>a&3,r=!1;switch(l.constant=!1,e){case cd.LowLevel:r=!t,l.constant=!0;break;case cd.Change:r=!0;break;case cd.FallingEdge:r=!t;break;case cd.RisingEdge:r=t}r?n.setInterruptFlag(l):l.constant&&n.clearInterrupt(l,!0)}}if(s&&a&&s.mask&1<<e){let{PCMSK:t}=s;n.data[t]&1<<e+s.offset&&n.setInterruptFlag(a)}}attachInterruptHook(e,t=`other`){if(!e)return;let{cpu:n}=this;n.writeHooks[e]=r=>{t!==`flag`&&(n.data[e]=r);for(let e of n.gpioPorts){for(let i of e.externalInts)i&&t===`mask`&&n.updateInterruptEnable(i,r),i&&!i.constant&&t===`flag`&&n.clearInterruptByFlag(i,r);e.checkExternalInterrupts()}return!0}}checkExternalInterrupts(){let{cpu:e}=this,{externalInterrupts:t}=this.portConfig;for(let n=0;n<8;n++){let r=t[n];if(!r)continue;let i=!!(this.lastPin&1<<n),{EIFR:a,EIMSK:o,index:s,EICR:c,iscOffset:l,interrupt:u}=r;e.data[o]&1<<s&&!i&&(e.data[c]>>l&3)===cd.LowLevel&&e.queueInterrupt({address:u,flagRegister:a,flagMask:1<<s,enableRegister:o,enableMask:1<<s,constant:!0})}}writeGpio(e,t){let n=(e&this.overrideMask|this.overrideValue)&t|e&~t,r=this.lastValue;if(n!==r||t!==this.lastDdr){this.lastValue=n,this.lastDdr=t;for(let e of this.listeners)e(n,r)}}},ud={0:0,1:1,2:8,3:64,4:256,5:1024,6:0,7:0},dd;{let e=dd||={};e[e.FallingEdge=6]=`FallingEdge`,e[e.RisingEdge=7]=`RisingEdge`}var fd={TOV:1,OCFA:2,OCFB:4,OCFC:0,TOIE:1,OCIEA:2,OCIEB:4,OCIEC:0},pd=Object.assign({bits:8,captureInterrupt:0,compAInterrupt:28,compBInterrupt:30,compCInterrupt:0,ovfInterrupt:32,TIFR:53,OCRA:71,OCRB:72,OCRC:0,ICR:0,TCNT:70,TCCRA:68,TCCRB:69,TCCRC:0,TIMSK:110,dividers:ud,compPortA:od.PORT,compPinA:6,compPortB:od.PORT,compPinB:5,compPortC:0,compPinC:0,externalClockPort:od.PORT,externalClockPin:4},fd),md=Object.assign({bits:16,captureInterrupt:20,compAInterrupt:22,compBInterrupt:24,compCInterrupt:0,ovfInterrupt:26,TIFR:54,OCRA:136,OCRB:138,OCRC:0,ICR:134,TCNT:132,TCCRA:128,TCCRB:129,TCCRC:130,TIMSK:111,dividers:ud,compPortA:id.PORT,compPinA:1,compPortB:id.PORT,compPinB:2,compPortC:0,compPinC:0,externalClockPort:od.PORT,externalClockPin:5},fd);Object.assign({bits:8,captureInterrupt:0,compAInterrupt:14,compBInterrupt:16,compCInterrupt:0,ovfInterrupt:18,TIFR:55,OCRA:179,OCRB:180,OCRC:0,ICR:0,TCNT:178,TCCRA:176,TCCRB:177,TCCRC:0,TIMSK:112,dividers:{0:0,1:1,2:8,3:32,4:64,5:128,6:256,7:1024},compPortA:id.PORT,compPinA:3,compPortB:od.PORT,compPinB:3,compPortC:0,compPinC:0,externalClockPort:0,externalClockPin:0},fd);var hd;{let e=hd||={};e[e.Normal=0]=`Normal`,e[e.PWMPhaseCorrect=1]=`PWMPhaseCorrect`,e[e.CTC=2]=`CTC`,e[e.FastPWM=3]=`FastPWM`,e[e.PWMPhaseFrequencyCorrect=4]=`PWMPhaseFrequencyCorrect`,e[e.Reserved=5]=`Reserved`}var B;{let e=B||={};e[e.Max=0]=`Max`,e[e.Top=1]=`Top`,e[e.Bottom=2]=`Bottom`}var V;{let e=V||={};e[e.Immediate=0]=`Immediate`,e[e.Top=1]=`Top`,e[e.Bottom=2]=`Bottom`}var gd=1,_d=2,vd=1,{Normal:yd,PWMPhaseCorrect:bd,CTC:xd,FastPWM:Sd,Reserved:Cd,PWMPhaseFrequencyCorrect:wd}=hd,Td=[[yd,255,V.Immediate,B.Max,0],[bd,255,V.Top,B.Bottom,0],[xd,gd,V.Immediate,B.Max,0],[Sd,255,V.Bottom,B.Max,0],[Cd,255,V.Immediate,B.Max,0],[bd,gd,V.Top,B.Bottom,vd],[Cd,255,V.Immediate,B.Max,0],[Sd,gd,V.Bottom,B.Top,vd]],Ed=[[yd,65535,V.Immediate,B.Max,0],[bd,255,V.Top,B.Bottom,0],[bd,511,V.Top,B.Bottom,0],[bd,1023,V.Top,B.Bottom,0],[xd,gd,V.Immediate,B.Max,0],[Sd,255,V.Bottom,B.Top,0],[Sd,511,V.Bottom,B.Top,0],[Sd,1023,V.Bottom,B.Top,0],[wd,_d,V.Bottom,B.Bottom,0],[wd,gd,V.Bottom,B.Bottom,vd],[bd,_d,V.Top,B.Bottom,0],[bd,gd,V.Top,B.Bottom,vd],[xd,_d,V.Immediate,B.Max,0],[Cd,65535,V.Immediate,B.Max,0],[Sd,_d,V.Bottom,B.Top,vd],[Sd,gd,V.Bottom,B.Top,vd]];function ef(e){switch(e){case 1:return z.Toggle;case 2:return z.Clear;case 3:return z.Set;default:return z.Enable}}var tf=128,nf=64,rf=32,af=class{constructor(e,t){if(this.cpu=e,this.config=t,this.MAX=this.config.bits===16?65535:255,this.lastCycle=0,this.ocrA=0,this.nextOcrA=0,this.ocrB=0,this.nextOcrB=0,this.hasOCRC=this.config.OCRC>0,this.ocrC=0,this.nextOcrC=0,this.ocrUpdateMode=V.Immediate,this.tovUpdateMode=B.Max,this.icr=0,this.tcnt=0,this.tcntNext=0,this.tcntUpdated=!1,this.updateDivider=!1,this.countingUp=!0,this.divider=0,this.externalClockRisingEdge=!1,this.highByteTemp=0,this.OVF={address:this.config.ovfInterrupt,flagRegister:this.config.TIFR,flagMask:this.config.TOV,enableRegister:this.config.TIMSK,enableMask:this.config.TOIE},this.OCFA={address:this.config.compAInterrupt,flagRegister:this.config.TIFR,flagMask:this.config.OCFA,enableRegister:this.config.TIMSK,enableMask:this.config.OCIEA},this.OCFB={address:this.config.compBInterrupt,flagRegister:this.config.TIFR,flagMask:this.config.OCFB,enableRegister:this.config.TIMSK,enableMask:this.config.OCIEB},this.OCFC={address:this.config.compCInterrupt,flagRegister:this.config.TIFR,flagMask:this.config.OCFC,enableRegister:this.config.TIMSK,enableMask:this.config.OCIEC},this.count=(e=!0,t=!1)=>{let{divider:n,lastCycle:r,cpu:i}=this,{cycles:a}=i,o=a-r;if(n&&o>=n||t){let e=t?1:Math.floor(o/n);this.lastCycle+=e*n;let r=this.tcnt,{timerMode:a,TOP:s}=this,c=a===bd||a===wd,l=c?this.phasePwmCount(r,e):(r+e)%(s+1),u=r+e>s;if(this.tcntUpdated||(this.tcnt=l,c||this.timerUpdated(l,r)),!c){if(a===Sd&&u){let{compA:e,compB:t}=this;e&&this.updateCompPin(e,`A`,!0),t&&this.updateCompPin(t,`B`,!0)}this.ocrUpdateMode==V.Bottom&&u&&(this.ocrA=this.nextOcrA,this.ocrB=this.nextOcrB,this.ocrC=this.nextOcrC),u&&(this.tovUpdateMode==B.Top||s===this.MAX)&&i.setInterruptFlag(this.OVF)}}if(this.tcntUpdated&&(this.tcnt=this.tcntNext,this.tcntUpdated=!1,this.tcnt===0&&this.ocrUpdateMode===V.Bottom||this.tcnt===this.TOP&&this.ocrUpdateMode===V.Top)&&(this.ocrA=this.nextOcrA,this.ocrB=this.nextOcrB,this.ocrC=this.nextOcrC),this.updateDivider){let{CS:e}=this,{externalClockPin:t}=this.config,n=this.config.dividers[e];this.lastCycle=n?this.cpu.cycles:0,this.updateDivider=!1,this.divider=n,this.config.externalClockPort&&!this.externalClockPort&&(this.externalClockPort=this.cpu.gpioByPort[this.config.externalClockPort]),this.externalClockPort&&(this.externalClockPort.externalClockListeners[t]=null),n?i.addClockEvent(this.count,this.lastCycle+n-i.cycles):this.externalClockPort&&(e===dd.FallingEdge||e===dd.RisingEdge)&&(this.externalClockPort.externalClockListeners[t]=this.externalClockCallback,this.externalClockRisingEdge=e===dd.RisingEdge)}else e&&n&&i.addClockEvent(this.count,this.lastCycle+n-i.cycles)},this.externalClockCallback=e=>{e===this.externalClockRisingEdge&&this.count(!1,!0)},this.updateWGMConfig(),this.cpu.readHooks[t.TCNT]=e=>(this.count(!1),this.config.bits===16&&(this.cpu.data[e+1]=this.tcnt>>8),this.cpu.data[e]=this.tcnt&255),this.cpu.writeHooks[t.TCNT]=e=>{this.tcntNext=this.highByteTemp<<8|e,this.countingUp=!0,this.tcntUpdated=!0,this.cpu.updateClockEvent(this.count,0),this.divider&&this.timerUpdated(this.tcntNext,this.tcntNext)},this.cpu.writeHooks[t.OCRA]=e=>{this.nextOcrA=this.highByteTemp<<8|e,this.ocrUpdateMode===V.Immediate&&(this.ocrA=this.nextOcrA)},this.cpu.writeHooks[t.OCRB]=e=>{this.nextOcrB=this.highByteTemp<<8|e,this.ocrUpdateMode===V.Immediate&&(this.ocrB=this.nextOcrB)},this.hasOCRC&&(this.cpu.writeHooks[t.OCRC]=e=>{this.nextOcrC=this.highByteTemp<<8|e,this.ocrUpdateMode===V.Immediate&&(this.ocrC=this.nextOcrC)}),this.config.bits===16){this.cpu.writeHooks[t.ICR]=e=>{this.icr=this.highByteTemp<<8|e};let n=e=>{this.highByteTemp=e},r=(t,n,r)=>(this.highByteTemp=t&this.ocrMask>>8,e.data[r]=this.highByteTemp,!0);this.cpu.writeHooks[t.TCNT+1]=n,this.cpu.writeHooks[t.OCRA+1]=r,this.cpu.writeHooks[t.OCRB+1]=r,this.hasOCRC&&(this.cpu.writeHooks[t.OCRC+1]=r),this.cpu.writeHooks[t.ICR+1]=n}e.writeHooks[t.TCCRA]=e=>(this.cpu.data[t.TCCRA]=e,this.updateWGMConfig(),!0),e.writeHooks[t.TCCRB]=e=>(t.TCCRC||(this.checkForceCompare(e),e&=-193),this.cpu.data[t.TCCRB]=e,this.updateDivider=!0,this.cpu.clearClockEvent(this.count),this.cpu.addClockEvent(this.count,0),this.updateWGMConfig(),!0),t.TCCRC&&(e.writeHooks[t.TCCRC]=e=>{this.checkForceCompare(e)}),e.writeHooks[t.TIFR]=e=>(this.cpu.data[t.TIFR]=e,this.cpu.clearInterruptByFlag(this.OVF,e),this.cpu.clearInterruptByFlag(this.OCFA,e),this.cpu.clearInterruptByFlag(this.OCFB,e),!0),e.writeHooks[t.TIMSK]=e=>{this.cpu.updateInterruptEnable(this.OVF,e),this.cpu.updateInterruptEnable(this.OCFA,e),this.cpu.updateInterruptEnable(this.OCFB,e)}}reset(){this.divider=0,this.lastCycle=0,this.ocrA=0,this.nextOcrA=0,this.ocrB=0,this.nextOcrB=0,this.ocrC=0,this.nextOcrC=0,this.icr=0,this.tcnt=0,this.tcntNext=0,this.tcntUpdated=!1,this.countingUp=!1,this.updateDivider=!0}get TCCRA(){return this.cpu.data[this.config.TCCRA]}get TCCRB(){return this.cpu.data[this.config.TCCRB]}get TIMSK(){return this.cpu.data[this.config.TIMSK]}get CS(){return this.TCCRB&7}get WGM(){let e=this.config.bits===16?24:8;return(this.TCCRB&e)>>1|this.TCCRA&3}get TOP(){switch(this.topValue){case gd:return this.ocrA;case _d:return this.icr;default:return this.topValue}}get ocrMask(){switch(this.topValue){case gd:case _d:return 65535;default:return this.topValue}}get debugTCNT(){return this.tcnt}updateWGMConfig(){let{config:e,WGM:t}=this,n=e.bits===16?Ed:Td,r=this.cpu.data[e.TCCRA],[i,a,o,s,c]=n[t];this.timerMode=i,this.topValue=a,this.ocrUpdateMode=o,this.tovUpdateMode=s;let l=i===Sd||i===bd||i===wd,u=this.compA;this.compA=r>>6&3,this.compA===1&&l&&!(c&vd)&&(this.compA=0),!!u!=!!this.compA&&this.updateCompA(this.compA?z.Enable:z.None);let d=this.compB;if(this.compB=r>>4&3,this.compB===1&&l&&(this.compB=0),!!d!=!!this.compB&&this.updateCompB(this.compB?z.Enable:z.None),this.hasOCRC){let e=this.compC;this.compC=r>>2&3,this.compC===1&&l&&(this.compC=0),!!e!=!!this.compC&&this.updateCompC(this.compC?z.Enable:z.None)}}phasePwmCount(e,t){let{ocrA:n,ocrB:r,ocrC:i,hasOCRC:a,TOP:o,MAX:s,tcntUpdated:c}=this;for(!e&&!o&&(t=0,this.ocrUpdateMode===V.Top&&(this.ocrA=this.nextOcrA,this.ocrB=this.nextOcrB,this.ocrC=this.nextOcrC));t>0;)this.countingUp?++e===o&&!c&&(this.countingUp=!1,this.ocrUpdateMode===V.Top&&(this.ocrA=this.nextOcrA,this.ocrB=this.nextOcrB,this.ocrC=this.nextOcrC)):!--e&&!c&&(this.countingUp=!0,this.cpu.setInterruptFlag(this.OVF),this.ocrUpdateMode===V.Bottom&&(this.ocrA=this.nextOcrA,this.ocrB=this.nextOcrB,this.ocrC=this.nextOcrC)),c||(e===n&&(this.cpu.setInterruptFlag(this.OCFA),this.compA&&this.updateCompPin(this.compA,`A`)),e===r&&(this.cpu.setInterruptFlag(this.OCFB),this.compB&&this.updateCompPin(this.compB,`B`)),a&&e===i&&(this.cpu.setInterruptFlag(this.OCFC),this.compC&&this.updateCompPin(this.compC,`C`))),t--;return e&s}timerUpdated(e,t){let{ocrA:n,ocrB:r,ocrC:i,hasOCRC:a}=this,o=t>e;((t<n||o)&&e>=n||t<n&&o)&&(this.cpu.setInterruptFlag(this.OCFA),this.compA&&this.updateCompPin(this.compA,`A`)),((t<r||o)&&e>=r||t<r&&o)&&(this.cpu.setInterruptFlag(this.OCFB),this.compB&&this.updateCompPin(this.compB,`B`)),a&&((t<i||o)&&e>=i||t<i&&o)&&(this.cpu.setInterruptFlag(this.OCFC),this.compC&&this.updateCompPin(this.compC,`C`))}checkForceCompare(e){this.timerMode!=hd.FastPWM&&this.timerMode!=hd.PWMPhaseCorrect&&this.timerMode!=hd.PWMPhaseFrequencyCorrect&&(e&tf&&this.updateCompPin(this.compA,`A`),e&nf&&this.updateCompPin(this.compB,`B`),this.config.compPortC&&e&rf&&this.updateCompPin(this.compC,`C`))}updateCompPin(e,t,n=!1){let r=z.None,i=e===3,a=this.countingUp===i;switch(this.timerMode){case yd:case xd:r=ef(e);break;case Sd:r=e===1?n?z.None:z.Toggle:i===n?z.Clear:z.Set;break;case bd:case wd:r=e===1?z.Toggle:a?z.Set:z.Clear}r!==z.None&&(t===`A`?this.updateCompA(r):t===`B`?this.updateCompB(r):this.updateCompC(r))}updateCompA(e){let{compPortA:t,compPinA:n}=this.config;this.cpu.gpioByPort[t]?.timerOverridePin(n,e)}updateCompB(e){let{compPortB:t,compPinB:n}=this.config;this.cpu.gpioByPort[t]?.timerOverridePin(n,e)}updateCompC(e){let{compPortC:t,compPinC:n}=this.config;this.cpu.gpioByPort[t]?.timerOverridePin(n,e)}},of=128,sf=64,cf=32,lf=16,uf=4,df=1,ff=248,pf=3,mf=248,hf=8,gf=16,_f=24,vf=32,yf=40,bf=48,xf=64,Sf=72,Cf=80,wf=88,Tf={twiInterrupt:48,TWBR:184,TWSR:185,TWAR:186,TWDR:187,TWCR:188,TWAMR:189},Ef=class{constructor(e){this.twi=e}start(){this.twi.completeStart()}stop(){this.twi.completeStop()}connectToSlave(){this.twi.completeConnect(!1)}writeByte(){this.twi.completeWrite(!1)}readByte(){this.twi.completeRead(255)}},ep=class{constructor(e,t,n){this.cpu=e,this.config=t,this.freqHz=n,this.eventHandler=new Ef(this),this.busy=!1,this.TWI={address:this.config.twiInterrupt,flagRegister:this.config.TWCR,flagMask:of,enableRegister:this.config.TWCR,enableMask:df},this.updateStatus(mf),this.cpu.writeHooks[t.TWCR]=e=>{this.cpu.data[t.TWCR]=e;let n=e&of;this.cpu.clearInterruptByFlag(this.TWI,e),this.cpu.updateInterruptEnable(this.TWI,e);let{status:r}=this;if(n&&e&uf&&!this.busy){let t=this.cpu.data[this.config.TWDR];return this.cpu.addClockEvent(()=>{if(e&cf)this.busy=!0,this.eventHandler.start(r!==mf);else if(e&lf)this.busy=!0,this.eventHandler.stop();else if(r===hf||r===gf)this.busy=!0,this.eventHandler.connectToSlave(t>>1,!(t&1));else if(r===_f||r===yf)this.busy=!0,this.eventHandler.writeByte(t);else if(r===xf||r===Cf){this.busy=!0;let t=!!(e&sf);this.eventHandler.readByte(t)}},0),!0}}}get prescaler(){switch(this.cpu.data[this.config.TWSR]&pf){case 0:return 1;case 1:return 4;case 2:return 16;case 3:return 64}throw Error(`Invalid prescaler value!`)}get sclFrequency(){return this.freqHz/(16+2*this.cpu.data[this.config.TWBR]*this.prescaler)}completeStart(){this.busy=!1,this.updateStatus(this.status===mf?hf:gf)}completeStop(){this.busy=!1,this.cpu.data[this.config.TWCR]&=-17,this.updateStatus(mf)}completeConnect(e){this.busy=!1,this.cpu.data[this.config.TWDR]&1?this.updateStatus(e?xf:Sf):this.updateStatus(e?_f:vf)}completeWrite(e){this.busy=!1,this.updateStatus(e?yf:bf)}completeRead(e){this.busy=!1;let t=!!(this.cpu.data[this.config.TWCR]&sf);this.cpu.data[this.config.TWDR]=e,this.updateStatus(t?Cf:wf)}get status(){return this.cpu.data[this.config.TWSR]&ff}updateStatus(e){let{TWSR:t}=this.config;this.cpu.data[t]=this.cpu.data[t]&-249|e,this.cpu.setInterruptFlag(this.TWI)}},tp={rxCompleteInterrupt:36,dataRegisterEmptyInterrupt:38,txCompleteInterrupt:40,UCSRA:192,UCSRB:193,UCSRC:194,UBRRL:196,UBRRH:197,UDR:198},np=128,rp=64,ip=32,ap=2,op=ap,sp=128,cp=64,lp=32,up=16,dp=8,H=4,U=28,fp=32,pp=16,mp=8,hp={5:31,6:63,7:127,8:255,9:255},gp=class{constructor(e,t,n){this.cpu=e,this.config=t,this.freqHz=n,this.onByteTransmit=null,this.onLineTransmit=null,this.onRxComplete=null,this.onConfigurationChange=null,this.rxBusyValue=!1,this.rxByte=0,this.lineBuffer=``,this.RXC={address:this.config.rxCompleteInterrupt,flagRegister:this.config.UCSRA,flagMask:np,enableRegister:this.config.UCSRB,enableMask:sp,constant:!0},this.UDRE={address:this.config.dataRegisterEmptyInterrupt,flagRegister:this.config.UCSRA,flagMask:ip,enableRegister:this.config.UCSRB,enableMask:lp},this.TXC={address:this.config.txCompleteInterrupt,flagRegister:this.config.UCSRA,flagMask:rp,enableRegister:this.config.UCSRB,enableMask:cp},this.reset(),this.cpu.writeHooks[t.UCSRA]=(n,r)=>{var i;return e.data[t.UCSRA]=n&3,e.clearInterruptByFlag(this.TXC,n),(n&op)!==(r&op)&&((i=this.onConfigurationChange)==null||i.call(this)),!0},this.cpu.writeHooks[t.UCSRB]=(n,r)=>{var i;return e.updateInterruptEnable(this.RXC,n),e.updateInterruptEnable(this.UDRE,n),e.updateInterruptEnable(this.TXC,n),n&up&&r&up&&e.clearInterrupt(this.RXC),n&dp&&!(r&dp)&&e.setInterruptFlag(this.UDRE),e.data[t.UCSRB]=n,(n&U)!==(r&U)&&((i=this.onConfigurationChange)==null||i.call(this)),!0},this.cpu.writeHooks[t.UCSRC]=n=>{var r;return e.data[t.UCSRC]=n,(r=this.onConfigurationChange)==null||r.call(this),!0},this.cpu.readHooks[t.UDR]=()=>{let e=hp[this.bitsPerChar]??255,t=this.rxByte&e;return this.rxByte=0,this.cpu.clearInterrupt(this.RXC),t},this.cpu.writeHooks[t.UDR]=t=>{if(this.onByteTransmit&&this.onByteTransmit(t),this.onLineTransmit){let e=String.fromCharCode(t);e===`
`?(this.onLineTransmit(this.lineBuffer),this.lineBuffer=``):this.lineBuffer+=e}this.cpu.addClockEvent(()=>{e.setInterruptFlag(this.UDRE),e.setInterruptFlag(this.TXC)},this.cyclesPerChar),this.cpu.clearInterrupt(this.TXC),this.cpu.clearInterrupt(this.UDRE)},this.cpu.writeHooks[t.UBRRH]=e=>{var n;return this.cpu.data[t.UBRRH]=e,(n=this.onConfigurationChange)==null||n.call(this),!0},this.cpu.writeHooks[t.UBRRL]=e=>{var n;return this.cpu.data[t.UBRRL]=e,(n=this.onConfigurationChange)==null||n.call(this),!0}}reset(){this.cpu.data[this.config.UCSRA]=ip,this.cpu.data[this.config.UCSRB]=0,this.cpu.data[this.config.UCSRC]=6,this.rxBusyValue=!1,this.rxByte=0,this.lineBuffer=``}get rxBusy(){return this.rxBusyValue}writeByte(e,t=!1){var n;let{cpu:r}=this;if(this.rxBusyValue||!this.rxEnable)return!1;if(t)this.rxByte=e,r.setInterruptFlag(this.RXC),(n=this.onRxComplete)==null||n.call(this);else return this.rxBusyValue=!0,r.addClockEvent(()=>{this.rxBusyValue=!1,this.writeByte(e,!0)},this.cyclesPerChar),!0}get cyclesPerChar(){let e=1+this.bitsPerChar+this.stopBits+ +!!this.parityEnabled;return(this.UBRR+1)*this.multiplier*e}get UBRR(){let{UBRRH:e,UBRRL:t}=this.config;return this.cpu.data[e]<<8|this.cpu.data[t]}get multiplier(){return this.cpu.data[this.config.UCSRA]&ap?8:16}get rxEnable(){return!!(this.cpu.data[this.config.UCSRB]&up)}get txEnable(){return!!(this.cpu.data[this.config.UCSRB]&dp)}get baudRate(){return Math.floor(this.freqHz/(this.multiplier*(1+this.UBRR)))}get bitsPerChar(){switch((this.cpu.data[this.config.UCSRC]&6)>>1|this.cpu.data[this.config.UCSRB]&H){case 0:return 5;case 1:return 6;case 2:return 7;case 3:return 8;default:case 7:return 9}}get stopBits(){return this.cpu.data[this.config.UCSRC]&mp?2:1}get parityEnabled(){return!!(this.cpu.data[this.config.UCSRC]&fp)}get parityOdd(){return!!(this.cpu.data[this.config.UCSRC]&pp)}};function _p(e,t=16384){let n=new Uint8Array(t*2),r=0;for(let t of e.split(/\r?\n/)){let e=t.trim();if(!e.startsWith(`:`))continue;let i=parseInt(e.slice(1,3),16),a=parseInt(e.slice(3,7),16),o=parseInt(e.slice(7,9),16);if(o===0)for(let t=0;t<i;t++)n[r+a+t]=parseInt(e.slice(9+t*2,11+t*2),16);else if(o===2)r=parseInt(e.slice(9,13),16)<<4;else if(o===4)r=parseInt(e.slice(9,13),16)<<16;else if(o===1)break}let i=new Uint16Array(t);for(let e=0;e<t;e++)i[e]=n[e*2]|n[e*2+1]<<8;return i}var vp=9,yp=600,bp=class{pixelCount;riseAt=0;fallAt=0;bits=[];level=!1;frame=null;frames=0;constructor(e=64){this.pixelCount=e}edge(e,t){e!==this.level&&(this.level=e,e?(t-this.fallAt>yp&&this.flush(),this.riseAt=t):(this.bits.push(+(t-this.riseAt>vp)),this.fallAt=t))}idle(e){this.bits.length&&e-this.fallAt>yp&&!this.level&&this.flush()}flush(){if(this.bits.length===this.pixelCount*24){let e=[];for(let t=0;t<this.pixelCount;t++){let n=e=>{let n=0;for(let r=0;r<8;r++)n=n<<1|this.bits[t*24+e*8+r];return n};e.push({g:n(0),r:n(1),b:n(2)})}this.frame=e,this.frames++}this.bits=[]}},xp=16e6,Sp={};for(let e=0;e<=7;e++)Sp[`D${e}`]={port:`D`,bit:e};for(let e=8;e<=13;e++)Sp[`D${e}`]={port:`B`,bit:e-8};for(let e=0;e<=5;e++)Sp[`A${e}`]={port:`C`,bit:e};var Cp=Object.keys(Sp),wp=class{cpu;ports;ws=new bp(64);wsPin;constructor(e,t={}){if(this.cpu=new ou(_p(e)),new af(this.cpu,pd),this.ports={B:new ld(this.cpu,id),C:new ld(this.cpu,ad),D:new ld(this.cpu,od)},this.wsPin=t.wsPin??null,this.wsPin){let{port:e,bit:t}=Sp[this.wsPin];this.ports[e].addListener(e=>this.ws.edge((e>>t&1)==1,this.cpu.cycles))}}_adc;_twi;get adc(){return this._adc??=new Tu(this.cpu,pu)}get twi(){return this._twi??=new ep(this.cpu,Tf,xp)}static pinInfo(e){return Sp[e]}run(e,t=1/0){let n=this.cpu.cycles+e,r=typeof performance<`u`?performance.now():0,i=0;for(;this.cpu.cycles<n;){for(let e=0;e<4e3&&this.cpu.cycles<n;e++)cu(this.cpu),this.cpu.tick();if(i++,t!==1/0&&performance.now()-r>t)break}return this.ws.idle(this.cpu.cycles),i}setInput(e,t){let{port:n,bit:r}=Sp[e];this.ports[n].setPin(r,t)}pinLevel(e){let{port:t,bit:n}=Sp[e],r=this.ports[t].pinState(n);return r===sd.High?`high`:r===sd.Low?`low`:`in`}pinStates(){let e={};for(let t of Cp)e[t]=this.pinLevel(t);return e}get matrixFrame(){return this.ws.frame}get matrixFrames(){return this.ws.frames}get timeMs(){return this.cpu.cycles/xp*1e3}},Tp=440,Ep=2.5,em=class extends wp{usart;micChannel=null;loudness=0;onByte=null;seed=12345;lows=1023;highs=0;lastSwing=0;readCount=0;constructor(e,t={}){super(e,t),this.usart=new gp(this.cpu,tp,xp),this.usart.onByteTransmit=e=>this.onByte?.(e),this.adc.onADCRead=e=>{let t=0;e.type===uu.SingleEnded&&e.channel===this.micChannel&&(t=this.micVoltage());let n=Math.min(1023,Math.max(0,Math.floor(t/this.adc.referenceVoltage*1024)));this.track(n),this.cpu.addClockEvent(()=>this.adc.completeADCRead(n),this.adc.sampleCycles)}}micVoltage(){let e=Math.max(.03,this.loudness*.025),t=this.cpu.cycles/xp;this.seed=this.seed*1664525+0x3c6ef35f>>>0;let n=(this.seed/0xffffffff-.5)*.03;return Ep+e*Math.sin(2*Math.PI*Tp*t)+n}track(e){this.lows=Math.min(this.lows,e),this.highs=Math.max(this.highs,e),++this.readCount>=60&&(this.lastSwing=this.highs-this.lows,this.lows=1023,this.highs=0,this.readCount=0)}get swing(){return this.micChannel===null?0:this.lastSwing}get baud(){return this.usart.baudRate}},tm=()=>({litWhileLoud:!1,offWhenQuiet:!1,commandOk:!1,soundOut:!1,roarSong:!1,quietAfterSong:!1}),nm=class{sim;df=new ru;obs=tm();gate={line:!1,baud:!1};lostBytes=0;playStart=0;plays=[];audibleNow=!1;everLoud=!1;offSince=null;quietSince=null;level=0;roarFlag=!1;roarPlays=0;audible=!1;constructor(e){this.sim=new em(e),this.sim.onByte=e=>{this.gate.line&&this.gate.baud?this.df.push(e):this.lostBytes++},this.df.onFrame=e=>{e.command===3&&(this.playStart=this.sim.timeMs,this.plays.push({track:e.param,volume:this.df.volume,audible:this.audibleNow}),this.audibleNow&&(this.everLoud||this.level>40)&&(this.roarFlag=!0))}}step(e,t,n,r=10){let i=Tl(e),a=this.sim;a.loudness=t,this.level=t,a.micChannel=i.mic?i.mic.channel:null,this.gate.line=!!i.dfp&&i.dfp.powered&&i.dfp.rx===`ok`,this.audibleNow=this.gate.line&&!!i.speaker&&i.speaker.onDfp,a.run(n*xp/1e3,r);let o=a.baud;this.gate.baud=Math.abs(o-nu)/nu<.04,this.df.playing&&a.timeMs-this.playStart>3e3&&this.df.finish();let s=gl(e,{pins:a.pinStates(),pressed:{}}),c=[...s.smoke],l=a.timeMs,u=a.swing,d=u>400,f=Object.values(s.led).some(e=>e>.25),p=this.obs;d&&(this.everLoud=!0),d&&f&&(p.litWhileLoud=!0),p.litWhileLoud&&!d&&!f?(this.offSince??=l,l-this.offSince>300&&(p.offWhenQuiet=!0)):this.offSince=null,this.df.plays.includes(3)&&(p.commandOk=!0),this.audible=this.df.playing&&this.audibleNow,this.audible&&(p.soundOut=!0),this.roarFlag&&!p.roarSong&&(this.roarPlays=this.df.plays.length,p.roarSong=!0),p.roarSong&&!p.quietAfterSong&&(d||this.df.plays.length!==this.roarPlays?(this.quietSince=null,this.roarPlays=this.df.plays.length):(this.quietSince??=l,l-this.quietSince>3e3&&(p.quietAfterSong=!0)));let m=this.plays;return this.plays=[],{led:s.led,smoke:c,swing:u,loud:d,wiring:i,lineOk:this.gate.line,baudOk:this.gate.baud,baud:o,playing:this.df.playing,track:this.df.track,volume:this.df.volume,frames:this.df.frames,badFrames:this.df.badFrames,noiseBytes:this.df.noiseBytes,lostBytes:this.lostBytes,audible:this.audible,newPlays:m,obs:{...p},timeMs:l}}},rm=e((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=Symbol.for(`react.fragment`),e.jsx=n,e.jsxs=n})),W=e(((e,t)=>{t.exports=rm()}))();function im({kind:e,width:t,runtime:n,pins:r,selectedPin:i,pulsePin:a,onPin:o,elRef:s,zoom:c=1,maxH:l,children:u}){let d=I[e],f=F.useRef(null),[p,m]=F.useState(null);F.useLayoutEffect(()=>{let e=f.current;if(e&&(Object.assign(e,d.elementProps??{},n??{}),!d.w)){let t=()=>{let t=e.getBoundingClientRect(),n=e.offsetWidth||t.width,r=e.offsetHeight||t.height;n&&r&&m(e=>e&&e.w===n&&e.h===r?e:{w:n,h:r})};t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()}});let h=d.w||p?.w||100,g=d.h||p?.h||100,_=Math.min(t/h,l?l/g:1/0)*c;return W.jsxs(`div`,{className:`pic`,style:{width:h*_,height:g*_},children:[W.jsx(`div`,{className:`pinner`,"aria-hidden":`true`,style:{width:h,height:g,transform:`scale(${_})`,transformOrigin:`0 0`},children:F.createElement(d.tag,{ref:e=>{f.current=e,s?.(e)}})}),r&&d.pins.map(e=>W.jsx(`button`,{type:`button`,"aria-label":e.label,className:`pindot role-${e.role}${i===e.id?` sel`:``}${a===e.id?` pulse`:``}`,style:{left:e.x*_,top:e.y*_},onClick:o?()=>o(e):void 0,tabIndex:o?0:-1},e.id)),u]})}var am=`hardware-lab.progress.v1`,om={v:1,missionsDone:{},cards:{}},sm=function(){try{let e=localStorage.getItem(am);if(e){let t=JSON.parse(e);if(t&&t.v===1)return{...om,...t}}}catch{}return om}(),cm=new Set;function lm(e){sm=e;try{localStorage.setItem(am,JSON.stringify(sm))}catch{}cm.forEach(e=>e())}var um={markMission:e=>{let t={...sm.drafts??{}};delete t[e],lm({...sm,missionsDone:{...sm.missionsDone,[e]:!0},drafts:t})},markCard:e=>lm({...sm,cards:{...sm.cards,[e]:!0}}),setUnlockAll:e=>lm({...sm,unlockAll:e}),saveDraft:(e,t)=>lm({...sm,drafts:{...sm.drafts??{},[e]:t}}),clearDraft:e=>{if(!sm.drafts?.[e])return;let t={...sm.drafts};delete t[e],lm({...sm,drafts:t})},reset:()=>lm(om)};function dm(){return F.useSyncExternalStore(e=>(cm.add(e),()=>cm.delete(e)),()=>sm)}var fm={voltage:`מתח הזנה`,comms:`תקשורת (באיזו שפה הוא מדבר)`,caution:`זהירות`},pm={voltage:`בדקו שוב בהסבר למעלה (או בפיני החשמל בציור) באיזה מתח הרכיב הזה עובד.`,comms:`בדקו שוב בהסבר למעלה באיזו "שפה" או דרך הרכיב הזה מדבר עם הבקר.`,caution:`קראו שוב את ההסבר למעלה כדי לראות על מה חייבים להיזהר ברכיב הזה.`},mm=[`voltage`,`comms`,`caution`];function hm(){return W.jsxs(`div`,{className:`legend`,children:[W.jsxs(`span`,{children:[W.jsx(`i`,{style:{background:`var(--p5)`}}),`5V`]}),W.jsxs(`span`,{children:[W.jsx(`i`,{style:{background:`var(--p3)`}}),`3.3V`]}),W.jsxs(`span`,{children:[W.jsx(`i`,{style:{background:`var(--pg)`}}),`GND`]}),W.jsxs(`span`,{children:[W.jsx(`i`,{style:{background:`var(--pd)`}}),`דיגיטלי / אות`]}),W.jsxs(`span`,{children:[W.jsx(`i`,{style:{background:`var(--pa)`}}),`אנלוגי`]})]})}function gm({kind:e,fill:t,onDone:n}){let r=I[e],i=yc(e),a=!!dm().cards[i],[o,s]=F.useState(!1),[c,l]=F.useState(null),[u,d]=F.useState({}),[f,p]=F.useState(null),[m,h]=F.useState(null),g=F.useRef(null),[_,v]=F.useState(280);F.useLayoutEffect(()=>{let e=g.current;if(!e)return;let t=()=>v(Math.max(200,e.clientWidth-24)),n=new ResizeObserver(t);return n.observe(e),t(),()=>n.disconnect()},[]);let y=r.card,[b]=F.useState(()=>t&&!a),x=mm.find(e=>!u[e]),S=r.w||100,C=Math.min(_,320,S*4),w=(e,t)=>{if(!y)return;if(t!==y[e].quiz.answer){p(t),h(`"${y[e].quiz.options[t]}" לא מתאים כאן. ${pm[e]}`),setTimeout(()=>p(null),600);return}h(null);let r={...u,[e]:!0};d(r),mm.every(e=>r[e])&&(um.markCard(i),n?.())};return W.jsxs(`div`,{children:[W.jsx(`h2`,{children:r.name}),W.jsx(`p`,{children:r.explain}),W.jsx(`div`,{ref:g,className:`pic-wrap${o?` zoomed`:``}`,children:W.jsx(im,{kind:e,width:C,zoom:o?2:1,pins:!0,selectedPin:c?.id,onPin:l})}),W.jsxs(`div`,{className:`row`,style:{marginTop:8},children:[r.pins.length>8&&W.jsx(`button`,{className:`btn small ghost`,onClick:()=>s(e=>!e),children:o?`הקטנה`:`הגדלה`}),W.jsx(`span`,{className:`muted`,style:{fontSize:`.9rem`},children:`נוגעים בנקודה כדי לראות מה היא עושה`})]}),c?W.jsxs(`div`,{className:`note`,style:{marginTop:8},children:[W.jsx(`b`,{children:W.jsx(`bdi`,{children:c.label})}),` · `,xc[c.role],W.jsx(`br`,{}),c.desc]}):null,W.jsx(hm,{}),b&&y&&x&&W.jsxs(`div`,{className:`panel tight`,style:{marginTop:12,borderColor:`var(--amber)`},children:[W.jsx(`b`,{children:y[x].quiz.prompt}),W.jsx(`div`,{className:`quiz`,children:y[x].quiz.options.map((e,t)=>W.jsx(`button`,{className:`opt${f===t?` wrong`:``}`,onClick:()=>w(x,t),children:e},t))}),m&&W.jsx(`div`,{className:`note bad`,role:`alert`,style:{marginTop:10},children:m})]}),y&&W.jsx(`div`,{className:`fields`,children:mm.map(e=>{let t=!b||u[e];return W.jsxs(`div`,{className:`field${t?``:` empty`}`,children:[W.jsx(`small`,{children:fm[e]}),W.jsx(`b`,{children:t?y[e].value:`???`})]},e)})}),b&&y&&!x&&W.jsxs(`div`,{className:`note good`,style:{marginTop:12},children:[W.jsx(`b`,{children:`הכרטיס מלא!`}),` הוא נכנס ל"ספר המהנדס" שלך.`]}),t&&a&&W.jsx(`div`,{className:`note good`,style:{marginTop:12},children:`הכרטיס הזה כבר בספר המהנדס שלך.`})]})}var _m=[],vm=!1;function ym(){vm||typeof window>`u`||(vm=!0,window.addEventListener(`popstate`,()=>{let e=_m[_m.length-1];e&&e()}))}function bm(e){if(typeof window<`u`){ym();try{window.history.pushState({hwlab:e},``)}catch{}}}function xm(e){return ym(),_m.push(e),()=>{let t=_m.lastIndexOf(e);t>=0&&_m.splice(t,1)}}function Sm({onClose:e,children:t}){let n=F.useRef(e);return n.current=e,F.useEffect(()=>{let e=e=>e.key===`Escape`&&n.current();window.addEventListener(`keydown`,e),bm(`sheet`);let t=xm(()=>n.current());return()=>{window.removeEventListener(`keydown`,e),t()}},[]),W.jsx(`div`,{className:`sheet-back`,onPointerDown:t=>t.target===t.currentTarget&&e(),children:W.jsxs(`div`,{className:`sheet`,role:`dialog`,"aria-modal":`true`,children:[W.jsx(`div`,{className:`grab`}),t]})})}var Cm=4,wm=3,Tm=10,Em=6,eh=6,th=[[1,0],[-1,0],[0,1],[0,-1]],nh=class{k=[];v=[];get size(){return this.k.length}push(e,t){let n=this.k,r=this.v,i=n.length;for(n.push(e),r.push(t);i>0;){let e=i-1>>1;if(n[e]<=n[i])break;[n[e],n[i]]=[n[i],n[e]],[r[e],r[i]]=[r[i],r[e]],i=e}}pop(){let e=this.k,t=this.v,n=t[0],r=e.pop(),i=t.pop();if(e.length){e[0]=r,t[0]=i;let n=0;for(;;){let r=2*n+1,i=r+1,a=n;if(r<e.length&&e[r]<e[a]&&(a=r),i<e.length&&e[i]<e[a]&&(a=i),a===n)break;[e[a],e[n]]=[e[n],e[a]],[t[a],t[n]]=[t[n],t[a]],n=a}}return n}};function rh(e,t,n,r){let i=Math.ceil(n/Cm)+1,a=Math.ceil(r/Cm)+1,o=i*a,s=new Int16Array(o);t.forEach((e,t)=>{let n=Math.max(0,Math.floor((e.x-wm)/Cm)),r=Math.min(i-1,Math.ceil((e.x+e.w+wm)/Cm)),o=Math.max(0,Math.floor((e.y-wm)/Cm)),c=Math.min(a-1,Math.ceil((e.y+e.h+wm)/Cm));for(let e=o;e<=c;e++)for(let a=n;a<=r;a++)s[e*i+a]=t+1});let c=new Map(t.map((e,t)=>[e.id,t+1])),l=new Float32Array(o),u=new Float32Array(o),d={},f=e=>Math.min(a-1,Math.max(0,Math.round(e.y/Cm)))*i+Math.min(i-1,Math.max(0,Math.round(e.x/Cm)));for(let t of e){let e=c.get(t.partA)??-1,n=c.get(t.partB)??-1,r=f(t.a),p=f(t.b),m=p%i,h=Math.floor(p/i),g=new Float32Array(o*4).fill(1/0),_=new Int32Array(o*4).fill(-1),v=new nh;for(let e=0;e<4;e++)g[r*4+e]=0,v.push(0,r*4+e);let y=-1;for(;v.size;){let t=v.pop(),r=t>>2,o=t&3,c=g[t];if(r===p){y=t;break}let d=r%i,f=(r-d)/i;for(let r=0;r<4;r++){let p=d+th[r][0],y=f+th[r][1];if(p<0||y<0||p>=i||y>=a)continue;let b=y*i+p,x=s[b],S=1;if(x!==0){if(x!==e&&x!==n)continue;S+=Tm}r!==o&&(S+=Em),S+=r<2?eh*l[b]+u[b]:eh*u[b]+l[b];let C=b*4+r,w=c+S;w<g[C]&&(g[C]=w,_[C]=t,v.push(w+Math.abs(p-m)+Math.abs(y-h),C))}}if(y<0){d[t.id]=null;continue}let b=[],x=[];for(let e=y;e>=0;e=_[e])b.push(e>>2),x.push(e&3);b.reverse(),x.reverse();for(let e=1;e<b.length;e++){let t=b[e];x[e]<2?(l[t]+=1,t-i>=0&&(l[t-i]+=.5),t+i<o&&(l[t+i]+=.5)):(u[t]+=1,u[t-1]+=.5,u[t+1]+=.5)}let S=b.map(e=>({x:e%i*Cm,y:Math.floor(e/i)*Cm}));if(S[0]={...t.a},S[S.length-1]={...t.b},S.length>2){let e=S[1];S[1]=Math.abs(e.x-t.a.x)<Math.abs(e.y-t.a.y)?{x:t.a.x,y:e.y}:{x:e.x,y:t.a.y};let n=S[S.length-2];Math.abs(n.x-t.b.x)<Math.abs(n.y-t.b.y)?S[S.length-2]={x:t.b.x,y:n.y}:S[S.length-2]={x:n.x,y:t.b.y}}let C=[S[0]];for(let e=1;e<S.length-1;e++){let t=C[C.length-1],n=S[e],r=S[e+1];Math.abs(t.x-n.x)<.01&&Math.abs(n.x-r.x)<.01||Math.abs(t.y-n.y)<.01&&Math.abs(n.y-r.y)<.01||C.push(n)}C.push(S[S.length-1]),d[t.id]=C}return d}function ih(e,t=6){if(e.length<2)return``;let n=`M${e[0].x},${e[0].y}`;for(let r=1;r<e.length-1;r++){let i=e[r-1],a=e[r],o=e[r+1],s=Math.hypot(a.x-i.x,a.y-i.y),c=Math.hypot(o.x-a.x,o.y-a.y),l=Math.min(t,s/2,c/2);if(l<.5){n+=` L${a.x},${a.y}`;continue}let u={x:a.x-(a.x-i.x)/s*l,y:a.y-(a.y-i.y)/s*l},d={x:a.x+(o.x-a.x)/c*l,y:a.y+(o.y-a.y)/c*l};n+=` L${u.x},${u.y} Q${a.x},${a.y} ${d.x},${d.y}`}let r=e[e.length-1];return n+` L${r.x},${r.y}`}var ah=320,oh=44,sh=[`#ff6b6b`,`#ffd166`,`#5eead4`,`#6cb0ff`,`#c792ff`,`#ff9f68`,`#9be564`],ch=e=>e===`led`?1.7:e.startsWith(`resistor-`)?1.8:e===`button`?1.4:1,lh=e=>I[e].w*ch(e),uh=e=>I[e].h*ch(e);function dh(e,t){let n={},r=e.find(e=>e.id===`uno`),i=40;r&&(n.uno={x:(t-lh(r.kind))/2,y:i},i+=uh(r.kind)+100);let a=e.filter(e=>e.id!==`uno`),o=[],s=0,c=()=>{if(!o.length)return;let e=(t-s)/2,r=0;for(let t of o)n[t.id]={x:e,y:i},e+=lh(t.kind)+34,r=Math.max(r,uh(t.kind));i+=r+84,o=[],s=0};for(let e of a){let n=lh(e.kind)+(o.length?34:0);o.length&&s+n>t-28-oh&&c(),s+=lh(e.kind)+(o.length?34:0),o.push(e)}return c(),{pos:n,height:Math.max(i-84+40,200)}}function fh(e,t){return t===`power5`||t===`power3`||t===`gnd`?`חשמל`:e===`esp32`&&t===`signal`?`תקשורת (UART / I2C)`:t===`digital`?`פינים דיגיטליים`:t===`analog`?`פינים אנלוגיים`:`פינים אחרים`}var ph={GND1:`למעלה`,GND2:`למטה`,GND3:`למטה`,D0:`RX`,D1:`TX`,A4:`SDA`,A5:`SCL`},mh={"5V":`USB-C`,GPIO8:`SDA / LED`,GPIO9:`SCL / BOOT`,GPIO20:`RX`,GPIO21:`TX`};function hh(e,t,n){let[r,i]=n.split(`.`),a=e.find(e=>e.id===r);if(!a)return null;let o=I[a.kind].pins.find(e=>e.id===i),s=t[r];if(!o||!s)return null;let c=ch(a.kind);return{x:s.x+o.x*c,y:s.y+o.y*c}}function gh({parts:e,wires:t,editable:n,onAddWire:r,onRemoveWire:i,onClearWires:a,smoke:o=[],led:s={},matrixFrame:c,matrixShow:l={},pressed:u={},onPress:d,onOpenCard:f,runtimeProps:p={},partProps:m,showUnoVin:h,matrixFrames:g}){let _=F.useRef(null),[v,y]=F.useState(360),[b,x]=F.useState(null),[S,C]=F.useState(null),[w,ee]=F.useState(null),[te,T]=F.useState(!1),ne=F.useRef({}),re=F.useMemo(()=>{let t={};for(let n of e)t[n.kind]=(t[n.kind]??0)+1;let n={},r={};for(let i of e){let e=I[i.kind].name;t[i.kind]>1?(n[i.kind]=(n[i.kind]??0)+1,r[i.id]=`${e} ${n[i.kind]}`):r[i.id]=e}return r},[e]),ie=F.useMemo(()=>e.some(e=>e.kind===`dfplayer`),[e]);F.useLayoutEffect(()=>{let e=_.current;if(!e)return;let t=new ResizeObserver(()=>y(e.clientWidth));return t.observe(e),y(e.clientWidth),()=>t.disconnect()},[]);let E=F.useMemo(()=>function(e){return Math.max(ah,...e.map(e=>lh(e.kind)+88))}(e),[e]),{pos:ae,height:oe}=F.useMemo(()=>dh(e,E),[e,E]),se=Math.min(v/E,1.6),ce=F.useMemo(()=>{let n=e.flatMap(e=>{let t=ae[e.id];return t?[{id:e.id,x:t.x,y:t.y,w:lh(e.kind),h:uh(e.kind)+(e.id===`uno`?0:18)}]:[]});return rh(t.flatMap(t=>{let n=hh(e,ae,t.a),r=hh(e,ae,t.b);return n&&r?[{id:t.id,a:n,b:r,partA:t.a.split(`.`)[0],partB:t.b.split(`.`)[0]}]:[]}),n,E,oe)},[e,t,ae,E,oe]),le=t=>{let[n,r]=t.split(`.`),i=e.find(e=>e.id===n);if(!i)return null;let a=I[i.kind].pins.find(e=>e.id===r),o=ae[n];if(!a||!o)return null;let s=ch(i.kind);return{x:o.x+a.x*s,y:o.y+a.y*s}},ue=t=>{let[n,r]=t.split(`.`),i=e.find(e=>e.id===n);if(!i)return t;let a=I[i.kind].pins.find(e=>e.id===r);return`${re[i.id]??I[i.kind].name} ${a?.label??r}`};F.useEffect(()=>{for(let t of e.filter(e=>e.kind===`matrix`)){let e=ne.current[t.id];if(!e?.setPixel)continue;let n=g&&t.id in g?g[t.id]:c,r=l[t.id]&&n,i=()=>{for(let t=0;t<64;t++){let i=r?n[t]:null,a=8/255;e.setPixel(Math.floor(t/8),t%8,i?{r:Math.min(1,i.r*a),g:Math.min(1,i.g*a),b:Math.min(1,i.b*a)}:{r:0,g:0,b:0})}};try{i()}catch{e.updateComplete?.then(i).catch(()=>void 0)}}},[c,g,l,e]);let de=S?e.find(e=>e.id===S):null,fe=(e,n)=>{let i=L(e,n.id);C(null),b?(b===i||t.some(e=>e.a===b&&e.b===i||e.a===i&&e.b===b)||r?.(b,i),x(null)):x(i)},pe=b?I[e.find(e=>e.id===b.split(`.`)[0]).kind].pins.find(e=>e.id===b.split(`.`)[1]):null;return W.jsxs(`div`,{children:[b&&pe&&W.jsxs(`div`,{className:`banner`,role:`status`,children:[W.jsxs(`div`,{className:`grow`,children:[`התחלתם חוט מ-`,W.jsx(`bdi`,{children:W.jsx(`b`,{children:ue(b)})}),`. עכשיו נוגעים ברכיב השני ובוחרים בו פין.`]}),W.jsx(`button`,{className:`btn small`,onClick:()=>x(null),children:`ביטול`})]}),W.jsx(`div`,{className:`board${n?` editable`:``}`,ref:_,style:{height:oe*se},children:W.jsxs(`div`,{className:`board-inner`,style:{width:E,height:oe,transform:`scale(${se})`},children:[e.map(e=>{let t=ae[e.id];if(!t)return null;let r=o.filter(t=>t.partId===e.id),i={};if(e.kind===`led`){let t=s[e.id]??0;i.value=t>.02,i.brightness=Math.max(t,.01)}return e.kind===`button`&&(i.pressed=!!u[e.id]),Object.assign(i,p[e.id]),m?.[e.id]&&Object.assign(i,m[e.id]),W.jsxs(`div`,{className:`part`,style:{left:t.x,top:t.y,width:lh(e.kind),height:uh(e.kind)},children:[W.jsx(`div`,{className:r.length?`burnt`:void 0,children:W.jsx(im,{kind:e.kind,width:lh(e.kind),runtime:i,elRef:t=>{ne.current[e.id]=t}})}),e.id!==`uno`&&W.jsx(`div`,{className:`cap`,children:re[e.id]}),n&&W.jsx(`button`,{type:`button`,className:`tap`,"aria-label":`חיבור חוט ל${re[e.id]}`,onClick:()=>C(e.id)}),!n&&e.kind===`button`&&d&&W.jsx(`div`,{className:`tap`,style:{touchAction:`none`},onPointerDown:t=>{try{t.target.setPointerCapture(t.pointerId)}catch{}d(e.id,!0)},onPointerUp:()=>d(e.id,!1),onPointerCancel:()=>d(e.id,!1)}),r.length>0&&W.jsxs(`div`,{className:`smoke`,children:[W.jsx(`span`,{}),W.jsx(`span`,{}),W.jsx(`span`,{}),W.jsx(`span`,{})]})]},e.id)}),W.jsxs(`svg`,{className:`wires`,width:E,height:oe,children:[t.map((e,t)=>{let r=le(e.a),i=le(e.b);if(!r||!i)return null;let a=ce[e.id],o;if(a)o=ih(a);else{let e=Math.max(30,Math.abs(i.y-r.y)*.5),n=i.y>=r.y?1:-1,a=(t%3-1)*6;o=`M${r.x},${r.y} C${r.x+a},${r.y+n*e} ${i.x-a},${i.y-n*e} ${i.x},${i.y}`}let s=sh[t%sh.length];return W.jsxs(`g`,{children:[W.jsx(`path`,{className:`w`,d:o,stroke:s}),W.jsx(`circle`,{className:`end`,cx:r.x,cy:r.y,r:4.5,fill:s}),W.jsx(`circle`,{className:`end`,cx:i.x,cy:i.y,r:4.5,fill:s}),n&&W.jsx(`path`,{className:`hit`,d:o,onClick:()=>ee(e.id)})]},e.id)}),b&&le(b)&&W.jsx(`circle`,{className:`pend`,cx:le(b).x,cy:le(b).y,r:9})]})]})}),n&&W.jsxs(`div`,{className:`row`,style:{marginTop:8,justifyContent:`space-between`},children:[W.jsx(`span`,{className:`muted`,children:t.length===0?`עוד אין חוטים. נוגעים ברכיב כדי להתחיל.`:t.length===1?`חוט אחד`:`${t.length} חוטים`}),t.length>0&&W.jsxs(`div`,{className:`row`,style:{gap:8},children:[W.jsx(`span`,{className:`muted`,style:{fontSize:`.85rem`},children:`נוגעים בחוט למחיקה`}),a&&t.length>=2&&W.jsx(`button`,{className:`btn ghost small`,style:{minHeight:36,padding:`4px 10px`,fontSize:`.85rem`},onClick:()=>T(!0),children:`ניקוי חוטים`})]})]}),de&&W.jsx(Sm,{onClose:()=>C(null),children:W.jsx(_h,{part:de,title:re[de.id],showVin:h,highlightTx:ie,pending:b,pinLabel:ue,used:new Set(t.flatMap(e=>[e.a,e.b])),onChoose:e=>fe(de.id,e),onCard:f?()=>{C(null),f(de.kind)}:void 0})}),w&&(()=>{let e=t.find(e=>e.id===w);return e?W.jsxs(Sm,{onClose:()=>ee(null),children:[W.jsx(`h2`,{children:`חוט`}),W.jsxs(`p`,{children:[`בין `,W.jsx(`bdi`,{children:W.jsx(`b`,{children:ue(e.a)})}),` ל-`,W.jsx(`bdi`,{children:W.jsx(`b`,{children:ue(e.b)})})]}),W.jsxs(`div`,{className:`row`,children:[W.jsx(`button`,{className:`btn primary`,onClick:()=>{i?.(e.id),ee(null)},children:`מחיקת החוט`}),W.jsx(`button`,{className:`btn ghost`,onClick:()=>ee(null),children:`השארה`})]})]}):null})(),te&&W.jsxs(Sm,{onClose:()=>T(!1),children:[W.jsx(`h2`,{children:`לנקות את כל החוטים?`}),W.jsx(`p`,{children:`כל החוטים שחיברתם בלוח הזה יימחקו, ותוכלו לחבר מחדש מהתחלה.`}),W.jsxs(`div`,{className:`row`,children:[W.jsx(`button`,{className:`btn primary`,onClick:()=>{a?.(),x(null),T(!1)},children:`כן, לנקות`}),W.jsx(`button`,{className:`btn ghost`,onClick:()=>T(!1),children:`ביטול`})]})]})]})}function _h({part:e,title:t,pending:n,used:r,pinLabel:i,onChoose:a,onCard:o,showVin:s,highlightTx:c}){let l=I[e.kind],[u,d]=F.useState(null),f=F.useRef(null),[p,m]=F.useState(280);F.useLayoutEffect(()=>{let e=f.current;if(!e)return;let t=()=>m(Math.max(200,e.clientWidth-24)),n=new ResizeObserver(t);return n.observe(e),t(),()=>n.disconnect()},[]);let h=F.useMemo(()=>{let t=new Map,n=e.kind===`uno`||e.kind===`esp32`;for(let r of l.pins){if(e.kind===`uno`&&(r.id===`AREF`||r.id===`IOREF`||r.id===`RESET`||r.id===`VIN`&&!s))continue;let i=n?fh(e.kind,r.role):`הפינים`;t.set(i,[...t.get(i)??[],r])}return[`חשמל`,`תקשורת (UART / I2C)`,`פינים דיגיטליים`,`פינים אנלוגיים`,`פינים אחרים`,`הפינים`].filter(e=>t.has(e)).map(e=>[e,t.get(e)])},[l,e.kind,s]),g=n?.startsWith(`${e.id}.`)?n.split(`.`)[1]:null;return W.jsxs(`div`,{children:[W.jsxs(`h2`,{children:[t,`: באיזה פין מחברים?`]}),n?W.jsxs(`p`,{className:`muted`,children:[`החוט מתחיל ב-`,W.jsx(`bdi`,{children:W.jsx(`b`,{children:i(n)})}),`. בחרו עכשיו איפה הוא נגמר.`]}):W.jsx(`p`,{className:`muted`,children:`בחרו פין. אחרי זה תבחרו את הפין השני בחוט.`}),W.jsx(`div`,{ref:f,className:`pic-wrap`,children:W.jsx(im,{kind:e.kind,width:Math.min(p,300,l.w*4),pins:!0,selectedPin:u?.id??g,onPin:e=>d(e)})}),W.jsx(hm,{}),u&&W.jsxs(`div`,{className:`note`,style:{margin:`10px 0`},children:[W.jsx(`b`,{children:W.jsx(`bdi`,{children:u.label})}),`: `,u.desc]}),h.map(([t,i])=>W.jsxs(`div`,{className:`pickgroup`,children:[W.jsx(`h3`,{children:t}),W.jsx(`div`,{className:`chips`,children:i.map(t=>{let i=L(e.id,t.id),o=e.kind===`uno`?ph[t.id]??``:e.kind===`esp32`?mh[t.id]??``:t.id===`A`?`רגל ארוכה`:t.id===`C`?`רגל קצרה`:``,s=e.kind===`uno`&&(t.id===`D0`||t.id===`D1`&&!c);return W.jsxs(`button`,{className:`pchip${r.has(i)?` used`:``}${n===i?` cur`:``}${s?` muted`:``}`,onClick:()=>{d(t),a(t)},children:[W.jsx(`span`,{className:`d role-${t.role}`}),W.jsx(`bdi`,{children:t.label}),o&&W.jsx(`small`,{children:o})]},t.id)})})]},t)),o&&W.jsx(`button`,{className:`btn ghost small`,onClick:o,children:`פתיחת כרטיס הרכיב`})]})}function vh({items:e,onChange:t,onTouch:n}){return W.jsx(`div`,{className:`s6-sliders`,children:e.map(e=>W.jsxs(`label`,{className:`s6-slider`,children:[W.jsxs(`span`,{className:`s6-slider-head`,children:[W.jsx(`b`,{children:e.label}),W.jsxs(`bdi`,{children:[Math.round(e.value),e.unit??``]})]}),W.jsx(`input`,{type:`range`,min:e.min??0,max:e.max??100,step:e.step??1,value:e.value,onPointerDown:n,onChange:n=>t(e.id,Number(n.target.value))}),(e.low||e.high)&&W.jsxs(`span`,{className:`s6-slider-ends`,children:[W.jsx(`small`,{children:e.low}),W.jsx(`small`,{children:e.high})]})]},e.id))})}var yh=null;function bh(){if(typeof window>`u`)return null;let e=window.AudioContext??window.webkitAudioContext;return e?yh??=new e:null}function xh(){let e=bh();e&&e.state===`suspended`&&e.resume()}var Sh={3:[[523,.16],[659,.16],[784,.16],[1047,.5],[784,.14],[1047,.7]]},Ch=[[440,.3],[550,.3],[660,.5]];function wh(e,t){let n=bh();if(!n)return;n.state===`suspended`&&n.resume();let r=n.createGain();r.gain.value=Math.max(.03,Math.min(30,t)/30*.25),r.connect(n.destination);let i=n.currentTime+.02;for(let[t,a]of Sh[e]??Ch){let e=n.createOscillator(),o=n.createGain();e.type=`triangle`,e.frequency.value=t,o.gain.setValueAtTime(1e-4,i),o.gain.exponentialRampToValueAtTime(1,i+.02),o.gain.exponentialRampToValueAtTime(1e-4,i+a),e.connect(o).connect(r),e.start(i),e.stop(i+a+.02),i+=a}}function Th({mission:e,circuit:t,onSuccess:n,onBack:r}){let[i,a]=F.useState(!1),[o,s]=F.useState(null),[c,l]=F.useState(null),[u,d]=F.useState(4),[f,p]=F.useState(!0),[m,h]=F.useState(!1),[g,_]=F.useState(!1),[v,y]=F.useState(1),b=F.useRef(u);b.current=u;let x=F.useRef(f);x.current=f;let S=F.useRef(t);S.current=t;let C=F.useRef(!1),w=F.useRef(!1),ee=t.parts.some(e=>e.kind===`ky037`),te=t.parts.some(e=>e.kind===`dfplayer`),T=F.useMemo(()=>yl(t,e.program.spec)??tu(t),[t,e]);F.useEffect(()=>{let t=0,r=!1,i=``;return fetch(`./firmware/${e.program.hex}.hex`).then(e=>{if(!e.ok)throw Error(`לא נמצא קובץ התוכנה`);return e.text()}).then(o=>{if(r)return;let s=new nm(o);a(!0);let c=performance.now(),u=c,d=a=>{t=requestAnimationFrame(d);let o=Math.min(a-c,50);if(c=a,w.current||o<=0)return;let f=s.sim.timeMs,p=s.step(S.current,b.current,o);if(y(e=>Math.round((e*.9+(p.timeMs-f)/o*.1)*100)/100),p.smoke.length){w.current=!0,l(p);return}if(x.current)for(let e of p.newPlays)e.audible&&wh(e.track,e.volume);let m=JSON.stringify([Math.round(p.swing/8),p.playing,p.track,p.frames,p.badFrames,p.lineOk,p.baudOk,p.audible,p.loud,p.obs,Object.entries(p.led).map(([e,t])=>[e,t>.25]),p.volume]);m!==i&&(i=m,l(p)),!C.current&&e.goals.every(e=>e.done(p.obs))&&(C.current=!0,setTimeout(()=>!r&&n(),1600)),!C.current&&a-u>6e3&&_(!0)};t=requestAnimationFrame(d)}).catch(e=>s(String(e.message??e))),()=>{r=!0,cancelAnimationFrame(t)}},[]);let ne=c?.obs??{},re=e.goals.map(e=>e.done(ne)),ie=c?.smoke??[],E=t.parts.find(e=>e.kind===`ky037`),ae=t.parts.find(e=>e.kind===`dfplayer`),oe=t.parts.find(e=>e.kind===`speaker`),se={};E&&(se[E.id]={led1:!!c?.wiring.mic?.powered,led2:!!c?.loud&&!!c?.wiring.mic?.powered}),ae&&(se[ae.id]={playing:!!c?.playing}),oe&&(se[oe.id]={playing:!!c?.audible});let ce=c?.swing??0;return W.jsxs(`div`,{style:{display:`grid`,gap:12},children:[o&&W.jsx(`div`,{className:`note bad`,children:o}),!i&&!o&&W.jsx(`div`,{className:`note`,children:`טוענים את התוכנה לסימולטור…`}),ie.length>0&&W.jsxs(`div`,{className:`note bad`,children:[W.jsx(`b`,{children:`עשן!`}),` `,ie[0].message,W.jsx(`div`,{className:`row`,style:{marginTop:10},children:W.jsx(`button`,{className:`btn primary`,onClick:r,children:`חזרה ללוח, לתקן`})})]}),W.jsx(gh,{parts:t.parts,wires:t.wires,smoke:ie,led:c?.led??{},runtimeProps:se}),ee&&W.jsxs(`div`,{className:`panel tight`,style:{display:`grid`,gap:10},children:[W.jsx(vh,{items:[{id:`level`,label:`עוצמת הרעש באצטדיון`,value:u,low:`שקט`,high:`הקהל שואג`}],onChange:(e,t)=>d(t),onTouch:xh}),W.jsxs(`div`,{className:`s6-row`,children:[W.jsx(`span`,{children:`מה הבקר מודד (0 עד 1023)`}),W.jsx(`b`,{children:W.jsx(`bdi`,{children:Math.round(ce)})})]}),W.jsxs(`div`,{className:`s6-meter`,"aria-label":`עוצמת הקול שהבקר מודד`,children:[W.jsx(`i`,{className:c?.loud?`loud`:``,style:{width:`${Math.min(100,ce/1023*100)}%`}}),W.jsx(`u`,{style:{insetInlineStart:`${400/1023*100}%`}})]}),W.jsx(`small`,{className:`muted`,children:`הקו האדום הוא הסף: מעליו התוכנה חושבת ש"הקהל שואג".`})]}),te&&W.jsxs(`div`,{className:`panel tight s6-dfp`,children:[W.jsx(`b`,{children:`הנגן DFPlayer`}),W.jsxs(`div`,{className:`s6-line`,children:[W.jsx(`span`,{className:`s6-dot ${c?.baudOk?`ok`:``}`}),W.jsxs(`span`,{children:[`קצב התקשורת של הבקר: `,W.jsx(`bdi`,{children:c&&c.baud<1e5?Math.round(c.baud/100)*100:`…`}),`. ה-DFPlayer מקשיב ב-`,W.jsx(`bdi`,{children:`9600`}),`.`]})]}),W.jsxs(`div`,{className:`s6-line`,children:[W.jsx(`span`,{className:`s6-dot ${c?.lineOk?`ok`:`bad`}`}),W.jsx(`span`,{children:c?.lineOk?`החוטים מחוברים, הפקודות מגיעות`:`הפקודות לא מגיעות ל-DFPlayer`})]}),W.jsxs(`div`,{className:`s6-line`,children:[W.jsx(`span`,{className:`s6-dot ok`,style:{opacity:c?.frames?1:.25}}),W.jsxs(`span`,{children:[`פקודות שה-DFPlayer הבין: `,W.jsx(`b`,{children:W.jsx(`bdi`,{children:c?.frames??0})}),c&&c.badFrames>0?` (נפסלו: ${c.badFrames})`:``]})]}),W.jsx(`div`,{className:`s6-now${c?.playing?` on`:``}`,"aria-live":`polite`,children:c?.playing?W.jsxs(W.Fragment,{children:[W.jsxs(`span`,{className:`s6-eq`,children:[W.jsx(`i`,{}),W.jsx(`i`,{}),W.jsx(`i`,{})]}),W.jsxs(`span`,{children:[`מנגן שיר `,W.jsx(`bdi`,{children:c.track}),` (עוצמה `,W.jsx(`bdi`,{children:c.volume}),` מתוך `,W.jsx(`bdi`,{children:`30`}),`)`]})]}):W.jsx(`span`,{className:`muted`,children:`לא מנגן עכשיו`})}),c?.playing&&!c.audible&&W.jsx(`small`,{className:`muted`,children:`ה-DFPlayer מנגן, אבל אין קול: הרמקול לא מחובר ל-SPK1 ול-SPK2.`}),W.jsx(`button`,{className:`btn ghost small`,onClick:()=>{xh(),p(e=>!e)},children:f?`🔊 הצליל פועל`:`🔇 הצליל כבוי`})]}),W.jsx(`ul`,{className:`goals`,children:e.goals.map((e,t)=>W.jsxs(`li`,{className:re[t]?`ok`:``,children:[W.jsx(`span`,{className:`mark`,children:re[t]?`✓`:``}),e.text]},e.id))}),(g||m)&&T&&!C.current&&ie.length===0&&W.jsxs(`div`,{className:`note`,children:[W.jsx(`b`,{children:`רמז:`}),` `,T]}),m&&!T&&W.jsxs(`div`,{className:`note`,children:[`החיבורים נראים תקינים. `,ee?`נסו להזיז את מחוון הרעש.`:`חכו רגע, התוכנה רצה.`]}),i&&v<.6&&W.jsxs(`p`,{className:`muted`,style:{fontSize:`.8rem`,margin:0},children:[`הטלפון קצת איטי, אז הסימולטור רץ במהירות `,Math.round(v*100),`%.`]}),W.jsxs(`div`,{className:`row`,children:[W.jsx(`button`,{className:`btn ghost grow`,onClick:()=>h(!0),children:`משהו לא עובד?`}),W.jsx(`button`,{className:`btn ghost grow`,onClick:r,children:`חזרה ללוח`})]})]})}var Eh=e=>t=>t[e],eg={id:`uno`,kind:`uno`,need:!0,whyNeed:`חסר המוח של המוצר: בקר שמריץ את התוכנה.`},tg=e=>({id:`mic`,kind:`ky037`,need:e,whyNeed:`חסר המיקרופון KY-037, שמרגיש כמה רועש.`,whyNot:`המיקרופון יעזור בהמשך. הפעם לא מודדים רעש.`}),ng=(e,t)=>({id:`dfp`,kind:`dfplayer`,need:e,whyNeed:`חסר הנגן DFPlayer, שיודע לנגן שירים מכרטיס הזיכרון.`,whyNot:t}),rg=(e,t)=>({id:`speaker`,kind:`speaker`,need:e,whyNeed:`חסר רמקול, כדי שהקהל ישמע את השיר.`,whyNot:t}),ig={id:`r1k`,kind:`resistor-1000`,need:!0,whyNeed:`חסר נגד 1kΩ לקו ה-RX של ה-DFPlayer, בין ה-Uno לנגן.`},ag=(e,t)=>({id:`r220`,kind:`resistor-220`,need:e,whyNeed:`חסר נגד 220Ω שמגביל את הזרם בלד. בלעדיו הלד נשרף.`,whyNot:t}),og={id:`r10k`,kind:`resistor-10000`,need:!1,whyNot:`נגד של 10kΩ גדול מדי. הוא ישנה את האות שה-DFPlayer מקבל, והפקודות לא יעברו טוב. מחפשים נגד של 1kΩ.`},sg=[{id:`s6m1`,title:`מד הרעש`,short:`מיקרופון KY-037 ולד`,scene:[`האצטדיון מלא עד אפס מקום, והקהל מתחיל לשאוג!`,`השדרן רוצה לדעת מתי הרעש חזק באמת. בנו מד רעש: מיקרופון, ולד שנדלק כשהקהל שואג, ונכבה כשנהיה שקט.`],requirements:[`מיקרופון שמרגיש את הרעש`,`לד שנדלק כשחזק`,`בלי לשרוף שום דבר`],note:`פתק מהמהנדס: "התוכנה מקשיבה למיקרופון בפין A0, ושולחת חשמל ללד בפין D8."`,drawer:[eg,tg(!0),{id:`led`,kind:`led`,need:!0,whyNeed:`חסר לד, הנורה שתאיר כשהרעש חזק.`},ag(!0,``),ng(!1,`נגן השירים יעזור בהמשך. עכשיו רק מודדים רעש.`),rg(!1,`רמקול מוציא קול, והוא לא מודד אותו. צריך משהו שמקשיב.`),{id:`ldr`,kind:`ldr`,need:!1,whyNot:`נגד-אור מרגיש אור, לא קול.`},og],program:{hex:`s6_sound_meter`,spec:{ledPin:`D8`},what:`התוכנה קוראת את המיקרופון (A0) הרבה פעמים ברצף, ומודדת כמה הערך "מתנדנד" בין הגבוה לנמוך. אם התנודה גדולה, הקהל שואג, והיא מדליקה את הלד בפין D8.`,extra:`למה לא קוראים פעם אחת? קול הוא גל שעולה ויורד. קריאה אחת יכולה לתפוס אותו בנקודה שקטה. לכן מודדים את ההפרש בין הערך הגבוה ביותר לנמוך ביותר: ככל שהקול חזק, ההפרש גדול. הקריאה אנלוגית: מספר בין 0 ל-1023.`,source:`// סיפור 6, משימה 1: מד רעש.\r
// המיקרופון KY-037 (פין AO) מחובר ל-A0, והלד (דרך נגד) בפין 8.\r
const int MIC_PIN = A0;\r
const int LED_PIN = 8;\r
const int LOUD = 400;   // כמה "חזק" צריך להיות הקול כדי שהלד יידלק\r
\r
void setup() {\r
  pinMode(LED_PIN, OUTPUT);\r
}\r
\r
void loop() {\r
  // קול הוא גל שעולה ויורד, לכן לא מסתכלים על קריאה אחת.\r
  // מודדים כמה הגל "מתנדנד": ההפרש בין הערך הגבוה ביותר לנמוך ביותר.\r
  int lowest = 1023;\r
  int highest = 0;\r
  for (int i = 0; i < 60; i++) {\r
    int v = analogRead(MIC_PIN);\r
    if (v < lowest) lowest = v;\r
    if (v > highest) highest = v;\r
  }\r
  int loudness = highest - lowest;\r
\r
  digitalWrite(LED_PIN, loudness > LOUD ? HIGH : LOW);\r
}\r
`},goals:[{id:`loud`,text:`הזיזו את מחוון הרעש למעלה: הלד נדלק`,done:Eh(`litWhileLoud`)},{id:`quiet`,text:`החזירו לשקט: הלד כבה`,done:Eh(`offWhenQuiet`)}],finale:`המד עובד! כשהקהל שואג הלד נדלק, והשדרן רואה בדיוק מתי הרעש הכי חזק.`,hasButton:!1,runner:Th},{id:`s6m2`,title:`שיר השער`,short:`DFPlayer, UART ורמקול`,scene:[`גוללללל! הכדור בפנים!`,`הצוות רוצה שיר מיוחד שיתנגן באצטדיון. בנו נגן: ה-DFPlayer מנגן את השיר מכרטיס זיכרון, והרמקול מוציא אותו החוצה.`],requirements:[`נגן DFPlayer שמקבל פקודות`,`רמקול שמשמיע את שיר מספר 3`,`נגד 1kΩ בקו ה-RX`],note:`פתק מהמהנדס: "התוכנה שולחת פקודות דרך פין D1 (ה-TX של ה-Uno). בדרך כלל משאירים אותו פנוי, אבל הפעם הוא הקו שמדבר עם הנגן. ה-RX של ה-DFPlayer הוא האוזן שלו."`,drawer:[eg,ng(!0),rg(!0),ig,ag(!1,`נגד 220Ω הוא בשביל לדים. בקו ה-RX של ה-DFPlayer צריך נגד 1kΩ.`),og,tg(!1),{id:`dht`,kind:`dht22`,need:!1,whyNot:`חיישן טמפרטורה מודד את האוויר, והוא לא מנגן שירים.`}],program:{hex:`s6_goal_song`,spec:{},what:`התוכנה מתחילה לשלוח ב-UART בקצב 9600. היא בוחרת את כרטיס הזיכרון, קובעת עוצמה נמוכה, ושולחת "נגן שיר מספר 3". כל כמה שניות היא שולחת שוב.`,extra:`UART הוא דרך לדבר בשני חוטים: חוט שליחה (TX) וחוט קבלה (RX). מחברים מוצלב: ה-TX של זה ל-RX של זה. שני הצדדים חייבים לדבר באותו קצב, כאן 9600 ביטים בשנייה. כל פקודה היא 10 בתים (מספרים קטנים), והאחרון בהם הוא ספרת בדיקה, כדי שה-DFPlayer ידע שהפקודה הגיעה שלמה.

למה שמים נגד 1kΩ בקו ה-RX? ה-Uno שולח אות ב-5V, אבל פין ה-RX של ה-DFPlayer עובד ב-3.3V — הנגד מגביל את הזרם, מגן על הפין ומונע רעשים ברמקול.

למה הרמקול לא מחובר ישר ל-Uno? ב-5V רמקול 8Ω שואב 0.625 אמפר (יותר מחצי אמפר!), ופין של ה-Uno נותן רק 0.04 אמפר. הוא צריך מגבר, והמגבר כבר בתוך ה-DFPlayer.`,source:`// סיפור 6, משימה 2: שיר השער.\r
// פין 1 (TX) שולח פקודות ל-DFPlayer, דרך נגד 1kΩ, בקצב 9600.\r
// כל פקודה היא 10 בתים: 7E FF 06 <פקודה> 00 <פרמטר גבוה> <פרמטר נמוך> <בדיקה גבוהה> <בדיקה נמוכה> EF\r
\r
void sendCommand(uint8_t command, uint16_t parameter) {\r
  uint8_t frame[10] = {0x7E, 0xFF, 0x06, command, 0x00, (uint8_t)(parameter >> 8), (uint8_t)(parameter & 0xFF), 0, 0, 0xEF};\r
  int16_t sum = 0;\r
  for (int i = 1; i <= 6; i++) sum += frame[i];\r
  sum = -sum;                       // ספרת בדיקה: כך ה-DFPlayer יודע שהפקודה הגיעה שלמה\r
  frame[7] = (uint8_t)(sum >> 8);\r
  frame[8] = (uint8_t)(sum & 0xFF);\r
  Serial.write(frame, 10);\r
}\r
\r
void setup() {\r
  Serial.begin(9600);               // ה-DFPlayer מדבר ב-9600, ושני הצדדים חייבים להסכים\r
  delay(1000);                      // נותנים ל-DFPlayer זמן להתעורר\r
  sendCommand(0x09, 2);             // לבחור את כרטיס הזיכרון (SD)\r
  delay(300);\r
  sendCommand(0x06, 12);            // עוצמה נמוכה: 12 מתוך 30\r
  delay(300);\r
}\r
\r
void loop() {\r
  sendCommand(0x03, 3);             // לנגן את שיר מספר 3\r
  delay(8000);                      // מחכים, ואז שוב\r
}\r
`},goals:[{id:`cmd`,text:`ה-DFPlayer הבין את הפקודה: נגן שיר 3`,done:Eh(`commandOk`)},{id:`sound`,text:`יוצא קול מהרמקול`,done:Eh(`soundOut`)}],finale:`שיר השער התנגן באצטדיון! המגבר שב-DFPlayer הפעיל את הרמקול, והקהל קפץ מהכיסאות.`,hasButton:!1,runner:Th},{id:`s6m3`,title:`הקהל שואג`,short:`המיקרופון מפעיל את השיר`,scene:[`עכשיו מחברים הכול ביחד. כשהקהל שואג, שיר השער מתנגן לבד, בלי שאף אחד ילחץ על כלום.`,`המיקרופון שומע את הרעש, ה-Uno מחליט, וה-DFPlayer מנגן.`],requirements:[`מיקרופון שמודד רעש`,`נגן ורמקול`,`השיר מתנגן רק כשהקהל שואג`],note:`פתק מהמהנדס: "המיקרופון (AO) בפין A0. הפקודות יוצאות מפין D1 אל ה-RX של ה-DFPlayer דרך נגד 1kΩ."`,drawer:[eg,tg(!0),ng(!0),rg(!0),ig,{id:`led`,kind:`led`,need:!1,whyNot:`הפעם הקהל ישמע, ולא יראה. אין צורך בלד.`},ag(!1,`נגד 220Ω הוא בשביל לדים. בקו ה-RX של ה-DFPlayer צריך נגד 1kΩ.`)],program:{hex:`s6_crowd_announcer`,spec:{},what:`התוכנה מודדת את הרעש במיקרופון (A0). כשהקהל שואג חזק, היא שולחת ל-DFPlayer את הפקודה "נגן שיר 3". אחרי שיר היא מחכה כמה שניות, כדי שהשיר לא יתנגן שוב ושוב.`,extra:`שימו לב: העוצמה של ה-DFPlayer נשארת נמוכה (12 מתוך 30), כי הרמקול קטן וחלש.`,source:`// סיפור 6, משימה 3: הקהל שואג, שיר השער מתנגן.\r
// המיקרופון (AO) ב-A0. פין 1 (TX) שולח פקודות ל-DFPlayer דרך נגד 1kΩ, בקצב 9600.\r
const int MIC_PIN = A0;\r
const int LOUD = 400;\r
const unsigned long COOLDOWN_MS = 6000;   // אחרי שיר מחכים קצת, שלא יתנגן שוב ושוב\r
unsigned long lastSong = 0;\r
bool playedOnce = false;\r
\r
void sendCommand(uint8_t command, uint16_t parameter) {\r
  uint8_t frame[10] = {0x7E, 0xFF, 0x06, command, 0x00, (uint8_t)(parameter >> 8), (uint8_t)(parameter & 0xFF), 0, 0, 0xEF};\r
  int16_t sum = 0;\r
  for (int i = 1; i <= 6; i++) sum += frame[i];\r
  sum = -sum;\r
  frame[7] = (uint8_t)(sum >> 8);\r
  frame[8] = (uint8_t)(sum & 0xFF);\r
  Serial.write(frame, 10);\r
}\r
\r
int measureLoudness() {\r
  int lowest = 1023;\r
  int highest = 0;\r
  for (int i = 0; i < 60; i++) {\r
    int v = analogRead(MIC_PIN);\r
    if (v < lowest) lowest = v;\r
    if (v > highest) highest = v;\r
  }\r
  return highest - lowest;\r
}\r
\r
void setup() {\r
  Serial.begin(9600);\r
  delay(1000);\r
  sendCommand(0x09, 2);             // לבחור את כרטיס הזיכרון\r
  delay(300);\r
  sendCommand(0x06, 12);            // עוצמה נמוכה\r
  delay(300);\r
}\r
\r
void loop() {\r
  if (measureLoudness() > LOUD && (!playedOnce || millis() - lastSong > COOLDOWN_MS)) {\r
    sendCommand(0x03, 3);           // הקהל שואג: לנגן את שיר מספר 3\r
    lastSong = millis();\r
    playedOnce = true;\r
  }\r
}\r
`},goals:[{id:`roar`,text:`הזיזו את מחוון הרעש למעלה: שיר השער מתנגן`,done:Eh(`roarSong`)},{id:`quiet`,text:`החזירו לשקט: אין שיר חדש`,done:Eh(`quietAfterSong`)}],finale:`הקהל שאג, והשיר התנגן לבד! השדרן יכול סוף סוף לקחת הפסקה.`,hasButton:!1,runner:Th}],cg=class{twi;connected=!1;acked=!1;ddram=new Uint8Array(128).fill(32);addr=0;inc=!0;displayOn=!1;cursor=!1;blink=!1;is4bit=!1;high=null;lastEn=!1;backlightOn=!1;version=0;bytesSeen=0;constructor(e){this.twi=e,e.eventHandler=this}start(){this.twi.completeStart()}stop(){this.twi.completeStop()}connectToSlave(e,t){this.acked=this.connected&&e===39&&t,this.twi.completeConnect(this.acked)}writeByte(e){this.acked&&this.pcf(e),this.twi.completeWrite(this.acked)}readByte(){this.twi.completeRead(255)}pcf(e){this.bytesSeen++;let t=!!(e&1),n=!!(e&4),r=!!(e&8);r!==this.backlightOn&&(this.backlightOn=r,this.version++),this.lastEn&&!n&&this.nibble(e>>4,t),this.lastEn=n}nibble(e,t){if(!this.is4bit){!t&&e===2&&(this.is4bit=!0);return}if(this.high===null){this.high=e;return}let n=this.high<<4|e;this.high=null,this.exec(t,n)}exec(e,t){e?(this.ddram[this.addr&127]=t,this.addr=this.addr+(this.inc?1:-1)&127,this.version++):(t===1?(this.ddram.fill(32),this.addr=0,this.inc=!0):t<=3?this.addr=0:t<=7?this.inc=!!(t&2):t<=15?(this.displayOn=!!(t&4),this.cursor=!!(t&2),this.blink=!!(t&1)):t>=128&&(this.addr=t&127),this.version++)}get characters(){let e=[];for(let t=0;t<2;t++)for(let n=0;n<16;n++)e.push(this.displayOn?this.ddram[t*64+n]:32);return e}get lines(){let e=this.characters.map(e=>String.fromCharCode(e));return[e.slice(0,16).join(``),e.slice(16).join(``)]}get backlight(){return this.backlightOn}get cursorOn(){return this.cursor}get blinkOn(){return this.blink}get cursorPos(){let e=this.addr&127;return e>=64?{x:e-64,y:1}:{x:e,y:0}}},lg=xp/1e6,ug=15,dg=class{sim;temp=24;hum=50;powered=!1;answers=0;pin=null;port=null;bit=0;lowAt=null;busyUntil=0;constructor(e){this.sim=e;for(let t of Object.values(e.ports))t.addListener(()=>this.onPortChange(t))}attach(e){if(e===this.pin)return;if(this.pin=e,this.lowAt=null,!e){this.port=null;return}let t=wp.pinInfo(e);this.port=this.sim.ports[t.port],this.bit=t.bit,this.idle()}setPowered(e){e!==this.powered&&(this.powered=e,this.idle())}idle(){this.pin&&this.sim.setInput(this.pin,this.powered)}onPortChange(e){if(!this.pin||e!==this.port||!this.powered)return;let t=this.sim.cpu;if(t.cycles<this.busyUntil)return;if(e.pinState(this.bit)===sd.Low){this.lowAt===null&&(this.lowAt=t.cycles);return}if(this.lowAt===null)return;let n=(t.cycles-this.lowAt)/xp*1e3;this.lowAt=null,n>=ug&&this.respond()}respond(){let e=Math.max(0,Math.min(99,Math.round(this.hum))),t=Math.max(0,Math.min(50,Math.round(this.temp))),n=[e,0,t,0,e+t&255],r=[],i=30;r.push([i,!1]),i+=80,r.push([i,!0]),i+=80;for(let e of n)for(let t=7;t>=0;t--)r.push([i,!1]),i+=50,r.push([i,!0]),i+=e>>t&1?70:26;r.push([i,!1]),i+=50,r.push([i,!0]);let a=this.pin,o=this.sim.cpu;this.busyUntil=o.cycles+(i+20)*lg,this.answers++;for(let[e,t]of r)o.addClockEvent(()=>{this.pin===a&&this.powered&&this.sim.setInput(a,t)},e*lg)}},fg={};function pg(e,t){fg[e]=t}var mg=e=>fg[e]??[];function hg(e){let t={};for(let n of e.parts){let e=mg(n.kind);e.length&&(t[n.id]=Object.fromEntries(e.map(e=>[e.id,e.value])))}return t}function gg(e){let t={};for(let n of Object.values(e))Object.assign(t,n);return t}var _g=e=>1e6*.001**(Math.max(0,Math.min(100,e))/100),vg=(e,t)=>t*(1-Math.max(0,Math.min(100,e))/100*.6),yg=5e3,bg=3e3,xg=[`soil`,`dht22`,`pir`,`ldr`,`lcd1602`],Sg={soil:{vcc:`VCC`,gnd:`GND`,needs5:!1},dht22:{vcc:`VCC`,gnd:`GND`,needs5:!1},pir:{vcc:`VCC`,gnd:`GND`,needs5:!0},lcd1602:{vcc:`VCC`,gnd:`GND`,needs5:!0}};function Cg(e,t,n,r){let i=Sg[r],a=t.net(L(n,i.vcc)),o=t.net(L(n,i.gnd)),s=a===t.gnd&&(el(t,o)||o===t.v3),c=s||a===t.gnd||el(t,o)||o===t.v3,l=a===t.v5?5:a===t.v3?3.3:0;return{ok:!c&&o===t.gnd&&(a===t.v5||!i.needs5&&a===t.v3),reversed:s,miswiredPolarity:c,volts:l,vcc:a,gnd:o,spec:i}}function wg(e,t){let n=[],r=[];for(let i of e.parts){if(!Sg[i.kind])continue;let a=I[i.kind],o=Cg(e,t,i.id,i.kind),s=`ל${a.name} צריך להגיע חשמל: פין ${o.spec.vcc} ל-${o.spec.needs5?`5V`:`5V (או 3.3V)`} של ה-Uno, ופין ${o.spec.gnd} ל-GND.`;o.miswiredPolarity?s=`שימו לב לקוטביות של ${a.name}: פין ${o.spec.vcc} הולך למתח (${o.spec.needs5?`5V`:`5V או 3.3V`}), ופין ${o.spec.gnd} הולך ל-GND — לא הפוך.`:o.spec.needs5&&o.vcc===t.v3&&(s=`${a.name} צריך 5V. פין ה-3.3V חלש מדי בשבילו.`),n.push({id:`power-${i.id}`,title:`${a.name}: מחובר ל-5V ול-GND`,ok:o.ok,hint:s}),o.reversed&&r.push({partId:i.id,reason:`reverse-power`,message:`${a.name} התחמם ועלה ממנו עשן: ה-${o.spec.vcc} וה-${o.spec.gnd} חוברו הפוך.`})}return{items:n,smoke:r}}ml.includes(wg)||ml.push(wg);function Tg(e,t,n,r=tl(e)){let i=r.net(L(t,n));return Cp.filter(e=>r.net(L(`uno`,e))===i)}function Eg(e,t,n,r){let i=t.net(L(`uno`,n));if(i===t.gnd)return 0;if(i===t.v5)return 5;if(i===t.v3)return 3.3;for(let n of e.parts.filter(e=>e.kind===`soil`))if(t.net(L(n.id,`AO`))===i){let i=Cg(e,t,n.id,`soil`);return i.ok?vg(r[n.id]?.moisture??50,i.volts):0}let a=0,o=0;for(let n of e.parts){let e=bc(n.kind),s,c;if(e!==null)s=t.net(L(n.id,`1`)),c=t.net(L(n.id,`2`));else if(n.kind===`ldr`)e=_g(r[n.id]?.light??50),s=t.net(L(n.id,`1`)),c=t.net(L(n.id,`2`));else continue;let l=s===i?c:c===i?s:null;l!==null&&(l===t.v5?a+=1/e:l===t.gnd&&(o+=1/e))}return a+o===0?null:5*a/(a+o)}var e_=class{sim;lcd;dht;claimed=new Set;pirWarmEnd=new Map;pirHoldUntil=new Map;pirOn=new Set;since=new Map;lcdCache=null;adc={};pirWarming=!1;pirOut=!1;lcdWired=!1;constructor(e,t){this.sim=e,e.adc,this.lcd=t?new cg(e.twi):null,this.dht=new dg(e)}claims(e){return this.claimed.has(e)}get stamp(){return this.lcd?.version??0}update(e,t){let n=tl(e),r=this.sim.timeMs;this.claimed.clear(),this.pirWarming=!1,this.pirOut=!1,this.adc={};for(let r=0;r<6;r++){let i=`A${r}`,a=Eg(e,n,i,t);this.sim.adc.channelValues[r]=a??0,a!==null&&n.net(L(`uno`,i))!==n.gnd&&n.net(L(`uno`,i))!==n.v5&&n.net(L(`uno`,i))!==n.v3&&(this.adc[i]=Math.max(0,Math.min(1023,Math.floor(a/5*1024))))}let i=e.parts.find(e=>e.kind===`dht22`);if(i){let r=Cg(e,n,i.id,`dht22`),a=Tg(e,i.id,`DATA`,n)[0]??null;this.dht.attach(a),this.dht.setPowered(r.ok),this.dht.temp=t[i.id]?.temp??24,this.dht.hum=t[i.id]?.hum??50,a&&this.claimed.add(a)}else this.dht.attach(null);for(let i of e.parts.filter(e=>e.kind===`pir`)){let a=Cg(e,n,i.id,`pir`),o=Tg(e,i.id,`OUT`,n),s=!1;if(a.ok){this.pirOn.has(i.id)||(this.pirOn.add(i.id),this.pirWarmEnd.set(i.id,r+yg));let e=this.pirWarmEnd.get(i.id)??0;r<e?this.pirWarming=!0:(t[i.id]?.motion??0)>=1&&this.pirHoldUntil.set(i.id,r+bg),s=r>=e&&r<(this.pirHoldUntil.get(i.id)??0)}else this.pirOn.delete(i.id);s&&(this.pirOut=!0);for(let e of o)this.claimed.add(e),this.sim.setInput(e,s)}let a=e.parts.find(e=>e.kind===`lcd1602`);if(a&&this.lcd){let t=Cg(e,n,a.id,`lcd1602`),r=n.net(L(a.id,`SDA`))===n.net(L(`uno`,`A4`)),i=n.net(L(a.id,`SCL`))===n.net(L(`uno`,`A5`));this.lcdWired=t.ok&&r&&i,this.lcd.connected=this.lcdWired,this.claimed.add(`A4`),this.claimed.add(`A5`)}else this.lcd&&(this.lcd.connected=!1,this.lcdWired=!1)}runtimeProps(e,t){let n={};for(let r of e.parts)r.kind===`lcd1602`&&this.lcd?(this.lcdCache&&this.lcdCache.version===this.lcd.version||(this.lcdCache={version:this.lcd.version,chars:Uint8Array.from(this.lcd.characters)}),n[r.id]={characters:this.lcdCache.chars,backlight:this.lcdWired&&this.lcd.backlight,cursor:this.lcd.cursorOn,blink:this.lcd.blinkOn,cursorX:this.lcd.cursorPos.x,cursorY:this.lcd.cursorPos.y}):r.kind===`soil`?n[r.id]={moisture:t[r.id]?.moisture??50}:r.kind===`ldr`?n[r.id]={light:t[r.id]?.light??50}:r.kind===`pir`&&(n[r.id]={motion:(t[r.id]?.motion??0)>=1});return n}obsCtx(e,t){let n=this.sim.timeMs;return{vals:gg(e),lit:t,pirOut:this.pirOut,lcd:this.lcd&&this.lcdWired?this.lcd.lines:[``,``],timeMs:n,held:(e,t,r)=>{if(!t)return this.since.delete(e),!1;let i=this.since.get(e)??n;return this.since.set(e,i),n-i>=r}}}},t_=e=>e.parts.some(e=>xg.includes(e.kind)),n_=(e,t)=>e.parts.find(e=>e.kind===t);function r_(e,t,n,r,i){let a=n_(e,t);if(!a)return null;let o=Tg(e,a.id,n);return o.includes(r)?null:o.length?`${i} מחובר לפין ${o[0]}, אבל התוכנה קוראת מפין ${r}. חברו אותו ל-${r}.`:`${i} לא מחובר לשום פין של ה-Uno. התוכנה מחכה לו בפין ${r}, אז חברו אותו לשם.`}function i_(e){let t=n_(e,`lcd1602`);if(!t)return null;let n=Tg(e,t.id,`SDA`),r=Tg(e,t.id,`SCL`);return n.includes(`A5`)&&r.includes(`A4`)?`SDA ו-SCL הוחלפו. ב-Uno, SDA הולך תמיד ל-A4 ו-SCL ל-A5.`:n.includes(`A4`)?r.includes(`A5`)?null:`חוט SCL של המסך צריך ללכת לפין A5 של ה-Uno.`:`חוט SDA של המסך צריך ללכת לפין A4 של ה-Uno.`}function a_(e){let t=n_(e,`soil`);return t?Tg(e,t.id,`DO`).includes(`A0`)&&!Tg(e,t.id,`AO`).includes(`A0`)?`חיברתם את DO ל-A0. DO נותן רק "כן או לא", והתוכנה צריכה מספר. השתמשו ב-AO, היציאה האנלוגית.`:r_(e,`soil`,`AO`,`A0`,`פין AO של חיישן הלחות`):null}function o_(e){let t=n_(e,`ldr`);if(!t)return null;let n=tl(e),r=n.net(L(`uno`,`A0`)),i=[n.net(L(t.id,`1`)),n.net(L(t.id,`2`))];if(!i.includes(r))return`נגד-האור לא מחובר ל-A0. רגל אחת שלו צריכה להגיע ל-A0, והרגל השנייה ל-5V.`;let a=i[0]===r?i[1]:i[0];if(a===n.gnd)return`נגד-האור מחובר בין A0 ל-GND. התוכנה מצפה שככל שיש יותר אור, המספר ב-A0 עולה. החליפו: נגד-האור בין 5V ל-A0, והנגד השני בין A0 ל-GND.`;if(a!==n.v5)return`הרגל השנייה של נגד-האור צריכה להגיע ל-5V.`;let o=e.parts.filter(e=>bc(e.kind)!==null).filter(e=>[n.net(L(e.id,`1`)),n.net(L(e.id,`2`))].includes(r));return o.length?o.find(e=>bc(e.kind)===1e4&&[n.net(L(e.id,`1`)),n.net(L(e.id,`2`))].includes(n.gnd))?null:`הנגד השני במחלק צריך להיות 10kΩ ולהגיע ל-GND. נגד קטן מדי גורם ל-A0 להישאר נמוך גם באור, ואז התוכנה חושבת שתמיד חשוך.`:`חסר הנגד השני של מחלק המתח: חברו נגד בין A0 ל-GND.`}var s_=(...e)=>e.find(e=>e)??null;function c_(e,t,n,r){let i=0;for(let t of e)i=i*31+t.charCodeAt(0)>>>0;let a=i%3,o=[n,r];return o.splice(a,0,t),{prompt:e,options:o,answer:a}}var l_=(e,t,n,r)=>({value:e,quiz:c_(t,e,n,r)});function u_(e,t,n){if(typeof customElements>`u`||customElements.get(e))return;class r extends HTMLElement{connectedCallback(){this.style.display=`block`,this.draw()}draw(){this.innerHTML=t(this)}}for(let e of n)Object.defineProperty(r.prototype,e,{get(){return this[`_${e}`]},set(t){this[`_${e}`]=t,this.draw()}});customElements.define(e,r)}u_(`hwlab-soil`,e=>{let t=60*(Math.max(0,Math.min(100,Number(e.moisture??50)))/100);return`<svg width="72" height="132" viewBox="0 0 72 132" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="14" width="68" height="46" rx="4" fill="#1f5f3a" stroke="#0f3a22"/>
      <g fill="#c9a24a"><rect x="9" y="2" width="6" height="14"/><rect x="25" y="2" width="6" height="14"/><rect x="41" y="2" width="6" height="14"/><rect x="57" y="2" width="6" height="14"/></g>
      <g fill="#d8e6dc" font-family="monospace" font-size="7" text-anchor="middle"><text x="12" y="28">VCC</text><text x="28" y="28">GND</text><text x="44" y="28">AO</text><text x="60" y="28">DO</text></g>
      <circle cx="18" cy="48" r="3" fill="#7bd88f"/><rect x="36" y="42" width="24" height="12" rx="2" fill="#2b6fb5"/>
      <rect x="14" y="60" width="18" height="68" rx="3" fill="#5a3b22" stroke="#3b2514"/><rect x="40" y="60" width="18" height="68" rx="3" fill="#5a3b22" stroke="#3b2514"/>
      <rect x="14" y="${128-t}" width="18" height="${t}" rx="2" fill="#3b8be0" opacity=".65"/><rect x="40" y="${128-t}" width="18" height="${t}" rx="2" fill="#3b8be0" opacity=".65"/>
    </svg>`},[`moisture`]),u_(`hwlab-dht11`,()=>`<svg width="62" height="108" viewBox="0 0 62 108" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="2" width="56" height="78" rx="5" fill="#2a8fd6" stroke="#145a8c"/>
    <g fill="#145a8c">${[0,1,2,3,4,5].map(e=>[0,1,2].map(t=>`<rect x="${12+t*14}" y="${10+e*8}" width="9" height="4" rx="1"/>`).join(``)).join(``)}</g>
    <text x="31" y="70" font-family="monospace" font-size="9" fill="#fff" text-anchor="middle">DHT11</text>
    <g fill="#c9c9c9"><rect x="8" y="80" width="4" height="26"/><rect x="20" y="80" width="4" height="26"/><rect x="32" y="80" width="4" height="26"/><rect x="44" y="80" width="4" height="26"/></g>
  </svg>`,[]),pg(`soil`,[{id:`moisture`,label:`לחות האדמה`,type:`range`,min:0,max:100,step:1,value:70,unit:`%`,lowText:`יבשה`,highText:`רטובה`}]),pg(`dht22`,[{id:`temp`,label:`טמפרטורה בחממה`,type:`range`,min:0,max:50,step:1,value:24,unit:`°C`,lowText:`קר`,highText:`חם`},{id:`hum`,label:`לחות באוויר`,type:`range`,min:20,max:90,step:1,value:50,unit:`%`,lowText:`יבש`,highText:`לח`}]),vc([{kind:`soil`,tag:`hwlab-soil`,w:72,h:132,name:`חיישן לחות אדמה`,nameEn:`Soil moisture sensor`,explain:`תוקעים אותו באדמה, והוא מחזיר מספר לפי כמה האדמה רטובה. עובד ב-3.3V עד 5V — מזינים אותו באותו מתח שבו הבקר עובד (כאן 5V). פין AO נותן מספר עם הרבה מדרגות (אנלוגי), ופין DO נותן רק "כן או לא" (דיגיטלי).`,reminder:`חיישן לחות אדמה: AO אנלוגי (הרבה מדרגות), DO דיגיטלי (כן או לא).`,pins:[{id:`VCC`,label:`VCC`,role:`power5`,x:12,y:8,desc:`הזנה: 3.3V עד 5V. מחברים לאותו מתח שבו הבקר עובד (5V ב-Uno).`},{id:`GND`,label:`GND`,role:`gnd`,x:28,y:8,desc:`GND: חוזר ל-GND של ה-Uno.`},{id:`AO`,label:`AO`,role:`analog`,x:44,y:8,desc:`AO, יציאה אנלוגית: מספר שמשתנה לפי הלחות. מחברים לפין אנלוגי של ה-Uno (A0 עד A5). יבש = מספר גבוה.`},{id:`DO`,label:`DO`,role:`digital`,x:60,y:8,desc:`DO, יציאה דיגיטלית: רק "יבש" או "לא יבש", לפי סף שקבוע בחיישן. אין כאן מספר.`}],card:{voltage:l_(`3.3V עד 5V`,`באיזה מתח עובד חיישן הלחות?`,`12V`,`רק 3.3V, לא יותר`),comms:l_(`אנלוגי (AO) או דיגיטלי (DO)`,`איך החיישן "מדבר"?`,`רק I2C`,`רק UART`),caution:l_(`להזין באותו מתח שבו הבקר עובד (כאן 5V)`,`על מה חייבים לשים לב?`,`אפשר להזין אותו ב-12V`,`אסור לתקוע אותו באדמה רטובה`)}},{kind:`dht22`,tag:`hwlab-dht11`,w:62,h:108,name:`חיישן טמפרטורה ולחות`,nameEn:`DHT11`,explain:`מודד טמפרטורה (0° עד 50°) ולחות באוויר (20% עד 90%), ושולח את שניהם בחוט נתונים אחד (DATA). עובד ב-3.3V עד 5V (באותו מתח של הבקר). הוא קורא לאט, בערך פעם בשנייה. הפין השלישי (NC) לא מחובר לכלום.`,reminder:`DHT11: טמפרטורה ולחות בחוט נתונים אחד, קורא לאט.`,pins:[{id:`VCC`,label:`VCC`,role:`power5`,x:10,y:104,desc:`הזנה: 3.3V עד 5V. מחברים לאותו מתח שבו הבקר עובד (5V ב-Uno, או 3.3V ב-ESP).`},{id:`DATA`,label:`DATA`,role:`signal`,x:22,y:104,desc:`DATA: חוט הנתונים היחיד. מחברים לפין דיגיטלי של הבקר, אותו פין שהתוכנה קוראת ממנו.`},{id:`NC`,label:`NC`,role:`other`,x:34,y:104,desc:`NC (Not Connected): פין שלא עושה כלום. משאירים פנוי.`},{id:`GND`,label:`GND`,role:`gnd`,x:46,y:104,desc:`GND: חוזר ל-GND של הבקר.`}],card:{voltage:l_(`3.3V עד 5V`,`באיזה מתח עובד ה-DHT11?`,`12V`,`1.5V`),comms:l_(`חוט נתונים אחד`,`כמה חוטים צריך כדי לקבל ממנו נתונים?`,`שמונה חוטים`,`אין צורך בחוט נתונים`),caution:l_(`קורא לאט, בערך פעם בשנייה`,`על מה חייבים לשים לב?`,`הוא קורא אלף פעמים בשנייה`,`הוא עובד רק בחושך`)}},{kind:`lcd1602`,tag:`wokwi-lcd1602`,elementProps:{pins:`i2c`},w:302.4,h:136.1,name:`מסך LCD 1602 עם I2C`,nameEn:`LCD 1602 + I2C`,explain:`מציג שתי שורות של 16 אותיות (באנגלית ובמספרים). עובד ב-5V. עם מתאם I2C מספיקים לו ארבעה חוטים: מתח, GND, ושניים לתקשורת: SDA (נתונים, ב-Uno תמיד בפין A4) ו-SCL (שעון, תמיד בפין A5).`,reminder:`LCD 1602: שתי שורות של 16 אותיות. I2C: ארבעה חוטים, SDA ו-SCL.`,pins:[{id:`GND`,label:`GND`,role:`gnd`,x:4,y:32,desc:`GND: חוזר ל-GND של ה-Uno.`},{id:`VCC`,label:`VCC`,role:`power5`,x:4,y:41.5,desc:`הזנה: המסך עובד ב-5V.`},{id:`SDA`,label:`SDA`,role:`signal`,x:4,y:51,desc:`SDA (Serial Data): חוט הנתונים של I2C. ב-Uno הוא תמיד פין A4.`},{id:`SCL`,label:`SCL`,role:`signal`,x:4,y:60.5,desc:`SCL (Serial Clock): חוט השעון של I2C, שנותן את הקצב. ב-Uno הוא תמיד פין A5.`}],card:{voltage:l_(`5V`,`באיזה מתח עובד המסך?`,`3.3V בלבד`,`12V`),comms:l_(`I2C: שני חוטים, SDA ו-SCL`,`איך המסך "מדבר" עם המתאם?`,`חוט נתונים אחד בלבד`,`Wi-Fi`),caution:l_(`ב-Uno, SDA הוא A4 ו-SCL הוא A5`,`על מה חייבים לשים לב?`,`אפשר לחבר SDA לכל פין`,`הוא עובד גם בלי GND`)}}]);var d_={id:`uno`,kind:`uno`,need:!0,whyNeed:`חסר המוח של המוצר: בקר שמריץ את התוכנה.`},f_={id:`soil`,kind:`soil`,need:!0,whyNeed:`חסר חיישן לחות האדמה, זה שנתקע באדמה.`},p_={id:`lcd`,kind:`lcd1602`,need:!0,whyNeed:`חסר מסך, שיציג את המספרים.`},m_=[{id:`s2m1`,title:`הצמח צמא`,short:`חיישן אנלוגי ולד אזהרה`,scene:[`החממה על מאדים נבנתה בחופזה, והצמחים הראשונים מתייבשים בלי שאף אחד שם לב!`,`צריך מערכת שמתריעה כשהאדמה יבשה: חיישן לחות שתקוע באדמה, ולד אזהרה שנדלק כשצריך להשקות.`],requirements:[`חיישן שמרגיש כמה האדמה רטובה`,`לד אזהרה שנדלק רק כשהאדמה יבשה`,`בלי לשרוף שום דבר`],note:`פתק מהמהנדס: "התוכנה קוראת מספר מפין A0 ושולחת חשמל לפין D8. האדמה יבשה = מספר גבוה."`,drawer:[d_,f_,{id:`led`,kind:`led`,need:!0,whyNeed:`חסר לד, נורת האזהרה.`},{id:`r220`,kind:`resistor-220`,need:!0,whyNeed:`חסר משהו שמגביל את הזרם בלד. בלעדיו הלד נשרף.`},{id:`dht`,kind:`dht22`,need:!1,whyNot:`DHT11 מודד את האוויר בחממה, לא את האדמה. אנחנו צריכים חיישן שנתקע באדמה.`},{id:`lcd`,kind:`lcd1602`,need:!1,whyNot:`מסך יעזור בהמשך. הפעם מספיק לד אזהרה.`},{id:`servo`,kind:`servo`,need:!1,whyNot:`סרבו הוא מנוע, והוא לא מרגיש לחות.`}],program:{hex:`s2_thirsty_plant`,spec:{ledPin:`D8`},what:`התוכנה קוראת את פין A0: מספר בין 0 ל-1023. אם המספר גדול מ-800 האדמה יבשה, והיא מדליקה את הלד בפין D8. אחרת היא מכבה אותו.`,extra:`אנלוגי מול דיגיטלי: פין דיגיטלי יודע רק "כן" או "לא". פין אנלוגי (כמו A0) מודד מתח ומחזיר מספר עם הרבה מדרגות, מ-0 עד 1023. כאן חשוב לדעת כמה רטוב, ולא רק רטוב או לא, ולכן מחברים את AO (האנלוגי) ולא את DO.`,source:`// משימה 1 בסיפור 2: הצמח צמא.\r
// חיישן הלחות מחובר לפין האנלוגי A0, ולד האזהרה (דרך נגד) לפין 8.\r
const int SOIL_PIN = A0;\r
const int LED_PIN = 8;\r
const int DRY_LIMIT = 800;   // מעל המספר הזה האדמה יבשה\r
\r
void setup() {\r
  pinMode(LED_PIN, OUTPUT);\r
}\r
\r
void loop() {\r
  int reading = analogRead(SOIL_PIN);   // מספר בין 0 ל-1023\r
  if (reading > DRY_LIMIT) {\r
    digitalWrite(LED_PIN, HIGH);        // יבש: מדליקים אזהרה\r
  } else {\r
    digitalWrite(LED_PIN, LOW);\r
  }\r
  delay(100);\r
}\r
`},goals:[{id:`dry`,text:`האדמה יבשה: הלד נדלק`,done:e=>!!e.custom?.dryLit},{id:`wet`,text:`השקו את האדמה: הלד כבה`,done:e=>!!e.custom?.wetOff}],finale:`הלד האדום נדלק בדיוק כשהאדמה התייבשה, ואחרי ההשקיה הוא כבה. הצמחים הראשונים על מאדים ניצלו!`,hasButton:!1,sensors:{observe:(e,t)=>{let n=e.vals.moisture;e.held(`dryLit`,n<25&&e.lit,500)&&(t.dryLit=!0),t.dryLit&&e.held(`wetOff`,n>60&&!e.lit,800)&&(t.wetOff=!0)},hint:e=>a_(e)}},{id:`s2m2`,title:`מסך הלחות`,short:`מסך LCD ב-I2C`,scene:[`לד אחד אומר רק "צמא" או "לא צמא". המהנדסים רוצים לראות כמה אחוז לחות יש באדמה.`,`בנו מסך קטן שמציג את אחוז הלחות, ומודיע בבירור כשהצמח צמא.`],requirements:[`חיישן לחות אדמה`,`מסך שמציג את האחוזים`,`הודעה כשהצמח צמא`],note:`פתק מהמהנדס: "המסך מדבר I2C, ארבעה חוטים: מתח, GND, SDA ו-SCL. ב-Uno, SDA הוא תמיד פין A4 ו-SCL הוא A5. החיישן נשאר ב-A0."`,drawer:[d_,f_,p_,{id:`led`,kind:`led`,need:!1,whyNot:`לד יכול להאיר, אבל לא להציג מספרים ואותיות.`},{id:`matrix`,kind:`matrix`,need:!1,whyNot:`מטריצה צבעונית מציירת תמונות, ולא נוחה להצגת מספרים. מסך LCD נוח הרבה יותר לטקסט.`},{id:`esp32`,kind:`esp32`,need:!1,whyNot:`ESP32 הוא בקר אחר שעובד ב-3.3V. כבר יש לנו Uno.`}],program:{hex:`s2_soil_screen`,spec:{},what:`התוכנה קוראת את A0, הופכת את המספר לאחוזים, וכותבת למסך "Soil: ...%". כשהלחות מתחת לשליש בערך היא כותבת THIRSTY!, ואחרת Happy plant.`,extra:`איך התוכנה "מדברת" עם המסך? ב-I2C. היא שולחת בתים בחוט SDA, ובחוט SCL היא נותנת את הקצב. לכל רכיב ב-I2C יש כתובת, והמסך הזה עונה לכתובת 0x27, ולכן אפשר לחבר עוד רכיבים לאותם שני חוטים. המסך מציג רק אותיות באנגלית ומספרים.`,source:`// משימה 2 בסיפור 2: מסך הלחות.\r
// חיישן הלחות בפין A0, והמסך מחובר ב-I2C (פינים A4 ו-A5).\r
#include "lcd_i2c.h"\r
\r
const int SOIL_PIN = A0;\r
\r
void setup() {\r
  lcdInit();\r
}\r
\r
void loop() {\r
  int reading = analogRead(SOIL_PIN);                       // 1023 = יבש, כ-409 = רטוב לגמרי\r
  int percent = constrain(((1023L - reading) * 100L + 307L) / 614L, 0, 100);\r
\r
  char line[17];\r
  snprintf(line, sizeof(line), "Soil: %d%%", percent);\r
  lcdPrintLine(0, line);\r
  if (percent < 35) {\r
    lcdPrintLine(1, "THIRSTY!");\r
  } else {\r
    lcdPrintLine(1, "Happy plant");\r
  }\r
  delay(300);\r
}\r
`},goals:[{id:`pct`,text:`המסך מציג את אחוז הלחות של החיישן`,done:e=>!!e.custom?.pct},{id:`thirsty`,text:`האדמה יבשה: המסך מציג THIRSTY!`,done:e=>!!e.custom?.thirsty},{id:`happy`,text:`השקו אותה: המסך מציג Happy plant`,done:e=>!!e.custom?.happy}],finale:`המסך מראה בדיוק כמה לחות יש, והצמח "צועק" כשהוא צמא. עכשיו כל הצוות יודע מה קורה בחממה.`,hasButton:!1,sensors:{observe:(e,t)=>{let n=e.vals.moisture,r=/^Soil: (\d+)%/.exec(e.lcd[0]);e.held(`pct`,!!r&&Math.abs(Number(r[1])-n)<=3,500)&&(t.pct=!0),e.held(`thirsty`,n<25&&e.lcd[1].includes(`THIRSTY!`),500)&&(t.thirsty=!0),t.thirsty&&e.held(`happy`,n>60&&e.lcd[1].includes(`Happy plant`),500)&&(t.happy=!0)},hint:e=>s_(a_(e),i_(e))}},{id:`s2m3`,title:`מזג האוויר בחממה`,short:`DHT11, חוט נתונים אחד`,scene:[`לצמחים לא מספיק מים. אם בחממה חם או יבש מדי הם נובלים.`,`חברו חיישן שמודד טמפרטורה ולחות באוויר, והציגו אותן על המסך.`],requirements:[`חיישן טמפרטורה ולחות`,`מסך שמציג את שניהם`,`חוט נתונים אחד לחיישן`],note:`פתק מהמהנדס: "חוט הנתונים של ה-DHT11 מחובר לפין D2. המסך ב-A4 (SDA) ו-A5 (SCL). החיישן קורא לאט, בערך פעם בשנייה וחצי."`,drawer:[d_,{id:`dht`,kind:`dht22`,need:!0,whyNeed:`חסר חיישן שמודד טמפרטורה ולחות באוויר.`},p_,{id:`soil`,kind:`soil`,need:!1,whyNot:`חיישן לחות אדמה מודד את האדמה. כאן רוצים לדעת מה קורה באוויר.`},{id:`ldr`,kind:`ldr`,need:!1,whyNot:`נגד-אור מרגיש אור, לא טמפרטורה.`},{id:`button`,kind:`button`,need:!1,whyNot:`לחצן מרגיש לחיצה, לא חום.`}],program:{hex:`s2_greenhouse_climate`,spec:{},what:`התוכנה מבקשת מהחיישן קריאה בפין D2. החיישן עונה ב-40 ביטים בחוט הנתונים, והתוכנה מציגה Temp ו-Air במסך. היא מתעדכנת כל שנייה וחצי.`,extra:`חוט אחד, 40 ביטים: הבקר מושך את החוט ל-0 לעשרים מילישניות ("אני רוצה קריאה"), והחיישן עונה. כל ביט נמדד לפי כמה זמן החוט נשאר גבוה: קצר הוא 0, ארוך הוא 1. בגלל זה החיישן קורא לאט, ואי אפשר לבקש ממנו אלף קריאות בשנייה.`,source:`// משימה 3 בסיפור 2: מזג האוויר בחממה.\r
// חוט הנתונים של ה-DHT11 בפין 2, והמסך מחובר ב-I2C (פינים A4 ו-A5).\r
#include "lcd_i2c.h"\r
#include "dht11.h"\r
\r
const int DHT_PIN = 2;\r
\r
void setup() {\r
  lcdInit();\r
}\r
\r
void loop() {\r
  int humidity = 0;\r
  int temperature = 0;\r
  int status = dhtRead(DHT_PIN, humidity, temperature);\r
\r
  char line[17];\r
  if (status == 0) {\r
    snprintf(line, sizeof(line), "Temp: %d C", temperature);\r
    lcdPrintLine(0, line);\r
    snprintf(line, sizeof(line), "Air: %d %%", humidity);\r
    lcdPrintLine(1, line);\r
  } else {\r
    lcdPrintLine(0, "Sensor error");\r
    lcdPrintLine(1, "check the wire");\r
  }\r
  delay(1500);   // ה-DHT11 קורא לאט: לא יותר מפעם בשנייה\r
}\r
`},goals:[{id:`temp`,text:`המסך מציג את הטמפרטורה שבחרתם`,done:e=>!!e.custom?.temp},{id:`hot`,text:`חממו את החממה ל-30° ומעלה, והמסך מתעדכן`,done:e=>!!e.custom?.hot},{id:`hum`,text:`שנו את הלחות באוויר, והמסך מתעדכן`,done:e=>!!e.custom?.hum}],finale:`המסך מראה טמפרטורה ולחות בזמן אמת, ובחממה על מאדים אף צמח לא יקפא או ייבש בלי שיידעו. סיימתם את כל החממה!`,hasButton:!1,sensors:{observe:(e,t)=>{let n=e.vals.temp,r=e.vals.hum,i=/^Temp: (\d+) C/.exec(e.lcd[0]),a=/^Air: (\d+) %/.exec(e.lcd[1]),o=!!i&&Number(i[1])===n;e.held(`temp`,o,500)&&(t.temp=!0),e.held(`hot`,n>=30&&o,500)&&(t.hot=!0),e.held(`hum`,r!==50&&!!a&&Number(a[1])===r,500)&&(t.hum=!0)},hint:e=>s_(r_(e,`dht22`,`DATA`,`D2`,`חוט DATA של ה-DHT11`),i_(e))}}];function h_(e,t,n,r){let i=0;for(let t of e)i=i*31+t.charCodeAt(0)>>>0;let a=i%3,o=[n,r];return o.splice(a,0,t),{prompt:e,options:o,answer:a}}var g_=(e,t,n,r)=>({value:e,quiz:h_(t,e,n,r)});if(typeof customElements<`u`&&!customElements.get(`hwlab-ldr`)){class e extends HTMLElement{_light=50;get light(){return this._light}set light(e){this._light=e,this.draw()}connectedCallback(){this.style.display=`block`,this.draw()}draw(){let e=Math.max(0,Math.min(100,this._light))/100*.9;this.innerHTML=`<svg width="44" height="66" viewBox="0 0 44 66" xmlns="http://www.w3.org/2000/svg">
        <circle cx="22" cy="22" r="20" fill="#e9d8a6" stroke="#8a6d1e" stroke-width="2"/>
        <circle cx="22" cy="22" r="20" fill="#fff6bf" opacity="${e}"/>
        <path d="M8 14h28M8 22h28M8 30h28" stroke="#7a4a1d" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M12 14v16M32 14v16" stroke="#7a4a1d" stroke-width="2" fill="none"/>
        <rect x="9.5" y="40" width="3" height="24" fill="#c9c9c9"/><rect x="31.5" y="40" width="3" height="24" fill="#c9c9c9"/>
      </svg>`}}customElements.define(`hwlab-ldr`,e)}pg(`pir`,[{id:`motion`,label:`מישהו זז מול החיישן`,type:`toggle`,min:0,max:1,step:1,value:0,lowText:`שקט`,highText:`תנועה!`}]),pg(`ldr`,[{id:`light`,label:`כמות האור`,type:`range`,min:0,max:100,step:1,value:80,unit:`%`,lowText:`חושך`,highText:`אור`}]),vc([{kind:`pir`,tag:`wokwi-pir-motion-sensor`,w:90.7,h:92.4,name:`חיישן תנועה HC-SR501`,nameEn:`HC-SR501 (PIR)`,explain:`מרגיש שינוי בחום של גוף שזז, ונותן אות דיגיטלי: יש תנועה או אין. עובד ב-5V. אחרי ההדלקה צריך לחכות כדי שיתחמם (במציאות כדקה, במשחק כמה שניות).`,reminder:`HC-SR501: חיישן תנועה (PIR), אות דיגיטלי, צריך זמן התחממות.`,pins:[{id:`VCC`,label:`VCC`,role:`power5`,x:36.2,y:90,desc:`הזנה: החיישן צריך 5V.`},{id:`OUT`,label:`OUT`,role:`digital`,x:45.9,y:90,desc:`OUT: יוצא ממנו אות גבוה (3.3V) כשיש תנועה, ו-0 כשאין. ה-Uno קורא 3.3V כ-"כן" (HIGH). מחברים לפין דיגיטלי של ה-Uno.`},{id:`GND`,label:`GND`,role:`gnd`,x:55.6,y:90,desc:`GND: חוזר ל-GND של ה-Uno.`}],card:{voltage:g_(`5V`,`באיזה מתח עובד חיישן התנועה?`,`3.3V בלבד`,`12V`),comms:g_(`דיגיטלי: יש תנועה או אין`,`איזו "שפה" החיישן מדבר?`,`אנלוגי, הרבה מדרגות`,`I2C`),caution:g_(`לחכות כדקה אחרי ההדלקה, עד שהוא מתחמם`,`על מה חייבים לשים לב?`,`הוא עובד מיד, בלי שום המתנה`,`הוא מרגיש רק אור ולא חום`)}},{kind:`ldr`,tag:`hwlab-ldr`,w:44,h:66,name:`נגד-אור (LDR)`,nameEn:`LDR`,explain:`נגד פסיבי (לא צריך מתח משלו) שההתנגדות שלו משתנה לפי כמות האור: באור הוא מוליך טוב, ובחושך הוא כמעט חוסם. אין לו כיוון. כדי למדוד אותו בקריאה אנלוגית (הרבה מדרגות) מחברים אותו עם נגד נוסף (מחלק מתח).`,reminder:`נגד-אור (LDR): ההתנגדות משתנה לפי האור, ונמדד עם מחלק מתח.`,pins:[{id:`1`,label:`1`,role:`passive`,x:11,y:62,desc:`רגל של נגד-האור. אין כיוון, שתי הרגליים זהות.`},{id:`2`,label:`2`,role:`passive`,x:33,y:62,desc:`רגל של נגד-האור. אין כיוון, שתי הרגליים זהות.`}],card:{voltage:g_(`לא צריך, הוא פסיבי`,`איזה מתח נגד-אור צריך?`,`5V בלבד`,`12V`),comms:g_(`אנלוגי: הרבה מדרגות`,`איזו "שפה" נגד-אור מדבר?`,`דיגיטלי: כן או לא`,`I2C`),caution:g_(`צריך מחלק מתח כדי למדוד אותו`,`על מה חייבים לשים לב?`,`אפשר לחבר אותו ישר ל-A0 בלי כלום`,`הוא נשרף מאור חזק`)}}]);var __={id:`uno`,kind:`uno`,need:!0,whyNeed:`חסר המוח של המוצר: בקר שמריץ את התוכנה.`},v_={id:`led`,kind:`led`,need:!0,whyNeed:`חסר לד, הנורה הקטנה.`},y_={id:`r220`,kind:`resistor-220`,need:!0,whyNeed:`חסר משהו שמגביל את הזרם בלד. בלעדיו הלד נשרף.`},b_={id:`r10k`,kind:`resistor-10000`,need:!0,whyNeed:`חסר נגד שעובד יחד עם נגד-האור ויוצר מחלק מתח.`},x_={id:`ldr`,kind:`ldr`,need:!0,whyNeed:`חסר נגד-אור, החיישן שמרגיש אור וחושך.`},S_={id:`pir`,kind:`pir`,need:!0,whyNeed:`חסר חיישן התנועה, זה שמרגיש מי שזז.`},C_=`מחלק מתח: 5V, נגד-אור, פין A0, נגד 10kΩ, GND, בשורה אחת.`,w_=[{id:`s3m1`,title:`מנורת הלילה`,short:`נגד-אור ומחלק מתח`,scene:[`החניון הלילי חשוך לגמרי, ואף אחד לא רואה את המכוניות החונות.`,`צריך מנורה שנדלקת לבד כשחשוך ונכבית כשיש אור יום. נגד-אור ירגיש את האור, והבקר יחליט מתי להדליק.`],requirements:[`חיישן שמרגיש אור`,`מנורה (לד) שנדלקת רק בחושך`,`בלי לשרוף שום דבר`],note:`פתק מהמהנדס: "התוכנה קוראת את האור בפין A0 (ככל שיש יותר אור המספר גדול יותר), והלד בפין D8." ${C_}`,drawer:[__,x_,b_,v_,y_,{id:`pir`,kind:`pir`,need:!1,whyNot:`חיישן תנועה מרגיש מי שזז, לא אור וחושך. הוא יעזור בהמשך.`},{id:`button`,kind:`button`,need:!1,whyNot:`לחצן מרגיש לחיצה של אצבע. כאן רוצים שהמנורה תפעל לבד.`},{id:`dht`,kind:`dht22`,need:!1,whyNot:`חיישן טמפרטורה מודד חום, לא אור.`}],program:{hex:`s3_night_lamp`,spec:{ledPin:`D8`},what:`התוכנה קוראת את A0. אם המספר קטן מ-300 חושך, והיא מדליקה את הלד בפין D8. אחרת היא מכבה אותו.`,extra:`למה צריך נגד שני? הבקר מודד מתח, ולא התנגדות. מחלק מתח הוא שני נגדים בטור בין 5V ל-GND: המתח באמצע ביניהם תלוי ביחס בין הנגדים. כשהאור משתנה, ההתנגדות של נגד-האור משתנה, והמתח באמצע (ב-A0) משתנה איתה. באור, נגד-האור קטן, והמתח ב-A0 גבוה. בחושך, נגד-האור ענק, והמתח ב-A0 קרוב ל-0.`,source:`// משימה 1 בסיפור 3: מנורה אוטומטית.\r
// נגד-האור ונגד 10kΩ יוצרים מחלק מתח, והאמצע שלו מחובר לפין A0. הלד (דרך נגד) בפין 8.\r
const int LIGHT_PIN = A0;\r
const int LED_PIN = 8;\r
const int DARK_LIMIT = 300;   // מתחת למספר הזה חשוך\r
\r
void setup() {\r
  pinMode(LED_PIN, OUTPUT);\r
}\r
\r
void loop() {\r
  int light = analogRead(LIGHT_PIN);   // 0 עד 1023: ככל שיותר אור, המספר גבוה יותר\r
  if (light < DARK_LIMIT) {\r
    digitalWrite(LED_PIN, HIGH);       // חשוך: מדליקים\r
  } else {\r
    digitalWrite(LED_PIN, LOW);\r
  }\r
  delay(50);\r
}\r
`},goals:[{id:`dark`,text:`בחושך הלד נדלק`,done:e=>!!e.custom?.darkLit},{id:`day`,text:`באור יום הלד כבה`,done:e=>!!e.custom?.dayOff}],finale:`המנורה נדלקת כשהחניון חשוך ונכבית עם אור הבוקר, בלי שאף אחד נוגע בה. מחלק המתח עבד!`,hasButton:!1,sensors:{observe:(e,t)=>{let n=e.vals.light;e.held(`darkLit`,n<25&&e.lit,500)&&(t.darkLit=!0),t.darkLit&&e.held(`dayOff`,n>70&&!e.lit,800)&&(t.dayOff=!0)},hint:e=>o_(e)}},{id:`s3m2`,title:`אזעקת תנועה`,short:`חיישן PIR ולד אזעקה`,scene:[`פתאום נשמע רעש בין המכוניות. מישהו מסתובב בחניון!`,`בנו אזעקה: חיישן תנועה שמרגיש מי שזז, ולד אזעקה שנדלק כשיש תנועה.`],requirements:[`חיישן שמרגיש תנועה`,`לד אזעקה שנדלק בזמן תנועה`,`בלי לשרוף שום דבר`],note:`פתק מהמהנדס: "פין OUT של החיישן מחובר לפין D2, והלד בפין D8. אחרי ההדלקה החיישן צריך כמה שניות להתחמם."`,drawer:[__,S_,v_,y_,{id:`ldr`,kind:`ldr`,need:!1,whyNot:`נגד-אור מרגיש אור וחושך, לא מי שזז.`},{id:`button`,kind:`button`,need:!1,whyNot:`לחצן צריך מישהו שילחץ עליו. החיישן מרגיש תנועה בלי לגעת.`},{id:`dht`,kind:`dht22`,need:!1,whyNot:`חיישן טמפרטורה מודד את האוויר, ולא מי שזז.`}],program:{hex:`s3_motion_alarm`,spec:{ledPin:`D8`},what:`התוכנה בודקת את פין D2. אם החיישן מרגיש תנועה, הפין גבוה והיא מדליקה את הלד בפין D8. כשאין תנועה הלד כבוי.`,extra:`חיישן PIR מרגיש שינוי בחום של גוף שזז, ולא אור. הוא נותן אות דיגיטלי (כן או לא), וגם נשאר "כן" כמה שניות אחרי שהתנועה נגמרה. אחרי ההדלקה הוא צריך להתחמם: במציאות כדקה, ובמשחק רק כמה שניות.`,source:`// משימה 2 בסיפור 3: אזעקת תנועה.\r
// פין OUT של חיישן התנועה מחובר לפין 2, ולד האזעקה (דרך נגד) לפין 8.\r
const int PIR_PIN = 2;\r
const int LED_PIN = 8;\r
\r
void setup() {\r
  pinMode(PIR_PIN, INPUT);\r
  pinMode(LED_PIN, OUTPUT);\r
}\r
\r
void loop() {\r
  if (digitalRead(PIR_PIN) == HIGH) {   // החיישן מרגיש תנועה\r
    digitalWrite(LED_PIN, HIGH);\r
  } else {\r
    digitalWrite(LED_PIN, LOW);\r
  }\r
  delay(50);\r
}\r
`},goals:[{id:`motion`,text:`יש תנועה: הלד נדלק`,done:e=>!!e.custom?.motionLit},{id:`quiet`,text:`התנועה נגמרה: הלד כבה`,done:e=>!!e.custom?.quietOff}],finale:`החיישן ראה את המסתובב והלד האדום האיר בחושך. החניון כבר לא ריק מהשגחה.`,hasButton:!1,sensors:{observe:(e,t)=>{let n=e.vals.motion>=1;e.held(`motionLit`,n&&e.pirOut&&e.lit,300)&&(t.motionLit=!0),t.motionLit&&e.held(`quietOff`,!n&&!e.pirOut&&!e.lit,600)&&(t.quietOff=!0)},hint:e=>r_(e,`pir`,`OUT`,`D2`,`פין OUT של חיישן התנועה`)}},{id:`s3m3`,title:`אזעקה רק בלילה`,short:`תנאי: גם חושך וגם תנועה`,scene:[`ביום עוברים בחניון הרבה אנשים, והאזעקה צועקת כל הזמן. רק בלילה התנועה חשודה.`,`חברו חיישן תנועה וחיישן אור יחד: האזעקה תפעל רק כשגם חושך וגם יש תנועה.`],requirements:[`חיישן תנועה`,`חיישן אור עם מחלק מתח`,`לד אזעקה שמהבהב רק בחושך ועם תנועה`],note:`פתק מהמהנדס: "התוכנה בודקת את A0 (אור), את D2 (תנועה), ושולחת לד ב-D8." ${C_}`,drawer:[__,S_,x_,b_,v_,y_,{id:`button`,kind:`button`,need:!1,whyNot:`לא צריך לחצן: שני החיישנים מרגישים לבד.`},{id:`servo`,kind:`servo`,need:!1,whyNot:`סרבו הוא מנוע, והאזעקה שלנו היא אור.`}],program:{hex:`s3_night_alarm`,spec:{ledPin:`D8`},what:`התוכנה בודקת שני תנאים ביחד: חושך (A0 מתחת ל-300) וגם תנועה (D2 גבוה). רק כששניהם נכונים הלד מהבהב. אחרת הוא כבוי.`,extra:`בקוד זה נכתב "&&", כלומר "וגם": הפעולה קורית רק אם שני התנאים נכונים. אם אחד מהם לא נכון, שום דבר לא קורה.`,source:`// משימה 3 בסיפור 3: אזעקה רק בלילה.\r
// מחלק המתח של נגד-האור בפין A0, חיישן התנועה בפין 2, ולד האזעקה (דרך נגד) בפין 8.\r
const int LIGHT_PIN = A0;\r
const int PIR_PIN = 2;\r
const int LED_PIN = 8;\r
const int DARK_LIMIT = 300;\r
\r
void setup() {\r
  pinMode(PIR_PIN, INPUT);\r
  pinMode(LED_PIN, OUTPUT);\r
}\r
\r
void loop() {\r
  bool dark = analogRead(LIGHT_PIN) < DARK_LIMIT;\r
  bool motion = digitalRead(PIR_PIN) == HIGH;\r
\r
  if (dark && motion) {            // גם חושך וגם תנועה: אזעקה מהבהבת\r
    digitalWrite(LED_PIN, HIGH);\r
    delay(100);\r
    digitalWrite(LED_PIN, LOW);\r
    delay(100);\r
  } else {\r
    digitalWrite(LED_PIN, LOW);\r
    delay(50);\r
  }\r
}\r
`},goals:[{id:`night`,text:`חושך ותנועה: האזעקה מהבהבת`,done:e=>!!e.custom?.nightAlarm},{id:`day`,text:`אור יום ותנועה: האזעקה שותקת`,done:e=>!!e.custom?.daySilent},{id:`still`,text:`חושך בלי תנועה: האזעקה שותקת`,done:e=>!!e.custom?.stillSilent}],finale:`עכשיו האזעקה חכמה: ביום היא שותקת, ובלילה היא מזהה כל מי שזז. החניון בטוח.`,hasButton:!1,sensors:{observe:(e,t)=>{let n=e.vals.light,r=e.vals.motion>=1;n<25&&r&&e.pirOut&&e.lit&&(t.nightAlarm=!0),e.held(`day`,n>70&&e.pirOut&&!e.lit,2500)&&(t.daySilent=!0),e.held(`still`,n<25&&!r&&!e.pirOut&&!e.lit,1500)&&(t.stillSilent=!0)},hint:e=>s_(r_(e,`pir`,`OUT`,`D2`,`פין OUT של חיישן התנועה`),o_(e))}}];function T_(e,t,n,r,i){if(typeof customElements>`u`||customElements.get(e))return;class a extends HTMLElement{s={};queued=!1;constructor(){super(),this.attachShadow({mode:`open`})}connectedCallback(){this.paint()}schedule(){this.queued||(this.queued=!0,queueMicrotask(()=>{this.queued=!1,this.paint()}))}paint(){this.shadowRoot&&(this.shadowRoot.innerHTML=`<style>:host{display:block;width:${t}px;height:${n}px}svg{display:block}</style><svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${n}" viewBox="0 0 ${t} ${n}" font-family="sans-serif">${i(this.s)}</svg>`)}}for(let e of r)Object.defineProperty(a.prototype,e,{get(){return this.s[e]},set(t){this.s[e]=t,this.schedule()}});customElements.define(e,a)}var E_=(e,t)=>`<circle cx="${e}" cy="${t}" r="5" fill="#d9b44a" stroke="#8a6d1c"/><circle cx="${e}" cy="${t}" r="2" fill="#222"/>`,e1=(e,t,n,r=`#fff`,i=8)=>`<text x="${e}" y="${t}" fill="${r}" font-size="${i}" text-anchor="middle" font-weight="700">${n}</text>`,t1={w:126,h:178},n1=[34,51,68,85,102,119,136,153],r1=[{id:`GPIO5`,silk:`5`,x:11,y:n1[0],side:`L`},{id:`GPIO6`,silk:`6`,x:11,y:n1[1],side:`L`},{id:`GPIO7`,silk:`7`,x:11,y:n1[2],side:`L`},{id:`GPIO8`,silk:`8`,x:11,y:n1[3],side:`L`},{id:`GPIO9`,silk:`9`,x:11,y:n1[4],side:`L`},{id:`GPIO10`,silk:`10`,x:11,y:n1[5],side:`L`},{id:`GPIO20`,silk:`20`,x:11,y:n1[6],side:`L`},{id:`GPIO21`,silk:`21`,x:11,y:n1[7],side:`L`},{id:`5V`,silk:`5V`,x:115,y:n1[0],side:`R`},{id:`GND`,silk:`G`,x:115,y:n1[1],side:`R`},{id:`3V3`,silk:`3.3`,x:115,y:n1[2],side:`R`},{id:`GPIO4`,silk:`4`,x:115,y:n1[3],side:`R`},{id:`GPIO3`,silk:`3`,x:115,y:n1[4],side:`R`},{id:`GPIO2`,silk:`2`,x:115,y:n1[5],side:`R`},{id:`GPIO1`,silk:`1`,x:115,y:n1[6],side:`R`},{id:`GPIO0`,silk:`0`,x:115,y:n1[7],side:`R`}];T_(`hwlab-esp32c3`,t1.w,t1.h,[`ledPower`],e=>`
  <!-- גוף הלוח השחור -->
  <rect x="6" y="14" width="114" height="158" rx="7" fill="#151922" stroke="#475569" stroke-width="1.5"/>
  <!-- שקע USB-C למעלה -->
  <rect x="41" y="2" width="44" height="22" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>
  <rect x="46" y="6" width="34" height="12" rx="2" fill="#94a3b8"/>
  <text x="63" y="14.5" fill="#1e293b" font-size="6.5" text-anchor="middle" font-weight="700">USB-C</text>
  <!-- כפתורי RST ו-BOOT -->
  <rect x="34" y="32" width="12" height="9" rx="2" fill="#334155" stroke="#94a3b8" stroke-width="1"/>
  <circle cx="40" cy="36.5" r="2.2" fill="#e2e8f0"/>
  ${e1(40,49,`RST`,`#94a3b8`,5.5)}
  <rect x="76" y="32" width="12" height="9" rx="2" fill="#334155" stroke="#94a3b8" stroke-width="1"/>
  <circle cx="82" cy="36.5" r="2.2" fill="#e2e8f0"/>
  ${e1(82,49,`BOOT`,`#94a3b8`,5.5)}
  <!-- לד כוח אדום ולד מצב כחול -->
  <circle cx="56" cy="36.5" r="2.8" fill="${e.ledPower?`#ff5252`:`#4c1d1d`}" ${e.ledPower?`stroke="#ffb3b3" stroke-width="1"`:``}/>
  <circle cx="66" cy="36.5" r="2.8" fill="${e.ledPower?`#38bdf8`:`#1e3a5f`}"/>
  <!-- שבב ESP32-C3 -->
  <rect x="41" y="66" width="44" height="44" rx="4" fill="#232936" stroke="#64748b" stroke-width="1.2"/>
  ${e1(63,85,`ESP32`,`#e2e8f0`,8.5)}
  ${e1(63,96,`C3`,`#38bdf8`,9.5)}
  ${e1(63,122,`SuperMini`,`#94a3b8`,7.5)}
  <!-- אנטנת Wi-Fi קרמית אדומה למטה -->
  <rect x="43" y="138" width="40" height="22" rx="3" fill="#c93b2b" stroke="#7f1d1d" stroke-width="1.2"/>
  <rect x="43" y="138" width="6" height="22" rx="1" fill="#d9b44a"/>
  <rect x="77" y="138" width="6" height="22" rx="1" fill="#d9b44a"/>
  ${e1(63,152,`2.4G`,`#fee2e2`,7)}
  <!-- 16 פינים וכיתוב משי -->
  ${r1.map(e=>{let t=e.side===`L`?21:105,n=e.side===`L`?`start`:`end`,r=e.id===`5V`?`#fca5a5`:e.id===`3V3`?`#fcd34d`:e.id===`GND`?`#cbd5e1`:`#e2e8f0`;return E_(e.x,e.y)+`<text x="${t}" y="${e.y+2.5}" fill="${r}" font-size="6.8" text-anchor="${n}" font-weight="700">${e.silk}</text>`}).join(``)}
`);var i1={w:140,h:100},a1=[{id:`TX`,x:22,y:92},{id:`RX`,x:46,y:92},{id:`OUT`,x:70,y:92},{id:`GND`,x:94,y:92},{id:`VCC`,x:118,y:92}],o1={TX:`TX`,RX:`RX`,OUT:`OUT`,GND:`GND`,VCC:`5V`};T_(`hwlab-ld2410c`,i1.w,i1.h,[`active`],e=>`
  <rect x="2" y="2" width="136" height="82" rx="8" fill="#10322d" stroke="#2f7a6c" stroke-width="1.5"/>
  <rect x="12" y="10" width="46" height="36" rx="3" fill="#1b5249" stroke="#3a9a88"/>
  <rect x="82" y="10" width="46" height="36" rx="3" fill="#1b5249" stroke="#3a9a88"/>
  <rect x="58" y="52" width="24" height="16" rx="2" fill="#222"/>
  ${e1(70,33,`LD2410C`,`#bfeee3`,9)}
  <circle cx="126" cy="60" r="4.5" fill="${e.active?`#5ef08a`:`#27473f`}" ${e.active?`stroke="#c9ffd9" stroke-width="1.5"`:``}/>
  ${a1.map(e=>E_(e.x,e.y)+e1(e.x,76,o1[e.id])).join(``)}
`);var s1={w:100,h:150},c1=[{id:`GND`,x:20,y:114},{id:`IO2`,x:40,y:114},{id:`IO0`,x:60,y:114},{id:`RX`,x:80,y:114},{id:`TX`,x:20,y:138},{id:`EN`,x:40,y:138},{id:`RST`,x:60,y:138},{id:`VCC`,x:80,y:138}];T_(`hwlab-esp01s`,s1.w,s1.h,[`power`,`activity`,`hot`],e=>`
  <rect x="2" y="2" width="96" height="146" rx="6" fill="#17408f" stroke="${e.hot?`#ff5c5c`:`#6d98e8`}" stroke-width="1.5"/>
  <path d="M16 14h68v6H24v6h60v6H24v6h60" fill="none" stroke="#d9b44a" stroke-width="2.5"/>
  <rect x="22" y="52" width="56" height="42" rx="3" fill="#b9bfc7" stroke="#6b7078"/>
  ${e1(50,76,`ESP8266`,`#333`,9)}
  <circle cx="16" cy="102" r="3.5" fill="${e.power?`#ff5252`:`#5a2a2a`}"/>
  <circle cx="30" cy="102" r="3.5" fill="${e.activity?`#59b8ff`:`#1d3a5c`}" ${e.activity?`stroke="#d8efff"`:``}/>
  ${c1.map(e=>E_(e.x,e.y)+e1(e.x,e.y-8,e.id,`#e5eeff`,7)).join(``)}
`);var l1={w:110,h:72},u1=[{id:`VIN`,x:20,y:64},{id:`GND`,x:55,y:64},{id:`VOUT`,x:90,y:64}];T_(`hwlab-ams1117`,l1.w,l1.h,[`hot`],e=>`
  <rect x="2" y="2" width="106" height="54" rx="5" fill="#1c6b3a" stroke="${e.hot?`#ff5c5c`:`#3fae6c`}" stroke-width="${e.hot?3:1.5}"/>
  <rect x="32" y="8" width="46" height="24" rx="2" fill="${e.hot?`#8a2a1e`:`#222`}"/>
  <rect x="40" y="32" width="30" height="8" fill="#9aa0a8"/>
  <circle cx="14" cy="26" r="8" fill="#9aa0a8" stroke="#555"/>
  <circle cx="96" cy="26" r="8" fill="#9aa0a8" stroke="#555"/>
  ${e1(55,22,`AMS1117`,`#fff`,9)}
  ${e1(55,45,`3.3V`,`#c9ffd9`,8)}
  ${u1.map(e=>E_(e.x,e.y)).join(``)}
  ${e1(20,56,`VIN`,`#fff`,7)}${e1(55,56,`GND`,`#fff`,7)}${e1(90,56,`VOUT`,`#fff`,7)}
`);function d1(e,t,n,r){let i=0;for(let t of e)i=i*31+t.charCodeAt(0)>>>0;let a=i%3,o=[n,r];return o.splice(a,0,t),{prompt:e,options:o,answer:a}}var f1=(e,t,n,r)=>({value:e,quiz:d1(t,e,n,r)}),G=(e,t,n,r,i,a)=>({id:e,label:t,role:n,x:r,y:i,desc:a}),K=`פין דיגיטלי (GPIO) של ה-ESP32-C3 SuperMini. עובד ב-3.3V בלבד: לעולם לא מחברים אליו 5V.`,p1=e=>r1.find(t=>t.id===e),m1=(e,t,n,r)=>{let i=p1(e);return G(e,t,n,i.x,i.y,r)},h1=[m1(`5V`,`5V`,`power5`,`5V: מתח 5V שמגיע משקע ה-USB-C. מזינים מכאן רכיבים שצריכים 5V, כמו הרדאר.`),m1(`GND`,`GND (G)`,`gnd`,`GND, "אדמה": הנקודה שאליה החשמל חוזר.`),m1(`3V3`,`3V3`,`power3`,`3V3: יציאת 3.3V מהמייצב שעל הלוח. מזינים ממנה רכיבים של 3.3V, כמו מסך ה-OLED.`),m1(`GPIO4`,`GPIO4`,`digital`,K+` מתאים גם לקריאה אנלוגית (ADC).`),m1(`GPIO3`,`GPIO3`,`digital`,K+` מתאים גם לקריאה אנלוגית (ADC).`),m1(`GPIO2`,`GPIO2`,`digital`,K+` פין אתחול (Strapping) — עדיף לא למשוך אותו ל-GND בזמן הדלקה.`),m1(`GPIO1`,`GPIO1`,`digital`,K+` מתאים גם לקריאה אנלוגית (ADC).`),m1(`GPIO0`,`GPIO0`,`digital`,K+` מתאים גם לקריאה אנלוגית (ADC).`),m1(`GPIO5`,`GPIO5`,`digital`,K),m1(`GPIO6`,`GPIO6`,`digital`,K),m1(`GPIO7`,`GPIO7`,`digital`,K),m1(`GPIO8`,`GPIO8`,`signal`,`GPIO8 (SDA): חוט הנתונים של I2C. מחובר גם ללד הכחול הקטן שעל הלוח. עובד ב-3.3V.`),m1(`GPIO9`,`GPIO9`,`signal`,`GPIO9 (SCL): חוט השעון של I2C. מחובר גם לכפתור ה-BOOT שעל הלוח. עובד ב-3.3V.`),m1(`GPIO10`,`GPIO10`,`digital`,K),m1(`GPIO20`,`GPIO20`,`signal`,`GPIO20 (RX): כאן ה-ESP32-C3 מקבל נתונים ב-UART. מחברים אליו את ה-TX של החיישן. עובד ב-3.3V.`),m1(`GPIO21`,`GPIO21`,`signal`,`GPIO21 (TX): כאן ה-ESP32-C3 שולח נתונים ב-UART. מחברים אותו ל-RX של החיישן. עובד ב-3.3V.`)];vc([{kind:`esp32`,tag:`hwlab-esp32c3`,w:t1.w,h:t1.h,name:`ESP32-C3 SuperMini`,nameEn:`ESP32-C3 SuperMini`,explain:`בקר זעיר וחזק (בגודל של אגודל) עם Wi-Fi ו-Bluetooth. הוא מקבל 5V משקע ה-USB-C, אבל כל 13 פיני ה-GPIO שלו עובדים ב-3.3V בלבד — ולכן לעולם לא מחברים אליהם 5V.`,reminder:`ESP32-C3 SuperMini: בקר זעיר עם Wi-Fi. הפינים 3.3V בלבד.`,pins:h1,card:{voltage:f1(`5V דרך USB-C. הפינים עצמם 3.3V`,`באיזה מתח עובדים הפינים של ה-ESP32-C3 SuperMini?`,`5V כמו ב-Uno`,`12V`),comms:f1(`Wi-Fi, UART ו-I2C`,`באילו "שפות" ה-ESP32-C3 SuperMini מדבר עם רכיבים?`,`רק דיגיטלי, בלי שפות`,`רק בכבלי רשת`),caution:f1(`הפינים 3.3V, לא לחבר אליהם 5V`,`על מה חייבים לשים לב?`,`אפשר לחבר 5V לכל פין`,`הוא סובל גם 12V`)}},{kind:`ld2410c`,tag:`hwlab-ld2410c`,w:i1.w,h:i1.h,name:`חיישן רדאר LD2410C`,nameEn:`LD2410C radar`,explain:`חיישן רדאר שמרגיש גם מי שיושב בשקט, לא רק מי שזז כמו ב-PIR. הוא מדבר ב-UART בקצב 256000 (או בפין OUT הפשוט). מוזן ב-5V (צורך מעל 200mA), אבל האותות שלו הם 3.3V — ולכן הוא מתאים ישירות ל-ESP32.`,reminder:`LD2410C: רדאר, מרגיש גם מי שיושב בשקט. הזנה 5V, אותות 3.3V.`,pins:[G(`TX`,`TX`,`signal`,a1[0].x,a1[0].y,`TX: הרדאר שולח מכאן נתונים. מחברים ל-RX של הבקר.`),G(`RX`,`RX`,`signal`,a1[1].x,a1[1].y,`RX: הרדאר מקבל כאן פקודות. מחברים ל-TX של הבקר.`),G(`OUT`,`OUT`,`signal`,a1[2].x,a1[2].y,`OUT: אות פשוט, גבוה כשיש מישהו בחדר ונמוך כשאין. 3.3V.`),G(`GND`,`GND`,`gnd`,a1[3].x,a1[3].y,`GND, "אדמה": הנקודה שאליה החשמל חוזר.`),G(`VCC`,`5V`,`power5`,a1[4].x,a1[4].y,`5V: הזנה. הרדאר צורך יותר מ-200mA ולכן צריך 5V, לא 3.3V.`)],card:{voltage:f1(`5V, מעל 200mA`,`באיזה מתח מזינים את הרדאר?`,`3.3V מספיק`,`12V`),comms:f1(`UART בקצב 256000, או פין OUT`,`באיזו "שפה" הרדאר מדבר?`,`I2C`,`UART בקצב 9600`),caution:f1(`מזינים ב-5V, והאותות שלו 3.3V (מתאים ל-ESP32)`,`על מה חייבים לשים לב?`,`האותות שלו 12V`,`הוא מרגיש רק מי שזז`)}},{kind:`oled`,tag:`wokwi-ssd1306`,w:150,h:116,name:`מסך OLED`,nameEn:`OLED SSD1306`,explain:`מסך קטן שכל נקודה בו מאירה בעצמה. הוא עובד ב-3.3V (פין 3V3) או 5V (פין VIN) — חשוב לבדוק את סדר הפינים ואסור לחבר 5V לפין 3V3! הוא מדבר I2C: שני חוטים (SDA ו-SCL) עם כתובת 0x3C.`,reminder:`OLED: מסך קטן, I2C עם שני חוטים. עובד ב-3.3V.`,pins:[G(`SDA`,`SDA`,`signal`,36.5,12.5,`SDA: חוט הנתונים של I2C. מחברים ל-SDA של הבקר.`),G(`SCL`,`SCL`,`signal`,45.5,12.5,`SCL: חוט השעון של I2C. מחברים ל-SCL של הבקר.`),G(`3V3`,`3V3`,`power3`,83.5,12.5,`3V3: הזנה של 3.3V בלבד. 5V בפין הזה שורף את המסך.`),G(`VIN`,`VIN`,`power5`,93.5,12.5,`VIN: כניסת 5V. המסך מוריד אותה בעצמו ל-3.3V.`),G(`GND`,`GND`,`gnd`,103.5,12,`GND, "אדמה": הנקודה שאליה החשמל חוזר.`)],card:{voltage:f1(`3.3V (בפין 3V3) או 5V (בפין VIN)`,`באיזה מתח המסך עובד?`,`רק 12V`,`רק 1.5V`),comms:f1(`I2C: SDA ו-SCL, כתובת 0x3C`,`באיזו "שפה" המסך מדבר?`,`UART בקצב 256000`,`חוט נתונים אחד כמו ב-WS2812B`),caution:f1(`לבדוק סדר פינים, ו-5V לא נכנס לפין 3V3`,`על מה חייבים לשים לב?`,`כל הפינים זהים`,`הוא צריך 12V`)}},{kind:`esp01s`,tag:`hwlab-esp01s`,w:s1.w,h:s1.h,name:`ESP-01s`,nameEn:`ESP-01s`,explain:`בקר זעיר עם Wi-Fi (ו-UART). הוא עובד ב-3.3V בלבד, אבל צורך הרבה זרם בשידור Wi-Fi ולכן פין ה-3.3V של ה-Uno חלש מדי בשבילו — צריך מייצב מתח! יש לו רק שני פינים חופשיים לחיישן (IO0 ו-IO2).`,reminder:`ESP-01s: בקר Wi-Fi זעיר. 3.3V בלבד.`,pins:[G(`GND`,`GND`,`gnd`,c1[0].x,c1[0].y,`GND, "אדמה": הנקודה שאליה החשמל חוזר.`),G(`IO2`,`IO2`,`digital`,c1[1].x,c1[1].y,`IO2 (GPIO2): פין חופשי, עובד ב-3.3V. כאן מחברים את החיישן.`),G(`IO0`,`IO0`,`digital`,c1[2].x,c1[2].y,`IO0 (GPIO0): פין חופשי. משאירים אותו פנוי.`),G(`RX`,`RX`,`signal`,c1[3].x,c1[3].y,`RX: קבלת נתונים ב-UART. משאירים פנוי.`),G(`TX`,`TX`,`signal`,c1[4].x,c1[4].y,`TX: שליחת נתונים ב-UART. משאירים פנוי.`),G(`EN`,`EN`,`other`,c1[5].x,c1[5].y,`EN (CH_PD): מדליק את הבקר. במודול הזה הוא כבר מחובר פנימית.`),G(`RST`,`RST`,`other`,c1[6].x,c1[6].y,`RST: מאתחל את הבקר. משאירים פנוי.`),G(`VCC`,`VCC (3.3V)`,`power3`,c1[7].x,c1[7].y,`VCC: הזנה של 3.3V בלבד. 5V כאן שורף את הבקר.`)],card:{voltage:f1(`3.3V בלבד`,`באיזה מתח ESP-01s עובד?`,`5V כמו ה-Uno`,`12V`),comms:f1(`Wi-Fi ו-UART`,`באילו "שפות" הוא מדבר?`,`רק I2C`,`חוט נתונים אחד כמו ב-WS2812B`),caution:f1(`פין ה-3.3V של ה-Uno חלש מדי, צריך מייצב`,`על מה חייבים לשים לב?`,`אפשר לחבר אותו ישר ל-5V`,`הוא לא צורך כמעט חשמל`)}},{kind:`ams1117`,tag:`hwlab-ams1117`,w:l1.w,h:l1.h,name:`מייצב מתח AMS1117`,nameEn:`AMS1117 3.3V`,explain:`מייצב מתח: מקבל כ-5V ומוריד אותם ל-3.3V יציבים לרכיבים שרגישים ל-5V. את ההפרש הוא "שורף" כחום, ולכן מ-12V הוא מתחמם מאוד.`,reminder:`AMS1117: מייצב מתח, מ-5V ל-3.3V. מ-12V הוא מתחמם.`,pins:[G(`VIN`,`VIN`,`power5`,u1[0].x,u1[0].y,`VIN: כניסה, כ-5V. לא 12V.`),G(`GND`,`GND`,`gnd`,u1[1].x,u1[1].y,`GND, "אדמה": הנקודה שאליה החשמל חוזר.`),G(`VOUT`,`VOUT (3.3V)`,`power3`,u1[2].x,u1[2].y,`VOUT: יציאה, 3.3V יציבים. מחברים אותה לרכיבים של 3.3V.`)],card:{voltage:f1(`כ-5V בכניסה, 3.3V ביציאה`,`מה המייצב עושה למתח?`,`מעלה מ-3.3V ל-5V`,`מוריד מ-230V ל-5V`),comms:f1(`אין, הוא רק ממיר מתח`,`באיזו "שפה" המייצב מדבר?`,`UART`,`I2C`),caution:f1(`מ-12V הוא מתחמם מאוד`,`על מה חייבים לשים לב?`,`הוא עובד היטב מכל מתח`,`הוא מתחמם רק כשהוא כבוי`)}}]),I.dht22?.pins.length||vc([{kind:`dht22`,tag:`wokwi-dht22`,w:57.1,h:116.7,name:`חיישן טמפרטורה ולחות`,nameEn:`DHT11`,explain:`מודד טמפרטורה ולחות באוויר ושולח את שניהם בחוט נתונים אחד. מודד רק בין 0 ל-50 מעלות. עובד ב-3.3 עד 5V.`,reminder:`DHT11: טמפרטורה ולחות, חוט נתונים אחד. קורא לאט.`,pins:[G(`VCC`,`VCC`,`power5`,15,114.9,`VCC: הזנה, 3.3V עד 5V.`),G(`DATA`,`DATA`,`signal`,24.5,114.9,`DATA: חוט הנתונים. שולח טמפרטורה ולחות לבקר.`),G(`GND`,`GND`,`gnd`,43.8,114.9,`GND, "אדמה": הנקודה שאליה החשמל חוזר.`)],card:{voltage:f1(`3.3–5V`,`באיזה מתח DHT11 עובד?`,`רק 12V`,`רק 1.5V`),comms:f1(`חוט נתונים אחד`,`איך הוא שולח נתונים?`,`ב-I2C עם שני חוטים`,`ב-Wi-Fi`),caution:f1(`קריאה איטית, ומודד רק 0 עד 50 מעלות`,`על מה חייבים לשים לב?`,`הוא מודד גם 40 מעלות מתחת לאפס`,`הוא קורא אלף פעם בשנייה`)}}]),I.pir||vc([{kind:`pir`,tag:`wokwi-pir-motion-sensor`,w:90.7,h:92.4,name:`חיישן תנועה PIR`,nameEn:`HC-SR501`,explain:`חיישן תנועה (PIR). מרגיש שינוי בחום של גוף שזז, ונותן אות: יש תנועה או אין. עובד ב-5V.`,pins:[]}]);var g1=`חשוב לדעת: הסימולציה של ESP מצומצמת. אין בדפדפן אמולטור של ESP, ולכן המשחק לא מריץ את הקוד שלמטה. הוא מריץ "מודל" שמתאר מה הקוד עושה, ובודק בקפדנות את החיבורים שלכם: חשמל, GND, פינים וכיווני UART. הנתונים של הרדאר והמסך מחושבים באמת, אבל זה לא ESP אמיתי.`,_1={id:`esp`,kind:`esp32`,need:!0,whyNeed:`חסר המוח של הבית: ESP32-C3 SuperMini, בקר זעיר וחזק עם Wi-Fi.`},v1={id:`radar`,kind:`ld2410c`,need:!0,whyNeed:`חסר חיישן שמרגיש אנשים בחדר: הרדאר LD2410C.`},y1={id:`led`,kind:`led`,need:!0,whyNeed:`חסר לד, האור של הבית.`},b1={id:`r220`,kind:`resistor-220`,need:!0,whyNeed:`חסר נגד שמגביל את הזרם בלד. בלעדיו הלד נשרף.`},x1={id:`r10k`,kind:`resistor-10000`,need:!1,whyNot:`נגד של 10kΩ מגביל חזק מדי. הלד כמעט לא יידלק. מחפשים נגד קטן יותר.`},S1={id:`pir`,kind:`pir`,need:!1,whyNot:`חיישן PIR מרגיש רק שינוי בחום של מי שזז. מי שיושב בשקט על הספה "נעלם" לו, והאור יכבה באמצע הסרט. בבית שמרגיש אותך צריך רדאר.`},C1=[{id:`s7m1`,title:`האור שמרגיש`,short:`רדאר, ESP32-C3 ולד`,scene:[`בבית החכם של משפחת כהן האור נשאר דולק כל הלילה, או שהוא נכבה כשמישהו יושב בשקט על הספה.`,`אתם מתקינים חיישן חדש: רדאר שמרגיש אנשים בחדר, גם אם הם לא זזים, ואור שנדלק רק כשיש מישהו.`],requirements:[`אור שנדלק כשיש מישהו בחדר`,`האור נשאר דולק גם כשהוא יושב בשקט`,`בלי לשרוף שום דבר: הרדאר צריך 5V, ופיני ה-ESP32-C3 רק 3.3V`],note:`פתק מהמהנדס: "הרדאר מוזן ב-5V מפין 5V של ה-ESP32-C3 SuperMini. התוכנה בודקת את פין GPIO4, שם מחובר OUT של הרדאר, ושולחת חשמל לפין GPIO3, שם הלד (דרך נגד)."`,drawer:[_1,v1,y1,b1,x1,S1,{id:`servo`,kind:`servo`,need:!1,whyNot:`סרבו הוא מנוע, והוא לא נותן אור.`}],program:{hex:``,spec:{},what:`התוכנה בודקת את פין GPIO4. כשהרדאר מרגיש מישהו (גם אם הוא יושב בשקט) הפין הזה גבוה, והתוכנה מדליקה את פין GPIO3. כשהחדר ריק הרדאר מחזיק את האות עוד קצת, ואז הלד כבה.`,extra:g1,source:`// ESP32-C3 SuperMini: הרדאר LD2410C נותן אות בפין OUT, והלד נדלק כשיש מישהו בחדר.\r
const int RADAR_OUT = 4;  // GPIO4 ← OUT של הרדאר\r
const int LED_PIN   = 3;  // GPIO3 → לד (דרך נגד)\r
\r
void setup() {\r
  pinMode(RADAR_OUT, INPUT);\r
  pinMode(LED_PIN, OUTPUT);\r
  Serial.begin(115200);\r
}\r
\r
void loop() {\r
  bool someone = digitalRead(RADAR_OUT) == HIGH;  // גבוה גם למי שיושב בשקט\r
  digitalWrite(LED_PIN, someone ? HIGH : LOW);\r
  Serial.println(someone ? "RADAR OUT = HIGH" : "RADAR OUT = LOW");\r
  delay(1000);\r
}\r
`},goals:[{id:`moving`,text:`זזים בחדר: הלד נדלק`,done:e=>!!e.esp?.ledOnMoving},{id:`still`,text:`יושבים בשקט: הלד נשאר דלוק (PIR היה מפסיד כאן)`,done:e=>!!e.esp?.ledOnStill},{id:`empty`,text:`החדר ריק: הלד כבה`,done:e=>!!e.esp?.ledOffEmpty}],finale:`האור בבית של משפחת כהן נדלק כשיש מי שיושב בחדר, גם אם הוא לא זז. אף אחד כבר לא צריך להניף ידיים כדי להאיר.`,hasButton:!1,esp:{mode:`radar-out-led`,scene:`room`}},{id:`s7m2`,title:`הרדאר מדבר`,short:`UART בקצב 256000`,scene:[`האות הפשוט של הרדאר אומר רק "יש מישהו" או "אין". הבית שלכם רוצה לדעת יותר: מי נמצא, ובאיזה מרחק.`,`כמו שלמדנו עם נגן השירים בסיפור 6, הרדאר יודע לדבר ב-UART — שיטת תקשורת בשני חוטים: כל צד שולח ב-TX ומקשיב ב-RX. אתם מחברים אותו ל-ESP32 כך שהוא מקשיב, והאור נדלק רק כשהאדם קרוב: עד שני מטרים.`],requirements:[`הרדאר שולח נתונים ב-UART בקצב 256000`,`הלד נדלק רק כשהאדם קרוב (עד 2 מטר)`],note:`פתק מהמהנדס: "הרדאר שולח מרחק בכל מסגרת. התוכנה מקשיבה בפין GPIO20 (RX), ושולחת חשמל לפין GPIO3 (לד דרך נגד). ב-UART חוט TX של צד אחד הולך ל-RX של הצד השני." הרדאר מוזן מפין 5V.`,drawer:[_1,v1,y1,b1,S1,{id:`oled`,kind:`oled`,need:!1,whyNot:`מסך יעזור במשימה הבאה. הפעם הלד מראה אם מישהו קרוב.`},{id:`dht`,kind:`dht22`,need:!1,whyNot:`חיישן טמפרטורה מודד את האוויר, ולא את מי שנמצא בחדר.`}],program:{hex:``,spec:{},what:`התוכנה מקשיבה לרדאר בפין GPIO20 (RX) בקצב 256000. כל מסגרת אומרת אם יש מישהו, אם הוא זז או יושב, ובאיזה מרחק. אם מישהו נמצא במרחק של עד 2 מטר, התוכנה מדליקה את הלד בפין GPIO3.`,extra:`שאלה: למה 256000 ולא 9600? הרדאר שולח הרבה נתונים, ולכן הוא מדבר מהר. ב-UART שני הצדדים חייבים לדבר באותו קצב, אחרת מקבלים "ג׳יבריש". `+g1,source:`// ESP32-C3 SuperMini: קוראים מהרדאר LD2410C ב-UART (256000) ומדליקים לד כשמישהו קרוב.\r
const int LED_PIN = 3;\r
const int NEAR_CM = 200;\r
\r
uint8_t buf[23];\r
int n = 0;\r
\r
void setup() {\r
  Serial.begin(115200);\r
  Serial1.begin(256000, SERIAL_8N1, 20, 21);  // RX = GPIO20, TX = GPIO21\r
  pinMode(LED_PIN, OUTPUT);\r
}\r
\r
void loop() {\r
  while (Serial1.available()) {\r
    uint8_t b = Serial1.read();\r
    // מסגרת: F4 F3 F2 F1 | אורך | 02 AA | מצב | מרחק... | 55 00 | F8 F7 F6 F5\r
    if (n < 4 && b != (uint8_t[]){0xF4, 0xF3, 0xF2, 0xF1}[n]) { n = 0; continue; }\r
    buf[n++] = b;\r
    if (n == 23) {\r
      n = 0;\r
      int state = buf[8];                 // 0 אין, 1 זז, 2 יושב בשקט\r
      int dist  = buf[15] | (buf[16] << 8);  // מרחק בס"מ\r
      Serial.printf("STATE=%d DIST=%dCM\\n", state, dist);\r
      digitalWrite(LED_PIN, (state != 0 && dist <= NEAR_CM) ? HIGH : LOW);\r
    }\r
  }\r
}\r
`},goals:[{id:`data`,text:`נתונים מהרדאר מגיעים ל-ESP32 (רואים במסך הטרמינל)`,done:e=>!!e.esp?.uartData},{id:`near`,text:`אדם קרוב (עד 2 מטר): הלד נדלק`,done:e=>!!e.esp?.ledNear},{id:`far`,text:`אדם רחוק (מעל 2.5 מטר): הלד כבוי`,done:e=>!!e.esp?.ledFar}],finale:`הבית יודע עכשיו לא רק שיש מישהו, אלא גם כמה הוא רחוק. שני חוטי UART ושפה מהירה אחת עשו את זה.`,hasButton:!1,esp:{mode:`radar-uart-led`,scene:`room`}},{id:`s7m3`,title:`המסך של הבית`,short:`מסך OLED ב-I2C`,scene:[`משפחת כהן רוצה לראות מה הבית מרגיש. מתקינים במסדרון מסך קטן שמראה אם החדר ריק, אם מישהו זז, או אם מישהו יושב בשקט, ובאיזה מרחק.`,`המסך מדבר I2C: שני חוטים בלבד, SDA ו-SCL. את החשמל שלו לוקחים מ-3.3V.`],requirements:[`הרדאר מדבר עם ה-ESP32 ב-UART`,`המסך מדבר עם ה-ESP32 ב-I2C (שני חוטים)`,`המסך מציג: ריק, זז או יושב בשקט, ומרחק`],note:`פתק מהמהנדס: "הרדאר: TX ל-GPIO20 (RX), הזנה מפין 5V. המסך: SDA לפין GPIO8, SCL לפין GPIO9, הזנה מפין 3V3. כתובת המסך 0x3C."`,drawer:[_1,v1,{id:`oled`,kind:`oled`,need:!0,whyNeed:`חסר המסך הקטן, OLED.`},S1,{id:`lcd`,kind:`lcd1602`,need:!1,whyNot:`מסך LCD גדול עובד ב-5V והאותות שלו 5V: ה-ESP32 לא אוהב את זה. ה-OLED עובד ב-3.3V ומתאים ל-ESP32.`},{id:`led`,kind:`led`,need:!1,whyNot:`הלד כבר עשה את העבודה במשימות הקודמות. הפעם המסך מראה את המצב, בלי נגד ובלי לד.`}],program:{hex:``,spec:{},what:`התוכנה מקשיבה לרדאר ב-UART, ומציירת על המסך דרך I2C (כתובת 0x3C): המילה EMPTY, MOVING או STILL, והמרחק בסנטימטרים. המסך מציג רק אנגלית ומספרים, כמו מסך OLED אמיתי בלי ספריית גופנים בעברית.`,extra:`I2C הוא אוטובוס: כמה רכיבים יכולים לשתף את אותם שני חוטים, כי לכל אחד כתובת משלו. `+g1,source:`// ESP32-C3 SuperMini: הרדאר מדבר ב-UART, והמסך OLED מדבר ב-I2C ומציג מה קורה בחדר.\r
#include <Wire.h>\r
#include <Adafruit_SSD1306.h>\r
\r
Adafruit_SSD1306 oled(128, 64, &Wire, -1);\r
uint8_t buf[23];\r
int n = 0, state = 0, dist = 0;\r
\r
void setup() {\r
  Serial1.begin(256000, SERIAL_8N1, 20, 21);   // רדאר: RX = GPIO20, TX = GPIO21\r
  Wire.begin(8, 9);                            // I2C: SDA = GPIO8, SCL = GPIO9\r
  oled.begin(SSD1306_SWITCHCAPVCC, 0x3C);      // כתובת המסך\r
  oled.setTextColor(WHITE);\r
}\r
\r
void loop() {\r
  while (Serial1.available()) {\r
    uint8_t b = Serial1.read();\r
    if (n < 4 && b != (uint8_t[]){0xF4, 0xF3, 0xF2, 0xF1}[n]) { n = 0; continue; }\r
    buf[n++] = b;\r
    if (n == 23) { n = 0; state = buf[8]; dist = buf[15] | (buf[16] << 8); }\r
  }\r
  oled.clearDisplay();\r
  oled.setCursor(4, 2);  oled.setTextSize(1); oled.print("HOME SENSOR");\r
  oled.setCursor(4, 16); oled.setTextSize(3);\r
  oled.print(state == 0 ? "EMPTY" : state == 2 ? "STILL" : "MOVING");\r
  oled.setCursor(4, 42); oled.setTextSize(1);\r
  if (state) oled.printf("DIST %d CM", dist); else oled.print("DIST --");\r
  oled.display();\r
  delay(250);\r
}\r
`},goals:[{id:`on`,text:`המסך נדלק ומציג מידע`,done:e=>!!e.esp?.oledOn},{id:`moving`,text:`זזים בחדר: המסך כותב MOVING`,done:e=>!!e.esp?.oledMoving},{id:`still`,text:`יושבים בשקט: המסך כותב STILL`,done:e=>!!e.esp?.oledStill},{id:`empty`,text:`החדר ריק: המסך כותב EMPTY`,done:e=>!!e.esp?.oledEmpty}],finale:`המסדרון של משפחת כהן מראה עכשיו מה הבית מרגיש: ריק, תנועה או מישהו שיושב בשקט. UART ו-I2C עובדים יחד ב-ESP32 אחד.`,hasButton:!1,esp:{mode:`radar-home`,scene:`room`}}],w1={id:`uno`,kind:`uno`,need:!0,whyNeed:`חסר מקור החשמל של התחנה: ה-Uno, שמקבל חשמל מהסוללה של התחנה.`},T1={id:`ams`,kind:`ams1117`,need:!0,whyNeed:`חסר מייצב מתח AMS1117, שמוריד 5V ל-3.3V יציבים.`},E1={id:`esp01`,kind:`esp01s`,need:!0,whyNeed:`חסר בקר ה-Wi-Fi הזעיר, ESP-01s.`},e0={id:`esp32`,kind:`esp32`,need:!1,whyNot:`ESP32-C3 SuperMini כבר כולל מייצב פנימי ושקע USB-C, אבל במשימה הזו אנחנו לומדים להפעיל בקר Wi-Fi חשוף (ESP-01s) עם מייצב מתח 3.3V חיצוני.`},t0=`פתק מהמהנדס: "ה-Uno כאן רק מקור חשמל (בלי תוכנה). הוא מקבל 12V מהסוללה של התחנה בשקע העגול. פין 5V שלו נותן 5V, פין 3V3 נותן 3.3V חלשים, ופין VIN מעביר את ה-12V החוצה."`,n0=[{id:`s8m1`,title:`חשמל לקוטב`,short:`מייצב מתח ו-Wi-Fi`,scene:[`משלחת מדענים הגיעה לקוטב והתקינה תחנת מזג אוויר. הבקר שלה, ESP-01s, זעיר וחכם, אבל הוא עובד ב-3.3V בלבד.`,`מקור החשמל של התחנה נותן 5V (ואפילו 12V). אתם צריכים להוריד אותו בבטחה ל-3.3V ולהעיר את הבקר, כדי שיתחבר ל-Wi-Fi של תחנת הבסיס.`],requirements:[`מוריד את המתח בבטחה: 5V ל-3.3V`,`ה-ESP-01s מקבל 3.3V יציבים`,`ה-ESP-01s מתחבר ל-Wi-Fi של הבסיס`],note:t0,drawer:[w1,T1,E1,e0,{id:`led`,kind:`led`,need:!1,whyNot:`לד לא נותן Wi-Fi ולא מוריד מתח.`}],program:{hex:``,spec:{},what:`התוכנה מפעילה את ה-Wi-Fi של ה-ESP-01s ומתחברת לרשת POLAR-BASE של תחנת הבסיס. אחרי שהתחברה היא מקבלת כתובת IP.`,extra:`למה מייצב? ה-ESP-01s עובד ב-3.3V בלבד, ובשיא ה-Wi-Fi הוא צורך כמה מאות מיליאמפר. פין ה-3.3V של ה-Uno חלש מדי בשביל זה, ו-5V ישרוף אותו. המייצב AMS1117 לוקח 5V ונותן 3.3V חזקים ויציבים. את ההפרש הוא "שורף" כחום, ולכן מ-12V הוא מתחמם מאוד. `+g1,source:`// ESP-01s: מתחבר ל-Wi-Fi של תחנת הבסיס.\r
#include <ESP8266WiFi.h>\r
\r
void setup() {\r
  Serial.begin(115200);\r
  WiFi.begin("POLAR-BASE", "snowflake");\r
  Serial.println("WIFI: CONNECTING TO POLAR-BASE");\r
  while (WiFi.status() != WL_CONNECTED) delay(250);\r
  Serial.print("WIFI: CONNECTED, IP ");\r
  Serial.println(WiFi.localIP());\r
}\r
\r
void loop() {}\r
`},goals:[{id:`boot`,text:`ה-ESP-01s מתעורר (נורה כחולה מהבהבת)`,done:e=>!!e.esp?.booted},{id:`wifi`,text:`ה-ESP-01s מתחבר ל-Wi-Fi של הבסיס`,done:e=>!!e.esp?.online}],finale:`הבקר הזעיר קיבל 3.3V יציבים והתחבר ל-Wi-Fi של תחנת הבסיס. המייצב עשה את העבודה השקטה, וכלום לא נשרף.`,hasButton:!1,esp:{mode:`polar-boot`,scene:`weather`}},{id:`s8m2`,title:`מד הטמפרטורה`,short:`DHT11 שולח ב-Wi-Fi`,scene:[`הבקר כבר מחובר ל-Wi-Fi. עכשיו הוא צריך חיישן: DHT11, שמודד טמפרטורה ולחות בתוך אוהל המחקר המחומם.`,`בכל שתי שניות התוכנה קוראת את החיישן ושולחת את המספרים בהודעת Wi-Fi לתחנת הבסיס. תנסו להזיז את הטמפרטורה ולראות מה הבסיס מקבל.`],requirements:[`חשמל 3.3V יציב מהמייצב לבקר ולחיישן`,`החיישן קורא טמפרטורה ולחות`,`הבסיס מקבל את המספרים ב-Wi-Fi`],note:t0+` "החיישן מחובר לפין IO2 של ה-ESP-01s. אותו מתח של המייצב מזין גם אותו."`,drawer:[w1,T1,E1,{id:`dht`,kind:`dht22`,need:!0,whyNeed:`חסר חיישן הטמפרטורה והלחות, DHT11.`},e0,{id:`ldr`,kind:`ldr`,need:!1,whyNot:`נגד-אור מרגיש אור, לא טמפרטורה.`}],program:{hex:``,spec:{},what:`כל שתי שניות התוכנה קוראת את הטמפרטורה והלחות מ-DHT11 בפין IO2, ושולחת אותן ב-Wi-Fi לתחנת הבסיס. אם החיישן לא עונה, היא כותבת שגיאה.`,extra:`DHT11 קורא לאט, בערך פעם בשנייה, ומודד רק בין 0 ל-50 מעלות. בקוטב האמיתי, בחוץ, הוא לא היה עובד: לכן הוא באוהל המחומם. `+g1,source:`// ESP-01s: קורא טמפרטורה ולחות מ-DHT11 (פין IO2) ושולח ב-Wi-Fi לתחנת הבסיס.\r
#include <ESP8266WiFi.h>\r
#include <ESP8266HTTPClient.h>\r
#include <DHT.h>\r
\r
DHT dht(2, DHT11);   // GPIO2 = IO2\r
\r
void setup() {\r
  Serial.begin(115200);\r
  dht.begin();\r
  WiFi.begin("POLAR-BASE", "snowflake");\r
  while (WiFi.status() != WL_CONNECTED) delay(250);\r
}\r
\r
void loop() {\r
  float t = dht.readTemperature();\r
  float h = dht.readHumidity();\r
  if (isnan(t) || isnan(h)) {\r
    Serial.println("DHT11 ERROR");        // אין חיישן, או מחוץ לטווח 0 עד 50 מעלות\r
  } else {\r
    WiFiClient client;\r
    HTTPClient http;\r
    http.begin(client, String("http://192.168.4.1/log?t=") + (int)t + "&h=" + (int)h);\r
    http.GET();                            // שולחים לתחנת הבסיס\r
    http.end();\r
    Serial.printf("T=%dC H=%d%% -> SEND\\n", (int)t, (int)h);\r
  }\r
  delay(2000);                             // DHT11 קורא לאט\r
}\r
`},goals:[{id:`read`,text:`הבסיס קיבל קריאה של טמפרטורה ולחות`,done:e=>!!e.esp?.gotReading},{id:`change`,text:`הזיזו את הטמפרטורה (לפחות 5 מעלות): הבסיס קיבל ערך חדש`,done:e=>!!e.esp?.gotChange}],finale:`תחנת מזג האוויר של הקוטב שולחת טמפרטורה ולחות בלי אף חוט. כל מה שהיה צריך: מתח נכון, חיישן ו-Wi-Fi.`,hasButton:!1,esp:{mode:`polar-weather`,scene:`weather`}}],r0=[...Array.from({length:12},(e,t)=>`D${t+2}`),`A0`,`A1`,`A2`,`A3`,`A4`,`A5`];function i0(e,t){return r0.find(n=>e.net(L(`uno`,n))===t)??null}var a0=(e,t)=>e.parts.filter(e=>e.kind===t),q=(e,t,n)=>e.net(L(t.id,n)),o0=(e,t)=>e.wires.some(e=>e.a===t||e.b===t);function s0(e,t){let n=a0(e,`keypad`)[0];if(!n)return null;let r=e=>i0(t,q(t,n,e));return{part:n,wiring:{rows:[`R1`,`R2`,`R3`,`R4`].map(r),cols:[`C1`,`C2`,`C3`,`C4`].map(r)}}}function c0(e,t){return t===e.v5?`uno`:e.ext5.has(t)?`psu`:`none`}function l0(e,t){let n=a0(e,`servo`)[0];return n?{part:n,pwmPin:i0(t,q(t,n,`PWM`)),supply:c0(t,q(t,n,`VCC`)),gndOk:q(t,n,`GND`)===t.gnd}:null}function u0(e,t){let n=a0(e,`ldr-module`)[0];if(!n)return null;let r=q(t,n,`VCC`);return{part:n,aoPin:i0(t,q(t,n,`AO`)),powered:(r===t.v5||r===t.v3)&&q(t,n,`GND`)===t.gnd}}function d0(e,t){let n=a0(e,`ttp223`)[0];if(!n)return null;let r=q(t,n,`VCC`);return{part:n,outPin:i0(t,q(t,n,`OUT`)),powered:(r===t.v5||r===t.v3)&&q(t,n,`GND`)===t.gnd}}function f0(e,t){let n=a0(e,`lcd1602`)[0];return!n||!p0(`lcd1602`,`SDA`)?null:{part:n,powered:q(t,n,`VCC`)===t.v5&&q(t,n,`GND`)===t.gnd,sdaOk:i0(t,q(t,n,`SDA`))===`A4`,sclOk:i0(t,q(t,n,`SCL`))===`A5`}}var p0=(e,t)=>!!I[e]?.pins.some(e=>e.id===t);function m0(e,t){let n=a0(e,`matrix`);if(!n.length)return null;let r=n.find(e=>i0(t,q(t,e,`DIN`))!==null)??null,i=[],a=r;for(;a&&!i.includes(a);){i.push(a);let e=q(t,a,`DOUT`),r=a;a=n.find(n=>n!==r&&q(t,n,`DIN`)===e)??null}let o={},s={};for(let e of n)s[e.id]=c0(t,q(t,e,`VCC`)),o[e.id]=s[e.id]!==`none`&&q(t,e,`GND`)===t.gnd;return{order:i,headPin:r?i0(t,q(t,r,`DIN`)):null,powered:o,supply:s}}function h0(e,t){let n=[],r=[],i=(e,t)=>r.push({partId:e,reason:`reverse-power`,message:`${t} התחמם ועלה ממנו עשן: חיברתם את החשמל וה-GND הפוך.`}),a=a0(e,`psu5`),o=new Set([t.gnd,...a.map(e=>q(t,e,`GND`))]),s=new Set([t.v5,t.v3,...a.map(e=>q(t,e,`V5`))]),c=e=>o.has(q(t,e,`VCC`))&&s.has(q(t,e,`GND`));for(let o of a){let a=q(t,o,`V5`),s=q(t,o,`GND`),l=a===s||a===t.gnd,u=a===t.v5;l&&r.push({partId:o.id,reason:`short`,message:`קצר! הספק החיצוני מחובר ישר ל-GND, בלי שום דבר בדרך.`}),u&&r.push({partId:o.id,reason:`short`,message:`שני ספקים של 5V חוברו זה לזה והם "נלחמים". ה-5V של הספק לא מתחבר ל-5V של ה-Uno. מחברים רק את ה-GND שלהם.`}),n.push({id:`psu-short-${o.id}`,title:`אין קצר בספק החיצוני`,ok:!l&&!u,hint:u?`ה-5V של הספק החיצוני מחובר ל-5V של ה-Uno — שני ספקים נלחמים זה בזה. מחברים ביניהם רק את ה-GND.`:`קצר: ה-5V של הספק החיצוני מחובר ישירות ל-GND.`}),n.push({id:`psu-gnd-${o.id}`,title:`GND של הספק מחובר ל-GND של ה-Uno`,ok:s===t.gnd,hint:`שני ספקים חייבים להסכים איפה "האפס". חברו חוט בין GND של הספק ל-GND של ה-Uno (GND משותף). בלי זה האות מה-Uno לא מובן לרכיבים.`}),n.push({id:`psu-used-${o.id}`,title:`הספק מזין משהו`,ok:e.parts.some(e=>e.id!==o.id&&e.id!==`uno`&&p0(e.kind,`VCC`)&&q(t,e,`VCC`)===a),hint:`ה-5V של הספק לא מחובר לשום רכיב. חברו אותו לפין החשמל (V+ או 5V) של הסרבו או של המטריצות.`});for(let t of a0(e,`matrix`))c(t)&&!r.some(e=>e.partId===t.id&&e.reason===`reverse-power`)&&i(t.id,`המטריצה`)}for(let a of a0(e,`servo`)){let e=c0(t,q(t,a,`VCC`));c(a)&&i(a.id,`הסרבו`),e===`uno`&&r.push({partId:`uno`,reason:`pin-overload`,message:`הסרבו מנסה לשאוב מה-Uno הרבה יותר זרם ממה שהוא יכול לתת, והלוח כבה. מנועים צריכים ספק 5V נפרד.`}),n.push({id:`servo-power-${a.id}`,title:`הסרבו מוזן מספק 5V נפרד`,ok:e===`psu`,hint:e===`uno`?`הסרבו מחובר ל-5V של ה-Uno. מנוע צורך זרם גדול, ולכן מזינים אותו מספק נפרד: חברו את V+ של הסרבו ל-5V של הספק.`:`הסרבו לא מקבל חשמל. חברו את V+ שלו ל-5V של הספק.`}),n.push({id:`servo-gnd-${a.id}`,title:`GND של הסרבו מחובר ל-GND המשותף`,ok:q(t,a,`GND`)===t.gnd,hint:`ה-GND של הסרבו צריך לחזור לספק, וה-GND של הספק צריך להיות מחובר ל-GND של ה-Uno.`})}for(let r of a0(e,`keypad`)){let i=[`R1`,`R2`,`R3`,`R4`,`C1`,`C2`,`C3`,`C4`].filter(t=>!o0(e,L(r.id,t)));n.push({id:`keypad-wired-${r.id}`,title:`כל 8 הפינים של ה-Keypad מחוברים`,ok:i.length===0,hint:`ל-Keypad יש 4 שורות ו-4 עמודות, ו-8 חוטים. חסרים: ${i.join(`, `)}.`});let a=[`R1`,`R2`,`R3`,`R4`,`C1`,`C2`,`C3`,`C4`].some(e=>[t.v5,t.v3,t.gnd].includes(q(t,r,e)));n.push({id:`keypad-signal-${r.id}`,title:`ה-Keypad לא מחובר ל-5V או ל-GND`,ok:!a,hint:`ה-Keypad הוא רק לחצנים, ואין לו מתח. כל פין שלו הולך לפין דיגיטלי של ה-Uno.`})}for(let r of a0(e,`lcd1602`)){if(!p0(`lcd1602`,`SDA`))continue;c(r)&&i(r.id,`המסך`);let a=f0(e,t);n.push({id:`lcd-power-${r.id}`,title:`המסך מקבל 5V ו-GND`,ok:a.powered,hint:`חברו את VCC של המסך ל-5V של ה-Uno, ואת GND ל-GND.`}),n.push({id:`lcd-i2c-${r.id}`,title:`SDA ו-SCL מחוברים לפינים הנכונים`,ok:a.sdaOk&&a.sclOk,hint:`ב-Uno יש שני פינים מיוחדים ל-I2C: SDA הולך ל-A4, ו-SCL הולך ל-A5. לא להחליף ביניהם.`})}for(let r of a0(e,`ldr-module`)){c(r)&&i(r.id,`מודול חיישן האור`);let a=u0(e,t);n.push({id:`ldr-power-${r.id}`,title:`מודול חיישן האור מקבל 5V ו-GND`,ok:a.powered,hint:`חברו את VCC של מודול חיישן האור ל-5V, ואת GND ל-GND של ה-Uno.`})}for(let r of a0(e,`ttp223`)){c(r)&&i(r.id,`חיישן המגע`);let a=d0(e,t);n.push({id:`ttp-power-${r.id}`,title:`חיישן המגע מקבל 5V ו-GND`,ok:a.powered,hint:`חברו את VCC של חיישן המגע ל-5V, ואת GND ל-GND של ה-Uno.`})}return{items:n,smoke:r}}function g0(e,t,n){let r=n.extra??{};if(r.keypad){let n=s0(e,t);if(n){let e=[`R1`,`R2`,`R3`,`R4`,`C1`,`C2`,`C3`,`C4`],t=[...r.keypad.rows,...r.keypad.cols],i=[...n.wiring.rows,...n.wiring.cols];for(let n=0;n<8;n++)if(i[n]!==t[n])return`התוכנה סורקת את ה-Keypad כך: ${e[n]} בפין ${t[n]}. עכשיו ${e[n]} ${i[n]?`מחובר ל-${i[n]}`:`לא מחובר לשום פין`}. תקנו את החוט.`}}if(r.lcd){let n=f0(e,t);if(n){if(!n.powered)return`המסך לא מקבל חשמל. חברו VCC ל-5V ו-GND ל-GND.`;if(!n.sdaOk||!n.sclOk)return`המסך מדבר ב-I2C: SDA הולך ל-A4, ו-SCL הולך ל-A5.`}}if(r.servoPin){let n=l0(e,t);if(n){if(n.supply!==`psu`)return`הסרבו צריך 5V מהספק הנפרד: חברו את V+ של הסרבו ל-5V של הספק.`;if(!n.gndOk)return`הסרבו והבקר חייבים GND משותף: חברו את GND של הספק ל-GND של ה-Uno, ואת GND של הסרבו אליהם.`;if(n.pwmPin!==r.servoPin)return`התוכנה שולחת פולסים בפין ${r.servoPin}. חברו את חוט ה-PWM של הסרבו אליו${n.pwmPin?` (עכשיו הוא ב-${n.pwmPin})`:``}.`}}if(r.ldrPin){let n=u0(e,t);if(n){if(!n.powered)return`חיישן האור לא מקבל חשמל. חברו VCC ל-5V ו-GND ל-GND.`;if(n.aoPin!==r.ldrPin)return`התוכנה קוראת את חיישן האור בפין ${r.ldrPin}. חברו אליו את AO של החיישן${n.aoPin?` (עכשיו הוא ב-${n.aoPin})`:``}.`}}if(r.touchPin){let n=d0(e,t);if(n){if(!n.powered)return`חיישן המגע לא מקבל חשמל. חברו VCC ל-5V ו-GND ל-GND.`;if(n.outPin!==r.touchPin)return`התוכנה בודקת את פין ${r.touchPin}. חברו אליו את OUT של חיישן המגע.`}}if(r.chain){let n=m0(e,t),i=a0(e,`matrix`);if(n&&i.length){if(n.headPin!==r.chain.pin)return`התוכנה שולחת את הצבעים בפין ${r.chain.pin}. חברו אותו ל-DIN של המטריצה הראשונה.`;if(n.order.length<i.length)return`המטריצה השנייה לא מקבלת נתונים. חברו את DOUT של המטריצה הראשונה ל-DIN של השנייה.`;for(let e of n.order)if(!n.powered[e.id])return n.supply[e.id]===`none`?`אחת המטריצות לא מקבלת 5V. חברו את VCC שלה ל-5V.`:`אחת המטריצות לא חוזרת ל-GND המשותף. חברו את GND שלה ל-GND.`}}return null}var _0=!1;function v0(){_0||(_0=!0,ml.push(h0),vl.push((e,t,n)=>g0(e,t,n)))}var y0=new WeakSet;function b0(e,t){let n=wp.pinInfo(t);return{port:e.ports[n.port],bit:n.bit}}var x0=class{sim;widthUs=0;periodUs=0;level=!1;rise=0;lastRise=-1;lastEdge=-1e12;constructor(e,t){this.sim=e;let{port:n,bit:r}=b0(e,t);n.addListener(t=>{let n=(t>>r&1)==1;if(n===this.level)return;this.level=n;let i=e.cpu.cycles;this.lastEdge=i,n?(this.lastRise>=0&&(this.periodUs=(i-this.lastRise)/xp*1e6),this.lastRise=i,this.rise=i):this.widthUs=(i-this.rise)/xp*1e6})}get alive(){return(this.sim.cpu.cycles-this.lastEdge)/16e6<.05&&this.widthUs>0}},S0=[`1`,`2`,`3`,`A`,`4`,`5`,`6`,`B`,`7`,`8`,`9`,`C`,`*`,`0`,`#`,`D`],C0=class{sim;wiring;down=new Set;colHigh=[!0,!0,!0,!0];constructor(e,t){this.sim=e,this.wiring=t;for(let n=0;n<4;n++){let r=t.cols[n];r&&e.setInput(r,!0)}let n=new Set;for(let r of t.rows){if(!r)continue;let{port:t}=b0(e,r);n.has(t)||(n.add(t),t.addListener(()=>this.update()))}}setKeys(e){this.down=new Set;for(let t of e){let e=S0.indexOf(t);e>=0&&this.down.add(e)}this.update()}rowIsLow(e){let t=this.wiring.rows[e];if(!t)return!1;let{port:n,bit:r}=b0(this.sim,t);return n.pinState(r)===sd.Low}update(){for(let e=0;e<4;e++){let t=this.wiring.cols[e];if(!t)continue;let n=!1;for(let t of this.down)t%4===e&&this.rowIsLow(Math.floor(t/4))&&(n=!0);this.colHigh[e]===n&&(this.colHigh[e]=!n,this.sim.setInput(t,!n))}}},w0=class{sim;connected=!0;rows=[` `.repeat(16),` `.repeat(16)];version=0;ddram=new Uint8Array(128).fill(32);addr=0;acked=!1;is4bit=!1;high=null;lastEn=!1;lastNibble=0;lastRs=!1;displayOn=!0;constructor(e){this.sim=e,e.twi.eventHandler=this}start(){this.sim.twi.completeStart()}stop(){this.sim.twi.completeStop()}connectToSlave(e,t){this.acked=this.connected&&e===39&&t,this.sim.twi.completeConnect(this.acked)}writeByte(e){this.acked&&this.pcf(e),this.sim.twi.completeWrite(this.acked)}readByte(){this.sim.twi.completeRead(255)}pcf(e){let t=!!(e&4),n=e>>4,r=!!(e&1);this.lastEn&&!t&&this.latch(this.lastNibble,this.lastRs),t&&(this.lastNibble=n,this.lastRs=r),this.lastEn=t}latch(e,t){if(!this.is4bit&&!t){e===2&&(this.is4bit=!0);return}if(this.high===null){this.high=e;return}let n=this.high<<4|e;this.high=null,t?this.data(n):this.command(n)}command(e){e===1?(this.ddram.fill(32),this.addr=0):e===2?this.addr=0:e&128?this.addr=e&127:(e&248)==8&&(this.displayOn=!!(e&4)),this.refresh()}data(e){this.ddram[this.addr&127]=e,this.addr=this.addr+1&127,this.refresh()}refresh(){let e=e=>{if(!this.displayOn)return` `.repeat(16);let t=``;for(let n=0;n<16;n++)t+=String.fromCharCode(this.ddram[e+n]);return t},t=e(0),n=e(64);(t!==this.rows[0]||n!==this.rows[1])&&(this.rows[0]=t,this.rows[1]=n,this.version++)}},T0=class{sim;pixels;dec;constructor(e,t,n){this.sim=e,this.pixels=n,this.dec=new bp(n);let{port:r,bit:i}=b0(e,t);r.addListener(t=>this.dec.edge((t>>i&1)==1,e.cpu.cycles))}idle(){this.dec.idle(this.sim.cpu.cycles)}get frame(){return this.dec.frame}get frames(){return this.dec.frames}},J=.5,E0=540,ev=.2,tv=4.75,nv=e=>(e.r+e.g+e.b)/255*.02+.001,rv=e=>e.r+e.g+e.b>0;function iv(e,t,n){let r=tl(t),i=new Set,a=n.keypad?s0(t,r):null,o=a?new C0(e,a.wiring):null;if(a)for(let e of[...a.wiring.rows,...a.wiring.cols])e&&i.add(e);let s=n.lcd?f0(t,r):null,c=n.lcd?new w0(e):null;c&&(c.connected=!!s&&s.powered&&s.sdaOk&&s.sclOk);let l=n.servo?l0(t,r):null;n.servo&&function(e){y0.has(e)||(y0.add(e),new af(e.cpu,md))}(e);let u=n.servo?new x0(e,n.servo):null,d=!!l&&l.pwmPin===n.servo&&l.supply===`psu`&&l.gndOk,f=n.ldr?u0(t,r):null,p=!!f&&f.powered&&f.aoPin===n.ldr,m=n.ldr?Number(n.ldr.slice(1)):-1,h=n.touch?d0(t,r):null,g=!!h&&h.powered&&h.outPin===n.touch;n.touch&&i.add(n.touch);let _=n.chain?m0(t,r):null,v=n.chain?new T0(e,n.chain.pin,n.chain.count):null,y=!!_&&_.headPin===n.chain?.pin;for(let t=2;t<=13;t++)i.has(`D${t}`)||e.setInput(`D${t}`,!0);let b=0,x=0,S=!1,C=0,w=``,ee=0,te=!1,T=!1,ne=0,re=0;return{ownedPins:i,beforeRun(t){if(o&&o.setKeys(Object.keys(t).filter(e=>e.startsWith(`key:`)&&t[e]).map(e=>e.slice(4))),T=!!t.ball,te=!!t.touch,n.touch&&e.setInput(n.touch,g&&te),n.ldr&&m>=0){let t=Math.min(1,ev+.8*b*!T),n=p?tv*t:0;e.adc.channelValues[m]=n,ne=Math.round(n/5*1023)}},afterRun({sim:e,ev:r,simDtMs:i,extra:a}){let o={},f={},m=[],T=a;if(n.keypad&&(o.keypad=!0),c){let e=c.connected,t=e?[c.rows[0],c.rows[1]]:[` `.repeat(16),` `.repeat(16)];o.lcd={rows:t,ok:e};let n=new Uint8Array(32);for(let e=0;e<16;e++)n[e]=t[0].charCodeAt(e),n[16+e]=t[1].charCodeAt(e);s&&(f[s.part.id]={characters:n,backlight:e}),e&&(/CODE: .*\d/.test(t[0])&&(T.digitShown=!0),t[1].includes(`WRONG`)&&(T.wrongSeen=!0),t[1].includes(`ENGINE ON`)&&(T.engineOn=!0))}if(u&&n.servo){let e=u.alive,t=d&&e?function(e){let t=e-1500;return Math.abs(t)<25?0:Math.max(-1,Math.min(1,t/400))}(u.widthUs):0;x=(x+t*E0*(i/1e3))%360,o.wheel={angle:x,speed:t,widthUs:e?Math.round(u.widthUs):0,alive:e,ok:d},l&&(f[l.part.id]={angle:x<0?x+360:x}),t>.05&&(T.spunFwd=!0),t<-.05&&(T.spunRev=!0),t>.85&&(T.spunFast=!0),t>=.4&&t<=.6&&(T.spunMid=!0),T.spunFwd&&t===0&&(T.stoppedAfter=!0),T.speedPct=Math.round(Math.abs(t)*100)}if(n.ldr){b=Math.max(0,...Object.values(r.led));let t=e.pinLevel(`D13`)===`high`;t&&!S&&C++,S=t,o.light={adc:ne,beam:b>.3,goals:C,ok:p},ne>700&&(T.beamSeen=!0),C>0&&T.beamSeen&&(T.goalSeen=!0),T.goals=C,n.led13&&(f.uno={led13:t})}if(n.touch&&(o.touch={touched:te&&g,ok:g}),h&&(f[h.part.id]={active:te&&g}),v&&n.chain){v.idle();let e=v.frame,r={},i={},a=0,s=0,l=y,u=0,d=0;if(_){_.order.forEach((t,n)=>{let a=l&&_.powered[t.id];i[t.id]=!!(a&&e),r[t.id]=a&&e?e.slice(n*64,n*64+64):null,a||(l=!1)});for(let e of t.parts.filter(e=>e.kind===`matrix`)){if(!_.powered[e.id])continue;let t=r[e.id],n=t?t.reduce((e,t)=>e+nv(t),0):.064;_.supply[e.id]===`psu`?s+=n:a+=n,t&&t.some(rv)&&u++,t&&(d+=t.filter(rv).length)}}if(re=Math.max(re,a),o.amps={uno:a,psu:s,limit:J},a>.5&&m.push({partId:`uno`,reason:`pin-overload`,message:`המטריצות ניסו לקחת מה-5V של ה-Uno ${a.toFixed(2)} אמפר, וה-Uno יכול לתת רק כחצי אמפר. הלוח כבה. מזינים שרשרת לדים מספק 5V נפרד.`}),u>0&&(T.chainLit=u),T.litPixels=d,_&&d>=n.chain.count&&(T.fullLit=!0),n.touch){let e=_?.order[0],t=e?r[e.id]:null;if(t){let e=t.map(e=>+!!rv(e)).join(``);w&&e!==w&&ee++,w=e,T.scoreChanges=ee}}return{smoke:m,runtime:f,matrixFrames:r,matrixShow:i,view:o,rev:`${v.frames}|${JSON.stringify(o)}|${c?.version??0}`}}return{smoke:m,runtime:f,view:o,rev:`${JSON.stringify(o)}|${c?.version??0}`}}}}function av(e,t){return{start:(t,n)=>iv(t,n,e),View:t}}var ov=(e,t)=>({onPointerDown:n=>{try{n.currentTarget.setPointerCapture(n.pointerId)}catch{}e(t,!0)},onPointerUp:()=>e(t,!1),onPointerCancel:()=>e(t,!1),onContextMenu:e=>e.preventDefault()}),sv={touchAction:`none`,userSelect:`none`,WebkitUserSelect:`none`};function cv({view:e,pressed:t,press:n}){let r=e??{};return W.jsxs(`div`,{style:{display:`grid`,gap:12},children:[r.lcd&&W.jsx(lv,{rows:r.lcd.rows,ok:r.lcd.ok}),r.wheel&&W.jsx(dv,{...r.wheel}),r.keypad&&W.jsx(uv,{pressed:t,press:n}),r.light&&W.jsx(fv,{...r.light,pressed:!!t.ball,press:n}),r.touch&&W.jsx(pv,{...r.touch,press:n,down:!!t.touch}),r.amps&&W.jsx(mv,{...r.amps})]})}function lv({rows:e,ok:t}){return W.jsxs(`div`,{className:`panel tight`,"aria-label":`המסך`,children:[W.jsxs(`div`,{dir:`ltr`,style:{fontFamily:`ui-monospace, Consolas, monospace`,fontSize:`1.25rem`,letterSpacing:`.08em`,background:t?`#9fd78a`:`#26332a`,color:t?`#10260d`:`#34493a`,borderRadius:10,padding:`10px 12px`,whiteSpace:`pre`,lineHeight:1.5},children:[e[0],`
`,e[1]]}),!t&&W.jsx(`p`,{className:`muted`,style:{margin:`6px 0 0`,fontSize:`.85rem`},children:`המסך כבוי: בדקו חשמל, SDA ו-SCL.`})]})}function uv({pressed:e,press:t}){return W.jsxs(`div`,{className:`panel tight`,children:[W.jsx(`b`,{children:`לוח המקשים`}),W.jsx(`div`,{dir:`ltr`,style:{display:`grid`,gridTemplateColumns:`repeat(4, 1fr)`,gap:8,marginTop:8},children:S0.map(n=>W.jsx(`button`,{className:`btn`,"aria-label":`מקש ${n}`,style:{...sv,minHeight:52,fontSize:`1.3rem`,fontWeight:800,background:e[`key:${n}`]?`var(--amber)`:void 0,color:e[`key:${n}`]?`var(--amber-ink)`:void 0},...ov(t,`key:${n}`),children:n},n))})]})}function dv({angle:e,speed:t,widthUs:n,alive:r,ok:i}){let a=t>0?`קדימה`:t<0?`אחורה`:`עומד`;return W.jsx(`div`,{className:`panel tight`,children:W.jsxs(`div`,{className:`row`,style:{alignItems:`center`,gap:16},children:[W.jsx(`svg`,{width:`110`,height:`110`,viewBox:`-55 -55 110 110`,"aria-label":`הגלגל`,children:W.jsxs(`g`,{transform:`rotate(${e})`,children:[W.jsx(`circle`,{r:`48`,fill:`#1f2937`,stroke:`#94a3b8`,strokeWidth:`3`}),W.jsx(`circle`,{r:`30`,fill:`#334155`}),[0,60,120,180,240,300].map(e=>W.jsx(`rect`,{x:`-3`,y:`-30`,width:`6`,height:`26`,rx:`3`,fill:`#e2e8f0`,transform:`rotate(${e})`},e)),W.jsx(`circle`,{r:`7`,fill:`#ffb703`}),W.jsx(`circle`,{cx:`0`,cy:`-42`,r:`4`,fill:`#ff6b6b`})]})}),W.jsxs(`div`,{className:`grow`,children:[W.jsx(`div`,{style:{fontWeight:800,fontSize:`1.1rem`},children:a}),W.jsxs(`div`,{children:[`מהירות: `,W.jsxs(`bdi`,{children:[Math.round(Math.abs(t)*100),`%`]})]}),W.jsx(`div`,{className:`muted`,style:{fontSize:`.9rem`},children:r?W.jsxs(W.Fragment,{children:[`פולס: `,W.jsxs(`bdi`,{children:[(n/1e3).toFixed(2),`ms`]}),` `,W.jsx(`small`,{children:`(1.50 = עצירה)`})]}):`אין פולסים מהבקר`}),!i&&W.jsx(`div`,{style:{color:`var(--coral)`,fontSize:`.9rem`},children:`הסרבו לא מקבל פולסים או חשמל תקין.`})]})]})})}function fv({adc:e,beam:t,goals:n,ok:r,pressed:i,press:a}){return W.jsxs(`div`,{className:`panel tight`,children:[W.jsxs(`div`,{className:`meter`,children:[W.jsx(`span`,{children:`אור`}),W.jsx(`div`,{className:`bar`,children:W.jsx(`i`,{style:{width:`${e/1023*100}%`}})}),W.jsx(`span`,{children:W.jsx(`bdi`,{children:e})})]}),W.jsxs(`p`,{className:`muted`,style:{margin:`6px 0 10px`,fontSize:`.9rem`},children:[r?t?`הקרן מאירה על החיישן.`:`הקרן כבויה או לא מכוונת אל החיישן.`:`החיישן לא מקבל חשמל או לא מחובר ל-A0.`,` שערים: `,W.jsx(`bdi`,{children:n})]}),W.jsx(`button`,{className:`holdbtn${i?` down`:``}`,...ov(a,`ball`),children:`⚽ הכדור חוסם את הקרן (מחזיקים)`})]})}function pv({touched:e,ok:t,down:n,press:r}){return W.jsxs(`div`,{className:`panel tight`,children:[W.jsx(`button`,{className:`holdbtn${n?` down`:``}`,style:{background:`#1e40af`,boxShadow:n?`0 1px 0 #172554`:`0 6px 0 #172554`},...ov(r,`touch`),children:`👆 נגיעה בחיישן (גול!)`}),W.jsx(`p`,{className:`muted`,style:{margin:`6px 0 0`,fontSize:`.85rem`},children:t?e?`החיישן מרגיש נגיעה.`:`נוגעים במסך על הכפתור כדי לגעת בחיישן.`:`החיישן לא מחובר נכון: בדקו חשמל ופין OUT.`})]})}function mv({uno:e,psu:t,limit:n}){let r=(e,t,n)=>W.jsxs(`div`,{className:`meter`,children:[W.jsx(`span`,{style:{minWidth:92},children:e}),W.jsx(`div`,{className:`bar`,children:W.jsx(`i`,{className:t>n?`hot`:``,style:{width:`${Math.min(100,t/n*100)}%`}})}),W.jsx(`span`,{children:W.jsxs(`bdi`,{children:[t.toFixed(2),`A`]})})]});return W.jsxs(`div`,{className:`panel tight`,style:{display:`grid`,gap:8},children:[r(`5V של ה-Uno`,e,n),r(`ספק נפרד`,t,2),W.jsx(`p`,{className:`muted`,style:{margin:0,fontSize:`.85rem`},children:`ה-Uno יכול לתת עד חצי אמפר, והספק הנפרד עד 2 אמפר.`})]})}function hv(e,t){if(typeof customElements>`u`||customElements.get(e))return;class n extends HTMLElement{on=!1;get active(){return this.on}set active(e){this.on=!!e,this.render()}connectedCallback(){this.shadowRoot||this.attachShadow({mode:`open`}),this.render()}render(){this.shadowRoot&&(this.shadowRoot.innerHTML=`<style>:host{display:block;line-height:0}</style>${t(this.on)}`)}}customElements.define(e,n)}hv(`hwlab-psu5`,()=>`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="76" viewBox="0 0 120 76">
  <rect x="2" y="2" width="116" height="60" rx="8" fill="#2d3748" stroke="#1a202c" stroke-width="2"/>
  <rect x="10" y="10" width="62" height="26" rx="4" fill="#0f172a"/>
  <text x="41" y="29" font-family="monospace" font-size="16" font-weight="700" fill="#34d399" text-anchor="middle">5.0V</text>
  <text x="95" y="24" font-family="sans-serif" font-size="11" fill="#cbd5e1" text-anchor="middle">2A</text>
  <circle cx="95" cy="40" r="5" fill="#34d399"/>
  <text x="60" y="47" font-family="sans-serif" font-size="8" fill="#94a3b8" text-anchor="middle">POWER SUPPLY</text>
  <rect x="24" y="62" width="12" height="12" rx="2" fill="#ef4444"/>
  <rect x="84" y="62" width="12" height="12" rx="2" fill="#111827"/>
  <text x="30" y="58" font-family="sans-serif" font-size="9" font-weight="700" fill="#fecaca" text-anchor="middle">+5V</text>
  <text x="90" y="58" font-family="sans-serif" font-size="9" font-weight="700" fill="#e5e7eb" text-anchor="middle">GND</text>
</svg>`),hv(`hwlab-ttp223`,e=>`<svg xmlns="http://www.w3.org/2000/svg" width="70" height="88" viewBox="0 0 70 88">
  <rect x="2" y="2" width="66" height="70" rx="6" fill="#1e40af" stroke="#172554" stroke-width="2"/>
  <circle cx="35" cy="34" r="22" fill="${e?`#fde047`:`#e2e8f0`}" stroke="#94a3b8" stroke-width="2"/>
  <circle cx="35" cy="34" r="13" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="4 3"/>
  <circle cx="60" cy="10" r="3.5" fill="${e?`#22c55e`:`#14532d`}"/>
  <text x="35" y="68" font-family="monospace" font-size="8" fill="#bfdbfe" text-anchor="middle">TTP223</text>
  <rect x="11" y="72" width="8" height="12" fill="#facc15"/><rect x="31" y="72" width="8" height="12" fill="#facc15"/><rect x="51" y="72" width="8" height="12" fill="#facc15"/>
</svg>`);function gv(e,t,n,r){let i=0;for(let t of e)i=i*31+t.charCodeAt(0)>>>0;let a=i%3,o=[n,r];return o.splice(a,0,t),{prompt:e,options:o,answer:a}}function _v(e,t,n,r){return{value:e,quiz:gv(t,e,n,r)}}var vv={kind:`keypad`,tag:`wokwi-membrane-keypad`,elementProps:{connector:!0,columns:`4`},w:265.83,h:343.93,name:`Keypad`,nameEn:`Keypad 4×4`,explain:`16 לחצנים בשורות ובעמודות, שמחוברים ב-8 חוטים: ארבעה לשורות (R) וארבעה לעמודות (C). הבקר בודק שורה אחרי שורה, ומגלה איזה לחצן נלחץ. הוא רק לחצנים, ולכן אין לו מתח.`,reminder:`Keypad: 16 לחצנים, 8 חוטים. הבקר סורק שורה אחרי שורה.`,pins:[...[`R1`,`R2`,`R3`,`R4`].map((e,t)=>({id:e,label:e,role:`signal`,x:100+[0,10,19.5,29][t],y:338,desc:`שורה ${t+1}. התוכנה מורידה אותה ל-LOW כדי לבדוק אם נלחץ מקש בשורה הזאת.`})),...[`C1`,`C2`,`C3`,`C4`].map((e,t)=>({id:e,label:e,role:`signal`,x:[138.5,148,157.75,167.5][t],y:338,desc:`עמודה ${t+1}. אם נלחץ מקש בשורה שנבדקת, העמודה שלו נופלת ל-LOW.`}))],card:{voltage:_v(`לא צריך, הוא פסיבי`,`איזה מתח Keypad צריך?`,`5V`,`12V`),comms:_v(`דיגיטלי: סורקים שורה אחרי שורה`,`איך הבקר מגלה איזה מקש נלחץ?`,`כל מקש מחובר לפין משלו`,`במדידת מתח אנלוגי`),caution:_v(`הוא תופס 8 פינים של ה-Uno`,`על מה חייבים לשים לב?`,`הוא צריך ספק נפרד`,`אפשר לחבר אותו ל-12V`)}},yv={kind:`servo`,tag:`wokwi-servo`,elementProps:{horn:`cross`},w:170.07,h:119.54,name:`סרבו 360`,nameEn:`Servo 360`,explain:`מנוע שמסתובב ברציפות, ועובד ב-4.8 עד 6V. לא קובעים לו זווית, אלא מהירות וכיוון, באמצעות פולסים (PWM): פולס קצר אחד כל 20 אלפיות שנייה, והרוחב שלו קובע מה הסרבו עושה. הוא צורך זרם גדול, ולכן מזינים אותו מספק 5V נפרד עם GND משותף לבקר.`,reminder:`סרבו 360: מהירות וכיוון לפי רוחב פולס (PWM). ספק 5V נפרד עם GND משותף.`,pins:[{id:`GND`,label:`GND`,role:`gnd`,x:0,y:50,desc:`GND (החוט החום או השחור): חוזר ל-GND המשותף של הספק ושל ה-Uno.`},{id:`VCC`,label:`V+`,role:`power5`,x:0,y:59.5,desc:`V+ (החוט האדום): החשמל של המנוע, 4.8 עד 6V. מחברים אותו ל-5V של הספק הנפרד, לא של ה-Uno.`},{id:`PWM`,label:`PWM`,role:`signal`,x:0,y:69,desc:`PWM (החוט הכתום): כאן מגיעים הפולסים מה-Uno. 1.5 אלפיות שנייה = עצירה. יותר מזה = קדימה, פחות = אחורה.`}],card:{voltage:_v(`4.8 עד 6V, מספק נפרד`,`באיזה מתח עובד סרבו 360?`,`12V`,`3.3V בלבד`),comms:_v(`PWM: רוחב הפולס קובע מהירות וכיוון`,`איך אומרים לסרבו 360 כמה מהר להסתובב?`,`שולחים לו מספר אנלוגי`,`שולחים לו טקסט ב-I2C`),caution:_v(`ספק 5V נפרד עם GND משותף`,`על מה חייבים לשים לב?`,`מחברים אותו ישר ל-5V של ה-Uno`,`אסור לחבר לו GND`)}},bv={kind:`psu5`,tag:`hwlab-psu5`,w:120,h:76,name:`ספק 5V חיצוני`,nameEn:`External 5V supply`,explain:`ספק חשמל נפרד שנותן 5V חזקים, עד 2 אמפר. מזינים ממנו מנועים ורכיבים צמאים לחשמל, כדי שה-Uno לא יעמוד בעומס. חייבים לחבר את ה-GND שלו ל-GND של ה-Uno.`,reminder:`ספק 5V חיצוני: חשמל חזק למנועים ולשרשראות לדים. GND משותף עם ה-Uno.`,pins:[{id:`V5`,label:`+5V`,role:`power5`,x:30,y:74,desc:`+5V: הפלט של הספק. מחברים לרכיבים צמאים לחשמל, ולא ל-5V של ה-Uno.`},{id:`GND`,label:`GND`,role:`gnd`,x:90,y:74,desc:`GND של הספק. חייבים לחבר אותו גם ל-GND של ה-Uno (GND משותף).`}],card:{voltage:_v(`5V, עד 2 אמפר`,`מה הספק נותן?`,`12V`,`230V`),comms:_v(`אין, הוא רק נותן חשמל`,`באיזו שפה הספק מדבר?`,`PWM`,`I2C`),caution:_v(`GND משותף עם ה-Uno, ולעולם לא חיבור ל-5V של ה-Uno`,`על מה חייבים לשים לב?`,`מחברים את ה-5V שלו ל-5V של ה-Uno`,`אסור לחבר אותו ל-GND`)}},xv={kind:`lcd1602`,tag:`wokwi-lcd1602`,elementProps:{pins:`i2c`},w:302.35,h:136.06,name:`מסך LCD 1602`,nameEn:`LCD 1602 (I2C)`,explain:`מציג שתי שורות של 16 אותיות. עם מתאם I2C מספיקים לו ארבעה חוטים: מתח, GND ושניים לתקשורת. עובד ב-5V.`,reminder:`מסך LCD 1602: שתי שורות של 16 אותיות, 4 חוטים (I2C), 5V.`,pins:[{id:`GND`,label:`GND`,role:`gnd`,x:4,y:32,desc:`GND: חוזר ל-GND של ה-Uno.`},{id:`VCC`,label:`VCC`,role:`power5`,x:4,y:41.5,desc:`VCC: 5V מה-Uno.`},{id:`SDA`,label:`SDA`,role:`signal`,x:4,y:51,desc:`SDA: חוט הנתונים של I2C. ב-Uno הוא הולך ל-A4.`},{id:`SCL`,label:`SCL`,role:`signal`,x:4,y:60.5,desc:`SCL: חוט השעון של I2C. ב-Uno הוא הולך ל-A5.`}],card:{voltage:_v(`5V`,`באיזה מתח עובד מסך LCD 1602?`,`3.3V בלבד`,`12V`),comms:_v(`I2C עם מתאם, שני חוטים (SDA ו-SCL)`,`איך המסך מקבל את האותיות?`,`ב-PWM`,`בחוט אנלוגי`),caution:_v(`ב-Uno: SDA ב-A4 ו-SCL ב-A5`,`על מה חייבים לשים לב?`,`SDA ו-SCL יכולים ללכת לכל פין`,`הוא צריך ספק נפרד`)}};vc([vv,yv,bv]),I.lcd1602?.pins.length||vc([xv]),v0();var Sv={id:`uno`,kind:`uno`,need:!0,whyNeed:`חסר המוח של המוצר: בקר שמריץ את התוכנה.`},Cv={id:`keypad`,kind:`keypad`,need:!0,whyNeed:`חסר לוח מקשים (Keypad), כדי להקיש עליו את הקוד.`},wv={id:`servo`,kind:`servo`,need:!0,whyNeed:`חסר הסרבו 360, המנוע שמסובב את הגלגל.`},Tv={id:`psu`,kind:`psu5`,need:!0,whyNeed:`חסר ספק 5V נפרד. מנוע צורך הרבה זרם, ולכן הוא לא יושב על ה-5V של ה-Uno.`},Ev=[`D2`,`D3`,`D4`,`D5`],ey=[`D6`,`D7`,`D8`,`D9`],ty=`התוכנה סורקת את ה-Keypad: שורות R1 עד R4 בפינים D2 עד D5, ועמודות C1 עד C4 בפינים D6 עד D9.`,ny=`איך הבקר יודע איזה מקש נלחץ? 16 מקשים היו צריכים 16 חוטים, אבל הם מסודרים בשורות ובעמודות, ולכן מספיקים 8. התוכנה מורידה שורה אחת ל-LOW (כמו GND), ובודקת אם אחת מהעמודות "נפלה" ל-LOW יחד איתה. עמודה שנפלה אומרת שמקש נלחץ בצומת של השורה והעמודה. זה נקרא סריקת מטריצה, והיא נעשית אלפי פעמים בשנייה.`,ry=[{id:`s4m1`,title:`קוד ההתנעה`,short:`Keypad ומסך LCD`,scene:[`במוסך המרוצים עומדת מכונית מרוץ אדומה ומבריקה, ומישהו כבר ניסה לגנוב אותה פעם אחת!`,`המכונאים רוצים שהמנוע יתניע רק כשמקישים קוד סודי. אתם תבנו את לוח הקוד: מקלידים ארבע ספרות, והמסך מראה מה הוקש.`],requirements:[`לוח מקשים להקשת קוד`,`מסך שמראה מה הוקש`,`המנוע מתניע רק בקוד הנכון`],note:`פתק מהמכונאי: "${ty} המסך מדבר ב-I2C בפינים A4 ו-A5. הקוד הסודי הוא 1234."`,drawer:[Sv,Cv,{id:`lcd`,kind:`lcd1602`,need:!0,whyNeed:`חסר מסך LCD, שמראה את הספרות שהוקשו.`},{id:`button`,kind:`button`,need:!1,whyNot:`לחצן אחד נותן רק "כן" או "לא". לקוד של ארבע ספרות צריך לפחות עשרה מקשים.`},{id:`servo`,kind:`servo`,need:!1,whyNot:`הסרבו הוא מנוע, והוא יסובב את הגלגל בהמשך. עכשיו רק מקלידים קוד.`},{id:`matrix`,kind:`matrix`,need:!1,whyNot:`מטריצת הלדים מציירת תמונות. מסך LCD מציג אותיות ומספרים ישר ובקלות.`}],program:{hex:`s4_garage_code`,spec:{extra:{keypad:{rows:Ev,cols:ey},lcd:!0}},what:`התוכנה סורקת את לוח המקשים. כל ספרה שמקישים מופיעה במסך. אחרי ארבע ספרות היא בודקת: אם הקוד 1234, המסך כותב ENGINE ON ובמנוע מתניעים. אחרת: WRONG CODE ומתחילים מחדש.`,extra:ny,source:`// משימה 4.1: קוד ההתנעה של המוסך.\r
// ה-Keypad: שורות R1..R4 בפינים 2..5, עמודות C1..C4 בפינים 6..9.\r
// מסך LCD 1602 עם מתאם I2C בפינים A4 (SDA) ו-A5 (SCL), כתובת 0x27.\r
// מקישים 4 ספרות. הקוד הנכון הוא 1234.\r
#include <Wire.h>\r
\r
const uint8_t ROW_PINS[4] = {2, 3, 4, 5};\r
const uint8_t COL_PINS[4] = {6, 7, 8, 9};\r
const char KEYS[4][4] = {\r
  {'1', '2', '3', 'A'},\r
  {'4', '5', '6', 'B'},\r
  {'7', '8', '9', 'C'},\r
  {'*', '0', '#', 'D'}\r
};\r
const char SECRET[5] = "1234";\r
const uint8_t LCD_ADDR = 0x27;\r
\r
// ---------- מסך LCD דרך המתאם I2C (בלי ספרייה חיצונית) ----------\r
// כל בית שנשלח למתאם: ארבעה ביטים של נתונים למעלה, ואז: אור רקע, E, RW, RS.\r
void lcdNibble(uint8_t nibble, uint8_t rs) {\r
  uint8_t d = (nibble << 4) | 0x08 | rs;\r
  Wire.beginTransmission(LCD_ADDR);\r
  Wire.write(d | 0x04);   // E גבוה\r
  Wire.write(d & ~0x04);  // E נמוך: המסך קורא את הנתונים\r
  Wire.endTransmission();\r
  delayMicroseconds(60);\r
}\r
void lcdSend(uint8_t value, uint8_t rs) {\r
  lcdNibble(value >> 4, rs);\r
  lcdNibble(value & 0x0F, rs);\r
}\r
void lcdCommand(uint8_t c) { lcdSend(c, 0); if (c < 4) delay(2); }\r
void lcdInit() {\r
  delay(50);\r
  lcdNibble(0x03, 0); delay(5);\r
  lcdNibble(0x03, 0); delay(1);\r
  lcdNibble(0x03, 0); delay(1);\r
  lcdNibble(0x02, 0);          // עוברים למצב של 4 ביטים\r
  lcdCommand(0x28);            // 2 שורות\r
  lcdCommand(0x0C);            // תצוגה דולקת, בלי סמן\r
  lcdCommand(0x06);\r
  lcdCommand(0x01);            // מוחקים הכול\r
}\r
void lcdPrint(uint8_t row, const char *text) {\r
  lcdCommand(0x80 | (row ? 0x40 : 0x00));\r
  bool ended = false;\r
  for (uint8_t i = 0; i < 16; i++) {\r
    if (text[i] == 0) ended = true;\r
    lcdSend(ended ? ' ' : text[i], 1);\r
  }\r
}\r
\r
// ---------- סריקת מטריצה ----------\r
char readKey() {\r
  char found = 0;\r
  for (uint8_t r = 0; r < 4; r++) {\r
    pinMode(ROW_PINS[r], OUTPUT);\r
    digitalWrite(ROW_PINS[r], LOW);\r
    delayMicroseconds(30);\r
    for (uint8_t c = 0; c < 4; c++) {\r
      if (digitalRead(COL_PINS[c]) == LOW) found = KEYS[r][c];\r
    }\r
    pinMode(ROW_PINS[r], INPUT_PULLUP);\r
  }\r
  return found;\r
}\r
\r
char typed[5] = "";\r
uint8_t count = 0;\r
char lastKey = 0;\r
\r
void show(const char *line2) {\r
  char line1[17] = "CODE: ";\r
  for (uint8_t i = 0; i < 4; i++) line1[6 + i] = i < count ? typed[i] : '_';\r
  line1[10] = 0;\r
  lcdPrint(0, line1);\r
  lcdPrint(1, line2);\r
}\r
\r
void setup() {\r
  for (uint8_t i = 0; i < 4; i++) {\r
    pinMode(ROW_PINS[i], INPUT_PULLUP);\r
    pinMode(COL_PINS[i], INPUT_PULLUP);\r
  }\r
  Wire.begin();\r
  lcdInit();\r
  show("TYPE THE CODE");\r
}\r
\r
void loop() {\r
  char k = readKey();\r
  if (k != 0 && k != lastKey && k >= '0' && k <= '9') {\r
    typed[count++] = k;\r
    typed[count] = 0;\r
    if (count == 4) {\r
      bool ok = strcmp(typed, SECRET) == 0;\r
      show(ok ? "ENGINE ON!" : "WRONG CODE");\r
      delay(1500);\r
      if (!ok) {\r
        count = 0;\r
        typed[0] = 0;\r
        show("TYPE THE CODE");\r
      } else {\r
        for (;;) delay(1000);   // המנוע דלוק, זהו\r
      }\r
    } else {\r
      show("TYPE THE CODE");\r
    }\r
  }\r
  lastKey = k;\r
  delay(10);\r
}\r
`},goals:[{id:`digit`,text:`הקשתם ספרה והיא הופיעה על המסך`,done:e=>!!e.extra?.digitShown},{id:`engine`,text:`הקשתם 1234 והמנוע הותנע (ENGINE ON)`,done:e=>!!e.extra?.engineOn}],finale:`המנוע נהם! רק מי שיודע את הקוד יכול להתניע את מכונית המרוץ. המכונאים מרוצים.`,hasButton:!1,ext:av({keypad:!0,lcd:!0},cv)},{id:`s4m2`,title:`הגלגל הראשון`,short:`סרבו 360, PWM וספק נפרד`,scene:[`המנוע דולק, ועכשיו צריך לבדוק את הגלגל. המכונאים הרכיבו סרבו 360, מנוע שמסתובב סיבוב אחרי סיבוב.`,`הגלגל צריך להסתובב לאט כשמחכים בקו הזינוק, ולהסתובב מהר כשלוחצים על לחצן הנייטרו.`],requirements:[`סרבו שמסתובב ברציפות`,`ספק 5V נפרד למנוע`,`לחצן נייטרו שמגביר מהירות`],note:`פתק מהמכונאי: "הפולסים לסרבו יוצאים מפין D10, והלחצן מחובר בין פין D2 ל-GND. מנוע שואב הרבה זרם, אז לא מחברים אותו ל-5V של ה-Uno!"`,drawer:[Sv,wv,Tv,{id:`button`,kind:`button`,need:!0,whyNeed:`חסר לחצן הנייטרו.`},{id:`led`,kind:`led`,need:!1,whyNot:`לד נותן אור, והוא לא מסובב גלגל.`},{id:`keypad`,kind:`keypad`,need:!1,whyNot:`לוח מקשים יעזור בהמשך. עכשיו מספיק לחצן אחד, ובלי עוד שמונה חוטים.`}],program:{hex:`s4_wheel`,spec:{buttonPin:`D2`,extra:{servoPin:`D10`}},what:`טיימר 1 שולח לפין D10 פולס אחד כל 20 אלפיות שנייה. כשלא לוחצים הפולס הוא 1.58 אלפיות שנייה, והגלגל מסתובב לאט. כשלוחצים על הלחצן הפולס הוא 1.9, והגלגל מסתובב מהר.`,extra:`סרבו 360 לא מבין זוויות. הוא מבין רוחב פולס (PWM): 1.5 אלפיות שנייה זה עצירה, יותר מזה זה קדימה, ופחות מזה אחורה. כל מה שרחוק יותר מ-1.5 מסובב מהר יותר. ולמה ספק נפרד? המנוע שואב כמעט אמפר, וה-Uno נותן בקושי חצי. את ה-GND של הספק חייבים לחבר ל-GND של ה-Uno, כדי ששניהם יסכימו איפה "האפס".`,source:`// משימה 4.2: הגלגל של מכונית המרוצים (סרבו 360).\r
// הסרבו מקבל פולסים בפין 10 (מטיימר 1). הלחצן בפין 2 (INPUT_PULLUP): לחוץ = "נייטרו".\r
// 1500 מיקרו-שניות = עצירה. כל מה שמעל מסובב קדימה, וכל מה שמתחת מסובב אחורה.\r
\r
const int BUTTON_PIN = 2;\r
const int SLOW_US = 1580;    // סיבוב איטי\r
const int TURBO_US = 1900;   // נייטרו: כמעט הכי מהר\r
\r
\r
// הסרבו מקבל פולס אחד כל 20 מילי-שניות, ורוחב הפולס קובע מה הוא עושה (PWM).\r
// טיימר 1 מייצר את הפולסים בפין 10 לבד, בלי שהתוכנה תתעסק בזה בכל פעם.\r
void servoBegin() {\r
  pinMode(10, OUTPUT);\r
  TCCR1A = _BV(COM1B1) | _BV(WGM11);              // פין 10 הוא היציאה של הטיימר\r
  TCCR1B = _BV(WGM13) | _BV(WGM12) | _BV(CS11);   // ספירה: טיק כל חצי מיקרו-שנייה\r
  ICR1 = 39999;                                   // 40000 טיקים = 20 מילי-שניות\r
  OCR1B = 3000;                                   // 1500 מיקרו-שניות = עצירה\r
}\r
void servoWriteMicroseconds(int us) {\r
  OCR1B = us * 2;\r
}\r
\r
void setup() {\r
  pinMode(BUTTON_PIN, INPUT_PULLUP);\r
  servoBegin();\r
}\r
\r
void loop() {\r
  bool turbo = digitalRead(BUTTON_PIN) == LOW;\r
  servoWriteMicroseconds(turbo ? TURBO_US : SLOW_US);\r
  delay(20);\r
}\r
`},goals:[{id:`slow`,text:`הגלגל מסתובב לאט`,done:e=>!!e.extra?.spunFwd},{id:`turbo`,text:`לחצו על הלחצן: נייטרו, הגלגל מסתובב מהר`,done:e=>!!e.extra?.spunFast}],finale:`הגלגל הסתובב לאט, ואז נייטרו! הוא זינק קדימה. עכשיו מבינים למה מנוע צריך ספק משלו.`,hasButton:!0,ext:av({servo:`D10`},cv)},{id:`s4m3`,title:`מכונית המרוצים`,short:`מהירות מהמקשים`,scene:[`הגיע יום המרוץ! המכונאים רוצים לבחור את מהירות הגלגל ישר מלוח המקשים.`,`ספרה בין 0 ל-9 קובעת מהירות: 0 עומד, 9 הכי מהר. כוכבית (*) הופכת כיוון, וסולמית (#) עוצרת.`],requirements:[`לוח מקשים שבוחר מהירות`,`סרבו שמסתובב לפי המקש`,`הגלגל מוזן מספק 5V נפרד`],note:`פתק מהמכונאי: "${ty} הפולסים לסרבו יוצאים מפין D10, והסרבו מוזן מהספק הנפרד עם GND משותף."`,drawer:[Sv,Cv,wv,Tv,{id:`lcd`,kind:`lcd1602`,need:!1,whyNot:`מסך יפה, אבל הפעם רואים את המהירות בגלגל עצמו. וכבר יש מספיק חוטים.`},{id:`button`,kind:`button`,need:!1,whyNot:`לחצן אחד לא יכול לבחור מבין עשר מהירויות. לשם כך יש לוח מקשים.`}],program:{hex:`s4_race`,spec:{extra:{keypad:{rows:Ev,cols:ey},servoPin:`D10`}},what:`התוכנה סורקת את לוח המקשים. ספרה קובעת את רוחב הפולס: 0 הוא 1.5 אלפיות שנייה (עצירה), וכל ספרה מוסיפה עוד קצת. כוכבית הופכת את הכיוון, וסולמית עוצרת.`,extra:ny,source:`// משימה 4.3: לוח הבקרה של מכונית המרוצים.\r
// ה-Keypad: שורות R1..R4 בפינים 2..5, עמודות C1..C4 בפינים 6..9. הסרבו בפין 10.\r
// ספרה 0..9 קובעת מהירות. כוכבית (*) הופכת כיוון. סולמית (#) עוצרת.\r
\r
const uint8_t ROW_PINS[4] = {2, 3, 4, 5};\r
const uint8_t COL_PINS[4] = {6, 7, 8, 9};\r
const char KEYS[4][4] = {\r
  {'1', '2', '3', 'A'},\r
  {'4', '5', '6', 'B'},\r
  {'7', '8', '9', 'C'},\r
  {'*', '0', '#', 'D'}\r
};\r
\r
int level = 0;        // 0..9\r
int direction = 1;    // 1 קדימה, -1 אחורה\r
\r
// סריקת המטריצה: מורידים שורה אחת ל-LOW, ובודקים איזו עמודה "נפלה" ל-LOW יחד איתה.\r
char readKey() {\r
  char found = 0;\r
  for (uint8_t r = 0; r < 4; r++) {\r
    pinMode(ROW_PINS[r], OUTPUT);\r
    digitalWrite(ROW_PINS[r], LOW);\r
    delayMicroseconds(30);\r
    for (uint8_t c = 0; c < 4; c++) {\r
      if (digitalRead(COL_PINS[c]) == LOW) found = KEYS[r][c];\r
    }\r
    pinMode(ROW_PINS[r], INPUT_PULLUP);\r
  }\r
  return found;\r
}\r
\r
// הסרבו מקבל פולס אחד כל 20 מילי-שניות, ורוחב הפולס קובע מה הוא עושה (PWM).\r
// טיימר 1 מייצר את הפולסים בפין 10 לבד, בלי שהתוכנה תתעסק בזה בכל פעם.\r
void servoBegin() {\r
  pinMode(10, OUTPUT);\r
  TCCR1A = _BV(COM1B1) | _BV(WGM11);              // פין 10 הוא היציאה של הטיימר\r
  TCCR1B = _BV(WGM13) | _BV(WGM12) | _BV(CS11);   // ספירה: טיק כל חצי מיקרו-שנייה\r
  ICR1 = 39999;                                   // 40000 טיקים = 20 מילי-שניות\r
  OCR1B = 3000;                                   // 1500 מיקרו-שניות = עצירה\r
}\r
void servoWriteMicroseconds(int us) {\r
  OCR1B = us * 2;\r
}\r
\r
void apply() {\r
  // 1500 = עצירה. כל מדרגה מוסיפה 40 מיקרו-שניות.\r
  servoWriteMicroseconds(1500 + direction * level * 40);\r
}\r
\r
void setup() {\r
  for (uint8_t i = 0; i < 4; i++) {\r
    pinMode(ROW_PINS[i], INPUT_PULLUP);\r
    pinMode(COL_PINS[i], INPUT_PULLUP);\r
  }\r
  servoBegin();\r
  apply();\r
}\r
\r
char lastKey = 0;\r
\r
void loop() {\r
  char k = readKey();\r
  if (k != 0 && k != lastKey) {\r
    if (k >= '0' && k <= '9') level = k - '0';\r
    else if (k == '*') direction = -direction;\r
    else if (k == '#') level = 0;\r
    apply();\r
  }\r
  lastKey = k;\r
  delay(10);\r
}\r
`},goals:[{id:`mid`,text:`הקישו 5: הגלגל מסתובב במהירות בינונית`,done:e=>!!e.extra?.spunMid},{id:`fast`,text:`הקישו 9: המהירות המרבית`,done:e=>!!e.extra?.spunFast},{id:`rev`,text:`הקישו *: הגלגל מסתובב לכיוון ההפוך`,done:e=>!!e.extra?.spunRev}],finale:`המכונית נוסעת לפי המקשים! אתם יודעים עכשיו לסרוק מטריצה, לשלוט במהירות עם פולסים, ולתת למנוע ספק משלו.`,hasButton:!1,ext:av({keypad:!0,servo:`D10`},cv)}];vc([{kind:`ldr-module`,tag:`wokwi-photoresistor-sensor`,w:173.67,h:61.48,name:`מודול חיישן אור (LDR)`,nameEn:`LDR module`,explain:`כמו נגד-האור מסיפור 3, אבל מורכב כבר על לוח קטן עם מחלק מתח מובנה — לכן לא צריך להוסיף לו נגד חיצוני! יותר אור נותן יותר מתח בפין AO (קריאה אנלוגית בין 0 ל-1023). עובד ב-3.3 עד 5V, וחשוב לכוון אותו אל מקור האור.`,reminder:`מודול חיישן אור (LDR): מחלק מתח מובנה. יותר אור = ערך אנלוגי גבוה יותר (0 עד 1023).`,pins:[{id:`VCC`,label:`VCC`,role:`power5`,x:172,y:16,desc:`VCC: 5V מה-Uno.`},{id:`GND`,label:`GND`,role:`gnd`,x:172,y:26,desc:`GND: חוזר ל-GND של ה-Uno.`},{id:`DO`,label:`DO`,role:`signal`,x:172,y:35.8,desc:`DO: יציאה דיגיטלית (כן או לא). לא צריך אותה כאן.`},{id:`AO`,label:`AO`,role:`signal`,x:172,y:45.5,desc:`AO: יציאה אנלוגית. הערך משתנה לפי האור. מחברים לפין אנלוגי (A0 עד A5).`}],card:{voltage:_v(`3.3 עד 5V`,`באיזה מתח עובד חיישן אור?`,`12V`,`הוא לא צריך מתח`),comms:_v(`אנלוגי: ערך בין 0 ל-1023 לפי האור`,`איך הבקר קורא כמה אור יש?`,`ב-I2C`,`בספירת פולסים`),caution:_v(`לקרוא אותו בפין אנלוגי, ולכוון אותו אל מקור האור`,`על מה חייבים לשים לב?`,`אפשר לחבר את AO ל-5V`,`הוא רגיש רק לחושך מוחלט`)}},{kind:`ttp223`,tag:`hwlab-ttp223`,w:70,h:88,name:`חיישן מגע TTP223`,nameEn:`TTP223 touch sensor`,explain:`לחצן מגע: נוגעים בו ולא לוחצים, והוא נותן אות דיגיטלי: נגעו, או לא נגעו. עובד ב-2 עד 5.5V. חשוב לבדוק את סדר הפינים שכתוב על הלוח (OUT, VCC, GND).`,reminder:`TTP223: לחצן מגע. נוגעים, ולא לוחצים. אות דיגיטלי.`,pins:[{id:`OUT`,label:`OUT`,role:`signal`,x:15,y:86,desc:`OUT: האות. גבוה (5V) כשנוגעים, נמוך כשלא. מחברים לפין דיגיטלי.`},{id:`VCC`,label:`VCC`,role:`power5`,x:35,y:86,desc:`VCC: 5V מה-Uno.`},{id:`GND`,label:`GND`,role:`gnd`,x:55,y:86,desc:`GND: חוזר ל-GND של ה-Uno.`}],card:{voltage:_v(`2 עד 5.5V`,`באיזה מתח עובד TTP223?`,`12V בלבד`,`230V`),comms:_v(`דיגיטלי: נגעו או לא נגעו`,`איזו "שפה" TTP223 מדבר?`,`I2C`,`UART בקצב 9600`),caution:_v(`לבדוק את סדר הפינים שכתוב על הלוח`,`על מה חייבים לשים לב?`,`צריך ללחוץ עליו חזק`,`מחברים אותו ל-12V`)}}]),v0();var iy={id:`uno`,kind:`uno`,need:!0,whyNeed:`חסר המוח של המוצר: בקר שמריץ את התוכנה.`},ay=[{id:`s5m1`,title:`קו השער`,short:`לד ונגד-אור: קרן שהכדור חוסם`,scene:[`באצטדיון העיר מתחיל משחק גמר, ושופט הקו לא בטוח אם הכדור חצה את קו השער!`,`אתם תבנו חיישן לקו השער: לד מאיר קרן אור על חיישן אור. כשהכדור עובר בשער הוא חוסם את הקרן, והחיישן מבין שנכנס גול.`],requirements:[`לד שמאיר קרן על החיישן`,`חיישן אור שקורא את הקרן`,`כשהקרן נחסמת: מודיעים על שער`],note:`פתק מהשופט: "לד הקרן בפין D8, חיישן האור נקרא בפין A0, וכשיש שער התוכנה מדליקה את הלד הקטן של הלוח (פין 13)."`,drawer:[iy,{id:`led`,kind:`led`,need:!0,whyNeed:`חסר לד, הקרן שתאיר על החיישן.`},{id:`r220`,kind:`resistor-220`,need:!0,whyNeed:`חסר נגד שמגביל את הזרם בלד. בלעדיו הלד נשרף.`},{id:`ldr`,kind:`ldr-module`,need:!0,whyNeed:`חסר חיישן אור (נגד-אור), שמרגיש אם הקרן מאירה עליו.`},{id:`button`,kind:`button`,need:!1,whyNot:`לחצן צריך אצבע שתלחץ עליו. כדור שחולף בשער לא לוחץ על כלום.`},{id:`ttp`,kind:`ttp223`,need:!1,whyNot:`חיישן מגע מרגיש נגיעה, וכדור שעף דרך השער לא נוגע בו. צריך משהו שמרגיש אור.`},{id:`servo`,kind:`servo`,need:!1,whyNot:`סרבו הוא מנוע. הוא מזיז דברים ולא מרגיש כלום.`}],program:{hex:`s5_goal_line`,spec:{ledPin:`D8`,extra:{ldrPin:`A0`}},what:`התוכנה מדליקה את לד הקרן בפין D8 וקוראת את חיישן האור בפין A0. כשהקרן מאירה הערך גבוה (מעל 600). אם הוא יורד פתאום מתחת ל-400, משהו חסם את הקרן: שער! הלד של הלוח נדלק.`,extra:`כמו שלמדנו בסיפור 3, חיישן האור נותן ערך אנלוגי (0 עד 1023) — אבל הפעם המודול כבר כולל מחלק מתח מובנה על הלוח, ולכן לא צריך לחבר לו נגד חיצוני. התוכנה בכוונה מחכה שהקרן תהיה בהירה לפני שהיא מחפשת שער, כדי שלא תכריז על שער סתם כשהלד כבוי.`,source:`// משימה 5.1: חיישן קו השער.\r
// לד הקרן בפין 8 (דולק כל הזמן) מאיר על חיישן האור, שמחובר לפין A0.\r
// כשהכדור חוסם את הקרן הערך יורד, והתוכנה מבינה שנכנס שער: הלד של הלוח (פין 13) נדלק.\r
const int BEAM_LED = 8;\r
const int SENSOR_PIN = A0;\r
const int GOAL_LED = 13;\r
const int LIGHT_ON = 600;    // מעל זה: הקרן מאירה, והחיישן "חמוש"\r
const int LIGHT_BLOCKED = 400; // מתחת לזה, אחרי שהיה חמוש: שער!\r
\r
bool armed = false;\r
unsigned long goalUntil = 0;\r
\r
void setup() {\r
  pinMode(BEAM_LED, OUTPUT);\r
  digitalWrite(BEAM_LED, HIGH);\r
  pinMode(GOAL_LED, OUTPUT);\r
}\r
\r
void loop() {\r
  int light = analogRead(SENSOR_PIN);\r
  if (light > LIGHT_ON) armed = true;\r
  if (armed && light < LIGHT_BLOCKED) {\r
    armed = false;\r
    goalUntil = millis() + 1500;\r
  }\r
  digitalWrite(GOAL_LED, millis() < goalUntil ? HIGH : LOW);\r
  delay(10);\r
}\r
`},goals:[{id:`beam`,text:`הקרן מאירה על החיישן והערך גבוה`,done:e=>!!e.extra?.beamSeen},{id:`goal`,text:`החזיקו את הכדור בקרן: שער!`,done:e=>!!e.extra?.goalSeen}],finale:`שער! הקרן נחסמה והחיישן הבין מיד. שופט הקו כבר לא צריך לנחש.`,hasButton:!1,ext:av({ldr:`A0`,led13:!0},cv)},{id:`s5m2`,title:`לוח התוצאות`,short:`חיישן מגע ומטריצה`,scene:[`השער נספר, אבל איך הקהל יידע מה התוצאה? האצטדיון צריך לוח תוצאות גדול.`,`שופט השולחן נוגע בחיישן המגע בכל פעם שיש גול, והלוח מציג מספר גדול וצבעוני.`],requirements:[`חיישן מגע שנוגעים בו`,`מטריצה שמציגה את מספר הגולים`,`חוט נתונים אחד ללדים`],note:`פתק מהשופט: "חיישן המגע (OUT) בפין D2, והתוכנה שולחת את הצבעים למטריצה בפין D6."`,drawer:[iy,{id:`ttp`,kind:`ttp223`,need:!0,whyNeed:`חסר חיישן מגע, שנוגעים בו בכל גול.`},{id:`matrix`,kind:`matrix`,need:!0,whyNeed:`חסרה מטריצת הלדים הצבעונית.`},{id:`button`,kind:`button`,need:!1,whyNot:`לחצן עובד, אבל שופט השולחן רוצה רק לגעת. בנוסף, אנחנו לומדים חיישן חדש: מגע.`},{id:`lcd`,kind:`lcd1602`,need:!1,whyNot:`המסך מציג אותיות קטנות בצבע אחד. הקהל רוצה מספר גדול וצבעוני.`},{id:`ldr`,kind:`ldr-module`,need:!1,whyNot:`חיישן אור מרגיש אור, ולא נגיעה של אצבע.`}],program:{hex:`s5_scoreboard`,spec:{extra:{touchPin:`D2`,chain:{pin:`D6`}}},what:`התוכנה בודקת את פין D2. בכל פעם שנוגעים בחיישן היא מוסיפה גול, ושולחת למטריצה את הספרה החדשה בחוט נתונים אחד (D6), לד אחרי לד.`,extra:`חיישן המגע נותן אות דיגיטלי: גבוה כשנוגעים, נמוך כשלא. והמטריצה? 64 לדים נשלטים בחוט אחד! הבקר שולח לכל לד את הצבע שלו בפולסים קצרים וארוכים, והלד הראשון לוקח את הצבע שלו ומעביר הלאה את השאר.`,source:`// משימה 5.2: לוח התוצאות.\r
// חיישן המגע (TTP223) בפין 2: כל נגיעה היא גול. המטריצה (WS2812B) מקבלת נתונים בפין 6.\r
// הלוח מציג את מספר הגולים, ספרה בין 0 ל-9.\r
const int TOUCH_PIN = 2;\r
const uint8_t DATA_MASK = _BV(6);   // פין 6 = PD6\r
const uint8_t LEVEL = 24;           // בהירות נמוכה, כדי לא לצרוך יותר מדי זרם\r
\r
// ספרות בגודל 5 על 7. כל שורה היא 5 ביטים.\r
const uint8_t FONT[10][7] = {\r
  {0b01110, 0b10001, 0b10011, 0b10101, 0b11001, 0b10001, 0b01110},\r
  {0b00100, 0b01100, 0b00100, 0b00100, 0b00100, 0b00100, 0b01110},\r
  {0b01110, 0b10001, 0b00001, 0b00010, 0b00100, 0b01000, 0b11111},\r
  {0b11110, 0b00001, 0b00001, 0b01110, 0b00001, 0b00001, 0b11110},\r
  {0b00010, 0b00110, 0b01010, 0b10010, 0b11111, 0b00010, 0b00010},\r
  {0b11111, 0b10000, 0b11110, 0b00001, 0b00001, 0b10001, 0b01110},\r
  {0b00110, 0b01000, 0b10000, 0b11110, 0b10001, 0b10001, 0b01110},\r
  {0b11111, 0b00001, 0b00010, 0b00100, 0b01000, 0b01000, 0b01000},\r
  {0b01110, 0b10001, 0b10001, 0b01110, 0b10001, 0b10001, 0b01110},\r
  {0b01110, 0b10001, 0b10001, 0b01111, 0b00001, 0b00010, 0b01100}\r
};\r
\r
// שולח בית אחד בחוט הנתונים: 1 = פולס ארוך, 0 = פולס קצר.\r
static void sendByte(uint8_t b) {\r
  for (uint8_t i = 0; i < 8; i++) {\r
    if (b & 0x80) {\r
      PORTD |= DATA_MASK;\r
      asm volatile("nop\\n nop\\n nop\\n nop\\n nop\\n nop\\n nop\\n nop\\n nop\\n nop\\n");\r
      PORTD &= ~DATA_MASK;\r
      asm volatile("nop\\n nop\\n");\r
    } else {\r
      PORTD |= DATA_MASK;\r
      asm volatile("nop\\n");\r
      PORTD &= ~DATA_MASK;\r
      asm volatile("nop\\n nop\\n nop\\n nop\\n nop\\n nop\\n");\r
    }\r
    b <<= 1;\r
  }\r
}\r
\r
static void showDigit(uint8_t d) {\r
  noInterrupts();\r
  for (uint8_t row = 0; row < 8; row++) {\r
    uint8_t bits = row < 7 ? (FONT[d][row] << 2) : 0;   // העמודות 1 עד 5\r
    for (uint8_t col = 0; col < 8; col++) {\r
      bool on = bits & (0x80 >> col);\r
      sendByte(on ? LEVEL : 0);   // ירוק\r
      sendByte(0);                // אדום\r
      sendByte(on ? LEVEL / 3 : 0); // כחול\r
    }\r
  }\r
  interrupts();\r
  delayMicroseconds(80);          // הפסקה קצרה: הלדים "נועלים" את התמונה\r
}\r
\r
uint8_t score = 0;\r
bool wasTouched = false;\r
\r
void setup() {\r
  pinMode(6, OUTPUT);\r
  pinMode(TOUCH_PIN, INPUT);\r
  showDigit(score);\r
}\r
\r
void loop() {\r
  bool touched = digitalRead(TOUCH_PIN) == HIGH;\r
  if (touched && !wasTouched) {\r
    score = (score + 1) % 10;\r
    showDigit(score);\r
  }\r
  wasTouched = touched;\r
  delay(10);\r
}\r
`},goals:[{id:`touch`,text:`גול ראשון: נגעו בחיישן והספרה השתנתה`,done:e=>Number(e.extra?.scoreChanges??0)>=1},{id:`three`,text:`שלושה גולים על הלוח`,done:e=>Number(e.extra?.scoreChanges??0)>=3}],finale:`הלוח זוהר: 3 גולים! הקהל שואג. כל המספרים בלוח התוצאות נשלחים בחוט אחד בלבד.`,hasButton:!1,ext:av({touch:`D2`,chain:{pin:`D6`,count:64}},cv)},{id:`s5m3`,title:`אורות האצטדיון`,short:`שרשרת לדים ותקציב זרם`,scene:[`ערב יורד על האצטדיון, ובלי אורות אי אפשר לשחק. המהנדסים הכינו שתי מטריצות ענקיות של לדים, מחוברות אחת אחרי השנייה.`,`הנתונים עוברים מהמטריצה הראשונה לשנייה בחוט אחד, והזרקורים נדלקים בהדרגה, עד שכל 128 הלדים דולקים בלבן.`],requirements:[`שתי מטריצות בשרשרת`,`כל הלדים דולקים בלי עשן`,`חשמל חזק מספיק לכולם`],note:`פתק מהמהנדס: "הנתונים יוצאים מפין D6 לכניסה DIN של המטריצה הראשונה. את הכניסה של השנייה מחברים ליציאה DOUT של הראשונה. ושימו לב לתקציב הזרם: כל לד צורך עד 60mA."`,drawer:[iy,{id:`matrix1`,kind:`matrix`,need:!0,whyNeed:`חסרה המטריצה הראשונה.`},{id:`matrix2`,kind:`matrix`,need:!0,whyNeed:`חסרה המטריצה השנייה בשרשרת.`},{id:`psu`,kind:`psu5`,need:!0,whyNeed:`חסר ספק 5V נפרד. 128 לדים צורכים הרבה יותר ממה שה-Uno יכול לתת.`},{id:`led`,kind:`led`,need:!1,whyNot:`לד אחד לא יאיר אצטדיון שלם. צריך מאות לדים כמו במטריצות.`},{id:`ttp`,kind:`ttp223`,need:!1,whyNot:`חיישן מגע לא נחוץ לאורות. הפעם הזרקורים נדלקים לבד.`}],program:{hex:`s5_stadium`,spec:{extra:{chain:{pin:`D6`}}},what:`התוכנה שולחת בחוט אחד (D6) את הצבעים של 128 לדים: קודם 64 של המטריצה הראשונה, ואז 64 של השנייה. כל 150 אלפיות שנייה היא מדליקה עוד 8 לדים בלבן, עד שכולם דולקים.`,extra:`כל לד צורך עד 60mA. 128 לדים בלבן מלא היו צורכים יותר מ-7 אמפר, וה-Uno נותן רק חצי. גם בבהירות נמוכה הם צורכים יותר ממה שהוא יכול לתת. זה נקרא תקציב זרם: צריך לחשב כמה כל החלקים צורכים ביחד. לכן מזינים את המטריצות מהספק הנפרד. רק ה-GND משותף, ושרשרת הנתונים ממשיכה לצאת מה-Uno.`,source:`// משימה 5.3: אורות האצטדיון.\r
// שתי מטריצות WS2812B בשרשרת (128 לדים), כל הנתונים בחוט אחד בפין 6.\r
// הזרקורים נדלקים בהדרגה: כל 150 מילי-שניות עוד 8 לדים, עד שכולם דולקים בלבן.\r
const uint8_t DATA_MASK = _BV(6);   // פין 6 = PD6\r
const uint8_t LEVEL = 24;           // בהירות של כל צבע (מתוך 255)\r
const uint16_t TOTAL = 128;\r
\r
// שולח בית אחד בחוט הנתונים: 1 = פולס ארוך, 0 = פולס קצר.\r
static void sendByte(uint8_t b) {\r
  for (uint8_t i = 0; i < 8; i++) {\r
    if (b & 0x80) {\r
      PORTD |= DATA_MASK;\r
      asm volatile("nop\\n nop\\n nop\\n nop\\n nop\\n nop\\n nop\\n nop\\n nop\\n nop\\n");\r
      PORTD &= ~DATA_MASK;\r
      asm volatile("nop\\n nop\\n");\r
    } else {\r
      PORTD |= DATA_MASK;\r
      asm volatile("nop\\n");\r
      PORTD &= ~DATA_MASK;\r
      asm volatile("nop\\n nop\\n nop\\n nop\\n nop\\n nop\\n");\r
    }\r
    b <<= 1;\r
  }\r
}\r
\r
static void showLights(uint16_t lit) {\r
  noInterrupts();\r
  for (uint16_t i = 0; i < TOTAL; i++) {\r
    uint8_t v = i < lit ? LEVEL : 0;\r
    sendByte(v);   // ירוק\r
    sendByte(v);   // אדום\r
    sendByte(v);   // כחול\r
  }\r
  interrupts();\r
  delayMicroseconds(80);\r
}\r
\r
uint16_t lit = 0;\r
\r
void setup() {\r
  pinMode(6, OUTPUT);\r
}\r
\r
void loop() {\r
  showLights(lit);\r
  if (lit < TOTAL) lit += 8;\r
  delay(150);\r
}\r
`},goals:[{id:`chain`,text:`שתי המטריצות נדלקות בשרשרת`,done:e=>Number(e.extra?.chainLit??0)>=2},{id:`full`,text:`כל 128 הלדים דולקים בלי עשן`,done:e=>!!e.extra?.fullLit}],finale:`האצטדיון כולו מואר! שני לוחות, חוט נתונים אחד, וספק חזק. המשחק יכול להתחיל.`,hasButton:!1,ext:av({chain:{pin:`D6`,count:128}},cv)}],oy=[{n:1,title:`תחנת החלל החשוכה`,sub:`להחזיר את האור והאזעקה`,missions:Ts,finale:`סיימתם את סיפור 1! תחנת "אופק" חזרה לחיים, ואספתם כרטיסי רכיבים ראשונים לספר המהנדס שלכם. הסיפור הבא מחכה.`},{n:2,title:`החממה על מאדים`,sub:`להציל את הצמחים`,missions:m_,finale:`סיימתם את סיפור 2! החממה על מאדים פורחת: הצמחים מקבלים מים בזמן, והמסך מראה לכולם מה קורה. עוד כרטיסי רכיבים נכנסו לספר המהנדס.`},{n:3,title:`אזעקה בחניון הלילי`,sub:`לשמור על המכוניות`,missions:w_,finale:`סיימתם את סיפור 3! החניון הלילי בטוח: מנורה שנדלקת לבד, ואזעקה שמבדילה בין יום ללילה. עוד כרטיסי רכיבים נכנסו לספר המהנדס.`},{n:4,title:`מוסך המרוצים`,sub:`להתניע בקוד ולסובב גלגלים`,missions:ry,finale:`סיימתם את סיפור 4! מכונית המרוץ מותנעת בקוד, והגלגלים מסתובבים לפי המקשים. למדתם סריקת מטריצה, PWM וספק נפרד למנוע.`},{n:5,title:`כדורגל, שער!`,sub:`חיישן קו שער ואורות אצטדיון`,missions:ay,finale:`סיימתם את סיפור 5! השער נספר, לוח התוצאות זוהר, והאצטדיון מואר. למדתם חיישן אור, חוט נתונים אחד ותקציב זרם.`},{n:6,title:`שדרן האצטדיון`,sub:`הקהל שואג ושיר השער מתנגן`,missions:sg,finale:`סיימתם את סיפור 6! האצטדיון מדבר בקול גדול: מדדתם רעש עם מיקרופון, דיברתם ב-UART עם נגן, והבנתם למה רמקול צריך מגבר.`},{n:7,title:`הבית שמרגיש אותך`,sub:`אור שנדלק כשמישהו בחדר`,missions:C1,finale:`סיימתם את סיפור 7! הבית של משפחת כהן מרגיש אנשים, גם כשהם יושבים בשקט, ולמדתם UART, I2C ואת ההבדל בין 3.3V ל-5V.`},{n:8,title:`משלחת לקוטב`,sub:`תחנת מזג אוויר אלחוטית`,missions:n0,finale:`סיימתם את סיפור 8! תחנת הקוטב עובדת: למדתם שה-ESP-01s צריך 3.3V בלבד, מה עושה מייצב מתח, ואיך Wi-Fi שולח מספרים בלי חוטים.`}],sy=[{n:2,title:`החממה על מאדים`,sub:`להציל את הצמחים`},{n:3,title:`אזעקה בחניון הלילי`,sub:`לשמור על המכוניות`},{n:4,title:`מוסך המרוצים`,sub:`להתניע בקוד ולסובב גלגלים`},{n:5,title:`כדורגל, שער!`,sub:`חיישן קו שער ואורות אצטדיון`},{n:6,title:`שדרן האצטדיון`,sub:`הקהל שואג ושיר השער מתנגן`},{n:7,title:`הבית שמרגיש אותך`,sub:`אור שנדלק כשמישהו בחדר`},{n:8,title:`משלחת לקוטב`,sub:`תחנת מזג אוויר אלחוטית`}].filter(e=>!oy.some(t=>t.n===e.n)),cy=oy.flatMap(e=>e.missions),ly=class{parent=new Map;find(e){this.parent.has(e)||this.parent.set(e,e);let t=e;for(;this.parent.get(t)!==t;)t=this.parent.get(t);let n=e;for(;this.parent.get(n)!==t;){let e=this.parent.get(n);this.parent.set(n,t),n=e}return t}union(e,t){let n=this.find(e),r=this.find(t);n!==r&&this.parent.set(n,r)}},uy=[`ld2410c`,`oled`,`esp01s`,`dht22`,`ams1117`],dy=/^GPIO\d+$/,fy=30,py=2,my=.03,hy=class{c;uf=new ly;sources=[];elements=[];amsHot={};constructor(e){this.c=e;for(let t of e.parts)t.kind===`uno`&&(this.uf.union(L(t.id,`GND1`),L(t.id,`GND2`)),this.uf.union(L(t.id,`GND2`),L(t.id,`GND3`)));for(let t of e.wires)this.uf.union(t.a,t.b);for(let t of e.parts)t.kind===`esp32`?(this.addSrc(t.id,`5V`,5),this.addSrc(t.id,`3V3`,3.3),this.addSrc(t.id,`GND`,0)):t.kind===`uno`&&(this.addSrc(t.id,`5V`,5),this.addSrc(t.id,`3V3`,3.3,!0),this.addSrc(t.id,`VIN`,12),this.addSrc(t.id,`GND1`,0));for(let t of e.parts.filter(e=>e.kind===`ams1117`)){let e=this.maxVolts(this.net(t.id,`VIN`)),n=this.isGround(this.net(t.id,`GND`));if(this.amsHot[t.id]=n&&e!==null&&e>=8,n&&e!==null&&e>0){let n=e>=4.4?3.3:Math.max(0,e-1.1);this.addSrc(t.id,`VOUT`,n)}}for(let t of e.parts){let e=bc(t.kind);e===null?t.kind===`led`&&this.elements.push({type:`LED`,id:t.id,a:this.net(t.id,`A`),c:this.net(t.id,`C`)}):this.elements.push({type:`R`,id:t.id,a:this.net(t.id,`1`),b:this.net(t.id,`2`),ohms:e})}}addSrc(e,t,n,r=!1){this.sources.push({net:this.uf.find(L(e,t)),volts:n,part:e,weak:r})}net(e,t){return this.uf.find(L(e,t))}linked(e,t,n,r){return this.net(e,t)===this.net(n,r)}parts(e){return this.c.parts.filter(t=>t.kind===e)}first(e){return this.c.parts.find(t=>t.kind===e)}pinsLikeThis(e,t,n){let r=this.net(e,t),i=this.c.parts.find(e=>e.id===n)?.kind;return i?I[i].pins.filter(e=>this.net(n,e.id)===r).map(e=>e.id):[]}srcsOn(e){return this.sources.filter(t=>t.net===e)}maxVolts(e){let t=this.srcsOn(e);return t.length?Math.max(...t.map(e=>e.volts)):null}conflict(e){return new Set(this.srcsOn(e).map(e=>e.volts)).size>1}isGround(e){return this.srcsOn(e).some(e=>e.volts===0)}isWeak(e){return this.srcsOn(e).some(e=>e.weak)}voltsAt(e,t){return this.maxVolts(this.net(e,t))}groundedAt(e,t){return this.isGround(this.net(e,t))}state(e){let t=this.c.parts.find(t=>t.id===e);if(!t)return`off`;switch(t.kind){case`esp32`:case`uno`:return`ok`;case`ld2410c`:{let t=this.voltsAt(e,`VCC`);return!this.groundedAt(e,`GND`)||t===null||t<=0?`off`:t>=4.5&&t<=5.6?`ok`:`low`}case`oled`:{let t=this.voltsAt(e,`3V3`),n=this.voltsAt(e,`VIN`);return this.groundedAt(e,`GND`)&&(t!==null&&t>=3&&t<=3.6||n!==null&&n>=4.5&&n<=5.6)?`ok`:`off`}case`esp01s`:{let t=this.voltsAt(e,`VCC`);return!this.groundedAt(e,`GND`)||t===null||t<=0?`off`:t<3?`low`:t>3.6?`off`:this.isWeak(this.net(e,`VCC`))?`weak`:`ok`}case`dht22`:{let t=this.voltsAt(e,`VCC`);return!this.groundedAt(e,`GND`)||t===null?`off`:t>=3&&t<=5.6?`ok`:t>5.6?`off`:`low`}case`ams1117`:return this.maxVolts(this.net(e,`VOUT`))?`ok`:`off`;default:return`ok`}}driverVolts(){let e=[];for(let t of this.c.parts)if(t.kind===`dht22`&&this.state(t.id)===`ok`&&e.push({net:this.net(t.id,`DATA`),volts:this.voltsAt(t.id,`VCC`)??0,part:t.id}),t.kind===`ld2410c`&&this.state(t.id)===`ok`)for(let n of[`TX`,`OUT`])e.push({net:this.net(t.id,n),volts:3.3,part:t.id});return e}faults(){let e=[],t=t=>{e.some(e=>e.partId===t.partId&&e.reason===t.reason)||e.push(t)};for(let e of this.sources)if(this.conflict(e.net)){let n=this.srcsOn(e.net).map(e=>e.volts).includes(0)?`קצר! חיברתם חוט ישר בין חשמל ל-GND, בלי שום רכיב בדרך.`:`קצר! חיברתם יחד שני פינים של חשמל במתחים שונים (למשל 5V ו-3.3V).`;t({partId:e.part,reason:`short`,message:n})}let n=this.driverVolts();for(let e of this.c.parts){let r=I[e.kind].pins;if(e.kind===`esp32`)for(let i of r){if(i.id===`5V`||i.role===`gnd`)continue;let r=this.voltsAt(e.id,i.id),a=n.some(t=>t.net===this.net(e.id,i.id)&&t.volts>=4.5);(r!==null&&r>=4.5||a)&&t({partId:e.id,reason:`pin-overload`,message:`ה-ESP32-C3 SuperMini נשרף: הגיעו 5V לפין שעובד ב-3.3V בלבד.`})}if(e.kind===`esp01s`)for(let i of r){if(i.role===`gnd`)continue;let r=this.voltsAt(e.id,i.id),a=n.some(t=>t.net===this.net(e.id,i.id)&&t.volts>=4.5);(r!==null&&r>=4.5||a)&&t({partId:e.id,reason:`pin-overload`,message:i.id===`VCC`?`ה-ESP-01s נשרף: חיברתם אותו ל-5V או יותר, והוא עובד ב-3.3V בלבד.`:`ה-ESP-01s נשרף: הגיעו 5V לפין שלו, והוא עובד ב-3.3V בלבד.`})}if(e.kind===`ld2410c`){let n=this.voltsAt(e.id,`VCC`),r=this.voltsAt(e.id,`GND`);this.groundedAt(e.id,`VCC`)&&r!==null&&r>=3&&t({partId:e.id,reason:`reverse-power`,message:`הרדאר התחמם ועלה ממנו עשן: חיברתם את ה-5V וה-GND הפוך.`}),n!==null&&n>=8&&t({partId:e.id,reason:`pin-overload`,message:`הרדאר נשרף: קיבל 12V והוא צריך 5V.`})}if(e.kind===`oled`){let n=this.voltsAt(e.id,`3V3`),r=this.voltsAt(e.id,`VIN`),i=this.voltsAt(e.id,`GND`);(this.groundedAt(e.id,`3V3`)||this.groundedAt(e.id,`VIN`))&&i!==null&&i>=3&&t({partId:e.id,reason:`reverse-power`,message:`המסך התחמם ועלה ממנו עשן: חיברתם את החשמל וה-GND הפוך.`}),n!==null&&n>=4.5&&t({partId:e.id,reason:`pin-overload`,message:`המסך נשרף: חיברתם 5V לפין 3V3 שלו. בפין הזה מותר רק 3.3V (5V מחברים לפין VIN).`}),r!==null&&r>=8&&t({partId:e.id,reason:`pin-overload`,message:`המסך נשרף: קיבל 12V.`})}if(e.kind===`esp01s`){let n=this.voltsAt(e.id,`GND`);this.groundedAt(e.id,`VCC`)&&n!==null&&n>=3&&t({partId:e.id,reason:`reverse-power`,message:`ה-ESP-01s התחמם ועלה ממנו עשן: חיברתם את ה-VCC וה-GND הפוך.`})}if(e.kind===`dht22`){let n=this.voltsAt(e.id,`VCC`),r=this.voltsAt(e.id,`GND`);this.groundedAt(e.id,`VCC`)&&r!==null&&r>=3&&t({partId:e.id,reason:`reverse-power`,message:`החיישן התחמם ועלה ממנו עשן: חיברתם את ה-VCC וה-GND הפוך.`}),n!==null&&n>=8&&t({partId:e.id,reason:`pin-overload`,message:`החיישן נשרף: קיבל 12V.`})}if(e.kind===`ams1117`){let n=this.voltsAt(e.id,`GND`);this.groundedAt(e.id,`VIN`)&&n!==null&&n>=3&&t({partId:e.id,reason:`reverse-power`,message:`המייצב התחמם ועלה ממנו עשן: חיברתם את ה-VIN וה-GND הפוך.`}),this.amsHot[e.id]&&t({partId:e.id,reason:`pin-overload`,message:`המייצב התחמם מאוד ועלה ממנו עשן: נתתם לו 12V. הוא "שורף" את ההפרש כחום, ומתאים לכניסה של כ-5V.`})}}return e}paths(e){let t=[],n=(e,r,i)=>{if(this.isGround(e))t.push([...r]);else for(let t of this.elements){let a=null;(a=t.type===`R`?t.a===e?t.b:t.b===e?t.a:null:t.a===e?t.c:null)===null||i.has(a)||(i.add(a),r.push(t),n(a,r,i),r.pop(),i.delete(a))}};return n(e,[],new Set([e])),t}gpioNets(){let e=[];for(let t of this.parts(`esp32`))for(let n of I.esp32.pins)dy.test(n.id)&&e.push({pin:n.id,net:this.net(t.id,n.id)});return e}unprotectedLeds(){let e=new Set,t=[...this.gpioNets().map(e=>e.net),...this.sources.filter(e=>e.volts>0).map(e=>e.net)];for(let n of t)for(let t of this.paths(n)){let n=t.some(e=>e.type===`LED`),r=t.some(e=>e.type===`R`);if(n&&!r)for(let n of t)n.type===`LED`&&e.add(n.id)}return e}ledBrightness(e){let t={},n=[],r=[];for(let t of this.gpioNets())e.includes(t.pin)&&r.push({net:t.net,volts:3.3,rout:fy});for(let e of this.sources)e.volts>0&&r.push({net:e.net,volts:e.volts,rout:1});for(let e of r)for(let r of this.paths(e.net)){let i=r.filter(e=>e.type===`LED`);if(!i.length)continue;let a=r.reduce((e,t)=>e+(t.type===`R`?t.ohms:0),0)+e.rout,o=e.volts-i.length*py,s=o>0?o/a:0;for(let e of i)t[e.id]=(t[e.id]??0)+s;if(s>my)for(let e of i)n.push({partId:e.id,reason:`no-resistor`,message:`הלד נשרף! עבר בו יותר מדי חשמל כי לא היה נגד שמגביל אותו.`})}let i={};for(let e of this.parts(`led`)){let n=t[e.id]??0;i[e.id]=n<=0?0:Math.min(1,Math.sqrt(n/.012))}return{led:i,smoke:n}}ledPathFrom(e){let t=1/0;for(let n of this.gpioNets().filter(t=>t.pin===e))for(let e of this.paths(n.net))e.some(e=>e.type===`LED`)&&(t=Math.min(t,e.reduce((e,t)=>e+(t.type===`R`?t.ohms:0),0)));return{exists:t!==1/0,minOhms:t}}},gy=e=>new hy(e);function _y(e){let t=new hy(e),n=[],r=t.faults(),i=new Set;for(let t of e.wires)i.add(t.a),i.add(t.b);let a=e.parts.filter(e=>!I[e.kind].pins.some(t=>i.has(L(e.id,t.id))));n.push({id:`wired`,title:`כל הרכיבים מחוברים בחוט`,ok:a.length===0,hint:a.length?`עוד לא חיברתם חוט ל: ${a.map(e=>I[e.kind].name).join(`, `)}.`:``});let o=e.parts.filter(e=>uy.includes(e.kind)),s=o.filter(e=>!t.groundedAt(e.id,`GND`));n.push({id:`gnd`,title:`GND מחובר`,ok:s.length===0,hint:`החשמל חייב לחזור ל-GND כדי לסגור מעגל. חברו את פין GND של ${s.map(e=>I[e.kind].name).join(`, `)} לפין GND של הבקר.`});let c={ld2410c:[`VCC`],oled:[`3V3`,`VIN`],esp01s:[`VCC`],dht22:[`VCC`],ams1117:[`VIN`]},l=o.filter(e=>!c[e.kind].some(n=>(t.voltsAt(e.id,n)??0)>0));n.push({id:`power`,title:`מגיע חשמל לכל הרכיבים`,ok:l.length===0,hint:`עוד לא מגיע מתח אל ${l.map(e=>I[e.kind].name).join(`, `)}. חברו את פין ההזנה שלו לפין חשמל של הבקר או של המייצב.`});let u=r.some(e=>e.reason===`short`);if(n.push({id:`short`,title:`אין קצר`,ok:!u,hint:`חוט מחבר ישר בין חשמל ל-GND, או בין שני מתחים שונים. זה קצר! החשמל עובר בלי שום רכיב בדרך.`}),e.parts.some(e=>e.kind===`led`)){let e=t.unprotectedLeds();n.push({id:`resistor`,title:`כל לד מוגן בנגד`,ok:e.size===0,hint:`יש לד שמחובר בלי נגד בדרך. בלי נגד עובר בלד יותר מדי חשמל והוא נשרף. הוסיפו נגד בין הפין ללד (או בין הלד ל-GND).`});for(let t of e)r.push({partId:t,reason:`no-resistor`,message:`הלד נשרף! עבר בו יותר מדי חשמל כי לא היה נגד שמגביל אותו.`})}let d=r.filter(e=>e.reason===`pin-overload`||e.reason===`reverse-power`);return n.push({id:`volts`,title:`כל רכיב מקבל את המתח שמתאים לו`,ok:d.length===0,hint:d[0]?.message??``}),{items:n,smoke:r,ok:n.every(e=>e.ok)&&r.length===0}}var vy=[244,243,242,241],yy=[248,247,246,245],by=13,Y=e=>[e&255,e>>8&255];function xy(e){return Uint8Array.from([...vy,...Y(by),2,170,e.state,...Y(e.movingCm),e.movingEnergy,...Y(e.staticCm),e.staticEnergy,...Y(e.detectionCm),85,0,...yy])}var X=class{buf=[];push(e){let t=[];for(let n of e){for(this.buf.push(n);this.buf.length>0&&!this.isPrefixOfHead();)this.buf.shift();let e=vy.length+2+by+yy.length;if(this.buf.length===e){let n=this.buf,r=yy.every((t,r)=>n[e-yy.length+r]===t),i=n[4]===by&&n[5]===0;r&&i&&n[6]===2&&n[7]===170&&t.push({state:n[8]&3,movingCm:n[9]|n[10]<<8,movingEnergy:n[11],staticCm:n[12]|n[13]<<8,staticEnergy:n[14],detectionCm:n[15]|n[16]<<8}),this.buf=[]}}return t}isPrefixOfHead(){let e=Math.min(this.buf.length,vy.length);for(let t=0;t<e;t++)if(this.buf[t]!==vy[t])return!1;return!0}};function Z(e,t){let n=Math.max(0,Math.min(600,Math.round(t)));return e===`moving`?{state:1,movingCm:n,movingEnergy:70,staticCm:0,staticEnergy:0,detectionCm:n}:e===`still`?{state:2,movingCm:0,movingEnergy:0,staticCm:n,staticEnergy:60,detectionCm:n}:{state:0,movingCm:0,movingEnergy:0,staticCm:0,staticEnergy:0,detectionCm:0}}var Q=e=>e.split(`/`),Sy={" ":Q(`...../...../...../...../...../...../.....`),0:Q(`.###./#...#/#..##/#.#.#/##..#/#...#/.###.`),1:Q(`..#../.##../..#../..#../..#../..#../.###.`),2:Q(`.###./#...#/....#/...#./..#../.#.../#####`),3:Q(`.###./#...#/....#/..##./....#/#...#/.###.`),4:Q(`...#./..##./.#.#./#..#./#####/...#./...#.`),5:Q(`#####/#..../####./....#/....#/#...#/.###.`),6:Q(`..##./.#.../#..../####./#...#/#...#/.###.`),7:Q(`#####/....#/...#./..#../.#.../.#.../.#...`),8:Q(`.###./#...#/#...#/.###./#...#/#...#/.###.`),9:Q(`.###./#...#/#...#/.####/....#/...#./.##..`),A:Q(`.###./#...#/#...#/#####/#...#/#...#/#...#`),B:Q(`####./#...#/#...#/####./#...#/#...#/####.`),C:Q(`.###./#...#/#..../#..../#..../#...#/.###.`),D:Q(`###../#..#./#...#/#...#/#...#/#..#./###..`),E:Q(`#####/#..../#..../####./#..../#..../#####`),F:Q(`#####/#..../#..../####./#..../#..../#....`),G:Q(`.###./#...#/#..../#.###/#...#/#...#/.####`),H:Q(`#...#/#...#/#...#/#####/#...#/#...#/#...#`),I:Q(`.###./..#../..#../..#../..#../..#../.###.`),J:Q(`..###/...#./...#./...#./...#./#..#./.##..`),K:Q(`#...#/#..#./#.#../##.../#.#../#..#./#...#`),L:Q(`#..../#..../#..../#..../#..../#..../#####`),M:Q(`#...#/##.##/#.#.#/#.#.#/#...#/#...#/#...#`),N:Q(`#...#/##..#/#.#.#/#..##/#...#/#...#/#...#`),O:Q(`.###./#...#/#...#/#...#/#...#/#...#/.###.`),P:Q(`####./#...#/#...#/####./#..../#..../#....`),Q:Q(`.###./#...#/#...#/#...#/#.#.#/#..#./.##.#`),R:Q(`####./#...#/#...#/####./#.#../#..#./#...#`),S:Q(`.####/#..../#..../.###./....#/....#/####.`),T:Q(`#####/..#../..#../..#../..#../..#../..#..`),U:Q(`#...#/#...#/#...#/#...#/#...#/#...#/.###.`),V:Q(`#...#/#...#/#...#/#...#/#...#/.#.#./..#..`),W:Q(`#...#/#...#/#...#/#.#.#/#.#.#/##.##/#...#`),X:Q(`#...#/#...#/.#.#./..#../.#.#./#...#/#...#`),Y:Q(`#...#/#...#/.#.#./..#../..#../..#../..#..`),Z:Q(`#####/....#/...#./..#../.#.../#..../#####`),".":Q(`...../...../...../...../...../..##./..##.`),":":Q(`...../..##./..##./...../..##./..##./.....`),"-":Q(`...../...../...../#####/...../...../.....`),"%":Q(`##..#/##..#/...#./..#../.#.../#..##/#..##`),"/":Q(`....#/....#/...#./..#../.#.../#..../#....`),"!":Q(`..#../..#../..#../..#../..#../...../..#..`),"°":Q(`.##../#..#./#..#./.##../...../...../.....`),"?":Q(`.###./#...#/....#/...#./..#../...../..#..`)},Cy=class{px=new Uint8Array(8192);clear(){this.px.fill(0)}set(e,t,n=!0){e<0||t<0||e>=128||t>=64||(this.px[t*128+e]=+!!n)}text(e,t,n,r=1){let i=t;for(let t of e.toUpperCase()){let e=Sy[t]??Sy[`?`];for(let t=0;t<7;t++)for(let a=0;a<5;a++)if(e[t][a]===`#`)for(let e=0;e<r;e++)for(let o=0;o<r;o++)this.set(i+a*r+o,n+t*r+e);i+=6*r}return i-t}get litCount(){let e=0;for(let t of this.px)e+=t;return e}asciiRow(e){let t=``;for(let n=0;n<128;n++)t+=this.px[e*128+n]?`#`:`.`;return t}toRgba(e=[255,255,255]){let t=new Uint8ClampedArray(32768);for(let n=0;n<this.px.length;n++){let r=this.px[n]===1;t[n*4]=r?e[0]:0,t[n*4+1]=r?e[1]:0,t[n*4+2]=r?e[2]:0,t[n*4+3]=255}return t}},wy=()=>({presence:`none`,distanceCm:150,tempC:22,humidity:45}),Ty={radarOut:`GPIO4`,led:`GPIO3`,uartRx:`GPIO20`,uartTx:`GPIO21`,sda:`GPIO8`,scl:`GPIO9`,dht:`IO2`},Ey=10,e2=100,t2=2e3,n2=200,r2=e=>e===0?`EMPTY`:e===1?`MOVING`:e===2?`STILL`:`MOVING`,i2=class{circuit;cfg;world;t=0;acc=0;serial=[];base=[];obs={};smoke;lastSeenAt=-1e9;nextFrameAt=0;parser=new X;last=null;frames=0;lastPrintAt=-1e9;noDataSaid=!1;radarActive=!1;ledLevels={};litSince=-1;unlitSince=-1;everLit=!1;pirHoldUntil=0;pirSees=!1;boolSince={};fb=new Cy;oledStamp=0;oledOn=!1;shownState=``;nextDrawAt=0;est=`off`;activityUntil=0;nextSendAt=0;temps=[];bootSaid=new Set;lastCycle=-1;constructor(e,t){this.circuit=e,this.cfg=t,this.world=gy(e),this.smoke=this.world.faults(),t.mode.startsWith(`radar`)&&this.say(`ESP32-C3 BOOT`)}say(e){this.serial.push(e),this.serial.length>7&&this.serial.shift()}step(e,t){for(this.acc+=Math.min(e,1e3);this.acc>=Ey;)this.acc-=Ey,this.t+=Ey,this.smoke.length||(this.cfg.mode.startsWith(`radar`)?this.tickRadar(t):this.tickPolar(t))}held(e,t,n){return t?(this.boolSince[e]??=this.t,this.t-this.boolSince[e]>=n):(delete this.boolSince[e],!1)}tickRadar(e){let t=this.world,n=t.first(`ld2410c`),r=t.first(`esp32`);if(!n||!r)return;let i=t.state(n.id)===`ok`;this.radarActive=i;let a=e.presence!==`none`;a&&(this.lastSeenAt=this.t),e.presence===`moving`&&(this.pirHoldUntil=this.t+1500),this.pirSees=this.t<this.pirHoldUntil;let o=[],s=!1;this.cfg.mode===`radar-out-led`?((s=i&&(a||this.t-this.lastSeenAt<t2)&&t.linked(n.id,`OUT`,r.id,Ty.radarOut))&&o.push(Ty.led),this.t-this.lastPrintAt>=1e3&&(this.lastPrintAt=this.t,this.say(`RADAR OUT = ${s?`HIGH`:`LOW`}`))):(this.uartTick(n.id,r.id,i,e),this.cfg.mode===`radar-uart-led`&&this.last&&this.last.state!==0&&this.last.detectionCm<=n2&&o.push(Ty.led),this.cfg.mode===`radar-home`&&this.oledTick(r.id));let c=t.ledBrightness(o);this.ledLevels=c.led,c.smoke.length&&(this.smoke=c.smoke.slice(0,1)),this.radarObs(e)}uartTick(e,t,n,r){let i=this.world.linked(e,`TX`,t,Ty.uartRx);if(n&&this.t>=this.nextFrameAt){this.nextFrameAt=this.t+e2;let e=xy(Z(r.presence,r.distanceCm));if(i)for(let t of this.parser.push(e))this.last=t,this.frames++}if(this.t>=1500&&this.frames===0&&!this.noDataSaid&&(this.noDataSaid=!0,this.say(`NO DATA FROM RADAR`)),this.frames>0&&this.t-this.lastPrintAt>=500&&this.last){this.lastPrintAt=this.t;let e=this.last;this.say(e.state===0?`STATE=EMPTY`:`STATE=${r2(e.state)} DIST=${e.detectionCm}CM`)}}oledTick(e){let t=this.world,n=t.first(`oled`),r=!!n&&t.state(n.id)===`ok`&&t.linked(n.id,`SDA`,e,Ty.sda)&&t.linked(n.id,`SCL`,e,Ty.scl);if(this.t===Ey&&this.say(r?`I2C: OLED FOUND AT 0X3C`:`I2C: NO DEVICE AT 0X3C`),this.oledOn=r,!r||this.t<this.nextDrawAt)return;this.nextDrawAt=this.t+250;let i=this.fb;if(i.clear(),this.t<900)i.text(`HELLO`,34,22,3),this.shownState=``;else{let e=this.last,t=e?r2(e.state):`WAIT`;this.shownState=t,i.text(`HOME SENSOR`,4,2,1),i.text(t,4,16,3),i.text(e&&e.state!==0?`DIST ${e.detectionCm} CM`:`DIST --`,4,42,1),i.text(`UART 256000 / I2C 3C`,4,54,1)}this.oledStamp++}radarObs(e){let t=this.obs,n=Object.values(this.ledLevels).some(e=>e>.25);n?(this.litSince=this.litSince<0?this.t:this.litSince,this.unlitSince=-1,this.everLit=!0):(this.unlitSince=this.unlitSince<0?this.t:this.unlitSince,this.litSince=-1);let r=this.world.parts(`led`).length>0;this.cfg.mode===`radar-out-led`?(this.held(`onMoving`,n&&e.presence===`moving`,300)&&(t.ledOnMoving=!0),this.held(`onStill`,n&&e.presence===`still`,300)&&(t.ledOnStill=!0),this.everLit&&this.held(`offEmpty`,!n&&e.presence===`none`,300)&&(t.ledOffEmpty=!0)):this.cfg.mode===`radar-uart-led`?(this.frames>=5&&(t.uartData=!0),r&&this.held(`near`,n&&e.presence!==`none`&&e.distanceCm<=180,300)&&(t.ledNear=!0),r&&this.frames>=5&&this.held(`far`,!n&&e.presence!==`none`&&e.distanceCm>=250,600)&&(t.ledFar=!0)):(this.frames>=5&&(t.uartData=!0),this.oledOn&&this.fb.litCount>0&&(t.oledOn=!0),this.held(`shMov`,this.oledOn&&e.presence===`moving`&&this.shownState===`MOVING`,400)&&(t.oledMoving=!0),this.held(`shSt`,this.oledOn&&e.presence===`still`&&this.shownState===`STILL`,400)&&(t.oledStill=!0),this.held(`shEm`,this.oledOn&&e.presence===`none`&&this.shownState===`EMPTY`,400)&&(t.oledEmpty=!0))}tickPolar(e){let t=this.world,n=t.first(`esp01s`);if(!n)return;let r=t.state(n.id),i=this.t,a=`off`;if(r===`ok`)a=i<1e3?`booting`:i<3500?`connecting`:`online`;else if(r===`weak`){let e=i%2800;a=e<1e3?`booting`:e<2200?`connecting`:`resetting`;let t=Math.floor(i/2800);e>=2200&&this.lastCycle!==t&&(this.lastCycle=t,this.say(`BROWNOUT DETECTED! RESET`),this.obs.brownout=!0)}a!==this.est&&(this.est=a,a===`booting`&&!this.bootSaid.has(`boot`)&&(this.bootSaid.add(`boot`),this.say(`ESP-01S BOOT`)),a===`connecting`&&this.say(`WIFI: CONNECTING TO POLAR-BASE`),a===`online`&&(this.say(`WIFI: CONNECTED, IP 192.168.4.12`),this.nextSendAt=i+500)),a===`booting`&&r===`ok`&&i>400&&(this.obs.booted=!0),(a===`connecting`||a===`online`)&&(this.obs.booted=!0),a===`online`&&(this.obs.online=!0),this.cfg.mode===`polar-weather`&&a===`online`&&i>=this.nextSendAt&&(this.nextSendAt=i+2e3,this.readAndSend(n.id,e))}readAndSend(e,t){let n=this.world,r=n.first(`dht22`);if(!(r&&n.state(r.id)===`ok`&&n.linked(r.id,`DATA`,e,Ty.dht))){this.say(`DHT11 ERROR: NO DATA`);return}let i=Math.round(t.tempC),a=Math.round(t.humidity);if(i<0||i>50||a<20||a>90){this.say(`DHT11 ERROR: OUT OF RANGE`),this.obs.sawRangeError=!0;return}this.say(`T=${i}C H=${a}% -> SEND`),this.activityUntil=this.t+300;let o=Math.floor(this.t/6e4),s=Math.floor(this.t/1e3)%60;this.base.unshift(`${String(o).padStart(2,`0`)}:${String(s).padStart(2,`0`)}  טמפרטורה ${i}°C, לחות ${a}%`),this.base.length>5&&this.base.pop(),this.obs.gotReading=!0,this.temps.push(i),Math.max(...this.temps)-Math.min(...this.temps)>=5&&(this.obs.gotChange=!0)}snapshot(){let e=this.t,t=this.world.first(`esp01s`),n=!1;this.est===`booting`?n=Math.floor(e/120)%2==0:this.est===`connecting`?n=Math.floor(e/350)%2==0:this.est===`resetting`?n=Math.floor(e/60)%2==0:this.est===`online`&&(n=e<this.activityUntil);let r={},i=this.world.first(`oled`);return i&&this.oledOn&&(r[i.id]=this.fb.px),{t:e,led:this.ledLevels,oled:r,oledStamp:this.oledStamp,serial:[...this.serial],base:[...this.base],radarActive:this.radarActive,amsHot:{...this.world.amsHot},esp01:{id:t?.id??null,power:this.est!==`off`,activity:n,state:this.est},pirSees:this.pirSees,smoke:this.smoke,obs:{...this.obs}}}};function a2(e,t){let n=gy(e),r=Ty;if(t.mode.startsWith(`radar`)){let i=n.first(`ld2410c`),a=n.first(`esp32`);if(!i||!a)return null;let o=n.state(i.id);if(o===`low`)return`הרדאר מחובר ל-3.3V, וזה לא מספיק לו. הוא צריך 5V ויותר מ-200mA. ה-ESP32-C3 נותן 5V בפין 5V (משקע ה-USB-C).`;if(o===`off`)return`הרדאר לא מקבל חשמל. חברו את פין ה-5V שלו לפין 5V של ה-ESP32-C3, ואת GND שלו ל-GND.`;if(t.mode===`radar-out-led`){if(!n.linked(i.id,`OUT`,a.id,r.radarOut)){let e=n.pinsLikeThis(i.id,`OUT`,a.id)[0];return e?`התוכנה בודקת את פין ${r.radarOut}, אבל OUT של הרדאר מחובר ל-${e}. חברו אותו ל-${r.radarOut}.`:`התוכנה בודקת את פין ${r.radarOut}. חברו אליו את OUT של הרדאר.`}return o2(e,n,a.id)}if(!n.linked(i.id,`TX`,a.id,r.uartRx))return n.pinsLikeThis(i.id,`TX`,a.id).includes(r.uartTx)?`ב-UART מה שצד אחד שולח (TX) הצד השני מקבל (RX). חיברתם TX ל-TX (${r.uartTx}), וככה אף אחד לא מקשיב. חברו את TX של הרדאר ל-${r.uartRx} (RX) של ה-ESP32-C3.`:n.linked(i.id,`RX`,a.id,r.uartRx)?`ב-UART מה שצד אחד שולח (TX) הצד השני מקבל (RX). חיברתם RX ל-RX, ושני הצדדים רק מקשיבים. חברו את TX של הרדאר ל-${r.uartRx} (RX) של ה-ESP32-C3.`:`התוכנה מקשיבה לרדאר בפין ${r.uartRx} (RX). חברו אליו את TX של הרדאר.`;if(t.mode===`radar-uart-led`)return o2(e,n,a.id);let s=n.first(`oled`);if(s){if(n.state(s.id)!==`ok`)return`המסך לא מקבל חשמל. חברו את פין 3V3 שלו לפין 3V3 של ה-ESP32-C3, ואת GND ל-GND.`;if(n.linked(s.id,`SDA`,a.id,r.scl)||n.linked(s.id,`SCL`,a.id,r.sda))return`SDA ו-SCL הוחלפו. SDA של המסך הולך ל-${r.sda}, ו-SCL הולך ל-${r.scl}.`;if(!n.linked(s.id,`SDA`,a.id,r.sda))return`ב-I2C צריך שני חוטים. חברו את SDA של המסך ל-${r.sda}.`;if(!n.linked(s.id,`SCL`,a.id,r.scl))return`ב-I2C צריך שני חוטים. חברו את SCL של המסך ל-${r.scl}.`}return null}let i=n.first(`esp01s`);if(!i)return null;let a=n.state(i.id),o=n.first(`ams1117`);if(a===`weak`)return`ה-ESP-01s מחובר ישר לפין 3.3V של ה-Uno. הפין הזה חלש מדי: ESP-01s צורך בשיא כמה מאות מיליאמפר כשהוא שולח ב-Wi-Fi, והבקר מתאפס שוב ושוב. הזינו אותו דרך מייצב AMS1117 מ-5V.`;if(a===`low`)return`ה-ESP-01s מקבל מתח נמוך מדי ולכן לא מתעורר. בדקו שהמייצב מקבל כ-5V בכניסה (פין 5V של ה-Uno).`;if(a===`off`)return o&&!n.linked(o.id,`VOUT`,i.id,`VCC`)?`המייצב נותן 3.3V בפין VOUT. חברו אותו לפין VCC של ה-ESP-01s, ואת GND של ה-ESP-01s ל-GND.`:o&&n.state(o.id)===`off`?`המייצב לא מקבל חשמל. חברו את VIN שלו ל-5V של ה-Uno, ואת GND שלו ל-GND.`:`ה-ESP-01s לא מקבל חשמל. חברו את VCC שלו ל-VOUT של המייצב, ואת GND ל-GND.`;if(t.mode===`polar-weather`){let e=n.first(`dht22`);if(e){if(n.state(e.id)!==`ok`)return`החיישן לא מקבל חשמל. חברו את VCC שלו ל-VOUT של המייצב (3.3V), ואת GND ל-GND.`;if(!n.linked(e.id,`DATA`,i.id,r.dht))return`התוכנה קוראת את החיישן בפין ${r.dht}. חברו אליו את DATA של החיישן.`}}return null}function o2(e,t,n){let r=Ty.led;if(!e.wires.some(e=>e.a===`${n}.${r}`||e.b===`${n}.${r}`))return`התוכנה שולחת חשמל לפין ${r}, אבל לא מחובר אליו כלום. חברו לשם את הלד (דרך הנגד).`;let i=t.ledPathFrom(r);return i.exists?i.minOhms>=5e3?`הנגד גדול מדי, הוא כמעט לא נותן לחשמל לעבור. נסו נגד קטן יותר (220Ω).`:null:`הפין ${r} לא מגיע ללד, או שהלד לא חוזר ל-GND. הרגל הארוכה של הלד (A) צריכה להיות בצד של הפין. עקבו אחרי הדרך: פין, נגד, לד, GND.`}var s2=[{id:`none`,label:`החדר ריק`},{id:`moving`,label:`זזים`},{id:`still`,label:`יושבים בשקט`}];function c2({mission:e,circuit:t,onSuccess:n,onBack:r}){let i=e.esp,[a,o]=F.useState(wy()),s=F.useRef(a);s.current=a;let[c,l]=F.useState(null),[u,d]=F.useState(!1),[f,p]=F.useState(!1),m=F.useRef(!1),h=F.useMemo(()=>a2(t,i),[t,i]);F.useEffect(()=>{let r=new i2(t,i),a=0,o=performance.now(),c=o,u=0,d=!1,f=t=>{a=requestAnimationFrame(f),r.step(t-o,s.current),o=t;let i=r.snapshot();if((t-u>80||i.smoke.length)&&(u=t,l(i)),i.smoke.length){cancelAnimationFrame(a);return}let h={...bs(),esp:i.obs};!m.current&&e.goals.every(e=>e.done(h))&&(m.current=!0,setTimeout(()=>!d&&n(),1400)),!m.current&&t-c>6e3&&p(!0)};return a=requestAnimationFrame(f),()=>{d=!0,cancelAnimationFrame(a)}},[]);let g=c?.oledStamp??0,_=F.useMemo(()=>{if(!c||typeof ImageData>`u`)return null;let e=Object.keys(c.oled)[0];return e?{id:e,data:new ImageData(new Uint8ClampedArray(u2(c.oled[e])),128,64)}:null},[g,c&&Object.keys(c.oled).length]),v={};for(let e of t.parts)e.kind===`esp32`&&(v[e.id]={ledPower:!0}),e.kind===`ld2410c`&&(v[e.id]={active:!!c?.radarActive}),e.kind===`esp01s`&&(v[e.id]={power:!!c?.esp01.power,activity:!!c?.esp01.activity}),e.kind===`ams1117`&&(v[e.id]={hot:!!c?.amsHot?.[e.id]}),e.kind===`oled`&&_?.id===e.id&&(v[e.id]={imageData:_.data});let y={...bs(),esp:c?.obs??{}},b=e.goals.map(e=>e.done(y)),x=c?.smoke??[],S=i.scene===`room`;return W.jsxs(`div`,{style:{display:`grid`,gap:12},children:[W.jsxs(`details`,{className:`note esp-honest`,open:!0,children:[W.jsx(`summary`,{children:`הסימולציה של ESP מצומצמת`}),W.jsx(`p`,{style:{margin:`8px 0 0`},children:`אין בדפדפן אמולטור של ESP. המשחק לא מריץ את הקוד האמיתי שלו, אלא "מודל" שמתאר מה הקוד עושה, ובודק את החיבורים שלכם באמת: מתח, GND, פינים וכיווני UART. הנתונים של הרדאר והמסך מחושבים אחד-לאחד כמו במציאות, אבל זה לא ESP אמיתי. ב-Uno (סיפורים 1 עד 6) הסימולציה אמיתית.`})]}),x.length>0&&W.jsxs(`div`,{className:`note bad`,children:[W.jsx(`b`,{children:`עשן!`}),` `,x[0].message,W.jsx(`div`,{className:`row`,style:{marginTop:10},children:W.jsx(`button`,{className:`btn primary`,onClick:r,children:`חזרה ללוח, לתקן`})})]}),W.jsx(gh,{parts:t.parts,wires:t.wires,smoke:x,led:c?.led??{},partProps:v}),S?W.jsxs(`div`,{className:`panel tight`,children:[W.jsx(`b`,{children:`מה קורה בחדר?`}),W.jsx(`div`,{className:`esp-seg`,style:{marginTop:8},children:s2.map(e=>W.jsx(`button`,{className:a.presence===e.id?`on`:``,onClick:()=>o({...a,presence:e.id}),children:e.label},e.id))}),i.mode!==`radar-out-led`&&W.jsxs(`div`,{className:`esp-slider`,children:[W.jsxs(`label`,{children:[W.jsx(`span`,{children:`מרחק מהרדאר`}),W.jsx(`span`,{children:W.jsxs(`bdi`,{children:[a.distanceCm,` ס"מ`]})})]}),W.jsx(`input`,{type:`range`,min:30,max:600,step:10,value:a.distanceCm,onChange:e=>o({...a,distanceCm:Number(e.target.value)})})]}),i.mode===`radar-out-led`&&W.jsxs(`div`,{className:`row`,style:{marginTop:10},children:[W.jsxs(`span`,{className:`esp-chip${c?.radarActive&&a.presence!==`none`?` on`:``}`,children:[`רדאר: `,c?.radarActive?a.presence===`none`?`אין`:`מרגיש`:`כבוי`]}),W.jsxs(`span`,{className:`esp-chip${c?.pirSees?` on`:``}`,children:[`PIR רגיל: `,c?.pirSees?`מרגיש`:`לא מרגיש`]})]})]}):i.mode===`polar-weather`?W.jsxs(`div`,{className:`panel tight`,children:[W.jsx(`b`,{children:`האוהל המחומם בקוטב`}),W.jsxs(`div`,{className:`esp-slider`,children:[W.jsxs(`label`,{children:[W.jsx(`span`,{children:`טמפרטורה`}),W.jsx(`span`,{children:W.jsxs(`bdi`,{children:[a.tempC,`°C`]})})]}),W.jsx(`input`,{type:`range`,min:-10,max:45,step:1,value:a.tempC,onChange:e=>o({...a,tempC:Number(e.target.value)})})]}),W.jsxs(`div`,{className:`esp-slider`,children:[W.jsxs(`label`,{children:[W.jsx(`span`,{children:`לחות`}),W.jsx(`span`,{children:W.jsxs(`bdi`,{children:[a.humidity,`%`]})})]}),W.jsx(`input`,{type:`range`,min:10,max:95,step:1,value:a.humidity,onChange:e=>o({...a,humidity:Number(e.target.value)})})]}),(a.tempC<0||a.tempC>50||a.humidity<20||a.humidity>90)&&W.jsx(`div`,{className:`note`,style:{marginTop:8},children:`ה-DHT11 מודד רק בין 0° ל-50° ולחות בין 20% ל-90% — מחוץ לטווח הזה הוא מחזיר שגיאה ולא שולח לתחנת הבסיס.`})]}):null,W.jsxs(`div`,{className:`panel tight`,children:[W.jsx(`b`,{children:`מה ה-ESP כותב (Serial)`}),W.jsx(`div`,{className:`esp-term`,style:{marginTop:6},children:(c?.serial??[]).join(`
`)})]}),i.mode===`polar-weather`&&W.jsxs(`div`,{className:`panel tight`,children:[W.jsx(`b`,{children:`תחנת הבסיס מקבלת`}),W.jsxs(`div`,{className:`esp-base`,style:{marginTop:6},children:[(c?.base??[]).length===0&&W.jsx(`span`,{className:`muted`,children:`עוד לא הגיע כלום…`}),(c?.base??[]).map((e,t)=>W.jsx(`div`,{children:e},t))]})]}),i.mode===`polar-boot`&&W.jsxs(`div`,{className:`panel tight`,children:[W.jsx(`b`,{children:`מצב הבקר: `}),W.jsx(`span`,{className:`esp-chip${c?.esp01.state===`online`?` on`:``}`,children:l2[c?.esp01.state??`off`]})]}),W.jsx(`ul`,{className:`goals`,children:e.goals.map((e,t)=>W.jsxs(`li`,{className:b[t]?`ok`:``,children:[W.jsx(`span`,{className:`mark`,children:b[t]?`✓`:``}),e.text]},e.id))}),(f||u)&&h&&!m.current&&x.length===0&&W.jsxs(`div`,{className:`note`,children:[W.jsx(`b`,{children:`רמז:`}),` `,h]}),u&&!h&&W.jsx(`div`,{className:`note`,children:i.mode===`polar-boot`?`החיבורים נראים תקינים. חכו כמה שניות שהבקר יתעורר ויתחבר ל-Wi-Fi.`:`החיבורים נראים תקינים. נסו להזיז את המחוונים ולחכות כמה שניות.`}),W.jsxs(`div`,{className:`row`,children:[W.jsx(`button`,{className:`btn ghost grow`,onClick:()=>d(!0),children:`משהו לא עובד?`}),W.jsx(`button`,{className:`btn ghost grow`,onClick:r,children:`חזרה ללוח`})]})]})}var l2={off:`כבוי`,booting:`מתעורר…`,connecting:`מתחבר ל-Wi-Fi…`,online:`מחובר ל-Wi-Fi!`,resetting:`התאפס! (חסר חשמל)`};function u2(e){let t=Array(e.length*4);for(let n=0;n<e.length;n++){let r=e[n]?255:0;t[n*4]=r,t[n*4+1]=r,t[n*4+2]=r,t[n*4+3]=255}return t}function d2(e){return e.some(e=>mg(e.kind).length>0)}function f2({parts:e,values:t,onChange:n,readouts:r=[],notice:i}){let a=e.filter(e=>mg(e.kind).length>0);return a.length?W.jsxs(`div`,{className:`panel tight sliders`,children:[W.jsx(`b`,{children:`הסביבה של המוצר (מזיזים כדי לבדוק)`}),a.map(e=>mg(e.kind).map(r=>{let i=t[e.id]?.[r.id]??r.value;return W.jsxs(`div`,{className:`slider-row`,children:[W.jsxs(`div`,{className:`slider-top`,children:[W.jsx(`span`,{children:r.label}),r.type===`range`&&W.jsxs(`bdi`,{className:`slider-val`,children:[i,r.unit??``]})]}),r.type===`range`?W.jsxs(`div`,{className:`slider-line`,children:[W.jsx(`small`,{children:r.lowText}),W.jsx(`input`,{type:`range`,min:r.min,max:r.max,step:r.step,value:i,"aria-label":`${r.label} (${I[e.kind].name})`,onChange:t=>n(e.id,r.id,Number(t.target.value))}),W.jsx(`small`,{children:r.highText})]}):W.jsxs(`button`,{className:`btn small togglebtn${i>=1?` on`:``}`,"aria-pressed":i>=1,onClick:()=>n(e.id,r.id,i>=1?0:1),children:[i>=1?r.highText:r.lowText,` (לחיצה מחליפה)`]})]},`${e.id}.${r.id}`)})),r.length>0&&W.jsx(`div`,{className:`readouts`,children:r.map(e=>W.jsxs(`span`,{children:[e.label,`: `,W.jsx(`bdi`,{children:e.value})]},e.label))}),i&&W.jsx(`div`,{className:`slider-notice`,children:i})]}):null}var p2=e=>e?e.reduce((e,t,n)=>e*31+(t.r<<16)+(t.g<<8)+t.b+n|0,7):0;function m2({mission:e,circuit:t,onSuccess:n,onBack:r}){let[i,a]=F.useState(!1),[o,s]=F.useState(null),[c,l]=F.useState({}),[u,d]=F.useState([]),[f,p]=F.useState(null),[m,h]=F.useState({}),[g,_]=F.useState({}),[v,y]=F.useState(bs()),[b,x]=F.useState(!1),[S,C]=F.useState(!1),[w,ee]=F.useState(0),[te,T]=F.useState(1),[ne,re]=F.useState(null),ie=e.ext,[E,ae]=F.useState(()=>hg(t)),[oe,se]=F.useState({props:{},readouts:[],notice:null}),ce=F.useRef(E),le=F.useRef({}),ue=F.useRef(t);ue.current=t;let de=F.useRef(!1),fe=F.useRef(!1),pe=t.parts.find(e=>e.kind===`button`)?.id,me=e.sensors,he=F.useMemo(()=>yl(t,e.program.spec)??me?.hint?.(t)??null,[t,e]),ge=(e,t)=>{le.current={...le.current,[e]:t},_(le.current)};F.useEffect(()=>{let r=0,i=!1,o=bs(),c=!1,u=null,f=``,m={};return fetch(`./firmware/${e.program.hex}.hex`).then(e=>{if(!e.ok)throw Error(`לא נמצא קובץ התוכנה`);return e.text()}).then(s=>{if(i)return;let g=new wp(s,{wsPin:e.program.wsPin}),_=ie?ie.start(g,ue.current):null,v=``,b=!ie&&t_(t)?new e_(g,t.parts.some(e=>e.kind===`lcd1602`)):null;a(!0);let x=performance.now(),S=x,w=t=>{r=requestAnimationFrame(w);let a=Math.min(t-x,50);if(x=t,de.current)return;_?.beforeRun(le.current);let s=g.timeMs;g.run(a*xp/1e3,10);let te=g.timeMs-s;a>0&&T(e=>Math.round((e*.9+te/a*.1)*100)/100);let ne=ue.current;b?.update(ne,ce.current);let ie=g.pinStates(),E=gl(ne,{pins:ie,pressed:le.current});for(let e of Cp){if(ie[e]!==`in`||_?.ownedPins.has(e)||b?.claims(e))continue;let t=!E.inputLow[e];m[e]!==t&&(g.setInput(e,t),m[e]=t)}if(_){o.extra||={};let e=_.afterRun({sim:g,ev:E,simDtMs:te,extra:o.extra});e.smoke?.length&&E.smoke.push(...e.smoke),e.rev!==v&&(v=e.rev,re(e))}if(E.smoke.length){de.current=!0,d(E.smoke),l(E.led);return}let ae=Object.values(E.led).some(e=>e>.25),oe=Object.values(le.current).some(Boolean);ae&&(o.litSeen=!0),ae&&!c&&o.blinks++,c=ae,b&&me?.observe&&me.observe(b.obsCtx(ce.current,ae),o.custom??={}),oe?(o.pressedEver=!0,u=null,ae&&(o.litWhilePressed=!0)):o.litWhilePressed&&(ae?u=null:u??=g.timeMs,u!==null&&g.timeMs-u>300&&(o.offAfterRelease=!0));let pe=ne.parts.filter(e=>e.kind===`matrix`),he={},ge=null,_e=0;for(let t of pe){let n=E.matrix[t.id],r=!!n&&n.powered&&n.dinPin===e.program.wsPin;he[t.id]=r,r&&g.matrixFrame&&(ge=g.matrixFrame,_e=ge.reduce((e,t)=>e+(t.r+t.g+t.b)/255*.02+.001,0),ge.some(e=>e.g>0&&e.r===0)&&(o.greenSeen=!0),ge.some(e=>e.r>0&&e.g===0)&&(o.redSeen=!0))}let ve=JSON.stringify([E.led,he,p2(ge),le.current,o,b?.stamp,ce.current,b?.adc]);ve!==f&&(f=ve,l(E.led),h(he),p(ge),ee(_e),y({...o}),b&&se({props:b.runtimeProps(ne,ce.current),readouts:Object.entries(b.adc).map(([e,t])=>({label:`הקריאה ב-${e}`,value:`${t} מתוך 1023`})),notice:b.pirWarming?`חיישן התנועה מתחמם… (במציאות זה לוקח כדקה)`:null})),!fe.current&&e.goals.every(e=>e.done(o))&&(fe.current=!0,setTimeout(()=>!i&&n(),1400)),!fe.current&&t-S>5e3&&C(!0)};r=requestAnimationFrame(w)}).catch(e=>s(String(e.message??e))),()=>{i=!0,cancelAnimationFrame(r),de.current=!1}},[]);let _e=!ie&&t.parts.some(e=>e.kind===`matrix`),ve=e.goals.map(e=>e.done(v));return W.jsxs(`div`,{style:{display:`grid`,gap:12},children:[o&&W.jsx(`div`,{className:`note bad`,children:o}),!i&&!o&&W.jsx(`div`,{className:`note`,children:`טוענים את התוכנה לסימולטור…`}),u.length>0&&W.jsxs(`div`,{className:`note bad`,children:[W.jsx(`b`,{children:`עשן!`}),` `,u[0].message,W.jsx(`div`,{className:`row`,style:{marginTop:10},children:W.jsx(`button`,{className:`btn primary`,onClick:r,children:`חזרה ללוח, לתקן`})})]}),W.jsx(gh,{parts:t.parts,wires:t.wires,smoke:u,led:c,matrixFrame:f,matrixShow:{...m,...ne?.matrixShow},matrixFrames:ne?.matrixFrames,pressed:g,runtimeProps:{...ne?.runtime,...oe.props},onPress:e.hasButton?ge:void 0}),ie?.View&&W.jsx(ie.View,{view:ne?.view,pressed:g,press:ge}),d2(t.parts)&&W.jsx(f2,{parts:t.parts,values:E,readouts:oe.readouts,notice:oe.notice,onChange:(e,t,n)=>{ce.current={...ce.current,[e]:{...ce.current[e],[t]:n}},ae(ce.current)}}),_e&&W.jsxs(`div`,{className:`panel tight meter`,children:[W.jsx(`span`,{children:`זרם`}),W.jsx(`div`,{className:`bar`,children:W.jsx(`i`,{className:w>.5?`hot`:``,style:{width:`${Math.min(100,w/.5*100)}%`}})}),W.jsx(`span`,{children:W.jsxs(`bdi`,{children:[w.toFixed(2),`A`]})})]}),_e&&W.jsx(`p`,{className:`muted`,style:{fontSize:`.85rem`,margin:0},children:`כל 64 הלדים בלבן מלא היו צורכים כ-3.8A. לכן התוכנה מעמעמת אותם.`}),e.hasButton&&pe&&W.jsx(`button`,{className:`holdbtn${g[pe]?` down`:``}`,onPointerDown:e=>{try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}ge(pe,!0)},onPointerUp:()=>ge(pe,!1),onPointerCancel:()=>ge(pe,!1),onContextMenu:e=>e.preventDefault(),children:`לחיצה על הלחצן (מחזיקים)`}),W.jsx(`ul`,{className:`goals`,children:e.goals.map((e,t)=>W.jsxs(`li`,{className:ve[t]?`ok`:``,children:[W.jsx(`span`,{className:`mark`,children:ve[t]?`✓`:``}),e.text]},e.id))}),(S||b)&&he&&!fe.current&&u.length===0&&W.jsxs(`div`,{className:`note`,children:[W.jsx(`b`,{children:`רמז:`}),` `,he]}),b&&!he&&W.jsxs(`div`,{className:`note`,children:[`החיבורים נראים תקינים. `,e.hasButton?`נסו ללחוץ על הלחצן ולהחזיק אותו.`:d2(t.parts)?`נסו להזיז את המחוונים ולראות מה קורה.`:`חכו רגע, התוכנה רצה.`]}),i&&te<.6&&W.jsxs(`p`,{className:`muted`,style:{fontSize:`.8rem`,margin:0},children:[`הטלפון קצת איטי, אז הסימולטור רץ במהירות `,Math.round(te*100),`%.`]}),W.jsxs(`div`,{className:`row`,children:[W.jsx(`button`,{className:`btn ghost grow`,onClick:()=>x(!0),children:`משהו לא עובד?`}),W.jsx(`button`,{className:`btn ghost grow`,onClick:r,children:`חזרה ללוח`})]})]})}var h2=[{id:`scene`,name:`הסיפור`},{id:`choose`,name:`לבחור`},{id:`understand`,name:`להבין`},{id:`connect`,name:`לחבר`},{id:`load`,name:`תוכנה`},{id:`run`,name:`להפעיל`}],g2={choose:`scene`,understand:`choose`,connect:`understand`,load:`connect`,run:`connect`},_2=1;function v2(e){for(let t of e){let e=/^w(\d+)$/.exec(t.id);e&&(_2=Math.max(_2,Number(e[1])+1))}}function y2({missionId:e,onExit:t,onNextMission:n}){let r=cy.find(t=>t.id===e),i=dm(),a=i.drafts?.[e],o=F.useMemo(()=>new Set(r.drawer.map(e=>e.id)),[r]),[s,c]=F.useState(()=>a?.phase??`scene`),[l,u]=F.useState(()=>(a?.taken??[]).filter(e=>o.has(e))),[d,f]=F.useState(()=>{let e=(a?.wires??[]).filter(e=>o.has(e.a.split(`.`)[0])&&o.has(e.b.split(`.`)[0]));return v2(e),e});F.useEffect(()=>{s!==`done`&&(s!==`scene`||l.length!==0||d.length!==0)&&um.saveDraft(r.id,{phase:s,taken:l,wires:d})},[r.id,s,l,d]);let p=F.useRef(s);p.current=s;let m=F.useRef(t);m.current=t;let h=e=>{bm(`mission:${r.id}:${e}`),c(e)},g=()=>{let e=p.current;if(e===`done`||e===`scene`){m.current();return}let t=g2[e];t?c(t):m.current()};F.useEffect(()=>(bm(`mission:${r.id}`),xm(()=>g())),[r.id]);let _=F.useMemo(()=>r.drawer.filter(e=>e.need&&l.includes(e.id)).map(e=>({id:e.id,kind:e.kind})),[r,l]),v=F.useMemo(()=>({parts:_,wires:d}),[_,d]),y=h2.findIndex(e=>e.id===s),b=()=>{um.markMission(r.id),c(`done`)};return W.jsxs(`div`,{className:`app`,children:[W.jsxs(`div`,{className:`topbar`,children:[W.jsx(`button`,{className:`iconbtn`,onClick:()=>g(),"aria-label":s===`scene`||s===`done`?`חזרה לתפריט`:`שלב קודם`,title:s===`scene`||s===`done`?`חזרה לתפריט`:`שלב קודם`,children:`→`}),W.jsx(`h1`,{children:r.title}),s!==`scene`&&s!==`done`&&W.jsx(`button`,{className:`btn ghost small`,style:{minHeight:40,padding:`4px 12px`,fontSize:`.9rem`},onClick:t,children:`תפריט`})]}),s!==`done`&&W.jsxs(W.Fragment,{children:[W.jsx(`div`,{className:`steps`,children:h2.map((e,t)=>W.jsx(`i`,{className:t<y?`on`:t===y?`cur`:``},e.id))}),W.jsxs(`div`,{className:`stepname`,children:[y+1,` מתוך `,h2.length,`: `,h2[y].name]})]}),s===`scene`&&W.jsx(b2,{mission:r,onNext:()=>h(`choose`)}),s===`choose`&&W.jsx(x2,{mission:r,taken:l,setTaken:u,seen:i.cards,onNext:()=>h(`understand`)}),s===`understand`&&W.jsx(S2,{mission:r,taken:l,onNext:()=>h(`connect`)}),s===`connect`&&W.jsx(C2,{mission:r,circuit:v,setWires:f,onNext:()=>h(`load`)}),s===`load`&&W.jsx(w2,{mission:r,onNext:()=>h(`run`),onBack:()=>c(`connect`)}),s===`run`&&(r.runner?W.jsx(r.runner,{mission:r,circuit:v,onSuccess:b,onBack:()=>c(`connect`)}):r.esp?W.jsx(c2,{mission:r,circuit:v,onSuccess:b,onBack:()=>c(`connect`)}):W.jsx(m2,{mission:r,circuit:v,onSuccess:b,onBack:()=>c(`connect`)})),s===`done`&&W.jsx(T2,{mission:r,onExit:t,onNextMission:n,parts:_})]})}function b2({mission:e,onNext:t}){return W.jsxs(W.Fragment,{children:[W.jsxs(`div`,{className:`panel`,children:[e.scene.map((e,t)=>W.jsx(`p`,{children:e},t)),W.jsx(`h3`,{style:{margin:`12px 0 6px`},children:`מה המוצר צריך לעשות`}),W.jsx(`ul`,{style:{margin:0,paddingInlineStart:22},children:e.requirements.map(e=>W.jsx(`li`,{children:e},e))})]}),W.jsx(`div`,{className:`note`,children:e.note}),W.jsx(`button`,{className:`btn primary`,onClick:t,children:`בואו נבנה`})]})}function x2({mission:e,taken:t,setTaken:n,seen:r,onNext:i}){let[a,o]=F.useState(null),[s,c]=F.useState(null),l=e=>{c(null),n(t.includes(e)?t.filter(t=>t!==e):[...t,e])};return W.jsxs(W.Fragment,{children:[W.jsx(`p`,{className:`muted`,style:{margin:0},children:`נוגעים ברכיב כדי לקרוא עליו, ובוחרים מה לשים בארגז.`}),W.jsx(`div`,{className:`drawer`,children:e.drawer.map(e=>W.jsxs(`button`,{className:`item${t.includes(e.id)?` taken`:``}`,onClick:()=>o(e),children:[W.jsx(im,{kind:e.kind,width:110,maxH:84}),W.jsx(`b`,{children:I[e.kind].name}),t.includes(e.id)&&W.jsx(`span`,{className:`chip amber`,children:`בארגז ✓`})]},e.id))}),W.jsxs(`div`,{className:`panel tight`,children:[W.jsx(`b`,{children:`הארגז שלי`}),W.jsxs(`div`,{className:`tray`,style:{marginTop:6},children:[t.length===0&&W.jsx(`span`,{className:`muted`,children:`ריק`}),t.map(t=>W.jsx(`span`,{className:`chip`,children:I[e.drawer.find(e=>e.id===t).kind].name},t))]})]}),s&&W.jsxs(`div`,{className:`note bad`,role:`alert`,children:[s.bad.map(e=>W.jsxs(`p`,{children:[W.jsxs(`b`,{children:[I[e.kind].name,`:`]}),` `,e.whyNot]},e.id)),s.bad.length>0&&W.jsx(`p`,{children:`החזרתי אותם למגירה.`}),s.missing.slice(0,2).map(e=>W.jsx(`p`,{children:e.whyNeed},e.id))]}),W.jsx(`button`,{className:`btn primary`,onClick:()=>{let r=e.drawer.filter(e=>t.includes(e.id)&&!e.need),a=e.drawer.filter(e=>e.need&&!t.includes(e.id));!r.length&&!a.length?i():(n(t.filter(e=>!r.some(t=>t.id===e))),c({bad:r,missing:a}))},disabled:t.length===0,children:`זה מה שצריך`}),a&&W.jsxs(Sm,{onClose:()=>o(null),children:[W.jsx(`h2`,{children:I[a.kind].name}),W.jsx(`div`,{className:`pic-wrap`,children:W.jsx(im,{kind:a.kind,width:Math.min(280,(I[a.kind].w||100)*3.5)})}),W.jsx(`p`,{style:{marginTop:10},children:I[a.kind].explain}),r[yc(a.kind)]&&I[a.kind].reminder&&W.jsxs(`p`,{className:`muted`,children:[`כבר הכרתם אותו: `,I[a.kind].reminder]}),W.jsxs(`div`,{className:`row`,children:[W.jsx(`button`,{className:`btn primary grow`,onClick:()=>{l(a.id),o(null)},children:t.includes(a.id)?`להחזיר למגירה`:`לקחת לארגז`}),W.jsx(`button`,{className:`btn ghost`,onClick:()=>o(null),children:`סגירה`})]})]})]})}function S2({mission:e,taken:t,onNext:n}){let r=dm(),i=e.drawer.filter(e=>e.need&&t.includes(e.id)),[a,o]=F.useState(null),s=i.every(e=>r.cards[yc(e.kind)]);return W.jsxs(W.Fragment,{children:[W.jsx(`div`,{className:`panel`,children:W.jsx(`p`,{style:{margin:0},children:`לכל רכיב יש כרטיס: באיזה מתח הוא עובד, באיזו שפה הוא מדבר, ועל מה צריך להיזהר. ממלאים אותו, והוא נכנס ל"ספר המהנדס".`})}),W.jsx(`div`,{className:`story-list`,children:i.map(e=>{let t=r.cards[yc(e.kind)];return W.jsx(`li`,{style:{listStyle:`none`},children:W.jsxs(`button`,{className:`mission`,onClick:()=>o(e),children:[W.jsx(`span`,{className:`dot${t?` done`:``}`,children:t?`✓`:`?`}),W.jsxs(`span`,{className:`grow`,children:[W.jsx(`b`,{children:I[e.kind].name}),W.jsx(`small`,{children:t?`הכרטיס בספר המהנדס`:`למלא את הכרטיס`})]})]})},e.id)})}),W.jsx(`button`,{className:`btn primary`,disabled:!s,onClick:n,children:s?`לחבר את הרכיבים`:`ממלאים את כל הכרטיסים`}),a&&W.jsxs(Sm,{onClose:()=>o(null),children:[W.jsx(gm,{kind:a.kind,fill:!0},a.id),W.jsx(`button`,{className:`btn ghost`,style:{marginTop:12,width:`100%`},onClick:()=>o(null),children:`סגירה`})]})]})}function C2({mission:e,circuit:t,setWires:n,onNext:r}){let[i,a]=F.useState(null),[o,s]=F.useState(null),[c,l]=F.useState(!1),u=F.useRef(null);return F.useEffect(()=>a(null),[t.wires]),W.jsxs(W.Fragment,{children:[W.jsx(`div`,{className:`note`,children:e.note}),W.jsx(`div`,{className:`row`,style:{justifyContent:`flex-end`},children:W.jsx(`button`,{className:`btn ghost small`,onClick:()=>l(!0),children:`📖 הסיפור והדרישות`})}),W.jsx(gh,{parts:t.parts,wires:t.wires,editable:!0,showUnoVin:!!e.esp,smoke:i?.smoke,onAddWire:(e,t)=>n(n=>[...n,{id:`w${_2++}`,a:e,b:t}]),onRemoveWire:e=>n(t=>t.filter(t=>t.id!==e)),onClearWires:()=>n(()=>[]),onOpenCard:s}),W.jsx(`div`,{ref:u}),i&&W.jsxs(`div`,{className:`panel tight`,children:[W.jsx(`b`,{children:`בדיקה לפני הדלקה`}),W.jsx(`ul`,{className:`checklist`,children:i.items.map(e=>W.jsxs(`li`,{className:e.ok?``:`bad`,children:[W.jsx(`span`,{className:`mark`,children:e.ok?`✓`:`!`}),W.jsxs(`span`,{children:[e.title,!e.ok&&W.jsx(`small`,{children:e.hint})]})]},e.id))}),i.smoke.length>0&&W.jsxs(`div`,{className:`note bad`,children:[W.jsx(`b`,{children:`עשן!`}),` `,i.smoke[0].message,W.jsx(`br`,{}),W.jsx(`span`,{children:`למזלנו הכול וירטואלי, ולא נשרף שום דבר אמיתי. תקנו את החיבור ונסו שוב.`})]})]}),i?.ok?W.jsx(`button`,{className:`btn primary`,onClick:r,children:`הכול תקין, להטעין תוכנה`}):W.jsx(`button`,{className:`btn primary`,onClick:()=>{let n=e.esp?_y(t):hl(t);a(n),setTimeout(()=>u.current?.scrollIntoView({behavior:`smooth`,block:`nearest`}),50)},disabled:t.wires.length===0,children:`בדיקה לפני הדלקה`}),o&&W.jsxs(Sm,{onClose:()=>s(null),children:[W.jsx(gm,{kind:o,fill:!1}),W.jsx(`button`,{className:`btn ghost`,style:{marginTop:12,width:`100%`},onClick:()=>s(null),children:`סגירה`})]}),c&&W.jsxs(Sm,{onClose:()=>l(!1),children:[W.jsx(`h2`,{children:e.title}),e.scene.map((e,t)=>W.jsx(`p`,{children:e},t)),W.jsx(`h3`,{style:{margin:`12px 0 6px`},children:`מה המוצר צריך לעשות`}),W.jsx(`ul`,{style:{margin:0,paddingInlineStart:22},children:e.requirements.map(e=>W.jsx(`li`,{children:e},e))}),W.jsx(`button`,{className:`btn ghost`,style:{marginTop:14,width:`100%`},onClick:()=>l(!1),children:`סגירה`})]})]})}function w2({mission:e,onNext:t,onBack:n}){let[r,i]=F.useState(null);return F.useEffect(()=>{if(r===null||r>=100)return;let e=setTimeout(()=>i(e=>Math.min(100,(e??0)+4+Math.random()*6)),90);return()=>clearTimeout(e)},[r]),W.jsxs(W.Fragment,{children:[W.jsxs(`div`,{className:`panel`,children:[W.jsx(`h2`,{style:{marginBottom:6},children:`המוצר מוכן חשמלית`}),W.jsx(`p`,{children:`עכשיו צריך לתת לו מוח. המשחק מטעין לבקר את התוכנה של המשימה.`}),r!==null&&W.jsxs(W.Fragment,{children:[W.jsx(`div`,{className:`loadbar`,children:W.jsx(`i`,{style:{width:`${r}%`}})}),W.jsx(`p`,{className:`muted`,style:{marginTop:6},children:r>=100?`התוכנה נטענה!`:`טוענים… ${Math.round(r)}%`})]})]}),r!==null&&r>=100&&W.jsxs(W.Fragment,{children:[W.jsxs(`div`,{className:`note good`,children:[W.jsx(`b`,{children:`מה התוכנה עושה:`}),` `,e.program.what]}),e.program.extra&&W.jsx(`div`,{className:`note`,children:e.program.extra}),W.jsxs(`details`,{children:[W.jsx(`summary`,{children:`ככה נראית התוכנה (אפשר לדלג)`}),W.jsx(`pre`,{className:`code`,children:e.program.source})]}),W.jsx(`button`,{className:`btn primary`,onClick:t,children:`הפעלה!`})]}),r===null&&W.jsxs(`div`,{className:`row`,children:[W.jsx(`button`,{className:`btn primary grow`,onClick:()=>i(0),children:`הטענת תוכנה`}),W.jsx(`button`,{className:`btn ghost`,onClick:n,children:`חזרה ללוח`})]})]})}function T2({mission:e,onExit:t,onNextMission:n,parts:r}){let i=cy[cy.findIndex(t=>t.id===e.id)+1];return W.jsxs(W.Fragment,{children:[W.jsxs(`div`,{className:`panel`,style:{textAlign:`center`},children:[W.jsx(`div`,{className:`confetti`,children:`🎉`}),W.jsx(`h2`,{children:`המשימה הושלמה!`}),W.jsx(`p`,{children:e.finale}),W.jsxs(`p`,{className:`muted`,children:[`כרטיסי הרכיבים של `,Array.from(new Set(r.map(e=>I[e.kind].name))).join(`, `),` שמורים בספר המהנדס.`]})]}),i?W.jsxs(`div`,{className:`row`,children:[W.jsx(`button`,{className:`btn primary grow`,onClick:()=>n(i.id),children:`למשימה הבאה`}),W.jsx(`button`,{className:`btn ghost`,onClick:t,children:`לתפריט`})]}):W.jsx(`button`,{className:`btn primary`,onClick:t,children:`חזרה לתפריט`})]})}var E2={scene:`הסיפור`,choose:`לבחור`,understand:`להבין`,connect:`לחבר`,load:`תוכנה`,run:`להפעיל`};function e4({onMission:e,onBook:t}){let n=dm(),[r,i]=F.useState(!1),a=Object.keys(n.cards).length;return W.jsxs(`div`,{className:`app`,children:[W.jsxs(`div`,{className:`hero`,children:[W.jsx(`img`,{className:`logo`,src:`./icon.svg`,alt:``}),W.jsx(`h1`,{children:`מעבדת החומרה`}),W.jsx(`p`,{children:`בונים מוצרים אמיתיים, בלי לשרוף כלום.`})]}),n.unlockAll&&W.jsxs(`div`,{className:`note`,children:[W.jsx(`b`,{children:`מצב פתוח פעיל:`}),` כל הסיפורים והמשימות פתוחים לבחירה חופשית.`]}),oy.map(t=>{let r=t.missions.every(e=>n.missionsDone[e.id]);return W.jsxs(`section`,{className:`panel story`,children:[W.jsxs(`div`,{className:`story-head`,children:[W.jsx(`span`,{className:`story-num`,children:t.n}),W.jsxs(`div`,{children:[W.jsx(`h2`,{children:t.title}),W.jsx(`span`,{className:`muted`,children:t.sub})]})]}),t.missions.map(t=>{let r=cy.findIndex(e=>e.id===t.id),i=!!n.missionsDone[t.id],a=n.drafts?.[t.id],o=!!a&&(a.phase!==`scene`||a.taken.length>0||a.wires.length>0),s=!!n.unlockAll||r===0||!!n.missionsDone[cy[r-1].id]||i;return W.jsxs(`button`,{className:`mission`,disabled:!s,onClick:()=>e(t.id),children:[W.jsx(`span`,{className:`dot${i?` done`:``}`,children:i?`✓`:r+1}),W.jsxs(`span`,{className:`grow`,children:[W.jsx(`b`,{children:t.title}),W.jsx(`small`,{children:t.short}),s&&o&&W.jsxs(`span`,{className:`chip amber`,style:{marginTop:4,fontSize:`.78rem`,padding:`2px 9px`},children:[`ממשיכים · `,E2[a.phase]]})]}),W.jsx(`span`,{children:s?`←`:`🔒`})]},t.id)}),r&&W.jsx(`div`,{className:`note good`,children:t.finale})]},t.n)}),W.jsxs(`button`,{className:`btn`,onClick:t,children:[`📖 ספר המהנדס `,W.jsx(`span`,{className:`chip amber`,children:a})]}),sy.length>0&&W.jsxs(`section`,{className:`panel locked`,children:[W.jsx(`h3`,{style:{marginBottom:8},children:`בקרוב`}),W.jsx(`ul`,{className:`story-list`,children:sy.map(e=>W.jsxs(`li`,{children:[W.jsx(`span`,{className:`story-num`,style:{width:34,height:34,fontSize:`1rem`,background:`var(--panel2)`,color:`var(--ink)`},children:e.n}),W.jsxs(`span`,{children:[W.jsx(`b`,{children:e.title}),` `,W.jsxs(`small`,{className:`muted`,children:[`· `,e.sub]})]})]},e.n))})]}),W.jsxs(`div`,{className:`row`,style:{justifyContent:`center`},children:[W.jsx(`button`,{className:`btn ghost small`,onClick:()=>um.setUnlockAll(!n.unlockAll),children:n.unlockAll?`🔓 מצב פתוח (לנעול חזרה)`:`🔓 פתיחת כל הסיפורים`}),W.jsx(`button`,{className:`btn ghost small`,onClick:()=>i(!0),children:`איפוס התקדמות`})]}),r&&W.jsxs(Sm,{onClose:()=>i(!1),children:[W.jsx(`h2`,{children:`למחוק את ההתקדמות?`}),W.jsx(`p`,{children:`המשימות והכרטיסים בספר המהנדס יימחקו, ואי אפשר להחזיר אותם.`}),W.jsxs(`div`,{className:`row`,children:[W.jsx(`button`,{className:`btn primary`,onClick:()=>{um.reset(),i(!1)},children:`כן, למחוק`}),W.jsx(`button`,{className:`btn ghost`,onClick:()=>i(!1),children:`ביטול`})]})]})]})}function t4({onExit:e}){let t=dm(),[n,r]=F.useState(null);return F.useEffect(()=>(bm(`book`),xm(()=>e())),[e]),W.jsxs(`div`,{className:`app`,children:[W.jsxs(`div`,{className:`topbar`,children:[W.jsx(`button`,{className:`iconbtn`,onClick:e,"aria-label":`חזרה לתפריט`,children:`→`}),W.jsx(`h1`,{children:`ספר המהנדס`})]}),W.jsx(`p`,{className:`muted`,style:{margin:0},children:`כל כרטיס שממלאים במשימה נכנס לכאן.`}),W.jsx(`div`,{className:`book-grid`,children:n4().map(e=>{let n=!!t.cards[yc(e)],i=I[e];return W.jsx(`button`,{className:`panel bookcard${n?``:` locked`}`,disabled:!n,onClick:()=>r(e),style:{textAlign:`start`},children:W.jsxs(`div`,{className:`row`,children:[W.jsx(im,{kind:e,width:Math.min(90,i.w*1.6),maxH:76}),W.jsxs(`div`,{className:`grow`,children:[W.jsx(`b`,{children:n?i.name:`???`}),W.jsx(`div`,{className:`muted`,style:{fontSize:`.9rem`},children:n?i.card.voltage.value:`עוד לא נאסף`})]})]})},e)})}),n&&W.jsxs(Sm,{onClose:()=>r(null),children:[W.jsx(gm,{kind:n,fill:!1}),W.jsx(`button`,{className:`btn ghost`,style:{marginTop:12,width:`100%`},onClick:()=>r(null),children:`סגירה`})]})]})}function n4(){let e=new Set;return Object.values(I).filter(e=>e.card).filter(t=>{let n=yc(t.kind);return!e.has(n)&&(e.add(n),!0)}).map(e=>e.kind)}ys.createRoot(document.getElementById(`root`)).render(W.jsx(function(){let[e,t]=F.useState({name:`home`});return e.name===`mission`?W.jsx(y2,{missionId:e.id,onExit:()=>t({name:`home`}),onNextMission:e=>t({name:`mission`,id:e})},e.id):e.name===`book`?W.jsx(t4,{onExit:()=>t({name:`home`})}):W.jsx(e4,{onMission:e=>t({name:`mission`,id:e}),onBook:()=>t({name:`book`})})},{}));