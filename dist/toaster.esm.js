/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),i=new WeakMap;let o=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const s=this.t;if(e&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=i.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&i.set(s,t))}return t}toString(){return this.cssText}};const r=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return(t=>new o("string"==typeof t?t:t+"",void 0,s))(e)})(t):t,{is:n,defineProperty:a,getOwnPropertyDescriptor:c,getOwnPropertyNames:h,getOwnPropertySymbols:l,getPrototypeOf:d}=Object,p=globalThis,u=p.trustedTypes,m=u?u.emptyScript:"",f=p.reactiveElementPolyfillSupport,$=(t,e)=>t,_={toAttribute(t,e){switch(e){case Boolean:t=t?m:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=null!==t;break;case Number:s=null===t?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch(t){s=null}}return s}},g=(t,e)=>!n(t,e),A={attribute:!0,type:String,converter:_,reflect:!1,useDefault:!1,hasChanged:g};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),p.litPropertyMetadata??=new WeakMap;let v=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=A){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const s=Symbol(),i=this.getPropertyDescriptor(t,s,e);void 0!==i&&a(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){const{get:i,set:o}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:i,set(e){const r=i?.call(this);o?.call(this,e),this.requestUpdate(t,r,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??A}static _$Ei(){if(this.hasOwnProperty($("elementProperties")))return;const t=d(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty($("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty($("properties"))){const t=this.properties,e=[...h(t),...l(t)];for(const s of e)this.createProperty(s,t[s])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,s]of e)this.elementProperties.set(t,s)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const s=this._$Eu(t,e);void 0!==s&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const s=new Set(t.flat(1/0).reverse());for(const t of s)e.unshift(r(t))}else void 0!==t&&e.push(r(t));return e}static _$Eu(t,e){const s=e.attribute;return!1===s?void 0:"string"==typeof s?s:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((s,i)=>{if(e)s.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of i){const i=document.createElement("style"),o=t.litNonce;void 0!==o&&i.setAttribute("nonce",o),i.textContent=e.cssText,s.appendChild(i)}})(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){const s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(void 0!==i&&!0===s.reflect){const o=(void 0!==s.converter?.toAttribute?s.converter:_).toAttribute(e,s.type);this._$Em=t,null==o?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(t,e){const s=this.constructor,i=s._$Eh.get(t);if(void 0!==i&&this._$Em!==i){const t=s.getPropertyOptions(i),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:_;this._$Em=i;const r=o.fromAttribute(e,t.type);this[i]=r??this._$Ej?.get(i)??r,this._$Em=null}}requestUpdate(t,e,s){if(void 0!==t){const i=this.constructor,o=this[t];if(s??=i.getPropertyOptions(t),!((s.hasChanged??g)(o,e)||s.useDefault&&s.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(i._$Eu(t,s))))return;this.C(t,e,s)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:o},r){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),!0!==o||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),!0===i&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,s]of t){const{wrapped:t}=s,i=this[e];!0!==t||this._$AL.has(e)||void 0===i||this.C(e,void 0,s,i)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};v.elementStyles=[],v.shadowRootOptions={mode:"open"},v[$("elementProperties")]=new Map,v[$("finalized")]=new Map,f?.({ReactiveElement:v}),(p.reactiveElementVersions??=[]).push("2.1.1");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const y=globalThis,w=y.trustedTypes,b=w?w.createPolicy("lit-html",{createHTML:t=>t}):void 0,x="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,S="?"+E,C=`<${S}>`,P=document,k=()=>P.createComment(""),U=t=>null===t||"object"!=typeof t&&"function"!=typeof t,T=Array.isArray,N="[ \t\n\f\r]",M=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,H=/-->/g,O=/>/g,R=RegExp(`>|${N}(?:([^\\s"'>=/]+)(${N}*=${N}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),I=/'/g,L=/"/g,z=/^(?:script|style|textarea|title)$/i,D=(t=>(e,...s)=>({_$litType$:t,strings:e,values:s}))(1),j=Symbol.for("lit-noChange"),B=Symbol.for("lit-nothing"),W=new WeakMap,q=P.createTreeWalker(P,129);function V(t,e){if(!T(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==b?b.createHTML(e):e}const F=(t,e)=>{const s=t.length-1,i=[];let o,r=2===e?"<svg>":3===e?"<math>":"",n=M;for(let e=0;e<s;e++){const s=t[e];let a,c,h=-1,l=0;for(;l<s.length&&(n.lastIndex=l,c=n.exec(s),null!==c);)l=n.lastIndex,n===M?"!--"===c[1]?n=H:void 0!==c[1]?n=O:void 0!==c[2]?(z.test(c[2])&&(o=RegExp("</"+c[2],"g")),n=R):void 0!==c[3]&&(n=R):n===R?">"===c[0]?(n=o??M,h=-1):void 0===c[1]?h=-2:(h=n.lastIndex-c[2].length,a=c[1],n=void 0===c[3]?R:'"'===c[3]?L:I):n===L||n===I?n=R:n===H||n===O?n=M:(n=R,o=void 0);const d=n===R&&t[e+1].startsWith("/>")?" ":"";r+=n===M?s+C:h>=0?(i.push(a),s.slice(0,h)+x+s.slice(h)+E+d):s+E+(-2===h?e:d)}return[V(t,r+(t[s]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),i]};class J{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let o=0,r=0;const n=t.length-1,a=this.parts,[c,h]=F(t,e);if(this.el=J.createElement(c,s),q.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(i=q.nextNode())&&a.length<n;){if(1===i.nodeType){if(i.hasAttributes())for(const t of i.getAttributeNames())if(t.endsWith(x)){const e=h[r++],s=i.getAttribute(t).split(E),n=/([.?@])?(.*)/.exec(e);a.push({type:1,index:o,name:n[2],strings:s,ctor:"."===n[1]?G:"?"===n[1]?Q:"@"===n[1]?tt:Z}),i.removeAttribute(t)}else t.startsWith(E)&&(a.push({type:6,index:o}),i.removeAttribute(t));if(z.test(i.tagName)){const t=i.textContent.split(E),e=t.length-1;if(e>0){i.textContent=w?w.emptyScript:"";for(let s=0;s<e;s++)i.append(t[s],k()),q.nextNode(),a.push({type:2,index:++o});i.append(t[e],k())}}}else if(8===i.nodeType)if(i.data===S)a.push({type:2,index:o});else{let t=-1;for(;-1!==(t=i.data.indexOf(E,t+1));)a.push({type:7,index:o}),t+=E.length-1}o++}}static createElement(t,e){const s=P.createElement("template");return s.innerHTML=t,s}}function K(t,e,s=t,i){if(e===j)return e;let o=void 0!==i?s._$Co?.[i]:s._$Cl;const r=U(e)?void 0:e._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),void 0===r?o=void 0:(o=new r(t),o._$AT(t,s,i)),void 0!==i?(s._$Co??=[])[i]=o:s._$Cl=o),void 0!==o&&(e=K(t,o._$AS(t,e.values),o,i)),e}class X{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??P).importNode(e,!0);q.currentNode=i;let o=q.nextNode(),r=0,n=0,a=s[0];for(;void 0!==a;){if(r===a.index){let e;2===a.type?e=new Y(o,o.nextSibling,this,t):1===a.type?e=new a.ctor(o,a.name,a.strings,this,t):6===a.type&&(e=new et(o,this,t)),this._$AV.push(e),a=s[++n]}r!==a?.index&&(o=q.nextNode(),r++)}return q.currentNode=P,i}p(t){let e=0;for(const s of this._$AV)void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}}class Y{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=B,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=K(this,t,e),U(t)?t===B||null==t||""===t?(this._$AH!==B&&this._$AR(),this._$AH=B):t!==this._$AH&&t!==j&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>T(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==B&&U(this._$AH)?this._$AA.nextSibling.data=t:this.T(P.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:s}=t,i="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=J.createElement(V(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{const t=new X(i,this),s=t.u(this.options);t.p(e),this.T(s),this._$AH=t}}_$AC(t){let e=W.get(t.strings);return void 0===e&&W.set(t.strings,e=new J(t)),e}k(t){T(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let s,i=0;for(const o of t)i===e.length?e.push(s=new Y(this.O(k()),this.O(k()),this,this.options)):s=e[i],s._$AI(o),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=t.nextSibling;t.remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class Z{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,o){this.type=1,this._$AH=B,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=o,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=B}_$AI(t,e=this,s,i){const o=this.strings;let r=!1;if(void 0===o)t=K(this,t,e,0),r=!U(t)||t!==this._$AH&&t!==j,r&&(this._$AH=t);else{const i=t;let n,a;for(t=o[0],n=0;n<o.length-1;n++)a=K(this,i[s+n],e,n),a===j&&(a=this._$AH[n]),r||=!U(a)||a!==this._$AH[n],a===B?t=B:t!==B&&(t+=(a??"")+o[n+1]),this._$AH[n]=a}r&&!i&&this.j(t)}j(t){t===B?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class G extends Z{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===B?void 0:t}}class Q extends Z{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==B)}}class tt extends Z{constructor(t,e,s,i,o){super(t,e,s,i,o),this.type=5}_$AI(t,e=this){if((t=K(this,t,e,0)??B)===j)return;const s=this._$AH,i=t===B&&s!==B||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,o=t!==B&&(s===B||i);i&&this.element.removeEventListener(this.name,this,s),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class et{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){K(this,t)}}const st=y.litHtmlPolyfillSupport;st?.(J,Y),(y.litHtmlVersions??=[]).push("3.3.1");const it=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class ot extends v{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,s)=>{const i=s?.renderBefore??e;let o=i._$litPart$;if(void 0===o){const t=s?.renderBefore??null;i._$litPart$=o=new Y(e.insertBefore(k(),t),t,void 0,s??{})}return o._$AI(t),o})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return j}}ot._$litElement$=!0,ot.finalized=!0,it.litElementHydrateSupport?.({LitElement:ot});const rt=it.litElementPolyfillSupport;rt?.({LitElement:ot}),(it.litElementVersions??=[]).push("4.2.1");const nt={position:"top-right",max:5,variants:{info:{duration:4e3},success:{duration:4e3},warn:{duration:6e3},error:{duration:8e3}}},at=((t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,s,i)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[i+1],t[0]);return new o(i,t,s)})`
    :host {
        all: initial;
    }

    :host, * {
        box-sizing: border-box;
    }

    :host {
        position: fixed;
        z-index: 9999;
        pointer-events: none;

        --wc-toaster-font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji";
        --wc-toaster-text-color: #ffffff;
        --wc-toaster-bg-color: #111827;
        --wc-toaster-info-color: #2563eb;
        --wc-toaster-success-color: #16a34a;
        --wc-toaster-warn-color: #d97706;
        --wc-toaster-error-color: #dc2626;
        --wc-toaster-radius: 8px;
        --wc-toaster-gap: 10px;
        --wc-toaster-padding: 10px 12px;
        --wc-toaster-shadow: 0 10px 25px rgba(0, 0, 0, .25), 0 1px 2px rgba(0, 0, 0, .15);
        --wc-toaster-icon-size: 18px;
        font-family: var(--wc-toaster-font-family);
    }

    :host([position^="top"]) .stack {
        flex-direction: column;
    }

    :host([position^="bottom"]) .stack {
        flex-direction: column-reverse;
    }

    :host([position="top-right"]) {
        top: 0;
        right: 0;
    }

    :host([position="top-left"]) {
        top: 0;
        left: 0;
    }

    :host([position="bottom-right"]) {
        bottom: 0;
        right: 0;
    }

    :host([position="bottom-left"]) {
        bottom: 0;
        left: 0;
    }

    :host([position="top-center"]) {
        top: 0;
        left: 50%;
        transform: translateX(-50%);
    }

    :host([position="bottom-center"]) {
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
    }

    .stack {
        display: flex;
        gap: 8px;
        padding: 8px;
    }

    .toast {
        pointer-events: auto;
        display: grid;
        grid-template-columns: auto 1fr auto;
        align-items: center;
        gap: var(--wc-toaster-gap, 10px);
        min-width: 240px;
        max-width: min(420px, 90vw);
        background: var(--wc-toaster-bg-color, #111827);
        color: var(--wc-toaster-text-color, #fff);
        border-radius: var(--wc-toaster-radius, 8px);
        padding: var(--wc-toaster-padding, 10px 12px);
        box-shadow: var(--wc-toaster-shadow, 0 10px 25px rgba(0, 0, 0, .25), 0 1px 2px rgba(0, 0, 0, .15));
        opacity: 0;
        transform: translateY(8px) scale(.98);
        transition: transform .2s ease, opacity .2s ease, filter .2s ease;

        &.no-icon {
            grid-template-columns: 1fr auto;
        }

        &.show {
            opacity: 1;
            transform: none;
        }
        
        &.info {
            background: var(--wc-toaster-info-color, #2563eb);
        }

        &.success {
            background: var(--wc-toaster-success-color, #16a34a);
        }

        &.warn {
            background: var(--wc-toaster-warn-color, #d97706);
        }

        &.error {
            background: var(--wc-toaster-error-color, #dc2626);
        }
    }

    :host([position^="bottom"]) .toast {
        transform: translateY(-8px) scale(.98);
    }

    @media (prefers-reduced-motion: reduce) {
        .toast {
            transition: none;
        }
    }

    .icon {
        opacity: .9;
        font-size: var(--wc-toaster-icon-size, 18px);
        line-height: 1;
    }

    .message {
        font-size: 14px;
        line-height: 1.3;
    }

    .actions {
        display: inline-flex;
        align-items: center;
        gap: 6px;
    }

    button {
        &.action,
        &.close {
            pointer-events: auto;
            appearance: none;
            border: none;
            background: transparent;
            color: inherit;
            font: inherit;
            cursor: pointer;
            border-radius: 6px;
            padding: 4px 8px;
        }
        
        &.action {
            background: rgba(255, 255, 255, .12);
        }

        &.action:hover {
            background: rgba(255, 255, 255, .18);
        }
        
        &.close {
            opacity: .8;
            font-size: 18px;
            line-height: 1;
            padding: 2px 6px;
        }
        
        &.close:hover {
            opacity: 1;
        }
    }
`;class ct extends ot{#t;#e;#s;static properties={position:{type:String,reflect:!0},max:{type:Number,reflect:!0}};static styles=at;constructor(){super(),this.position=nt.position,this.max=nt.max,this.#t=nt.max,this.#e=!0,this.#s=null}get showIcons(){return this.#e}set showIcons(t){this.#e=!!t}render(){return D`
          <div class="stack" part="stack" aria-live="polite"></div>
        `}firstUpdated(t){this.#s=this.renderRoot.querySelector(".stack"),this.#i()}updated(t){t.has("position")&&this.#i(),t.has("max")&&(this.#t=((t,e,s)=>Math.max(e,Math.min(s,t)))(parseInt(this.max??nt.max,10)||nt.max,1,20))}show(t,e={}){const s=e.variant||"info",i=nt.variants[s]||nt.variants.info,o=Math.max(0,e.duration??i.duration),r=!1!==e.dismissible,n=e.icon??this.#o(s),a=e.action,c=e.showIcons??this.#e,h=document.createElement("div");h.className=`toast ${s}`,h.setAttribute("part",`toast ${s}`),h.setAttribute("role","error"===s||"warn"===s?"alert":"status"),h.setAttribute("aria-live","error"===s||"warn"===s?"assertive":"polite"),h.tabIndex=-1;const l=document.createElement("div");l.className="icon",l.setAttribute("part","icon"),c&&n&&(l.textContent=n);const d=document.createElement("div");d.className="message",d.setAttribute("part","message"),"string"==typeof t?d.textContent=t:t instanceof Node?d.appendChild(t):d.textContent=String(t);const p=document.createElement("div");if(p.className="actions",p.setAttribute("part","actions"),a&&a.label){const t=document.createElement("button");t.className="action",t.setAttribute("part","action"),t.type="button",t.textContent=a.label,t.addEventListener("click",t=>{try{a.onClick&&a.onClick(t)}catch(t){}this.#r(h)}),p.appendChild(t)}if(r){const t=document.createElement("button");t.className="close",t.setAttribute("aria-label","Dismiss"),t.setAttribute("part","close"),t.type="button",t.innerHTML="×",t.addEventListener("click",()=>this.#r(h)),p.appendChild(t)}c?h.append(l,d,p):(h.classList.add("no-icon"),h.append(d,p));if((this.#s?.children.length||0)>=this.#t){const t=this.#s?.firstElementChild;t&&this.#r(t,{immediate:!0})}(this.position||nt.position).startsWith("top")?this.#s?.appendChild(h):this.#s?.insertBefore(h,this.#s.firstChild),requestAnimationFrame(()=>h.classList.add("show"));let u=o,m=null,f=0,$=!1;const _=()=>{$||u>0&&!m&&(f=performance.now(),m=setTimeout(()=>this.#r(h),u))};return h.addEventListener("mouseenter",()=>{$=!0,(()=>{if(m){clearTimeout(m),m=null;const t=performance.now()-f;u=Math.max(0,u-t)}})()}),h.addEventListener("mouseleave",()=>{$=!1,_()}),requestAnimationFrame(()=>setTimeout(_,0)),h}static ensure(){let t=document.querySelector("wc-toaster");return t||(t=document.createElement("wc-toaster"),document.body.appendChild(t)),t}#i(){this.#s&&this.#s.setAttribute("aria-live","polite")}#r(t,e={}){if(!t||!t.classList)return;if(e.immediate)return void t.remove();t.classList.remove("show");const s=()=>{t.removeEventListener("transitionend",s),t.remove()};t.addEventListener("transitionend",s),setTimeout(s,300)}#o(t){switch(t){case"success":return"✓";case"warn":return"⚠";case"error":return"⛔";default:return"ℹ"}}}customElements.get("wc-toaster")||customElements.define("wc-toaster",ct);const ht={show:(t,e)=>ct.ensure().show(t,e),info:(t,e={})=>ct.ensure().show(t,{...e,variant:"info"}),success:(t,e={})=>ct.ensure().show(t,{...e,variant:"success"}),warn:(t,e={})=>ct.ensure().show(t,{...e,variant:"warn"}),error:(t,e={})=>ct.ensure().show(t,{...e,variant:"error"}),setPosition:t=>ct.ensure().setAttribute("position",t),setShowIcons:t=>{ct.ensure().showIcons=!!t}};try{"undefined"!=typeof window&&(window.WcToaster=window.WcToaster||ht)}catch(x){console.error("WcToaster: Unable to set window.WcToaster",x)}export{ct as WcToaster,ht as WcToasterAPI,ht as default};
