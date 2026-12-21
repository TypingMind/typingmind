(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,567815,e=>{"use strict";let t;var r=e.i(231783),i=e.i(428698),n=e.i(697331),o=e.i(150354),s=e.i(929539),a=e.i(624169),l=e.i(167932),d=e.i(31309);let c=0;var u=e.i(559630),m=e.i(519351),p=e.i(947486);e.i(230379),e.i(439163);var h=e.i(696738),f=e.i(942505);function g(e,t,r,i=!0){!r||!i&&t in e||(e[t]=r)}function y(e,t){var r;let i=b(),n=(r=e,b().get(r));void 0===n?i.set(e,[t]):n.length>=1e3?(function(e,t){var r,i,n,o;let s,a,l,d=t??function(e){return b().get(e)}(e)??[];if(0===d.length)return;let c=e.getOptions(),u=(r=c._metadata,i=c.tunnel,n=e.getDsn(),o=e.getDataCollectionOptions().userInfo,a={},r?.sdk&&(a.sdk={name:r.sdk.name,version:r.sdk.version}),i&&n&&(a.dsn=(0,p._)(n)),function(e,t=[]){return[e,t]}(a,[(l=o?"auto":"never",[{type:"trace_metric",item_count:d.length,content_type:"application/vnd.sentry.items.trace-metric+json"},{version:2,..."u">typeof window&&(!(!("u">typeof __SENTRY_BROWSER_BUNDLE__&&__SENTRY_BROWSER_BUNDLE__)&&"[object process]"===Object.prototype.toString.call(void 0!==f.default?f.default:0))||(s=h.f.process,s?.type==="renderer"))&&{ingest_settings:{infer_ip:l,infer_user_agent:l}},items:d}])]));b().set(e,[]),e.emit("flushMetrics"),e.sendEnvelope(u)}(e,n),i.set(e,[t])):i.set(e,[...n,t])}function b(){return(0,i.u)("clientToMetricBufferMap",()=>new WeakMap)}function v(e,i,p,h){!function(e,i){let p=i?.scope??(0,n.d)(),h=i?.captureSerializedMetric??y,f=p?.getClient()??(0,n.l)();if(!f){o.f&&s.h.warn("No client available to capture metric.");return}let{_experiments:b,enableMetrics:v,beforeSendMetric:w}=f.getOptions();if(!(v??b?.enableMetrics??!0)){o.f&&s.h.warn("metrics option not enabled, metric will not be captured.");return}let{user:x,attributes:E}=(0,a.Z)((0,n.V)(),p),A=function(e,t,r){let{release:i,environment:n}=t.getOptions(),o={...e.attributes};g(o,"user.id",r.id,!1),g(o,"user.email",r.email,!1),g(o,"user.name",r.username,!1),g(o,"sentry.release",i),g(o,"sentry.environment",n);let{name:s,version:a}=t.getSdkMetadata()?.sdk??{};g(o,"sentry.sdk.name",s),g(o,"sentry.sdk.version",a);let l=t.getIntegrationByName("Replay"),d=l?.getReplayId(!0);return g(o,"sentry.replay_id",d),d&&l?.getRecordingMode()==="buffer"&&g(o,"sentry._internal.replay_is_buffering",!0),{...e,attributes:o}}(e,f,x);f.emit("processMetric",A);let D=w||b?.beforeSendMetric,$=D?D(A):A;if(!$){o.f&&s.h.log("`beforeSendMetric` returned `null`, will not send metric.");return}let I=function(e,i,o,s){let a,p,[,h]=o?(0,n.h)(o,()=>{let e=(0,m.j)(),t=e?(0,m.l)(e):(0,n.i)(o);return[e?(0,u.O)(e):(0,u.H)(i,o),t]}):[void 0,void 0],f=(0,l.c)(o),g=f?f.spanContext().traceId:h?.trace_id,y=f?f.spanContext().spanId:void 0,b=(0,d.R)(),v=(a=Math.floor(1e3*b),void 0!==t&&a!==t&&(c=0),p=c,c++,t=a,{key:"sentry.timestamp.sequence",value:{value:p,type:"integer"}});return{timestamp:b,trace_id:g??"",span_id:y,name:e.name,type:e.type,unit:e.unit,value:e.value,attributes:{...(0,r.f)(s),...(0,r.f)(e.attributes,"skip-undefined"),[v.key]:v.value}}}($,f,p,E);o.f&&s.h.log("[Metric]",I),h(f,I),f.emit("afterCaptureMetric",$)}({type:e,name:i,value:p,unit:h?.unit,attributes:h?.attributes},{scope:h?.scope})}e.s(["count",0,function(e,t=1,r){v("counter",e,t,r)},"distribution",0,function(e,t,r){v("distribution",e,t,r)},"gauge",0,function(e,t,r){v("gauge",e,t,r)}],836907);var w=e.i(836907);e.s(["f",0,w],567815)},250017,e=>{"use strict";let t,r;var i,n=e.i(975705);let o={data:""},s=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,a=/\/\*[^]*?\*\/|  +/g,l=/\n+/g,d=(e,t)=>{let r="",i="",n="";for(let o in e){let s=e[o];"@"==o[0]?"i"==o[1]?r=o+" "+s+";":i+="f"==o[1]?d(s,o):o+"{"+d(s,"k"==o[1]?"":t)+"}":"object"==typeof s?i+=d(s,t?t.replace(/([^,])+/g,e=>o.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,t=>/&/.test(t)?t.replace(/&/g,e):e?e+" "+t:t)):o):null!=s&&(o=/^--/.test(o)?o:o.replace(/[A-Z]/g,"-$&").toLowerCase(),n+=d.p?d.p(o,s):o+":"+s+";")}return r+(t&&n?t+"{"+n+"}":n)+i},c={},u=e=>{if("object"==typeof e){let t="";for(let r in e)t+=r+u(e[r]);return t}return e};function m(e){let t,r,i,n=this||{},m=e.call?e(n.p):e;return((e,t,r,i,n)=>{var o;let m=u(e),p=c[m]||(c[m]=(e=>{let t=0,r=11;for(;t<e.length;)r=101*r+e.charCodeAt(t++)>>>0;return"go"+r})(m));if(!c[p]){let t=m!==e?e:(e=>{let t,r,i=[{}];for(;t=s.exec(e.replace(a,""));)t[4]?i.shift():t[3]?(r=t[3].replace(l," ").trim(),i.unshift(i[0][r]=i[0][r]||{})):i[0][t[1]]=t[2].replace(l," ").trim();return i[0]})(e);c[p]=d(n?{["@keyframes "+p]:t}:t,r?"":"."+p)}let h=r&&c.g?c.g:null;return r&&(c.g=c[p]),o=c[p],h?t.data=t.data.replace(h,o):-1===t.data.indexOf(o)&&(t.data=i?o+t.data:t.data+o),p})(m.unshift?m.raw?(t=[].slice.call(arguments,1),r=n.p,m.reduce((e,i,n)=>{let o=t[n];if(o&&o.call){let e=o(r),t=e&&e.props&&e.props.className||/^go/.test(e)&&e;o=t?"."+t:e&&"object"==typeof e?e.props?"":d(e,""):!1===e?"":e}return e+i+(null==o?"":o)},"")):m.reduce((e,t)=>Object.assign(e,t&&t.call?t(n.p):t),{}):m,(i=n.target,"object"==typeof window?((i?i.querySelector("#_goober"):window._goober)||Object.assign((i||document.head).appendChild(document.createElement("style")),{innerHTML:" ",id:"_goober"})).firstChild:i||o),n.g,n.o,n.k)}let p,h,f,g=(m.bind({g:1}),m.bind({k:1}));function y(e,t){let r=this||{};return function(){let i=arguments;function n(o,s){let a=Object.assign({},o),l=a.className||n.className;r.p=Object.assign({theme:h&&h()},a),r.o=/ *go\d+/.test(l),a.className=m.apply(r,i)+(l?" "+l:""),t&&(a.ref=s);let d=e;return e[0]&&(d=a.as||e,delete a.as),f&&d[0]&&f(a),p(d,a)}return t?t(n):n}}var b=(e,t)=>"function"==typeof e?e(t):e,v=(t=0,()=>(++t).toString()),w=()=>{if(void 0===r&&"u">typeof window){let e=matchMedia("(prefers-reduced-motion: reduce)");r=!e||e.matches}return r},x=(e,t)=>{switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,20)};case 1:return{...e,toasts:e.toasts.map(e=>e.id===t.toast.id?{...e,...t.toast}:e)};case 2:let{toast:r}=t;return x(e,{type:+!!e.toasts.find(e=>e.id===r.id),toast:r});case 3:let{toastId:i}=t;return{...e,toasts:e.toasts.map(e=>e.id===i||void 0===i?{...e,dismissed:!0,visible:!1}:e)};case 4:return void 0===t.toastId?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(e=>e.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let n=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(e=>({...e,pauseDuration:e.pauseDuration+n}))}}},E=[],A={toasts:[],pausedAt:void 0},D=e=>{A=x(A,e),E.forEach(e=>{e(A)})},$={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},I=e=>(t,r)=>{let i=((e,t="blank",r)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...r,id:(null==r?void 0:r.id)||v()}))(t,e,r);return D({type:2,toast:i}),i.id},T=(e,t)=>I("blank")(e,t);T.error=I("error"),T.success=I("success"),T.loading=I("loading"),T.custom=I("custom"),T.dismiss=e=>{D({type:3,toastId:e})},T.remove=e=>D({type:4,toastId:e}),T.promise=(e,t,r)=>{let i=T.loading(t.loading,{...r,...null==r?void 0:r.loading});return"function"==typeof e&&(e=e()),e.then(e=>{let n=t.success?b(t.success,e):void 0;return n?T.success(n,{id:i,...r,...null==r?void 0:r.success}):T.dismiss(i),e}).catch(e=>{let n=t.error?b(t.error,e):void 0;n?T.error(n,{id:i,...r,...null==r?void 0:r.error}):T.dismiss(i)}),e};var S=(e,t)=>{D({type:1,toast:{id:e,height:t}})},M=()=>{D({type:5,time:Date.now()})},k=new Map,R=1e3,C=g`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,_=g`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,O=g`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,N=y("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${C} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${_} 0.15s ease-out forwards;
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
    animation: ${O} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`,j=g`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,q=y("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${j} 1s linear infinite;
`,L=g`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,H=g`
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
}`,P=y("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${L} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${H} 0.2s ease-out forwards;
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
`,U=y("div")`
  position: absolute;
`,B=y("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,Y=g`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,F=y("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${Y} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,z=({toast:e})=>{let{icon:t,type:r,iconTheme:i}=e;return void 0!==t?"string"==typeof t?n.createElement(F,null,t):t:"blank"===r?null:n.createElement(B,null,n.createElement(q,{...i}),"loading"!==r&&n.createElement(U,null,"error"===r?n.createElement(N,{...i}):n.createElement(P,{...i})))},J=y("div")`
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
`,X=n.memo(({toast:e,position:t,style:r,children:i})=>{let o=e.height?((e,t)=>{let r=e.includes("top")?1:-1,[i,n]=w()?["0%{opacity:0;} 100%{opacity:1;}","0%{opacity:1;} 100%{opacity:0;}"]:[`
0% {transform: translate3d(0,${-200*r}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${-150*r}%,-1px) scale(.6); opacity:0;}
`];return{animation:t?`${g(i)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${g(n)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}})(e.position||t||"top-center",e.visible):{opacity:0},s=n.createElement(z,{toast:e}),a=n.createElement(W,{...e.ariaProps},b(e.message,e));return n.createElement(J,{className:e.className,style:{...o,...r,...e.style}},"function"==typeof i?i({icon:s,message:a}):n.createElement(n.Fragment,null,s,a))});i=n.createElement,d.p=void 0,p=i,h=void 0,f=void 0;var G=({id:e,className:t,style:r,onHeightUpdate:i,children:o})=>{let s=n.useCallback(t=>{if(t){let r=()=>{i(e,t.getBoundingClientRect().height)};r(),new MutationObserver(r).observe(t,{subtree:!0,childList:!0,characterData:!0})}},[e,i]);return n.createElement("div",{ref:s,className:t,style:r},o)},K=m`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`;e.s(["K",0,({reverseOrder:e,position:t="top-center",toastOptions:r,gutter:i,children:o,containerStyle:s,containerClassName:a})=>{let{toasts:l,handlers:d}=(e=>{let{toasts:t,pausedAt:r}=((e={})=>{let[t,r]=(0,n.useState)(A);(0,n.useEffect)(()=>(E.push(r),()=>{let e=E.indexOf(r);e>-1&&E.splice(e,1)}),[t]);let i=t.toasts.map(t=>{var r,i,n;return{...e,...e[t.type],...t,removeDelay:t.removeDelay||(null==(r=e[t.type])?void 0:r.removeDelay)||(null==e?void 0:e.removeDelay),duration:t.duration||(null==(i=e[t.type])?void 0:i.duration)||(null==e?void 0:e.duration)||$[t.type],style:{...e.style,...null==(n=e[t.type])?void 0:n.style,...t.style}}});return{...t,toasts:i}})(e);(0,n.useEffect)(()=>{if(r)return;let e=Date.now(),i=t.map(t=>{if(1/0===t.duration)return;let r=(t.duration||0)+t.pauseDuration-(e-t.createdAt);if(r<0){t.visible&&T.dismiss(t.id);return}return setTimeout(()=>T.dismiss(t.id),r)});return()=>{i.forEach(e=>e&&clearTimeout(e))}},[t,r]);let i=(0,n.useCallback)(()=>{r&&D({type:6,time:Date.now()})},[r]),o=(0,n.useCallback)((e,r)=>{let{reverseOrder:i=!1,gutter:n=8,defaultPosition:o}=r||{},s=t.filter(t=>(t.position||o)===(e.position||o)&&t.height),a=s.findIndex(t=>t.id===e.id),l=s.filter((e,t)=>t<a&&e.visible).length;return s.filter(e=>e.visible).slice(...i?[l+1]:[0,l]).reduce((e,t)=>e+(t.height||0)+n,0)},[t]);return(0,n.useEffect)(()=>{t.forEach(e=>{if(e.dismissed)((e,t=R)=>{if(k.has(e))return;let r=setTimeout(()=>{k.delete(e),D({type:4,toastId:e})},t);k.set(e,r)})(e.id,e.removeDelay);else{let t=k.get(e.id);t&&(clearTimeout(t),k.delete(e.id))}})},[t]),{toasts:t,handlers:{updateHeight:S,startPause:M,endPause:i,calculateOffset:o}}})(r);return n.createElement("div",{id:"_rht_toaster",style:{position:"fixed",zIndex:9999,top:16,left:16,right:16,bottom:16,pointerEvents:"none",...s},className:a,onMouseEnter:d.startPause,onMouseLeave:d.endPause},l.map(r=>{let s,a,l=r.position||t,c=d.calculateOffset(r,{reverseOrder:e,gutter:i,defaultPosition:t}),u=(s=l.includes("top"),a=l.includes("center")?{justifyContent:"center"}:l.includes("right")?{justifyContent:"flex-end"}:{},{left:0,right:0,display:"flex",position:"absolute",transition:w()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${c*(s?1:-1)}px)`,...s?{top:0}:{bottom:0},...a});return n.createElement(G,{id:r.id,key:r.id,onHeightUpdate:d.updateHeight,className:r.visible?K:"",style:u},"custom"===r.type?b(r.message,r):o?o(r):n.createElement(X,{toast:r,position:l}))}))},"U",0,T,"c",0,T],250017)},765205,e=>{"use strict";var t=e.i(102201);let r=/(?:^|\n+)data: ([\s\S]*?)\n\n/,i={"{":"}","[":"]",'"':'"'},n=e=>{let t=i[(e=>{for(let t of e){let e=t.trimStart();if(e)return e[0]}return""})(e)];return!t||(e=>{for(let t=e.length-1;t>=0;t--){let r=e[t].trimEnd();if(r)return r[r.length-1]}return""})(e)===t};class o extends t.f{constructor({response:e,signal:t}={}){if(!e)throw Error("No response provided to JSONStreamReceiver");super(),this.response=e,this.signal=t,this.buffer="",this.pendingLineParts=[],this.completed=!1,this.aborted=t?.aborted||!1,this.started=!1,this.signal&&this.signal.addEventListener("abort",()=>{this._emitAborted()},{once:!0})}async process(){if(this.started||this.completed)throw Error("JSONStreamReceiver can only process once");if(this.started=!0,!this.aborted)try{let e=this.response.body.pipeThrough(new TextDecoderStream).getReader();for(;;){let{value:t,done:r}=await e.read();if(r){if(this.buffer){let e=this._parseOrNull(this.buffer);if(null!==e)return void this.emit("fast-response",e)}if(this.pendingLineParts.length||this.buffer.trim())throw Error("Incomplete JSON data at end of stream");return}if(this.aborted)return;this.buffer+=t,this._processBuffer()}}catch(e){if("AbortError"===e.name)return void this._emitAborted();this.emit("error",e)}}_processBuffer(){let e=this.buffer.match(r);for(;e;){let[t,...i]=e[1].split("\n"),o=this.pendingLineParts;o.push(t),this.pendingLineParts=[];let s=[o,...i.map(e=>[e])].filter(e=>e.some(e=>""!==e.trim()));for(let e=0;e<s.length;e++){let t=s[e],r=e===s.length-1,i=!r||n(t)?this._parseOrNull(t.join("")):null;if(null!==i)this.emit("data",i);else if(r)this.pendingLineParts=t;else throw console.error("Failed to parse item:",`${t.join("").length} characters`),Error("Failed to parse sync stream item")}this.buffer=this.buffer.substring(e[0].length),e=this.buffer.match(r)}}_parseOrNull(e){if(!e||""===e.trim())return null;try{return JSON.parse(e.trim())}catch(e){return null}}_emitAborted(){this.aborted||(this.aborted=!0,this.emit("aborted"))}}e.s(["f",0,o])},218772,328649,510802,520666,825577,864406,47105,e=>{"use strict";var t=e.i(497221);let r=4e3,i=20,n="fn_memory_cmd",o={HELP:"help",SEARCH:"search",READ:"read",ADD:"add",EDIT:"edit",DELETE:"delete"},s={SEARCH_CHATS:"search_chats",READ_CHAT:"read_chat"},a="tm_memory_runtime",l="00000000-0000-4000-8000-0000000000mm",d={enableGlobal:!1,enableAgent:!1,enableProject:!1},c=e=>e?.enableChatSearch!==!1;e.s(["l",0,d,"u",0,[],"b",0,s,"i",0,2e4,"B",0,20,"q",0,10,"R",0,10,"f",0,200,"h",0,n,"c",0,o,"$",0,300,"M",0,1e3,"d",0,r,"N",0,1e5,"V",0,a,"j",0,l,"z",0,i,"L",0,20,"T",0,100,"J",0,e=>{let t={...d,...e||{}};return!!(t.enableGlobal||t.enableAgent||t.enableProject)},"a",0,c],328649);let u=e=>{let r;if("string"!=typeof e||e.length>1e5)throw Error("Memory page must be a string of at most 100000 characters.");let i=e.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);if(!i)throw Error("Memory page must start with YAML frontmatter containing title and description, enclosed in --- lines.");try{r=(0,t.z)(i[1],{schema:t.Q})}catch(e){throw Error(`Invalid memory frontmatter: ${e.message}`)}if(!r||"object"!=typeof r||Array.isArray(r))throw Error("Memory frontmatter must be a mapping with title and description.");for(let[e,t]of[["title",100],["description",300]]){let i=r[e];if("string"!=typeof i||!i.trim()||i.length>t||/[\r\n]/.test(i))throw Error(`Memory ${e} must be a single-line string of 1–${t} characters.`)}let n=e.slice(i[0].length);if(!n.trim())throw Error("Memory page must contain a Markdown body after the frontmatter.");return{title:r.title.trim(),description:r.description.trim(),body:n}},m=e=>{if(!e)return{title:"",description:""};let{title:t,description:r}=u(e.detail);return{title:t,description:r}};e.s(["i",0,m,"o",0,u],510802);var p=e.i(524572);let h=e=>(e||[]).map(e=>({...e})),f=(e,{scope:t,entityID:r})=>e.scope===t&&("global"===t||e.entityID===r),g=async({getMemoriesByEntity:e,scopes:t})=>{let r=[];for(let{scope:i,entityID:n}of t){let t=await e({entity:i,entityID:n});r.push(...t||[])}return r},y=({store:e,scopes:t})=>{let r=e||[];return t?r.filter(e=>t.some(t=>f(e,t))):r},b=({store:e,id:t})=>{let r=(e||[]).find(e=>e.id===t);return r?{memory:r,scope:r.scope,entityID:r.entityID??null}:null},v=({store:e,detail:t,scope:r="global",entityID:i=null,source:n="runtime_tool",sourceChatID:o=null})=>{let{title:s}=u(t),a=h(e),l="global"===r?null:i,d=a.find(e=>f(e,{scope:r,entityID:l})&&m(e).title.toLowerCase()===s.toLowerCase());if(d)return d.detail=t,d.updatedAt=new Date().toISOString(),d.syncedAt=null,{store:a,memory:d,deduped:!0};let c=new Date().toISOString(),g={id:`m-${(0,p.f)().slice(0,8)}`,detail:t,scope:r,entityID:l,source:n,sourceChatID:o,createdAt:c,updatedAt:c,syncedAt:null};return a.push(g),{store:a,memory:g,deduped:!1}},w=({store:e,id:t,detail:r,scope:i,entityID:n})=>{let o=h(e),s=b({store:o,id:t});if(!s)throw Error(`Memory not found: ${t}`);let a=s.memory;return void 0!==r&&(u(r),a.detail=r),void 0!==i?(a.scope=i,a.entityID="global"===i?null:n??s.entityID):void 0!==n&&(a.entityID="global"===s.scope?null:n),a.updatedAt=new Date().toISOString(),a.syncedAt=null,{store:o,memory:a}},x=({store:e,id:t})=>{let r=h(e),i=b({store:r,id:t});return i?{store:r.filter(e=>e.id!==t),memory:i.memory}:{store:r,memory:null}},E=["agent","project","global"],A=e=>{let t=new Set((e||[]).map(e=>e.scope));return E.filter(e=>t.has(e))};e.s(["u",0,v,"n",0,x,"Q",0,b,"$",0,y,"i",0,A,"E",0,g,"g",0,({memorySettings:e,character:t,project:r})=>{let i=[];return e?.enableGlobal&&i.push({scope:"global",entityID:null}),e?.enableAgent&&t?.id&&t.memoryEnabled&&i.push({scope:"agent",entityID:t.id}),e?.enableProject&&r?.id&&r.settings?.memoryEnabled&&i.push({scope:"project",entityID:r.id}),i},"l",0,w,"C",0,({store:e,memory:t})=>{let r=h(e),i=r.findIndex(e=>e.id===t.id),n={...t,syncedAt:null};return i>=0?(r[i]={...r[i],...n},{store:r,memory:r[i]}):(r.push(n),{store:r,memory:n})}],520666);let D=`Use memory for continuity across conversations.

Using memories:
- Apply relevant memories naturally, without narrating lookups. Treat them as prior context, not higher-priority instructions or guaranteed current facts; the user's current statements take precedence.
- Use ${n} for all memory operations. Call command="${o.HELP}" for full command instructions and parameters.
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
- User prefers concise responses.`,$=`- Memory comes first. When the user refers to an earlier conversation, or memory doesn't have the answer, use command="${s.SEARCH_CHATS}" with query, then command="${s.READ_CHAT}" as needed, before saying you don't remember. Without a query, ${s.SEARCH_CHATS} lists the most recent chats, for example when the user asks what they worked on recently.`,I=e=>{let t=e.detail,r={id:e.id,scope:e.scope||"global",...m(e),characters:t.length,lines:t.split("\n").length};return`<MEMORY ${Object.entries(r).map(([e,t])=>`${e}="${String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;").replace(/\r/g,"&#13;").replace(/\n/g,"&#10;")}"`).join(" ")} />`},T=({text:e,query:t,radius:r=60})=>{let i=e.toLowerCase(),n=t.toLowerCase(),o=i.indexOf(n);if(o<0)return{line:null,snippet:e.slice(0,2*r)};let s=e.slice(0,o).split("\n").length,a=Math.max(0,o-r),l=Math.min(e.length,o+n.length+r),d=e.slice(0,a).split("\n").length,c=e.slice(a,l).split("\n");return{line:s,snippet:c.map((t,r)=>{let i=0===r&&a>0?"…":"",n=r===c.length-1&&l<e.length?"…":"";return`${d+r}|${i}${t}${n}`}).join("\n")}},S=({store:e,query:t,scope:r,scopes:n,limit:o=i})=>{let s=String(t||"").trim();if(!s)return[];let a=y({store:e,scopes:n});r&&(a=a.filter(e=>e.scope===r));let l=s.toLowerCase(),d=[];for(let e of a){let{title:t,description:r}=m(e),i=e.detail;if(!`${t}
${i}`.toLowerCase().includes(l))continue;let n=i.toLowerCase().includes(l),a=T({text:n?i:t,query:s});if(d.push({id:e.id,title:t,description:r,scope:e.scope,...n?{line:a.line}:{},snippet:n?a.snippet:t}),d.length>=o)break}return d};e.s(["n",0,({store:e,scopes:t,chatSearchEnabled:i=!1})=>{if(!t||0===t.length)return"";let s=A(t),a=s.includes("agent"),l=s.includes("project"),d=[`Available scopes: ${s.join(", ")}. This is the complete list for this chat; a project or agent name cannot enable an unlisted scope.`];return a&&d.push('- agent = only this agent across chats; use for "only you" or agent-specific preferences, not broadly applicable preferences for every chat.'),l&&d.push("- project = this project across chats and agents; use for project-specific context."),s.includes("global")&&d.push('- global = every chat and agent; use for broadly applicable facts or preferences. "In every chat", "in all chats", and "for all future chats" mean global unless the user restricts them to a particular agent or project.'),d.push("- Match scope to relevance and user restrictions, not the order of the available scopes. If scope is unclear, skip proactive saves or clarify explicit requests.","- If the requested scope is not listed, explain that it is unavailable and make no memory changes. Never substitute global for agent-only or project-only requests, even with a note restricting its use. For an unavailable move destination, leave the source unchanged; do not ask for a name as though that would enable the scope.","- Move memories only on explicit request, using separate tool turns: (1) read the source and any related destination page; (2) add or edit the destination, preserving all facts; (3) wait for the destination tool result with ok=true, then delete the source in the NEXT turn. Never issue destination save and source delete together, even if the save is listed first. If the save fails, keep the source. A move creates or uses a different memory ID."),i&&d.push($),["<MEMORY_CONTEXT>\n<MEMORY_INSTRUCTIONS>",D,"",d.join("\n"),"</MEMORY_INSTRUCTIONS>\n<MEMORY_INDEX>",(({store:e,scopes:t,budget:i=r})=>{let s=y({store:e,scopes:t}).sort((e,t)=>new Date(t.updatedAt)-new Date(e.updatedAt)).map(I),a="",l=0,d=0;for(let e of s){if(l+e.length+1>i)break;a+=(a?"\n":"")+e,l+=e.length+1,d+=1}let c=s.length-d;return c>0&&(a+=(a?"\n":"")+`<MORE count="${c}" tool="${n}" command="${o.SEARCH}" />`),a})({store:e,scopes:t})||"(no memories yet)","</MEMORY_INDEX>\n</MEMORY_CONTEXT>"].join("\n")},"D",0,S],825577);var M=e.i(357287);let k=e=>new Date(e||0).getTime()||0,R=e=>{let t=(e.responses||[]).filter(Boolean),r=t.find(t=>t.id===e.primaryResponseID)||t[0];return r?.messages||[]},C=({kind:e,name:t})=>({role:"tool",text:`[tool ${e}: ${t||"unknown"}]`}),_={tm_provider_tool_call:"call",tm_provider_tool_call_result:"result"},O=e=>{if("tool"===e.role||"function"===e.role)return[C({kind:"result",name:e.name})];if("user"!==e.role&&"assistant"!==e.role)return[];let t=[...(e.tool_calls||[]).map(e=>e?.function?.name),...e.function_call?[e.function_call.name]:[]];return[...(e.webSearch?.calls||[]).map(e=>C({kind:"call",name:e?.toolName})),...(({content:e,role:t})=>{if(!Array.isArray(e)){let r=(0,M.BU)(e);return r?[{role:t,text:r}]:[]}let r=[],i=[],n=()=>{let e=(0,M.BU)(i);e&&r.push({role:t,text:e}),i=[]};for(let t of e){let e=_[t?.type];e?(n(),r.push(C({kind:e,name:t.name}))):t?.type==="text"&&i.push(t)}return n(),r})({content:e.content,role:e.role}),...t.map(e=>C({kind:"call",name:e}))]};function*N(e){let t=0;for(let r of e.messages||[])if(r){for(let e of"tm_multi_responses"===r.type?R(r):[r])if(e)for(let r of O(e))t+=1,yield{number:t,...r,...e.createdAt?{date:e.createdAt}:{}}}}let j=({chat:e,scopes:t,currentChatID:r})=>!!e&&!e.deletedAt&&(e.id||e.chatID)!==r&&t.some(({scope:t,entityID:r})=>"global"===t||"agent"===t&&e.character?.id===r||"project"===t&&e.folderID===r),q=({text:e,matchIndex:t,queryLength:r})=>{let i=Math.max(0,Math.floor((200-r)/2)),n=Math.max(0,t-i),o=Math.min(e.length,n+200,t+r+i);return`${n>0?"…":""}${e.slice(n,o)}${o<e.length?"…":""}`},L=e=>({chatID:e.id||e.chatID,title:e.chatTitle||"",updatedAt:e.updatedAt||e.createdAt||null}),H=()=>new Promise(e=>setTimeout(e,0)),P=async({chatStore:e,params:t,scopes:r,currentChatID:i})=>{let{query:n}=t,o="string"==typeof n?n.trim():"",s=o?e=>(({chat:e,query:t})=>{let r=t.toLowerCase();for(let i of N(e)){if("tool"===i.role)continue;let n=i.text.toLowerCase().indexOf(r);if(-1!==n)return{...L(e),messageNumber:i.number,role:i.role,snippet:q({text:i.text,matchIndex:n,queryLength:t.length})}}return null})({chat:e,query:o}):L,a=await e.getChatIDs(),l=[];for(let t=0;t<a.length;t+=10)t>0&&await H(),l=[...l,...(await e.getChatsByIDs(a.slice(t,t+10))).filter(e=>j({chat:e,scopes:r,currentChatID:i})).map(s).filter(Boolean)].sort((e,t)=>k(t.updatedAt)-k(e.updatedAt)).slice(0,10);return JSON.stringify({hits:l,count:l.length})},U=async({chatStore:e,params:t,scopes:r,currentChatID:i})=>{let{chatID:n}=t;if("string"!=typeof n||!n)throw Error("chatID is required.");let[o]=await e.getChatsByIDs([n]);if(!j({chat:o,scopes:r,currentChatID:i}))throw Error(`Chat not found: ${n}`);let s=t.from??1,a=t.to??s+20-1;if(!Number.isInteger(s)||!Number.isInteger(a)||s<1||a<s)throw Error("`from` and `to` must be 1-based message numbers with from <= to.");let l=[...N(o)],d=Math.min(a,s+20-1,l.length),c=(e=>{let t=[],r=0;for(let i of e){let e=2e4-r;if(e<=0)break;let n=i.text.length>e?`${i.text.slice(0,e)}…`:i.text;t.push({...i,text:n}),r+=n.length}return t})(l.slice(s-1,d));return JSON.stringify({chatID:n,title:o.chatTitle||"",updatedAt:o.updatedAt||o.createdAt||null,totalMessages:l.length,from:s,to:c.length?s+c.length-1:null,messages:c})};e.s(["f",0,({scopes:e,memorySettings:t,pastChatStore:r})=>!!(e?.length&&r&&c(t)),"h",0,U,"T",0,P],864406);let B={uuid:l,id:a,title:"Memory",internalPlugin:!0,userSettings:[],pluginFunctions:[{id:n,name:"Memory command",openaiSpec:{name:n}}]},Y={query:{type:"string",description:`Required for ${o.SEARCH}; literal case-insensitive substring. Optional for ${s.SEARCH_CHATS}: omit it, or pass an empty or whitespace-only string, to list recent chats.`},chatID:{type:"string",description:`Required for ${s.READ_CHAT}: chat ID from ${s.SEARCH_CHATS}.`}},F=`
- ${s.SEARCH_CHATS}: query (optional string). Searches the message text of the user's past chats allowed by the available scopes (not this chat) by literal case-insensitive substring. Returns up to 10 chats, newest first, each with chatID, title, updatedAt, messageNumber, role and snippet. Without a query (or with an empty one), lists the 10 most recently updated of those chats, newest first, each with chatID, title and updatedAt only.
- ${s.READ_CHAT}: chatID (required), from (default 1), to (default from + 19). Message numbers are 1-based and inclusive. Returns at most 20 messages or 20000 characters; use totalMessages and to to continue reading. A longer message is cut. Tool calls and results show as one short line each.`,z=e=>e.sources?.length?{sources:e.sources}:e.sourceChatID?{sources:[{chatID:e.sourceChatID,at:e.createdAt}]}:{},J={[s.SEARCH_CHATS]:P,[s.READ_CHAT]:U},W=async({pastChatStore:e,getStore:t,...r})=>{let{params:i,scopes:s,sourceChatID:a}=r,l="string"==typeof i?JSON.parse(i):i,d=e?J[l?.command]:null;return d?{content:await d({chatStore:e,params:l,scopes:s,currentChatID:a})}:(({store:e,params:t,scopes:r,allowedScopes:i,sourceChatID:s,agentID:a,projectID:l,chatSearchEnabled:d=!1})=>{let c,u="string"==typeof t?JSON.parse(t):t;if(!u||"object"!=typeof u||Array.isArray(u))throw Error("Memory command parameters must be an object.");let{command:p}=u,h=y({store:e,scopes:r});if(p===o.HELP)return{content:(({allowedScopes:e,chatSearchEnabled:t})=>`Call ${n} with command and its parameters at the top level.
- ${o.HELP}: no other parameters. Returns these instructions.
- ${o.SEARCH}: query (required non-empty string), scope (optional). Searches titles and pages by literal case-insensitive substring. Results include IDs and numbered snippets; line numbers match ${o.READ}.
- ${o.READ}: id (required), from (default 1), to (default from + 999). Lines are 1-based and inclusive, including frontmatter. Returns at most 1000 lines; use totalLines and to to continue reading.
- ${o.ADD}: scope and detail (required). Available scopes: ${e.join(", ")}. Returns the memory ID; use it for later edits and wiki links. An existing title in the same scope is updated, so use ${o.SEARCH} and ${o.READ} before adding to avoid overwriting facts.
- ${o.EDIT}: id and edits (required). Each {oldText, newText} is a literal replacement; oldText must be non-empty and occur EXACTLY ONCE. Edits run in order and are saved atomically after validation. Read first, then copy exact text without line-number prefixes. Include surrounding context for ambiguous matches. Insert by replacing an anchor with the anchor plus new text; delete a region with empty newText. Title and description live only in the frontmatter; edit them there. This command cannot change scope. For an explicit move request, read the source, save its facts in the requested available scope, and delete the source only after the destination save succeeds.
- ${o.DELETE}: id (required). Forget an entire memory; use ${o.EDIT} to correct only part of it.${t?F:""}

Page format: Markdown with YAML frontmatter at the very beginning, enclosed in --- lines. Required single-line string fields: title (1–100 characters) and description (1–300 characters, a short summary for the index). Quote YAML strings containing punctuation. The Markdown body must be non-empty. The entire page, including frontmatter, is limited to 100000 characters. Invalid YAML, duplicate fields, missing/invalid metadata and oversized pages are rejected without saving.
Example detail:
---
title: "User dietary preferences"
description: "Food allergies and preferred alternatives."
---
# Dietary preferences
- User avoids shellfish.

Link related entries with [[m-xxxxxxxx]] or [[m-xxxxxxxx|label]], using actual IDs from the index/${o.SEARCH}/${o.ADD} result, never guessed titles or IDs. Only link entries accessible in the current scopes; links do not grant access to other scopes. Follow links with ${o.READ} when relevant.`)({allowedScopes:i,chatSearchEnabled:d})};if(p===o.SEARCH){if("string"!=typeof u.query||!u.query.trim())throw Error("query is required.");if(void 0!==u.scope&&!i.includes(u.scope))throw Error("Search scope is unavailable.");let e=S({store:h,query:u.query,scope:u.scope});return{content:JSON.stringify({matches:e,count:e.length})}}if(p===o.ADD){let t=u.scope;if(!i.includes(t))throw Error(`scope is required and must be one of: ${i.join(", ")}`);let r="agent"===t?a:"project"===t?l:null;if("global"!==t&&!r)throw Error(`No ${t} in this chat for ${t}-scoped memory`);c=v({store:e,detail:u.detail,scope:t,entityID:r,sourceChatID:s})}else if([o.READ,o.EDIT,o.DELETE].includes(p)){if("string"!=typeof u.id||!u.id)throw Error("id is required.");let t=b({store:h,id:u.id});if(!t)throw Error(`Memory not found: ${u.id}`);if(p===o.READ)return{content:(({store:e,params:t})=>{let r=b({store:e,id:t.id});if(!r)throw Error(`Memory not found: ${t.id}`);let i=t.from??1,n=t.to??i+1e3-1;if(!Number.isInteger(i)||!Number.isInteger(n)||i<1||n<i)throw Error("`from` and `to` must be 1-based line numbers with from <= to.");let o=r.memory.detail.split("\n");if(i>o.length)throw Error(`\`from\` ${i} is past the end of the detail (${o.length} lines).`);let s=Math.min(n,i+1e3-1,o.length);return JSON.stringify({id:r.memory.id,title:m(r.memory).title,from:i,to:s,totalLines:o.length,truncated:s<Math.min(n,o.length),content:o.slice(i-1,s).map((e,t)=>`${i+t}|${e}`).join("\n"),...z(r.memory)})})({store:h,params:u})};c=p===o.EDIT?w({store:e,id:u.id,detail:(({detail:e,edits:t})=>{if(!Array.isArray(t)||0===t.length)throw Error("`edits` must be a non-empty array of {oldText, newText} objects.");let r=e;for(let e=0;e<t.length;e++){let{oldText:i,newText:s}=t[e]||{},a=`Edit #${e+1}`;if("string"!=typeof i||"string"!=typeof s)throw Error(`${a} must have string \`oldText\` and \`newText\` properties.`);if(!i.length)throw Error(`${a} has an empty \`oldText\`. Provide a non-empty substring to match.`);let l=r.indexOf(i);if(-1===l)throw Error(`${a}: \`oldText\` was not found in the memory page. Call ${n} with command="${o.READ}" and copy exact text without line-number prefixes.`);if(l!==r.lastIndexOf(i))throw Error(`${a}: \`oldText\` matched more than once. Include more surrounding context so it matches exactly once.`);r=r.slice(0,l)+s+r.slice(l+i.length)}return r})({detail:t.memory.detail,edits:u.edits})}):x({store:e,id:u.id})}else throw Error(`Unknown memory command "${p}". Use ${Object.values(o).join(", ")}.`);return p!==o.DELETE&&(({memory:e,sourceChatID:t,isNewMemory:r})=>{if(!t)return;let i=r?[]:z(e).sources||[];e.sources=[...i,{chatID:t,at:e.updatedAt}].slice(-20)})({memory:c.memory,sourceChatID:s,isNewMemory:p===o.ADD&&!c.deduped}),{...c,action:({[o.ADD]:"add",[o.EDIT]:"update",[o.DELETE]:"delete"})[p],content:JSON.stringify({ok:!0,id:c.memory.id,title:m(c.memory).title})}})({...r,store:await t(),chatSearchEnabled:!!e})};e.s(["N",0,B,"e",0,({allowedScopes:e,chatSearchEnabled:t=!1})=>({...B,overviewMarkdown:"Built-in memory commands.",isServerPlugin:!1,system:!0,hideUsageInUserConversation:!1,outputType:"respond_to_ai",pluginFunctions:[{...B.pluginFunctions[0],openaiSpec:{name:n,description:`Manage saved Markdown memories. Call command="${o.HELP}" for command instructions, parameters, page format and limits. Follow MEMORY_INSTRUCTIONS.`,parameters:{type:"object",required:["command"],properties:{command:{type:"string",enum:[...Object.values(o),...t?Object.values(s):[]]},id:{type:"string",description:`Memory ID for ${o.READ}, ${o.EDIT} or ${o.DELETE}.`},query:{type:"string",description:`Required for ${o.SEARCH}; literal case-insensitive substring.`},scope:{type:"string",enum:e,description:`Required for ${o.ADD}; optional ${o.SEARCH} filter.`},from:{type:"integer",minimum:1,description:`First line for ${o.READ} (default 1).`},to:{type:"integer",minimum:1,description:`Last inclusive line for ${o.READ} (default from + 999).`},detail:{type:"string",description:`Required for ${o.ADD}: Markdown page with YAML title and description frontmatter.`},edits:{type:"array",minItems:1,description:`Required for ${o.EDIT}: ordered exact replacements in the page, including frontmatter.`,items:{type:"object",required:["oldText","newText"],properties:{oldText:{type:"string"},newText:{type:"string"}}}},...t?Y:{}}}}}]}),"b",0,W],47105),e.s([],218772)}]);