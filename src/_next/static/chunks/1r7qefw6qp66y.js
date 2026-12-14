(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,567815,e=>{"use strict";let t;var r=e.i(231783),n=e.i(428698),i=e.i(697331),o=e.i(150354),s=e.i(929539),a=e.i(624169),l=e.i(167932),c=e.i(31309);let d=0;var u=e.i(559630),p=e.i(519351),m=e.i(947486);e.i(230379),e.i(439163);var f=e.i(696738),h=e.i(942505);function g(e,t,r,n=!0){!r||!n&&t in e||(e[t]=r)}function y(e,t){var r;let n=b(),i=(r=e,b().get(r));void 0===i?n.set(e,[t]):i.length>=1e3?(function(e,t){var r,n,i,o;let s,a,l,c=t??function(e){return b().get(e)}(e)??[];if(0===c.length)return;let d=e.getOptions(),u=(r=d._metadata,n=d.tunnel,i=e.getDsn(),o=e.getDataCollectionOptions().userInfo,a={},r?.sdk&&(a.sdk={name:r.sdk.name,version:r.sdk.version}),n&&i&&(a.dsn=(0,m._)(i)),function(e,t=[]){return[e,t]}(a,[(l=o?"auto":"never",[{type:"trace_metric",item_count:c.length,content_type:"application/vnd.sentry.items.trace-metric+json"},{version:2,..."u">typeof window&&(!(!("u">typeof __SENTRY_BROWSER_BUNDLE__&&__SENTRY_BROWSER_BUNDLE__)&&"[object process]"===Object.prototype.toString.call(void 0!==h.default?h.default:0))||(s=f.f.process,s?.type==="renderer"))&&{ingest_settings:{infer_ip:l,infer_user_agent:l}},items:c}])]));b().set(e,[]),e.emit("flushMetrics"),e.sendEnvelope(u)}(e,i),n.set(e,[t])):n.set(e,[...i,t])}function b(){return(0,n.u)("clientToMetricBufferMap",()=>new WeakMap)}function v(e,n,m,f){!function(e,n){let m=n?.scope??(0,i.d)(),f=n?.captureSerializedMetric??y,h=m?.getClient()??(0,i.l)();if(!h){o.f&&s.h.warn("No client available to capture metric.");return}let{_experiments:b,enableMetrics:v,beforeSendMetric:x}=h.getOptions();if(!(v??b?.enableMetrics??!0)){o.f&&s.h.warn("metrics option not enabled, metric will not be captured.");return}let{user:w,attributes:E}=(0,a.Z)((0,i.V)(),m),D=function(e,t,r){let{release:n,environment:i}=t.getOptions(),o={...e.attributes};g(o,"user.id",r.id,!1),g(o,"user.email",r.email,!1),g(o,"user.name",r.username,!1),g(o,"sentry.release",n),g(o,"sentry.environment",i);let{name:s,version:a}=t.getSdkMetadata()?.sdk??{};g(o,"sentry.sdk.name",s),g(o,"sentry.sdk.version",a);let l=t.getIntegrationByName("Replay"),c=l?.getReplayId(!0);return g(o,"sentry.replay_id",c),c&&l?.getRecordingMode()==="buffer"&&g(o,"sentry._internal.replay_is_buffering",!0),{...e,attributes:o}}(e,h,w);h.emit("processMetric",D);let $=x||b?.beforeSendMetric,A=$?$(D):D;if(!A){o.f&&s.h.log("`beforeSendMetric` returned `null`, will not send metric.");return}let _=function(e,n,o,s){let a,m,[,f]=o?(0,i.h)(o,()=>{let e=(0,p.j)(),t=e?(0,p.l)(e):(0,i.i)(o);return[e?(0,u.O)(e):(0,u.H)(n,o),t]}):[void 0,void 0],h=(0,l.c)(o),g=h?h.spanContext().traceId:f?.trace_id,y=h?h.spanContext().spanId:void 0,b=(0,c.R)(),v=(a=Math.floor(1e3*b),void 0!==t&&a!==t&&(d=0),m=d,d++,t=a,{key:"sentry.timestamp.sequence",value:{value:m,type:"integer"}});return{timestamp:b,trace_id:g??"",span_id:y,name:e.name,type:e.type,unit:e.unit,value:e.value,attributes:{...(0,r.f)(s),...(0,r.f)(e.attributes,"skip-undefined"),[v.key]:v.value}}}(A,h,m,E);o.f&&s.h.log("[Metric]",_),f(h,_),h.emit("afterCaptureMetric",A)}({type:e,name:n,value:m,unit:f?.unit,attributes:f?.attributes},{scope:f?.scope})}e.s(["count",0,function(e,t=1,r){v("counter",e,t,r)},"distribution",0,function(e,t,r){v("distribution",e,t,r)},"gauge",0,function(e,t,r){v("gauge",e,t,r)}],836907);var x=e.i(836907);e.s(["f",0,x],567815)},876266,(e,t,r)=>{"use strict";var n=Object.prototype.hasOwnProperty,i="~";function o(){}function s(e,t,r){this.fn=e,this.context=t,this.once=r||!1}function a(e,t,r,n,o){if("function"!=typeof r)throw TypeError("The listener must be a function");var a=new s(r,n||e,o),l=i?i+t:t;return e._events[l]?e._events[l].fn?e._events[l]=[e._events[l],a]:e._events[l].push(a):(e._events[l]=a,e._eventsCount++),e}function l(e,t){0==--e._eventsCount?e._events=new o:delete e._events[t]}function c(){this._events=new o,this._eventsCount=0}Object.create&&(o.prototype=Object.create(null),new o().__proto__||(i=!1)),c.prototype.eventNames=function(){var e,t,r=[];if(0===this._eventsCount)return r;for(t in e=this._events)n.call(e,t)&&r.push(i?t.slice(1):t);return Object.getOwnPropertySymbols?r.concat(Object.getOwnPropertySymbols(e)):r},c.prototype.listeners=function(e){var t=i?i+e:e,r=this._events[t];if(!r)return[];if(r.fn)return[r.fn];for(var n=0,o=r.length,s=Array(o);n<o;n++)s[n]=r[n].fn;return s},c.prototype.listenerCount=function(e){var t=i?i+e:e,r=this._events[t];return r?r.fn?1:r.length:0},c.prototype.emit=function(e,t,r,n,o,s){var a=i?i+e:e;if(!this._events[a])return!1;var l,c,d=this._events[a],u=arguments.length;if(d.fn){switch(d.once&&this.removeListener(e,d.fn,void 0,!0),u){case 1:return d.fn.call(d.context),!0;case 2:return d.fn.call(d.context,t),!0;case 3:return d.fn.call(d.context,t,r),!0;case 4:return d.fn.call(d.context,t,r,n),!0;case 5:return d.fn.call(d.context,t,r,n,o),!0;case 6:return d.fn.call(d.context,t,r,n,o,s),!0}for(c=1,l=Array(u-1);c<u;c++)l[c-1]=arguments[c];d.fn.apply(d.context,l)}else{var p,m=d.length;for(c=0;c<m;c++)switch(d[c].once&&this.removeListener(e,d[c].fn,void 0,!0),u){case 1:d[c].fn.call(d[c].context);break;case 2:d[c].fn.call(d[c].context,t);break;case 3:d[c].fn.call(d[c].context,t,r);break;case 4:d[c].fn.call(d[c].context,t,r,n);break;default:if(!l)for(p=1,l=Array(u-1);p<u;p++)l[p-1]=arguments[p];d[c].fn.apply(d[c].context,l)}}return!0},c.prototype.on=function(e,t,r){return a(this,e,t,r,!1)},c.prototype.once=function(e,t,r){return a(this,e,t,r,!0)},c.prototype.removeListener=function(e,t,r,n){var o=i?i+e:e;if(!this._events[o])return this;if(!t)return l(this,o),this;var s=this._events[o];if(s.fn)s.fn!==t||n&&!s.once||r&&s.context!==r||l(this,o);else{for(var a=0,c=[],d=s.length;a<d;a++)(s[a].fn!==t||n&&!s[a].once||r&&s[a].context!==r)&&c.push(s[a]);c.length?this._events[o]=1===c.length?c[0]:c:l(this,o)}return this},c.prototype.removeAllListeners=function(e){var t;return e?(t=i?i+e:e,this._events[t]&&l(this,t)):(this._events=new o,this._eventsCount=0),this},c.prototype.off=c.prototype.removeListener,c.prototype.addListener=c.prototype.on,c.prefixed=i,c.EventEmitter=c,t.exports=c},102201,e=>{"use strict";let t=e.i(876266).default;e.s(["f",0,t])},250017,e=>{"use strict";let t,r;var n,i=e.i(975705);let o={data:""},s=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,a=/\/\*[^]*?\*\/|  +/g,l=/\n+/g,c=(e,t)=>{let r="",n="",i="";for(let o in e){let s=e[o];"@"==o[0]?"i"==o[1]?r=o+" "+s+";":n+="f"==o[1]?c(s,o):o+"{"+c(s,"k"==o[1]?"":t)+"}":"object"==typeof s?n+=c(s,t?t.replace(/([^,])+/g,e=>o.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,t=>/&/.test(t)?t.replace(/&/g,e):e?e+" "+t:t)):o):null!=s&&(o=/^--/.test(o)?o:o.replace(/[A-Z]/g,"-$&").toLowerCase(),i+=c.p?c.p(o,s):o+":"+s+";")}return r+(t&&i?t+"{"+i+"}":i)+n},d={},u=e=>{if("object"==typeof e){let t="";for(let r in e)t+=r+u(e[r]);return t}return e};function p(e){let t,r,n,i=this||{},p=e.call?e(i.p):e;return((e,t,r,n,i)=>{var o;let p=u(e),m=d[p]||(d[p]=(e=>{let t=0,r=11;for(;t<e.length;)r=101*r+e.charCodeAt(t++)>>>0;return"go"+r})(p));if(!d[m]){let t=p!==e?e:(e=>{let t,r,n=[{}];for(;t=s.exec(e.replace(a,""));)t[4]?n.shift():t[3]?(r=t[3].replace(l," ").trim(),n.unshift(n[0][r]=n[0][r]||{})):n[0][t[1]]=t[2].replace(l," ").trim();return n[0]})(e);d[m]=c(i?{["@keyframes "+m]:t}:t,r?"":"."+m)}let f=r&&d.g?d.g:null;return r&&(d.g=d[m]),o=d[m],f?t.data=t.data.replace(f,o):-1===t.data.indexOf(o)&&(t.data=n?o+t.data:t.data+o),m})(p.unshift?p.raw?(t=[].slice.call(arguments,1),r=i.p,p.reduce((e,n,i)=>{let o=t[i];if(o&&o.call){let e=o(r),t=e&&e.props&&e.props.className||/^go/.test(e)&&e;o=t?"."+t:e&&"object"==typeof e?e.props?"":c(e,""):!1===e?"":e}return e+n+(null==o?"":o)},"")):p.reduce((e,t)=>Object.assign(e,t&&t.call?t(i.p):t),{}):p,(n=i.target,"object"==typeof window?((n?n.querySelector("#_goober"):window._goober)||Object.assign((n||document.head).appendChild(document.createElement("style")),{innerHTML:" ",id:"_goober"})).firstChild:n||o),i.g,i.o,i.k)}let m,f,h,g=(p.bind({g:1}),p.bind({k:1}));function y(e,t){let r=this||{};return function(){let n=arguments;function i(o,s){let a=Object.assign({},o),l=a.className||i.className;r.p=Object.assign({theme:f&&f()},a),r.o=/ *go\d+/.test(l),a.className=p.apply(r,n)+(l?" "+l:""),t&&(a.ref=s);let c=e;return e[0]&&(c=a.as||e,delete a.as),h&&c[0]&&h(a),m(c,a)}return t?t(i):i}}var b=(e,t)=>"function"==typeof e?e(t):e,v=(t=0,()=>(++t).toString()),x=()=>{if(void 0===r&&"u">typeof window){let e=matchMedia("(prefers-reduced-motion: reduce)");r=!e||e.matches}return r},w=(e,t)=>{switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,20)};case 1:return{...e,toasts:e.toasts.map(e=>e.id===t.toast.id?{...e,...t.toast}:e)};case 2:let{toast:r}=t;return w(e,{type:+!!e.toasts.find(e=>e.id===r.id),toast:r});case 3:let{toastId:n}=t;return{...e,toasts:e.toasts.map(e=>e.id===n||void 0===n?{...e,dismissed:!0,visible:!1}:e)};case 4:return void 0===t.toastId?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(e=>e.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let i=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(e=>({...e,pauseDuration:e.pauseDuration+i}))}}},E=[],D={toasts:[],pausedAt:void 0},$=e=>{D=w(D,e),E.forEach(e=>{e(D)})},A={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},_=e=>(t,r)=>{let n=((e,t="blank",r)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...r,id:(null==r?void 0:r.id)||v()}))(t,e,r);return $({type:2,toast:n}),n.id},k=(e,t)=>_("blank")(e,t);k.error=_("error"),k.success=_("success"),k.loading=_("loading"),k.custom=_("custom"),k.dismiss=e=>{$({type:3,toastId:e})},k.remove=e=>$({type:4,toastId:e}),k.promise=(e,t,r)=>{let n=k.loading(t.loading,{...r,...null==r?void 0:r.loading});return"function"==typeof e&&(e=e()),e.then(e=>{let i=t.success?b(t.success,e):void 0;return i?k.success(i,{id:n,...r,...null==r?void 0:r.success}):k.dismiss(n),e}).catch(e=>{let i=t.error?b(t.error,e):void 0;i?k.error(i,{id:n,...r,...null==r?void 0:r.error}):k.dismiss(n)}),e};var M=(e,t)=>{$({type:1,toast:{id:e,height:t}})},I=()=>{$({type:5,time:Date.now()})},T=new Map,O=1e3,S=g`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,R=g`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,j=g`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,C=y("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${S} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${R} 0.15s ease-out forwards;
    animation-delay: 150ms;
    position: absolute;
    border-radius: 3px;
    opacity: 0;
    background: ${e=>e.secondary||"#fff"};
    bottom: 9px;
    left: 4px;
    height: 2px;
    width: 12px;
  }

  &:before {
    animation: ${j} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`,L=g`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,N=y("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${L} 1s linear infinite;
`,q=g`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,P=g`
0% {
	height: 0;
	width: 0;
	opacity: 0;
}
40% {
  height: 0;
	width: 6px;
	opacity: 1;
}
100% {
  opacity: 1;
  height: 10px;
}`,U=y("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${q} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${P} 0.2s ease-out forwards;
    opacity: 0;
    animation-delay: 200ms;
    position: absolute;
    border-right: 2px solid;
    border-bottom: 2px solid;
    border-color: ${e=>e.secondary||"#fff"};
    bottom: 6px;
    left: 6px;
    height: 10px;
    width: 6px;
  }
`,H=y("div")`
  position: absolute;
`,Y=y("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,F=g`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,z=y("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${F} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,B=({toast:e})=>{let{icon:t,type:r,iconTheme:n}=e;return void 0!==t?"string"==typeof t?i.createElement(z,null,t):t:"blank"===r?null:i.createElement(Y,null,i.createElement(N,{...n}),"loading"!==r&&i.createElement(H,null,"error"===r?i.createElement(C,{...n}):i.createElement(U,{...n})))},J=y("div")`
  display: flex;
  align-items: center;
  background: #fff;
  color: #363636;
  line-height: 1.3;
  will-change: transform;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1), 0 3px 3px rgba(0, 0, 0, 0.05);
  max-width: 350px;
  pointer-events: auto;
  padding: 8px 10px;
  border-radius: 8px;
`,W=y("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,X=i.memo(({toast:e,position:t,style:r,children:n})=>{let o=e.height?((e,t)=>{let r=e.includes("top")?1:-1,[n,i]=x()?["0%{opacity:0;} 100%{opacity:1;}","0%{opacity:1;} 100%{opacity:0;}"]:[`
0% {transform: translate3d(0,${-200*r}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${-150*r}%,-1px) scale(.6); opacity:0;}
`];return{animation:t?`${g(n)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${g(i)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}})(e.position||t||"top-center",e.visible):{opacity:0},s=i.createElement(B,{toast:e}),a=i.createElement(W,{...e.ariaProps},b(e.message,e));return i.createElement(J,{className:e.className,style:{...o,...r,...e.style}},"function"==typeof n?n({icon:s,message:a}):i.createElement(i.Fragment,null,s,a))});n=i.createElement,c.p=void 0,m=n,f=void 0,h=void 0;var G=({id:e,className:t,style:r,onHeightUpdate:n,children:o})=>{let s=i.useCallback(t=>{if(t){let r=()=>{n(e,t.getBoundingClientRect().height)};r(),new MutationObserver(r).observe(t,{subtree:!0,childList:!0,characterData:!0})}},[e,n]);return i.createElement("div",{ref:s,className:t,style:r},o)},K=p`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`;e.s(["K",0,({reverseOrder:e,position:t="top-center",toastOptions:r,gutter:n,children:o,containerStyle:s,containerClassName:a})=>{let{toasts:l,handlers:c}=(e=>{let{toasts:t,pausedAt:r}=((e={})=>{let[t,r]=(0,i.useState)(D);(0,i.useEffect)(()=>(E.push(r),()=>{let e=E.indexOf(r);e>-1&&E.splice(e,1)}),[t]);let n=t.toasts.map(t=>{var r,n,i;return{...e,...e[t.type],...t,removeDelay:t.removeDelay||(null==(r=e[t.type])?void 0:r.removeDelay)||(null==e?void 0:e.removeDelay),duration:t.duration||(null==(n=e[t.type])?void 0:n.duration)||(null==e?void 0:e.duration)||A[t.type],style:{...e.style,...null==(i=e[t.type])?void 0:i.style,...t.style}}});return{...t,toasts:n}})(e);(0,i.useEffect)(()=>{if(r)return;let e=Date.now(),n=t.map(t=>{if(1/0===t.duration)return;let r=(t.duration||0)+t.pauseDuration-(e-t.createdAt);if(r<0){t.visible&&k.dismiss(t.id);return}return setTimeout(()=>k.dismiss(t.id),r)});return()=>{n.forEach(e=>e&&clearTimeout(e))}},[t,r]);let n=(0,i.useCallback)(()=>{r&&$({type:6,time:Date.now()})},[r]),o=(0,i.useCallback)((e,r)=>{let{reverseOrder:n=!1,gutter:i=8,defaultPosition:o}=r||{},s=t.filter(t=>(t.position||o)===(e.position||o)&&t.height),a=s.findIndex(t=>t.id===e.id),l=s.filter((e,t)=>t<a&&e.visible).length;return s.filter(e=>e.visible).slice(...n?[l+1]:[0,l]).reduce((e,t)=>e+(t.height||0)+i,0)},[t]);return(0,i.useEffect)(()=>{t.forEach(e=>{if(e.dismissed)((e,t=O)=>{if(T.has(e))return;let r=setTimeout(()=>{T.delete(e),$({type:4,toastId:e})},t);T.set(e,r)})(e.id,e.removeDelay);else{let t=T.get(e.id);t&&(clearTimeout(t),T.delete(e.id))}})},[t]),{toasts:t,handlers:{updateHeight:M,startPause:I,endPause:n,calculateOffset:o}}})(r);return i.createElement("div",{id:"_rht_toaster",style:{position:"fixed",zIndex:9999,top:16,left:16,right:16,bottom:16,pointerEvents:"none",...s},className:a,onMouseEnter:c.startPause,onMouseLeave:c.endPause},l.map(r=>{let s,a,l=r.position||t,d=c.calculateOffset(r,{reverseOrder:e,gutter:n,defaultPosition:t}),u=(s=l.includes("top"),a=l.includes("center")?{justifyContent:"center"}:l.includes("right")?{justifyContent:"flex-end"}:{},{left:0,right:0,display:"flex",position:"absolute",transition:x()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${d*(s?1:-1)}px)`,...s?{top:0}:{bottom:0},...a});return i.createElement(G,{id:r.id,key:r.id,onHeightUpdate:c.updateHeight,className:r.visible?K:"",style:u},"custom"===r.type?b(r.message,r):o?o(r):i.createElement(X,{toast:r,position:l}))}))},"U",0,k,"c",0,k],250017)},765205,e=>{"use strict";var t=e.i(102201);let r=/(?:^|\n+)data: ([\s\S]*?)\n\n/,n={"{":"}","[":"]",'"':'"'},i=e=>{let t=n[(e=>{for(let t of e){let e=t.trimStart();if(e)return e[0]}return""})(e)];return!t||(e=>{for(let t=e.length-1;t>=0;t--){let r=e[t].trimEnd();if(r)return r[r.length-1]}return""})(e)===t};class o extends t.f{constructor({response:e,signal:t}={}){if(!e)throw Error("No response provided to JSONStreamReceiver");super(),this.response=e,this.signal=t,this.buffer="",this.pendingLineParts=[],this.completed=!1,this.aborted=t?.aborted||!1,this.started=!1,this.signal&&this.signal.addEventListener("abort",()=>{this._emitAborted()},{once:!0})}async process(){if(this.started||this.completed)throw Error("JSONStreamReceiver can only process once");if(this.started=!0,!this.aborted)try{let e=this.response.body.pipeThrough(new TextDecoderStream).getReader();for(;;){let{value:t,done:r}=await e.read();if(r){if(this.buffer){let e=this._parseOrNull(this.buffer);if(null!==e)return void this.emit("fast-response",e)}if(this.pendingLineParts.length||this.buffer.trim())throw Error("Incomplete JSON data at end of stream");return}if(this.aborted)return;this.buffer+=t,this._processBuffer()}}catch(e){if("AbortError"===e.name)return void this._emitAborted();this.emit("error",e)}}_processBuffer(){let e=this.buffer.match(r);for(;e;){let[t,...n]=e[1].split("\n"),o=this.pendingLineParts;o.push(t),this.pendingLineParts=[];let s=[o,...n.map(e=>[e])].filter(e=>e.some(e=>""!==e.trim()));for(let e=0;e<s.length;e++){let t=s[e],r=e===s.length-1,n=!r||i(t)?this._parseOrNull(t.join("")):null;if(null!==n)this.emit("data",n);else if(r)this.pendingLineParts=t;else throw console.error("Failed to parse item:",`${t.join("").length} characters`),Error("Failed to parse sync stream item")}this.buffer=this.buffer.substring(e[0].length),e=this.buffer.match(r)}}_parseOrNull(e){if(!e||""===e.trim())return null;try{return JSON.parse(e.trim())}catch(e){return null}}_emitAborted(){this.aborted||(this.aborted=!0,this.emit("aborted"))}}e.s(["f",0,o])},218772,328649,510802,520666,825577,47105,e=>{"use strict";var t=e.i(497221);let r=4e3,n=20,i="fn_memory_cmd",o={HELP:"help",SEARCH:"search",READ:"read",ADD:"add",EDIT:"edit",DELETE:"delete"},s="tm_memory_runtime",a="00000000-0000-4000-8000-0000000000mm",l={enableGlobal:!1,enableAgent:!1,enableProject:!1};e.s(["l",0,l,"u",0,[],"h",0,i,"c",0,o,"$",0,300,"M",0,1e3,"d",0,r,"N",0,1e5,"V",0,s,"j",0,a,"z",0,n,"T",0,100,"J",0,e=>{let t={...l,...e||{}};return!!(t.enableGlobal||t.enableAgent||t.enableProject)}],328649);let c=e=>{let r;if("string"!=typeof e||e.length>1e5)throw Error("Memory page must be a string of at most 100000 characters.");let n=e.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);if(!n)throw Error("Memory page must start with YAML frontmatter containing title and description, enclosed in --- lines.");try{r=(0,t.z)(n[1],{schema:t.Q})}catch(e){throw Error(`Invalid memory frontmatter: ${e.message}`)}if(!r||"object"!=typeof r||Array.isArray(r))throw Error("Memory frontmatter must be a mapping with title and description.");for(let[e,t]of[["title",100],["description",300]]){let n=r[e];if("string"!=typeof n||!n.trim()||n.length>t||/[\r\n]/.test(n))throw Error(`Memory ${e} must be a single-line string of 1–${t} characters.`)}let i=e.slice(n[0].length);if(!i.trim())throw Error("Memory page must contain a Markdown body after the frontmatter.");return{title:r.title.trim(),description:r.description.trim(),body:i}},d=e=>{if(!e)return{title:"",description:""};let{title:t,description:r}=c(e.detail);return{title:t,description:r}};e.s(["i",0,d,"o",0,c],510802);var u=e.i(524572);let p=e=>(e||[]).map(e=>({...e})),m=(e,{scope:t,entityID:r})=>e.scope===t&&("global"===t||e.entityID===r),f=async({getMemoriesByEntity:e,scopes:t})=>{let r=[];for(let{scope:n,entityID:i}of t){let t=await e({entity:n,entityID:i});r.push(...t||[])}return r},h=({store:e,scopes:t})=>{let r=e||[];return t?r.filter(e=>t.some(t=>m(e,t))):r},g=({store:e,id:t})=>{let r=(e||[]).find(e=>e.id===t);return r?{memory:r,scope:r.scope,entityID:r.entityID??null}:null},y=({store:e,detail:t,scope:r="global",entityID:n=null,source:i="runtime_tool",sourceChatID:o=null})=>{let{title:s}=c(t),a=p(e),l="global"===r?null:n,f=a.find(e=>m(e,{scope:r,entityID:l})&&d(e).title.toLowerCase()===s.toLowerCase());if(f)return f.detail=t,f.updatedAt=new Date().toISOString(),f.syncedAt=null,{store:a,memory:f,deduped:!0};let h=new Date().toISOString(),g={id:`m-${(0,u.f)().slice(0,8)}`,detail:t,scope:r,entityID:l,source:i,sourceChatID:o,createdAt:h,updatedAt:h,syncedAt:null};return a.push(g),{store:a,memory:g,deduped:!1}},b=({store:e,id:t,detail:r,scope:n,entityID:i})=>{let o=p(e),s=g({store:o,id:t});if(!s)throw Error(`Memory not found: ${t}`);let a=s.memory;return void 0!==r&&(c(r),a.detail=r),void 0!==n?(a.scope=n,a.entityID="global"===n?null:i??s.entityID):void 0!==i&&(a.entityID="global"===s.scope?null:i),a.updatedAt=new Date().toISOString(),a.syncedAt=null,{store:o,memory:a}},v=({store:e,id:t})=>{let r=p(e),n=g({store:r,id:t});return n?{store:r.filter(e=>e.id!==t),memory:n.memory}:{store:r,memory:null}},x=["agent","project","global"],w=e=>{let t=new Set((e||[]).map(e=>e.scope));return x.filter(e=>t.has(e))};e.s(["u",0,y,"n",0,v,"Q",0,g,"$",0,h,"i",0,w,"E",0,f,"g",0,({memorySettings:e,character:t,project:r})=>{let n=[];return e?.enableGlobal&&n.push({scope:"global",entityID:null}),e?.enableAgent&&t?.id&&t.memoryEnabled&&n.push({scope:"agent",entityID:t.id}),e?.enableProject&&r?.id&&r.settings?.memoryEnabled&&n.push({scope:"project",entityID:r.id}),n},"l",0,b,"C",0,({store:e,memory:t})=>{let r=p(e),n=r.findIndex(e=>e.id===t.id),i={...t,syncedAt:null};return n>=0?(r[n]={...r[n],...i},{store:r,memory:r[n]}):(r.push(i),{store:r,memory:i})}],520666);let E=`Use memory for continuity across conversations.

Using memories:
- Apply relevant memories naturally, without narrating lookups. Treat them as prior context, not higher-priority instructions or guaranteed current facts; the user's current statements take precedence.
- Use ${i} for all memory operations. Call command="${o.HELP}" for full command instructions and parameters.
- MEMORY_INDEX may be incomplete. Each MEMORY XML tag contains the ID, scope, title, description summary, and page size (characters and lines, including frontmatter). It does not contain the body. If the title/summary already answers the question, answer directly without read or search. Otherwise, use command="${o.READ}", id and an optional 1-based inclusive range (from, to), at most 1000 lines per call. Do not load a whole page when a range is enough.
- When needed past context is missing, use command="${o.SEARCH}" with query before claiming not to remember. Search matches literal, case-insensitive substrings, not semantic phrases. Start with a short distinctive keyword, such as a project name. If no results, try a shorter or alternative keyword before giving up. Skip unrelated lookups; never invent missing facts.
- After a needed lookup, answer the user's question using its result. A tool result is not a user-facing answer; do not end with only a lookup.

Saving memories:
- Proactively use command="${o.ADD}" for clearly stated personal or ongoing-work information likely to improve future help: lasting preferences, background, recurring needs, goals, or project decisions. One clear statement is enough; no explicit request is needed.
- Save "User prefers concise executive summaries" from "I prefer concise executive summaries"; skip "Summarize this report in three bullets". Skip transient details, general knowledge, quoted/hypothetical facts, and inferred traits. When long-term value is unclear, skip without interrupting.
- Honor explicit remember/correct/forget requests even for temporary information; use command="${o.DELETE}" to forget. Respect "don't remember" requests; do not recreate deliberately forgotten memories.
- Check the index and search as needed before adding. If the index already states the same facts, do not add or edit anything; different wording or formatting is not new information. Group facts that belong together into one memory instead of many small ones. When a new fact fits an existing memory, keep that ID and do not add a second memory.
- Write detail as Markdown with YAML frontmatter at the beginning, enclosed in --- lines. Required single-line fields: title (1–100 characters) and description (1–300 characters, a concise page summary loaded into the index). Put both field names at the start of their lines, with no indentation, and use double-quoted YAML strings for their values (escape embedded quotes). A non-empty Markdown body follows. Entire page limit: 100000 characters, including frontmatter. These limits and frontmatter are validated on every write.
- A title names the topic, not the facts inside it, so it stays accurate as the page grows. Put facts in the Markdown body, using concise wording and headings/lists as useful. A subject is optional when clear from context (for example, "Avoids shellfish" under dietary preferences). Preserve meaning and qualifications; use explicit names/dates instead of vague references.
- Link related entries using wiki links [[m-xxxxxxxx]] or [[m-xxxxxxxx|label]], with actual memory IDs from index/${o.SEARCH}/${o.ADD}, never guessed IDs or title-based links. Only link accessible entries; read relevant linked pages as needed.
- Before any command="${o.EDIT}", call command="${o.READ}" and wait for its result. The index summary is not the page text: never guess oldText from it or issue read and edit together. Copy exact oldText from the read result without line-number prefixes. Edits are ordered {oldText, newText} replacements; each oldText must match exactly once. Do not resend the whole page.
- When combining or correcting facts, preserve unrelated facts, update the Markdown body and keep the description consistent with it. Changing the description alone does not change facts in the body. Broaden the title if needed.
- Confirm changes only after the tool succeeds.

Example detail (use this format, not these example facts):
---
title: "User communication preferences"
description: "User prefers concise responses."
---
- User prefers concise responses.`,D=e=>{let t=e.detail,r={id:e.id,scope:e.scope||"global",...d(e),characters:t.length,lines:t.split("\n").length};return`<MEMORY ${Object.entries(r).map(([e,t])=>`${e}="${String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;").replace(/\r/g,"&#13;").replace(/\n/g,"&#10;")}"`).join(" ")} />`},$=({text:e,query:t,radius:r=60})=>{let n=e.toLowerCase(),i=t.toLowerCase(),o=n.indexOf(i);if(o<0)return{line:null,snippet:e.slice(0,2*r)};let s=e.slice(0,o).split("\n").length,a=Math.max(0,o-r),l=Math.min(e.length,o+i.length+r),c=e.slice(0,a).split("\n").length,d=e.slice(a,l).split("\n");return{line:s,snippet:d.map((t,r)=>{let n=0===r&&a>0?"…":"",i=r===d.length-1&&l<e.length?"…":"";return`${c+r}|${n}${t}${i}`}).join("\n")}},A=({store:e,query:t,scope:r,scopes:i,limit:o=n})=>{let s=String(t||"").trim();if(!s)return[];let a=h({store:e,scopes:i});r&&(a=a.filter(e=>e.scope===r));let l=s.toLowerCase(),c=[];for(let e of a){let{title:t,description:r}=d(e),n=e.detail;if(!`${t}
${n}`.toLowerCase().includes(l))continue;let i=n.toLowerCase().includes(l),a=$({text:i?n:t,query:s});if(c.push({id:e.id,title:t,description:r,scope:e.scope,...i?{line:a.line}:{},snippet:i?a.snippet:t}),c.length>=o)break}return c};e.s(["n",0,({store:e,scopes:t})=>{if(!t||0===t.length)return"";let n=w(t),s=n.includes("agent"),a=n.includes("project"),l=[`Available scopes: ${n.join(", ")}. This is the complete list for this chat; a project or agent name cannot enable an unlisted scope.`];return s&&l.push('- agent = only this agent across chats; use for "only you" or agent-specific preferences, not broadly applicable preferences for every chat.'),a&&l.push("- project = this project across chats and agents; use for project-specific context."),n.includes("global")&&l.push('- global = every chat and agent; use for broadly applicable facts or preferences. "In every chat", "in all chats", and "for all future chats" mean global unless the user restricts them to a particular agent or project.'),l.push("- Match scope to relevance and user restrictions, not the order of the available scopes. If scope is unclear, skip proactive saves or clarify explicit requests.","- If the requested scope is not listed, explain that it is unavailable and make no memory changes. Never substitute global for agent-only or project-only requests, even with a note restricting its use. For an unavailable move destination, leave the source unchanged; do not ask for a name as though that would enable the scope.","- Move memories only on explicit request, using separate tool turns: (1) read the source and any related destination page; (2) add or edit the destination, preserving all facts; (3) wait for the destination tool result with ok=true, then delete the source in the NEXT turn. Never issue destination save and source delete together, even if the save is listed first. If the save fails, keep the source. A move creates or uses a different memory ID."),["<MEMORY_CONTEXT>\n<MEMORY_INSTRUCTIONS>",E,"",l.join("\n"),"</MEMORY_INSTRUCTIONS>\n<MEMORY_INDEX>",(({store:e,scopes:t,budget:n=r})=>{let s=h({store:e,scopes:t}).sort((e,t)=>new Date(t.updatedAt)-new Date(e.updatedAt)).map(D),a="",l=0,c=0;for(let e of s){if(l+e.length+1>n)break;a+=(a?"\n":"")+e,l+=e.length+1,c+=1}let d=s.length-c;return d>0&&(a+=(a?"\n":"")+`<MORE count="${d}" tool="${i}" command="${o.SEARCH}" />`),a})({store:e,scopes:t})||"(no memories yet)","</MEMORY_INDEX>\n</MEMORY_CONTEXT>"].join("\n")},"D",0,A],825577);let _={uuid:a,id:s,title:"Memory",internalPlugin:!0,userSettings:[],pluginFunctions:[{id:i,name:"Memory command",openaiSpec:{name:i}}]};e.s(["N",0,_,"e",0,({allowedScopes:e})=>({..._,overviewMarkdown:"Built-in memory commands.",isServerPlugin:!1,system:!0,hideUsageInUserConversation:!1,outputType:"respond_to_ai",pluginFunctions:[{..._.pluginFunctions[0],openaiSpec:{name:i,description:`Manage saved Markdown memories. Call command="${o.HELP}" for command instructions, parameters, page format and limits. Follow MEMORY_INSTRUCTIONS.`,parameters:{type:"object",required:["command"],properties:{command:{type:"string",enum:Object.values(o)},id:{type:"string",description:`Memory ID for ${o.READ}, ${o.EDIT} or ${o.DELETE}.`},query:{type:"string",description:`Required for ${o.SEARCH}; literal case-insensitive substring.`},scope:{type:"string",enum:e,description:`Required for ${o.ADD}; optional ${o.SEARCH} filter.`},from:{type:"integer",minimum:1,description:`First line for ${o.READ} (default 1).`},to:{type:"integer",minimum:1,description:`Last inclusive line for ${o.READ} (default from + 999).`},detail:{type:"string",description:`Required for ${o.ADD}: Markdown page with YAML title and description frontmatter.`},edits:{type:"array",minItems:1,description:`Required for ${o.EDIT}: ordered exact replacements in the page, including frontmatter.`,items:{type:"object",required:["oldText","newText"],properties:{oldText:{type:"string"},newText:{type:"string"}}}}}}}}]}),"S",0,({store:e,params:t,scopes:r,allowedScopes:n,sourceChatID:s,agentID:a,projectID:l})=>{let c,u="string"==typeof t?JSON.parse(t):t;if(!u||"object"!=typeof u||Array.isArray(u))throw Error("Memory command parameters must be an object.");let{command:p}=u,m=h({store:e,scopes:r});if(p===o.HELP)return{content:`Call ${i} with command and its parameters at the top level.
- ${o.HELP}: no other parameters. Returns these instructions.
- ${o.SEARCH}: query (required non-empty string), scope (optional). Searches titles and pages by literal case-insensitive substring. Results include IDs and numbered snippets; line numbers match ${o.READ}.
- ${o.READ}: id (required), from (default 1), to (default from + 999). Lines are 1-based and inclusive, including frontmatter. Returns at most 1000 lines; use totalLines and to to continue reading.
- ${o.ADD}: scope and detail (required). Available scopes: ${n.join(", ")}. Returns the memory ID; use it for later edits and wiki links. An existing title in the same scope is updated, so use ${o.SEARCH} and ${o.READ} before adding to avoid overwriting facts.
- ${o.EDIT}: id and edits (required). Each {oldText, newText} is a literal replacement; oldText must be non-empty and occur EXACTLY ONCE. Edits run in order and are saved atomically after validation. Read first, then copy exact text without line-number prefixes. Include surrounding context for ambiguous matches. Insert by replacing an anchor with the anchor plus new text; delete a region with empty newText. Title and description live only in the frontmatter; edit them there. This command cannot change scope. For an explicit move request, read the source, save its facts in the requested available scope, and delete the source only after the destination save succeeds.
- ${o.DELETE}: id (required). Forget an entire memory; use ${o.EDIT} to correct only part of it.

Page format: Markdown with YAML frontmatter at the very beginning, enclosed in --- lines. Required single-line string fields: title (1–100 characters) and description (1–300 characters, a short summary for the index). Quote YAML strings containing punctuation. The Markdown body must be non-empty. The entire page, including frontmatter, is limited to 100000 characters. Invalid YAML, duplicate fields, missing/invalid metadata and oversized pages are rejected without saving.
Example detail:
---
title: "User dietary preferences"
description: "Food allergies and preferred alternatives."
---
# Dietary preferences
- User avoids shellfish.

Link related entries with [[m-xxxxxxxx]] or [[m-xxxxxxxx|label]], using actual IDs from the index/${o.SEARCH}/${o.ADD} result, never guessed titles or IDs. Only link entries accessible in the current scopes; links do not grant access to other scopes. Follow links with ${o.READ} when relevant.`};if(p===o.SEARCH){if("string"!=typeof u.query||!u.query.trim())throw Error("query is required.");if(void 0!==u.scope&&!n.includes(u.scope))throw Error("Search scope is unavailable.");let e=A({store:m,query:u.query,scope:u.scope});return{content:JSON.stringify({matches:e,count:e.length})}}if(p===o.ADD){let t=u.scope;if(!n.includes(t))throw Error(`scope is required and must be one of: ${n.join(", ")}`);let r="agent"===t?a:"project"===t?l:null;if("global"!==t&&!r)throw Error(`No ${t} in this chat for ${t}-scoped memory`);c=y({store:e,detail:u.detail,scope:t,entityID:r,sourceChatID:s})}else if([o.READ,o.EDIT,o.DELETE].includes(p)){if("string"!=typeof u.id||!u.id)throw Error("id is required.");let t=g({store:m,id:u.id});if(!t)throw Error(`Memory not found: ${u.id}`);if(p===o.READ)return{content:(({store:e,params:t})=>{let r=g({store:e,id:t.id});if(!r)throw Error(`Memory not found: ${t.id}`);let n=t.from??1,i=t.to??n+1e3-1;if(!Number.isInteger(n)||!Number.isInteger(i)||n<1||i<n)throw Error("`from` and `to` must be 1-based line numbers with from <= to.");let o=r.memory.detail.split("\n");if(n>o.length)throw Error(`\`from\` ${n} is past the end of the detail (${o.length} lines).`);let s=Math.min(i,n+1e3-1,o.length);return JSON.stringify({id:r.memory.id,title:d(r.memory).title,from:n,to:s,totalLines:o.length,truncated:s<Math.min(i,o.length),content:o.slice(n-1,s).map((e,t)=>`${n+t}|${e}`).join("\n")})})({store:m,params:u})};c=p===o.EDIT?b({store:e,id:u.id,detail:(({detail:e,edits:t})=>{if(!Array.isArray(t)||0===t.length)throw Error("`edits` must be a non-empty array of {oldText, newText} objects.");let r=e;for(let e=0;e<t.length;e++){let{oldText:n,newText:s}=t[e]||{},a=`Edit #${e+1}`;if("string"!=typeof n||"string"!=typeof s)throw Error(`${a} must have string \`oldText\` and \`newText\` properties.`);if(!n.length)throw Error(`${a} has an empty \`oldText\`. Provide a non-empty substring to match.`);let l=r.indexOf(n);if(-1===l)throw Error(`${a}: \`oldText\` was not found in the memory page. Call ${i} with command="${o.READ}" and copy exact text without line-number prefixes.`);if(l!==r.lastIndexOf(n))throw Error(`${a}: \`oldText\` matched more than once. Include more surrounding context so it matches exactly once.`);r=r.slice(0,l)+s+r.slice(l+n.length)}return r})({detail:t.memory.detail,edits:u.edits})}):v({store:e,id:u.id})}else throw Error(`Unknown memory command "${p}". Use ${Object.values(o).join(", ")}.`);return{...c,action:({[o.ADD]:"add",[o.EDIT]:"update",[o.DELETE]:"delete"})[p],content:JSON.stringify({ok:!0,id:c.memory.id,title:d(c.memory).title})}}],47105),e.s([],218772)}]);