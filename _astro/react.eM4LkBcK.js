import{n as e,r as t,t as n}from"./react-dom.CgtijkOq.js";var r=e(),{PI:i,abs:a,cos:o,exp:s,max:c,min:l,sign:u,sin:d,sqrt:f,tanh:p}=Math,m=class{value;target;velocity=0;timing;constructor(e,t){this.value=this.target=e,this.timing=t}to(e,t=this.timing,n=0){this.timing=t,this.velocity+=(e-this.target)*(2*i/t[0])**2*n,this.target=e}jump(e){this.value=this.target=e,this.velocity=0}step(e,t=.001){let[n,r]=this.timing,c=2*i/n,l=r*c,u=this.value-this.target,p=this.velocity+l*u,m=s(-l*e);if(r<1){let t=c*f(1-r*r),[n,i]=[o(t*e),d(t*e)],a=u*n+p/t*i;this.value=this.target+m*a,this.velocity=m*(p*n-t*u*i-l*a)}else{let t=u+p*e;this.value=this.target+m*t,this.velocity=m*(p-l*t)}return a(this.value-this.target)>t||a(this.velocity)>t*10||(this.jump(this.target),!1)}},h=(e,t=0,n=1)=>l(n,c(t,e)),g=(e,t,n)=>e+(t-e)*n;function _(e,t,n){let r=(n-t)/3;return e<t?t+r*p(.55*(e-t)/r):e>n?n+r*p(.55*(e-n)/r):e}var v=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches,{abs:y,hypot:b,max:x,min:S,sign:C}=Math,w=.5;function T(e,t){let n=h((S(e,t)-44)/116),r=h((x(e,t)-44)/116),i=x(e,t)<120;return{lift:i?16:g(16,4,n),stiffness:i?2e3:g(6e3,24e3,n),inside:.25,held:[g(.262,.314,r),.625],free:[g(.4,.36,r),g(.375,.6,r)],glow:i?1:g(1,0,n),glowAround:i?1:g(.3,.2,n)}}var E=class{scaleX=new m(1,[.3,1]);scaleY=new m(1,[.3,1]);x=new m(0,[.3,1]);y=new m(0,[.3,1]);to([e,t,n,r],i){this.scaleX.to(e,i),this.scaleY.to(t,i),this.x.to(n,i),this.y.to(r,i)}step(e){return[this.scaleX.step(e,1e-5),this.scaleY.step(e,1e-5),this.x.step(e,.01),this.y.step(e,.01)].includes(!0)}},D=(e,t)=>({lift:0,stiffness:6e3,inside:40/x(e,t),held:[.15,.5],free:[.6,.5],glow:0,glowAround:.5}),O=class extends E{#e=new m(0,[.1,1]);#t=new m(0,[.1,1]);#n=new m(1,[.5,1]);#r=new m(0,[.15,1]);#i=new m(0,[.15,1]);#a=T(44,44);#o=[44,44];#s;#c=1;#l=0;get held(){return this.#s!==void 0}press(e,t,n,r,i=T(t,n)){this.#a=i,this.#c=r?w:1,this.#l=i.lift*(r?w*S(1,S(t,n)/44):1),this.#o=[t,n],this.#s=e,this.#t.value<.01&&(this.#r.jump(e.x),this.#i.jump(e.y)),this.#n.jump(1),this.#e.to(1,[.1,1]),this.#t.to(1,[.1,1]),this.move(e)}move(e){if(!this.#s)return;let[t,n]=this.#o,{stiffness:r,held:i,inside:a}=this.#a,o={x:h(e.x,0,t),y:h(e.y,0,n)},s=e.x-this.#s.x,c=e.y-this.#s.y;if(this.#r.to(o.x),this.#i.to(o.y),b(s,c)>50&&(this.#t.to(.5,[.5,1]),this.#n.to(2)),v())return;let l=(e,t)=>this.#c*(y(e)-(1-a)*y(t))/r,u=l(s,o.x-this.#s.x),d=l(c,o.y-this.#s.y),f=1+this.#l/x(t,n);this.to([f+u-d,f+d-u,t*C(s)*u,n*C(c)*d],i)}release(){this.#s=void 0,this.to([1,1,0,0],this.#a.free),this.#e.to(0,[.5,1]),this.#t.to(0,[.5,1]),this.#n.to(4)}get light(){if(this.#e.value<.002&&this.#t.value<.002)return;let[e,t]=this.#o;return{amount:this.#a.glowAround*this.#t.value,fill:this.#a.glow*this.#e.value,x:this.#r.value,y:this.#i.value,radius:S(160,1.5*S(e,t))/2*this.#n.value}}step(e){let t=[this.#e,this.#t,this.#n,this.#r,this.#i].map(t=>t.step(e,.002));return[super.step(e),...t].includes(!0)}},ee=class extends E{#e;#t;#n={x:0,y:0};#r=0;follow(e,t,n,r,i){if(v()||(this.#r+=i,this.#r<.0033))return;this.#i(e,this.#r),this.#r=0;let a=h((S(t,n)-37)/33),o=g(2e3,2500,a),s=g(10,100,a),[c,l]=[g(.9,.75,a),g(1.1,1.15,a)],u=e=>[x(c,1-s/e),S(l,1+s/e)],[d,f]=u(t),[p,m]=u(n),y=this.#n.x/o,b=this.#n.y/o,C=_(1+y*(f-1),d,f),w=_(1+y*(p-1),p,m),T=_(1+b*(m-1),p,m),E=_(1+b*(d-1),d,f),D=this.#t??{x:0,y:0},O=e=>e<0?-1:1;this.to([C+E-1,w+T-1,(1-C)*t*O(D.x)/2,(1-T)*n*O(D.y)/2],[g(.444,.5,a),r?g(.56,.9,a):g(.56,1,a)])}#i(e,t){if(t>.05||!this.#e){this.#e=e,this.#t=void 0,this.#n={x:0,y:0};return}let n=this.#e;this.#e={x:g(n.x,e.x,.3),y:g(n.y,e.y,.3)};let r={x:(this.#e.x-n.x)/t,y:(this.#e.y-n.y)/t},i=this.#t;this.#t=i?{x:g(i.x,r.x,.3),y:g(i.y,r.y,.3)}:r;let a=(e,n)=>(y(e)-y(n))/t,o={x:a(this.#t.x,i?.x??0),y:a(this.#t.y,i?.y??0)};this.#n=i?{x:g(this.#n.x,o.x,.3),y:g(this.#n.y,o.y,.3)}:o}},te=e=>e.pointerType===`mouse`,ne=e=>getComputedStyle(e).direction===`rtl`,re=150;function ie(e,t){let n,r,i=0,{signal:a,abort:o}=function(){let e=new AbortController;return{signal:e.signal,abort:()=>e.abort()}}();e.addEventListener(`pointerdown`,a=>{if(n!==void 0||a.button!==0)return;let o=e.getBoundingClientRect(),s=o.width/e.offsetWidth||1;r=({clientX:e,clientY:t})=>({x:(e-o.x)/s,y:(t-o.y)/s}),t.down(r(a),a)!==!1&&(n=a.pointerId,i=a.timeStamp,a.pointerType===`touch`&&oe(!0))},{signal:a}),e.addEventListener(`touchmove`,e=>{n!==void 0&&e.cancelable&&e.timeStamp-i>re&&e.preventDefault()},{signal:a,passive:!1}),window.addEventListener(`pointermove`,e=>{e.pointerId===n&&t.move?.(r(e),e)},{signal:a,passive:!0});for(let e of[`pointerup`,`pointercancel`])window.addEventListener(e,i=>{i.pointerId===n&&(n=void 0,oe(!1),t.up(r(i),e===`pointercancel`))},{signal:a});return()=>{o(),n!==void 0&&oe(!1)}}var ae;function oe(e){let t=document.documentElement;clearTimeout(ae),e?t.setAttribute(`data-lg-held`,``):t.hasAttribute(`data-lg-held`)&&(ae=setTimeout(()=>t.removeAttribute(`data-lg-held`),300))}var se=class{#e;#t;constructor(e){this.#e=e}apply({scaleX:e,scaleY:t,x:n,y:r}){let{style:i}=this.#e;if(e.value===1&&t.value===1&&n.value===0&&r.value===0){this.#t&&(i.scale=i.translate=``),this.#t=void 0;return}if(!this.#t){let[e=`0px`,t=`0px`]=getComputedStyle(this.#e).translate.replace(`none`,`0px`).split(` `);this.#t=[e,t]}let[a,o]=this.#t;i.scale=`${e.value} ${t.value}`,i.translate=`calc(${a} + ${n.value*e.value}px) calc(${o} + ${r.value*t.value}px)`}};function ce(e,t,n){let r=new O,i=new se(t),a,o=e=>{let t=r.step(e);return i.apply(r),n(r.light),!t&&!r.held&&(a?.(),a=void 0),t},s=ie(t,{down(n,i){if(t.matches(`:disabled, [aria-disabled=true]`))return!1;a??=e.drive(t),t.setAttribute(`data-lg-pressed`,``),r.press(n,t.offsetWidth,t.offsetHeight,te(i)),e.animate(o)},move(t){r.move(t),e.animate(o)},up(){t.removeAttribute(`data-lg-pressed`),r.release(),e.animate(o)}});return()=>{s(),a?.()}}var le=0,ue=()=>++le,de=e=>e instanceof HTMLVideoElement?e.currentSrc:``,fe=new WeakMap,pe=e=>fe.get(e)!==de(e),me=class{#e;#t;#n=new Map;constructor(e,t){this.#e=e,this.#t=t}get restless(){return[...this.#n.keys()].some(e=>e instanceof HTMLCanvasElement)}idOf(e){return this.#n.get(e).id}watch(e){let t=new Set(this.#n.keys());for(let n of e){if(t.delete(n)||this.#n.has(n))continue;let e={id:ue(),fresh:!0,callback:0};this.#n.set(n,e),n instanceof HTMLVideoElement&&(e.fresh=n.readyState>=n.HAVE_CURRENT_DATA,this.#i(n,e))}for(let e of t)this.#r(e)}reset(){this.watch([])}send(){for(let[e,t]of this.#n){if(!t.fresh)continue;t.fresh=e instanceof HTMLCanvasElement;let{width:n,height:r}=he(e);if(n!==0&&r!==0)try{this.#e.setImage(t.id,e,n,r)}catch(t){if(!(t instanceof DOMException&&t.name===`SecurityError`))throw t;fe.set(e,de(e)),this.#r(e),console.warn("[liquid-glass] This can't be shown under glass, because it shows something of another site that doesn't allow it (CORS). Set `crossorigin` where that is loaded:",e)}}}#r(e){let{id:t,callback:n}=this.#n.get(e);e instanceof HTMLVideoElement&&e.cancelVideoFrameCallback(n),this.#e.dropImage(t),this.#n.delete(e)}#i(e,t){t.callback=e.requestVideoFrameCallback(()=>{t.fresh=!0,this.#i(e,t),this.#t()})}},he=e=>e instanceof HTMLVideoElement?{width:e.videoWidth,height:e.videoHeight}:{width:e.width,height:e.height},k=e=>Number.parseFloat(e)||0,ge=(e,t)=>e.x<t.x+t.width&&t.x<e.x+e.width&&e.y<t.y+t.height&&t.y<e.y+e.height,A=(e,[t,n,r,i])=>({x:e.x+i,y:e.y+t,width:Math.max(0,e.width-i-n),height:Math.max(0,e.height-t-r)}),j=(e,t)=>[`Top`,`Right`,`Bottom`,`Left`].map(n=>k(t===`border`?e[`border${n}Width`]:e[`padding${n}`]));function M(e,t){let n=[],r=0,i=``,a=``;for(let o of e)i?i=o===i?``:i:o===`"`||o===`'`?i=o:o===`(`?r++:o===`)`&&r--,o===t&&r===0&&!i?(a.trim()&&n.push(a.trim()),a=``):a+=o;return a.trim()&&n.push(a.trim()),n}var _e={left:`0%`,top:`0%`,center:`50%`,right:`100%`,bottom:`100%`};function N(e,t){let n=0,r=1;for(let[i,a,o]of(_e[e]??e).matchAll(/(-?[\d.]+(?:e-?\d+)?)(px|%)?|\s[+-]\s/g))a===void 0?r=i.includes(`-`)?-1:1:n+=r*Number(a)*(o===`%`?t/100:1);return n}function ve(e,{width:t,height:n},r){let i=[e.borderTopLeftRadius,e.borderTopRightRadius,e.borderBottomRightRadius,e.borderBottomLeftRadius];if(i.every(e=>e===`0px`))return[];let a=i.map(e=>{let[i=`0`,a=i]=e.split(` `),o=e=>e.endsWith(`%`)?1:r;return[N(i,t)*o(i),N(a,n)*o(a)]}),[o,s,c,l]=a,u=Math.min(1,t/Math.max(o[0]+s[0],c[0]+l[0],1e-6),n/Math.max(o[1]+l[1],s[1]+c[1],1e-6));return a.map(([e,t])=>[e*u,t*u])}var ye=(e,t)=>e.map(([e,n])=>[e>0?Math.max(0,e+t):0,n>0?Math.max(0,n+t):0]);function be(e,t){return e===`none`?[]:M(e,`,`).map(e=>{let n=[],r=[],i=!1;for(let a of M(e,` `))a===`inset`?i=!0:/^-?[\d.]/.test(a)?n.push(k(a)*t):r.push(a);let[a=0,o=0,s=0,c=0]=n;return{inset:i,x:a,y:o,blur:s,spread:c,color:r.join(` `)}})}var P=e=>e===`transparent`||/^rgba\(.*,\s*0\)$|\/\s*0(?:\.0+)?%?\s*\)$/.test(e),xe=e=>e.startsWith(`rgb(`)&&!e.includes(`/`);function Se(e){let t=Number(e.zoom)||1,n=0;if(e.transform!==`none`){let{a:r,b:i}=new DOMMatrixReadOnly(e.transform);t*=Math.hypot(r,i),n+=Math.atan2(i,r)}return e.scale!==`none`&&(t*=k(e.scale)),e.rotate!==`none`&&(n+=k(e.rotate)*Math.PI/180),{scale:t,angle:n}}function Ce(e){let t=e.backdropFilter||e.getPropertyValue(`-webkit-backdrop-filter`);if(!t||t===`none`)return null;let n=0,r=[1,0,0,0,0,1,0,0,0,0,1,0];for(let[,e,i=``]of t.matchAll(/([a-z-]+)\(([^)]*)\)/g)){let t=Number.parseFloat(i)/(i.endsWith(`%`)?100:1);if(e===`blur`)n=t;else if(e===`brightness`)r=r.map(e=>e*t);else if(e===`contrast`)r=r.map((e,n)=>e*t+(n%4==3?(1-t)/2:0));else if(e===`saturate`||e===`grayscale`){let n=e===`saturate`?t:1-t,i=e=>.213*r[e]+.715*r[e+4]+.072*r[e+8],a=[i(0),i(1),i(2),i(3)];r=r.map((e,t)=>e*n+a[t%4]*(1-n))}}return{radius:n,color:r}}var F=new Map,we=new Set,Te=()=>{};function Ee(e){Te=e}function De(e){let t=F.get(e);if(t!==void 0)return t;if(F.size>500)for(let e of[...F.keys()].slice(0,100))F.delete(e);F.set(e,null);let n=new Image;return e.startsWith(`data:`)||(n.crossOrigin=`anonymous`),n.src=e,n.decode().then(()=>{if(!Ae(n))return Oe(e,`it holds a <foreignObject>`);F.set(e,n),Te()},()=>Oe(e,`its server doesn't allow it (CORS)`)),null}function Oe(e,t){we.has(e)||(we.add(e),console.warn(`[liquid-glass] This image can't be shown under glass, because ${t}: `+e.slice(0,200)))}var ke=new WeakMap;function Ae(e){let t=e.currentSrc,n=ke.get(e);if(n?.source===t)return n.ok;let r=new OffscreenCanvas(1,1).getContext(`2d`,{willReadFrequently:!0});r.drawImage(e,0,0,1,1);let i=!0;try{r.getImageData(0,0,1,1)}catch{i=!1}return ke.set(e,{source:t,ok:i}),i}function je(e){return!e.complete||e.naturalWidth===0?null:Ae(e)?e:De(e.currentSrc)}function Me(e,t,n,r){let i=Math.min(t.width/n,t.height/r),a={contain:i,cover:Math.max(t.width/n,t.height/r),none:1,"scale-down":Math.min(1,i)}[e.objectFit];if(a===void 0)return t;let[o=`50%`,s=`50%`]=M(e.objectPosition,` `),c={width:n*a,height:r*a};return{x:t.x+N(o,t.width-c.width),y:t.y+N(s,t.height-c.height),...c}}var Ne=`fill fill-opacity fill-rule stroke stroke-width stroke-opacity stroke-linecap stroke-linejoin stroke-dasharray stroke-dashoffset opacity color stop-color stop-opacity clip-rule visibility font-family font-size font-weight text-anchor`.split(` `),Pe=new WeakMap;function Fe(e){let t=e instanceof Element?e:e.parentElement;for(let e=t?.closest(`svg`);e;e=e.parentElement?.closest(`svg`))Pe.delete(e)}function Ie(e,t){let n=e.clientWidth||e.getBoundingClientRect().width,r=e.clientHeight||e.getBoundingClientRect().height,i=[n,r,t.color,t.fill,t.stroke,t.strokeWidth].join(),a=Pe.get(e);return a?.look!==i&&(a={look:i,source:Le(e,n,r)},Pe.set(e,a)),De(a.source)}function Le(e,t,n){let r=e.cloneNode(!0),i=[e,...e.querySelectorAll(`*`)];for(let[e,t]of[r,...r.querySelectorAll(`*`)].entries()){let n=i[e],r=getComputedStyle(n);e===0&&t.removeAttribute(`style`);for(let e of Ne)t.style.setProperty(e,r.getPropertyValue(e));r.display===`none`&&(t.style.display=`none`),e>0&&!n.hasAttribute(`transform`)&&r.transform!==`none`&&(t.style.transform=r.transform,t.style.transformOrigin=r.transformOrigin,t.style.transformBox=r.transformBox)}r.setAttribute(`xmlns`,`http://www.w3.org/2000/svg`),r.setAttribute(`width`,String(t)),r.setAttribute(`height`,String(n)),r.style.opacity=`1`;let a=new Set([...r.outerHTML.matchAll(/(?:url\(["'&quot;]*|href=")#([\w-]+)/g)].map(e=>e[1]));for(let t of a){let n=document.getElementById(t);n&&!e.contains(n)&&!n.contains(e)&&r.prepend(n.cloneNode(!0))}let o=new XMLSerializer().serializeToString(r);return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(o)}`}var Re=0,ze=class{id=++Re;x=0;y=0;scaleX=1;scaleY=1;opacity=1;slackX=0;slackY=0;moving=!1;outer;turned=!1;drawnX=0;drawnY=0;drawnScaleX=1;drawnScaleY=1;element;#e;constructor(e,t){this.element=e,this.#e=t}get own(){return this.element instanceof HTMLElement&&!this.turned}measure(){let{element:e}=this,t=e.getBoundingClientRect(),n=(e,t)=>t>0&&Math.abs(t-e)>.5?e/t:1;this.own&&(this.scaleX=n(t.width,e.offsetWidth),this.scaleY=n(t.height,e.offsetHeight)),this.x=t.x,this.y=t.y,this.#e&&e!==document.documentElement&&(this.x+=(e.clientLeft-e.scrollLeft)*this.scaleX,this.y+=(e.clientTop-e.scrollTop)*this.scaleY),this.opacity=(this.outer?.opacity??1)*(this.moving?Number(getComputedStyle(e).opacity):1)}into(e){return{x:(e.x-this.x)/this.scaleX,y:(e.y-this.y)/this.scaleY,width:e.width/this.scaleX,height:e.height/this.scaleY}}outOf(e){return{x:e.x*this.scaleX+this.x,y:e.y*this.scaleY+this.y,width:e.width*this.scaleX,height:e.height*this.scaleY}}get strayed(){if(this.scaleX>2*this.drawnScaleX||this.scaleY>2*this.drawnScaleY)return!0;let e=(e,t)=>Math.abs(e)>Math.max(1,t-96);return this.#e||this.moving?e(this.x-this.drawnX,this.slackX)||e(this.y-this.drawnY,this.slackY):!1}},I=256,Be=class{moving=new Set;#e=new Set;#t=new WeakMap;#n=new WeakMap;#r=new WeakMap;get used(){return this.#e}begin(){this.#e=new Set}root(){let e=document.documentElement,t=this.#i(this.#n,e,!0,void 0,!1);return t.slackX=e.scrollWidth>e.clientWidth?I:0,t.slackY=e.scrollHeight>e.clientHeight?I:0,t}of(e,t,n,r){let i=this.moving.has(e);if(!i&&t.position!==`fixed`&&t.position!==`sticky`)return n;let a=this.#i(this.#t,e,!1,n,r,i),o=t.position===`fixed`&&!i;return a.slackX=o?0:n.slackX+(i?I:0),a.slackY=o?0:n.slackY+(i?I:0),a}content(e,t,n,r){let i=e=>e===`auto`||e===`scroll`,a=i(t.overflowX)&&e.scrollWidth>e.clientWidth,o=i(t.overflowY)&&e.scrollHeight>e.clientHeight;if(!a&&!o||e===document.documentElement||e===document.scrollingElement)return n;let s=this.#i(this.#n,e,!0,n,r);return s.slackX=n.slackX+(a?I:0),s.slackY=n.slackY+(o?I:0),s}#i(e,t,n,r,i,a=!1){let o=e.get(t);return o||(o=new ze(t,n),e.set(t,o)),o.moving=a,o.turned=i,o.outer=r,o.measure(),o.drawnX=o.x,o.drawnY=o.y,o.drawnScaleX=o.scaleX,o.drawnScaleY=o.scaleY,this.#e.add(o),o}reachOf(e,t){let n=this.#a(e,t);return n?{x:t.x-n[3],y:t.y-n[0],width:t.width+n[1]+n[3],height:t.height+n[0]+n[2]}:null}forget(e){for(let t=e;t;t=t.parentNode??(t instanceof ShadowRoot?t.host:null))t instanceof Element&&this.#r.delete(t)}forgetAll(){this.#r=new WeakMap}#a(e,t){let n=this.#r.get(e);if(n&&n.width===t.width&&n.height===t.height)return n.out;let r=this.#o(e,t);return this.#r.set(e,{width:t.width,height:t.height,out:r}),r}#o(e,t){let n=[0,0,0,0],r=getComputedStyle(e);if(r.display===`none`||e instanceof SVGElement)return n;if(r.position===`fixed`||r.display===`contents`||this.moving.has(e))return null;if(r.overflowX!==`visible`&&r.overflowY!==`visible`)return n;let[i,a,o,s]=[0,0,0,0];e instanceof HTMLElement&&(a=Math.max(0,e.scrollWidth-e.clientWidth),o=Math.max(0,e.scrollHeight-e.clientHeight));let c=!0;for(let n of(e.shadowRoot??e).children){let e=n.getBoundingClientRect(),r=this.#a(n,e);r?(e.width!==0||e.height!==0)&&(i=Math.max(i,t.y-e.y+r[0]),a=Math.max(a,e.right-t.x-t.width+r[1]),o=Math.max(o,e.bottom-t.y-t.height+r[2]),s=Math.max(s,t.x-e.x+r[3])):c=!1}return c?[i,a,o,s]:null}},Ve=e=>e.includes(`gradient(`),{PI:L,SQRT2:He,abs:R,cos:Ue,hypot:We,max:z,min:Ge,sin:Ke}=Math,qe={deg:L/180,grad:L/200,rad:1,turn:2*L},Je=(e=``)=>/^-?[\d.]/.test(e);function Ye(e){return Number.parseFloat(e)*(qe[e.replace(/^[-\d.e]+/,``)]??1)}var Xe,Ze=new Map;function Qe(e){let t=Ze.get(e);if(!t){(Xe??=new OffscreenCanvas(1,1).getContext(`2d`,{willReadFrequently:!0})).clearRect(0,0,1,1),Xe.fillStyle=e,Xe.fillRect(0,0,1,1);let[n=0,r=0,i=0,a=0]=Xe.getImageData(0,0,1,1).data;t=[n/255,r/255,i/255,a/255],Ze.size>1e3&&Ze.clear(),Ze.set(e,t)}return t}var $e=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,et=e=>e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055,tt=(e,t)=>e.map(e=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2]),nt=[[.4122214708,.5363325363,.0514459929],[.2119034982,.6806995451,.1073969566],[.0883024619,.2817188376,.6299787005]],rt=[[.2104542553,.793617785,-.0040720468],[1.9779984951,-2.428592205,.4505937099],[.0259040371,.7827717662,-.808675766]],it=[[1,.3963377774,.2158037573],[1,-.1055613458,-.0638541728],[1,-.0894841775,-1.291485548]],at=[[4.0767416621,-3.3077115913,.2309699292],[-1.2684380046,2.6097574011,-.3413193965],[-.0041960863,-.7034186147,1.707614701]],ot=e=>tt(rt,tt(nt,e.slice(0,3).map($e)).map(Math.cbrt)),st=e=>tt(at,tt(it,e).map(e=>e**3)).map(e=>et(z(0,e)));function ct(e,t,n,r){let i=e[3]+(t[3]-e[3])*n,[a,o]=r?[ot(e),ot(t)]:[e,t],s=[0,1,2].map(r=>(a[r]*e[3]*(1-n)+o[r]*t[3]*n)/z(i,1e-6)),[c,l,u]=(r?st(s):s).map(e=>e*255);return`rgb(${c} ${l} ${u} / ${i})`}function lt(e,t,n){let r=[];for(let i of e){let e=M(i,` `),a=e.filter(Je),o=e.find(e=>!Je(e));if(!o)continue;let s=a.length>0?a.map(e=>n&&!e.endsWith(`%`)?Ye(e)/(2*L):N(e,t)/t):[void 0];for(let e of s)r.push({color:Qe(o),at:e})}if(r.length===0)return[];r[0].at??=0,r.at(-1).at??=1;let i=0;for(let e=1;e<r.length;e++){let t=r[e];if(t.at===void 0)continue;let n=r[i].at;t.at=z(t.at,n);for(let a=i+1;a<e;a++)r[a].at=n+(t.at-n)*(a-i)/(e-i);i=e}return r}function ut(e,t,n){let{width:r,height:i}=n,[,a,o,s=``]=/^(repeating-)?(\w+)-gradient\((.*)\)$/s.exec(t.trim())??[];if(!o||r<=0||i<=0)return null;let c=M(s,`,`),l=M(c[0]??``,` `),u=Je(l[0])||/^(to|at|from|in|circle|ellipse|closest|farthest)/.test(c[0]),d=u?l:[];u&&c.shift();let f=d.indexOf(`in`),p=f>=0&&/^okl/.test(d[f+1]??``);f>=0&&d.splice(f,d[f+3]===`hue`?4:2);let m=d.indexOf(`at`),[h=`center`,g=`center`]=m<0?[]:d.slice(m+1),_=n.x+N(h,r),v=n.y+N(g,i),y=m<0?d:d.slice(0,m),b,x=1,S;if(o===`linear`){let t=L;if(y[0]===`to`){let e=y.includes(`right`)?1:y.includes(`left`)?-1:0,n=y.includes(`bottom`)?1:y.includes(`top`)?-1:0;t=e&&n?Math.atan2(e*i,-n*r):Math.atan2(e,-n)}else y[0]&&(t=Ye(y[0]));b=R(r*Ke(t))+R(i*Ue(t)),S=(a,o)=>{let s=e=>[n.x+r/2+Ke(t)*b*(e-.5),n.y+i/2-Ue(t)*b*(e-.5)];return e.createLinearGradient(...s(a),...s(o))}}else if(o===`conic`){b=1;let t=y[0]===`from`?Ye(y[1]??`0`):0;S=()=>e.createConicGradient(t-L/2,_,v)}else{let t=y.filter(Je),a=y.includes(`circle`)||t.length===1&&!y.includes(`ellipse`),o=!y.some(e=>e.startsWith(`closest`)),s=y.some(e=>e.endsWith(`side`)),c=o?z:Ge,l=c(R(_-n.x),R(n.x+r-_)),u=c(R(v-n.y),R(n.y+i-v)),d;t[0]?(b=N(t[0],r),d=a?b:N(t[1]??t[0],i)):a?b=d=s?c(l,u):We(l,u):[b,d]=s?[l,u]:[l*He,u*He],b=z(b,.001),x=z(d,.001)/b,S=(t,n)=>e.createRadialGradient(_,v,z(0,t)*b,_,v,n*b)}let C=lt(c,b,o===`conic`);if(C.length===0)return null;let w=Ge(0,C[0].at),T=z(1,C.at(-1).at);if(a){let e=C[0].at,t=C.at(-1).at-e;if(o===`radial`&&(T=We(r,i*x)/b),[w,T]=[0,z(1,T)],t>1e-4&&T/t<2e3){let n=C;C=[];for(let r=Math.floor(-e/t);e+r*t<T;r++)for(let e of n)C.push({color:e.color,at:e.at+r*t})}}o===`conic`&&([w,T]=[0,1]);let E=S(w,T),D=(e,t)=>{let n=(e-w)/(T-w);n>=0&&n<=1&&E.addColorStop(n,t)};for(let[e,t]of C.entries()){let n=C[e+1];if(D(t.at,ct(t.color,t.color,0,!1)),!n)continue;let r=!p&&t.color[3]===n.color[3];for(let e=1;!r&&e<8;e++)D(t.at+(n.at-t.at)*e/8,ct(t.color,n.color,e/8,p))}return{style:E,squash:x,centre:v}}function dt(e,t,n){let r=ut(e,t,n);if(!r)return;let{style:i,squash:a,centre:o}=r;e.save(),e.beginPath(),e.rect(n.x,n.y,n.width,n.height),e.clip(),e.translate(0,o),e.scale(1,a),e.translate(0,-o),e.fillStyle=i,e.fillRect(n.x,o+(n.y-o)/a,n.width,n.height/a),e.restore()}var ft={"50%":`ultra-condensed`,"62.5%":`extra-condensed`,"75%":`condensed`,"87.5%":`semi-condensed`,"112.5%":`semi-expanded`,"125%":`expanded`,"150%":`extra-expanded`,"200%":`ultra-expanded`};function pt(e,t){let n=e.textDecorationLine;return n===`none`||n===``?t:[...t,{line:n,color:e.textDecorationColor,thickness:e.textDecorationThickness,offset:k(e.textUnderlineOffset)}]}function mt(e,t){let n=k(e.fontSize),r={font:`${e.fontStyle.split(` `)[0]} ${e.fontWeight} ${n}px ${e.fontFamily}`,size:n,color:e.webkitTextFillColor||e.color,direction:e.direction,letterSpacing:e.letterSpacing===`normal`?`0px`:e.letterSpacing,wordSpacing:k(e.wordSpacing),kerning:e.fontKerning,stretch:ft[e.fontStretch]??`normal`,caps:e.fontVariantCaps,transform:e.textTransform,keepsSpace:/pre|break-spaces/.test(e.whiteSpace)&&e.whiteSpace!==`pre-line`,tabSize:k(e.tabSize)||8,justified:e.textAlign===`justify`,hyphenates:e.hyphens===`auto`,shadows:be(e.textShadow,1).filter(e=>!P(e.color)),decorations:t};return{...r,key:JSON.stringify(r)}}var ht,gt=()=>ht??=new OffscreenCanvas(1,1).getContext(`2d`),_t=new Map;function vt(){_t.clear(),Ct=new WeakMap}function yt({font:e}){let t=_t.get(e);if(!t){gt().font=e;let{fontBoundingBoxAscent:n,fontBoundingBoxDescent:r}=gt().measureText(`x`);t={ascent:n,descent:r},_t.set(e,t)}return t}function bt(e,t){e.font=t.font,e.direction=t.direction,e.letterSpacing=t.letterSpacing,e.wordSpacing=`${t.wordSpacing}px`,e.fontKerning=t.kerning,e.fontStretch=t.stretch,e.fontVariantCaps=t.caps}function xt(e,t){return bt(gt(),t),gt().measureText(e).width}function St(e,t){let n=e;switch(n=t.keepsSpace?n.replace(/\r?\n/g,``).replace(/\t/g,` `.repeat(t.tabSize)):n.replace(/[\t\n\r\f ]+/g,` `).trim(),n=n.replaceAll(`­`,``),t.transform){case`uppercase`:return n.toUpperCase();case`lowercase`:return n.toLowerCase();case`capitalize`:return n.replace(/(^|[\s\p{P}])(\p{Ll})/gu,(e,t,n)=>t+n.toUpperCase());default:return n}}var B,Ct=new WeakMap;function wt(e,t,n,r){(B??=document.createRange()).selectNodeContents(e);let i=[];for(let e of B.getClientRects()){if(e.width<=0||e.height<=0)continue;let t=i.at(-1);if(t&&Ot(t.bottom,e.bottom)-Dt(t.top,e.top)>e.height/2)t.left=Ot(t.left,e.left),t.right=Dt(t.right,e.right),t.top=Ot(t.top,e.top),t.bottom=Dt(t.bottom,e.bottom);else{let{left:t,right:n,top:r,bottom:a}=e;i.push({left:t,right:n,top:r,bottom:a})}}if(i.length===0)return[];let{data:a}=e,o=`${a} ${i.map(e=>((e.right-e.left)/n.scaleX/r).toFixed(1)).join()} ${t.key}`,s=Ct.get(e);if(s?.shape!==o){let n=i.length===1?[0]:Tt(e,i);s={shape:o,texts:n.map((r,i)=>{let o=a.slice(r,n[i+1]),s=St(o,t);if(i===0&&!t.keepsSpace&&/^\s/.test(o)&&function(e,t){return B.setStart(e,t),B.setEnd(e,1),B.getBoundingClientRect().width}(e,0)>0)return` ${s}`;let c=a[n[i+1]??-1]??``;return(o.endsWith(`­`)||t.hyphenates&&/\p{L}$/u.test(o))&&/\p{L}/u.test(c)?`${s}-`:s})},Ct.set(e,s)}return i.map(({left:e,right:t,top:r,bottom:i},a)=>({...n.into({x:e,y:r,width:t-e,height:i-r}),text:s.texts[a]}))}function Tt(e,t){let{data:n}=e,r=r=>{for(let i=r;i<n.length;i++){if(/\s/.test(n[i]))continue;let r=n.codePointAt(i)>65535?2:1;B.setStart(e,i),B.setEnd(e,Ot(n.length,i+r));let a=B.getBoundingClientRect();if(a.height<=0)continue;let o=(a.top+a.bottom)/2,s=t.findIndex(e=>o<e.bottom);return s<0?t.length-1:s}return t.length},i=[0];for(let e=1;e<t.length;e++){let t=i[e-1],a=n.length;for(;t<a;){let n=t+a>>1;r(n)>=e?a=n:t=n+1}i.push(t)}return i}function Et(e,t,n){if(xt(e,t)<=n+1)return e;let r=[...e],i=0,a=r.length;for(;i<a;){let e=i+a+1>>1;xt(`${r.slice(0,e).join(``)}…`,t)<=n?i=e:a=e-1}return`${r.slice(0,i).join(``)}…`}var{max:Dt,min:Ot}=Math;function kt(e,t,n,r,i){let{ascent:a,descent:o}=yt(n),s=t.width/r,c=(t.height/r-a-o)/2+a;e.save(),e.translate(t.x,t.y),e.scale(r,r),bt(e,n);let l=n.justified?t.text.split(` `).length-1:0;if(l>0){let r=(s-e.measureText(t.text).width)/l;r>0&&(e.wordSpacing=`${n.wordSpacing+r}px`)}e.textBaseline=`alphabetic`,e.textAlign=`left`,e.fillStyle=n.color;let u=e.getTransform().a;for(let r of n.shadows.toReversed())e.shadowColor=r.color,e.shadowBlur=r.blur*u,e.shadowOffsetX=(r.x+9999)*u,e.shadowOffsetY=r.y*u,e.fillText(t.text,-9999,c);e.shadowColor=`transparent`;let d=i&&ut(e,i.css,{x:(i.box.x-t.x)/r,y:(i.box.y-t.y)/r,width:i.box.width/r,height:i.box.height/r});d&&(e.fillStyle=d.style),e.fillText(t.text,0,c);for(let{line:t,color:r,thickness:i,offset:o}of n.decorations){e.fillStyle=r;let l=i.endsWith(`px`)?k(i):Dt(1,n.size/10),u=t=>e.fillRect(0,t,s,l);t.includes(`underline`)&&u(c+o+Dt(1,Math.ceil(l/2))),t.includes(`overline`)&&u(c-a),t.includes(`line-through`)&&u(c-a/3-l/2)}e.restore()}var At=384,jt=30,Mt=class{#e;#t=new Map;#n;#r=new OffscreenCanvas(386,386).getContext(`2d`,{willReadFrequently:!0});#i=0;#a=1;constructor(e,t){this.#e=e,this.#r.imageSmoothingQuality=`high`,this.#n=t}reset(){this.#t.clear()}layers(e,t,n,r){this.#i++,this.#a=r;let i=[];for(let r of Vt(e,t)){if(`surface`in r){let{density:e}=t.get(r.surface);i.push({kind:`glass`,surface:r.surface,density:e});continue}let[e]=r.items,a=e.live?[{id:this.#n.idOf(e.live),...e.box,inset:0,density:0}]:e.frost?[{id:0,...e.box,inset:0,density:0}]:this.#o(r);a.length!==0&&i.push({kind:`images`,space:n(e.space),opacity:e.opacity,only:e.only,except:e.except,front:e.front,content:e.content,clips:e.cuts.filter(t=>Nt(e)||t.space!==e.space).map(({space:e,x:t,y:r,width:i,height:a,radius:o})=>({space:n(e),x:t,y:r,width:i,height:a,radius:o})),images:a,frost:e.frost})}for(let[e,t]of this.#t)this.#i-t.used<jt||(this.#e.dropImage(t.id),this.#t.delete(e));return i}#o({items:e,under:t}){return e[0].front?this.#s(e,t,this.#a,0):[...Map.groupBy(t,e=>e.density)].flatMap(([t,n])=>this.#s(e,n,t,t))}#s(e,t,n,r){let{space:i}=e[0],a=At/n,o=new Set,s=e=>Math.floor(e/a),{left:c,top:l,right:u,bottom:d}=Ft(e);for(let{region:e,space:n}of t){let{x:t,y:r,width:a,height:f}=i.into(e),p=n===i?0:i.slackX/i.scaleX,m=n===i?0:i.slackY/i.scaleY,[h,g]=[s(Math.max(l,r-m)),s(Math.min(d,r+f+m))],[_,v]=[s(Math.max(c,t-p)),s(Math.min(u,t+a+p))];for(let e=h;e<=g;e++)for(let t=_;t<=v;t++)o.add(`${t} ${e}`)}let f=[];for(let t of o){let[o,s]=t.split(` `).map(Number),c={x:o*a,y:s*a,width:a,height:a},l=e.filter(e=>ge(e.box,c)&&e.cuts.every(e=>e.space!==i||ge(e,c))),u=l.findLastIndex(e=>e.solid&&Pt(e,c));if(u>0&&(l=l.slice(u)),l.length===0)continue;let d=l.length===1&&!!l[0].solid&&Pt(l[0],c),p=d?`flat ${l[0].solid}`:`${t} ${n} ${l.map(zt).join(` `)}`,m=d?c:It(c,Ft(l),n),h=this.#t.get(p);h||(h={id:ue(),used:0},this.#t.set(p,h),this.#c(h.id,l,m,n,d)),h.used=this.#i,f.push({id:h.id,...m,inset:+!d,density:r})}return f}#c(e,t,n,r,i){let a=this.#r;a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,386,386);let o=+!i;for(let e of t){a.setTransform(r,0,0,r,o-n.x*r,o-n.y*r),a.save();for(let t of e.cuts)t.space===e.space&&(a.beginPath(),a.roundRect(t.x,t.y,t.width,t.height,t.radius),a.clip());e.paint(a),a.restore()}let s=e=>i?1:Math.round(e*r)+2;this.#e.setImage(e,a.canvas,s(n.width),s(n.height))}},Nt=e=>!!(e.live??e.frost),Pt=(e,t)=>{let n=e=>e.x<=t.x&&e.y<=t.y&&e.x+e.width>=t.x+t.width&&e.y+e.height>=t.y+t.height;return n(e.box)&&e.cuts.every(t=>t.space!==e.space||t.radius===0&&n(t))},Ft=e=>({left:Math.min(...e.map(({box:e})=>e.x)),top:Math.min(...e.map(({box:e})=>e.y)),right:Math.max(...e.map(({box:e})=>e.x+e.width)),bottom:Math.max(...e.map(({box:e})=>e.y+e.height))});function It(e,t,n){let r=e=>Math.min(At,Math.max(0,e*n)),i=Math.floor(r(t.left-e.x))/n,a=Math.floor(r(t.top-e.y))/n,o=Math.ceil(r(t.right-e.x))/n,s=Math.ceil(r(t.bottom-e.y))/n;return{x:e.x+i,y:e.y+a,width:o-i,height:s-a}}var Lt=(e,t)=>e.cuts.filter(n=>n.space===e.space===t).map(e=>[e.space.id,e.x,e.y,e.width,e.height,e.radius].join()).join(`;`),Rt=new WeakMap;function zt(e){let t=Rt.get(e);return t===void 0&&Rt.set(e,t=Bt(`${e.key}${Lt(e,!0)}`)),t}function Bt(e){let t=0xdeadbeef,n=0x41c6ce57;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);t=Math.imul(t^i,0x9e3779b1),n=Math.imul(n^i,0x5f356495)}return t=Math.imul(t^t>>>16,0x85ebca6b)^Math.imul(n^n>>>13,0xc2b2ae35),n=Math.imul(n^n>>>16,0x85ebca6b)^Math.imul(t^t>>>13,0xc2b2ae35),(4294967296*(2097151&n)+(t>>>0)).toString(36)}function Vt(e,t){let n=[],r=[],i;for(let a of e.toReversed()){if(a.kind===`glass`){let e=t.get(a.surface);if(!e)continue;r.push({...e,space:a.space}),n.push(a),i=void 0;continue}let{space:e}=a,o=e.outOf(a.box),s={x:o.x-e.slackX,y:o.y-e.slackY,width:o.width+2*e.slackX,height:o.height+2*e.slackY};if(!r.some(({id:e,region:t})=>e!==a.except&&(!a.only||a.only===e)&&ge(t,s)))continue;let c=`${e.id} ${a.opacity} ${a.only} ${a.except} ${a.front} ${a.content} ${Lt(a,!1)}`;if(i?.signature===c&&!Nt(a))i.group.items.unshift(a);else{let e={items:[a],under:r.filter(({id:e})=>e!==a.except&&(!a.only||a.only===e))};n.push(e),i=Nt(a)?void 0:{signature:c,group:e}}}return n.reverse()}var Ht=new Set([`SCRIPT`,`STYLE`,`LINK`,`META`,`TITLE`,`HEAD`,`NOSCRIPT`,`TEMPLATE`,`BR`]),Ut=64,Wt=class{#e;#t;live=[];#n=new Set(document.querySelectorAll(`:modal, :popover-open`));constructor(e){this.#e=e,this.#t=[...e.glass.values()].map(e=>e.region)}run(){let{root:e,spaces:t,backdrop:n}=this.#e;if(this.#t.length===0)return[];let r={space:t.root(),cuts:[],opacity:1,only:0,except:0,front:!1,content:0,zoom:1,angle:0,decorations:[]},i={x:-1e6,y:-1e6,width:2e6,height:2e6},a=Xt(e)??n,o=this.#r(r,i,a),s=[],c=[];this.#s(e,r,c,s);let l=[o,...Zt(c,s)];for(let e of this.#n){let t=[],n=getComputedStyle(e,`::backdrop`);this.#n.delete(e),P(n.backgroundColor)||l.push({...this.#r(r,i,n.backgroundColor),solid:void 0}),this.#s(e,r,l,t),l.push(...Zt([],t))}return l}#r(e,t,n){return{...qt(e),kind:`item`,box:t,key:`fill ${n}`,solid:n,paint(e){e.fillStyle=n,e.fillRect(t.x,t.y,t.width,t.height)}}}#i(e,t){let n={x:e.x-Ut-t.slackX,y:e.y-Ut-t.slackY,width:e.width+2*(Ut+t.slackX),height:e.height+2*(Ut+t.slackY)};return this.#t.some(e=>ge(e,n))}#a(e,t){return this.#i(t.outOf(e),t)}#o(e,t,n,r,i){let a=e.shadowRoot??e,o,s=e instanceof HTMLSlotElement?e.assignedNodes({flatten:!0}):[];for(let c of s.length>0?s:a.childNodes)c instanceof Element?this.#s(c,t,n,r):c instanceof Text&&c.data.trim()&&i.visibility===`visible`&&this.#m(c,o??=mt(i,t.decorations),t,n,e,i)}#s(e,t,n,r){if(Ht.has(e.tagName)||e.hasAttribute(`data-lg-ignore`)||this.#n.has(e))return;let{spaces:i,glass:a,roles:o}=this.#e,s=e.getBoundingClientRect(),c=i.reachOf(e,s);if(c&&!this.#i(c,t.space))return;let l=getComputedStyle(e);if(l.display===`none`)return;let u=o.get(e),d=u?.only?1:Number(l.opacity),f=Se(l),p=t.angle+f.angle,m=i.of(e,l,t.space,p!==0);if(d===0&&!m.moving||l.contentVisibility===`hidden`)return;let{position:h,zIndex:g}=l,_=h!==`static`,v={...t,space:m,opacity:t.opacity*(m.moving&&m!==t.space?1:d),...u,zoom:m!==t.space&&m.own?1:t.zoom*f.scale,angle:p,decorations:_||l.display.startsWith(`inline-`)?[]:t.decorations,cuts:h===`fixed`?[]:t.cuts};v={...v,decorations:pt(l,v.decorations)};let y=m.into(s),b=Ce(l),x=_&&g!==`auto`||h===`fixed`||h===`sticky`||d<1||l.transform!==`none`||l.scale!==`none`||l.translate!==`none`||l.rotate!==`none`||l.filter!==`none`||l.isolation===`isolate`||l.mixBlendMode!==`normal`||b!==null||l.willChange===`transform`||l.containerType!==`normal`;if(!_&&!x&&g===`auto`){this.#c(e,y,l,v,n,r);return}let S=[],C=[];r.push({z:g===`auto`?0:Number(g),entries:S}),this.#c(e,y,l,v,S,x?C:r,a.get(e)),x&&S.splice(0,S.length,...Zt(S,C))}#c(e,t,n,r,i,a,o){let{space:s,zoom:c}=r,l=n.visibility===`visible`,[u,d]=(e.getAttribute(`data-lg-blur`)??``).split(` `),f=d?{radius:Number(d),color:Gt}:Ce(n);if(f&&l&&this.#a(t,s)){let e={radius:f.radius*c,color:f.color,side:Kt[u]??0},a=Math.max(0,...ve(n,t,c).map(([e])=>e)),o=[...r.cuts,{...t,space:s,radius:a}];i.push({...qt({...r,cuts:o}),kind:`item`,box:t,key:`frost`,paint(){},frost:e})}if(d)return;n.display!==`contents`&&l&&this.#d(e,t,n,r,i),o&&i.push({kind:`glass`,surface:o.id,space:s}),l&&n.display===`list-item`&&this.#p(e,t,n,r,i),l&&this.#f(e,`::before`,t,n,r,i);let p=r;if(n.overflow!==`visible`||n.clipPath.startsWith(`inset(`)){let e=j(n,`border`).map(e=>e*c),i=this.#l(t,e,n,c),a=ye(ve(n,t,c),-Math.max(...e)),o=Math.max(0,...a.map(([e,t])=>Math.min(e,t)));p={...r,cuts:[...r.cuts,{...Jt(i),space:s,radius:o}]}}let m=this.#e.spaces.content(e,n,s,r.angle!==0);m!==s&&(p={...p,space:m,zoom:m.own?1:c}),e instanceof HTMLImageElement?this.#g(e,t,n,r,i):e instanceof HTMLVideoElement||e instanceof HTMLCanvasElement?this.#_(e,t,n,r,i):e instanceof SVGSVGElement?this.#v(e,t,n,r,i):e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement?this.#y(e,t,n,{...r,cuts:p.cuts},i):e instanceof HTMLIFrameElement||this.#o(e,p,i,a,n),l&&this.#f(e,`::after`,t,n,r,i)}#l(e,t,n,r){if(n.overflow!==`visible`){let r=A(e,t);return n.overflowX===`visible`?{...r,x:-1e6,width:2e6}:n.overflowY===`visible`?{...r,y:-1e6,height:2e6}:r}let[i=``]=n.clipPath.slice(6,-1).split(` round `),[a=`0px`,o=a,s=a,c=o]=M(i,` `),l=(e,t)=>N(e,t/r)*r;return A(e,[l(a,e.height),l(o,e.width),l(s,e.height),l(c,e.width)])}#u(e,t,n,r,i,a,o=0){let{space:s,angle:c}=e;if(n.width<=0||n.height<=0||!this.#a(n,s))return;let l=Jt(n),{x:u,y:d,width:f,height:p}=l;t.push({...qt(e),kind:`item`,box:Yt(c?Qt(l,c):l,o),key:`${u},${d},${f},${p} ${e.zoom} ${c} ${r}`,paint(e){if(!c)return i(e,l);let t=u+f/2,n=d+p/2;e.save(),e.translate(t,n),e.rotate(c);let[r,a]=$t(f,p,c);i(e,{x:-r/2,y:-a/2,width:r,height:a}),e.restore()},...a})}#d(e,t,n,r,i){let{zoom:a}=r,o=n.backgroundImage,s=n.backgroundColor,c=j(n,`border`),l=[`Top`,`Right`,`Bottom`,`Left`].map((e,t)=>({width:n[`border${e}Style`]===`none`?0:c[t]*a,color:n[`border${e}Color`],style:n[`border${e}Style`]})),u=l.some(e=>e.width>0&&!P(e.color)),d=be(n.boxShadow,a).filter(e=>!P(e.color)),f=n.backgroundClip.includes(`text`),p=!f&&!P(s),m=!f&&o!==`none`;if(!p&&!u&&d.length===0&&!m||(e===document.body||e===document.documentElement)&&!u&&!m&&s===Xt(this.#e.root))return;let h=ve(n,t,a),g=m?tn(n,t,a):null,_=Math.max(0,...d.map(e=>e.inset?0:e.blur+e.spread+Math.max(Math.abs(e.x),Math.abs(e.y)))),v=[s,o,n.boxShadow,JSON.stringify(l),JSON.stringify(h),g?.key].join(`|`),y=p&&!u&&!m&&d.length===0&&h.length===0&&!r.angle&&xe(s);this.#u(r,i,t,v,(e,t)=>{let n=(t,n)=>{e.beginPath(),e.roundRect(t.x,t.y,t.width,t.height,n.length?n.map(([e,t])=>({x:e,y:t})):0)},r=Math.hypot(e.getTransform().a,e.getTransform().b),i=(t,n)=>{e.save(),e.shadowColor=t.color,e.shadowBlur=t.blur*r,e.shadowOffsetX=(t.x+9999)*r,e.shadowOffsetY=t.y*r,n(),e.restore()};for(let r of d.toReversed())r.inset||(e.save(),e.beginPath(),e.rect(t.x-9e3,t.y-9e3,18e3+t.width,18e3+t.height),e.roundRect(t.x,t.y,t.width,t.height,h.length?h.map(([e,t])=>({x:e,y:t})):0),e.clip(`evenodd`),i(r,()=>{let i=r.spread;n(A({...t,x:t.x-9999},[-i,-i,-i,-i]),ye(h,i)),e.fill()}),e.restore());p&&(e.fillStyle=s,n(t,h),e.fill());let a=A(t,l.map(e=>e.width)),o=ye(h,-Math.max(...l.map(e=>e.width)));g&&(e.save(),n(t,h),e.clip(),g.paint(e,t),e.restore());for(let t of d)t.inset&&(e.save(),n(a,o),e.clip(),i(t,()=>{let n=t.spread,r=A({...a,x:a.x-9999},[n,n,n,n]),i=ye(o,-n);e.beginPath(),e.rect(r.x-999,r.y-999,r.width+1998,r.height+1998),e.roundRect(r.x,r.y,r.width,r.height,i.length?i.map(([e,t])=>({x:e,y:t})):0),e.fill(`evenodd`)}),e.restore());u&&en(e,t,a,h,o,l)},y?{solid:n.backgroundColor}:void 0,_)}#f(e,t,n,r,i,a){let o=getComputedStyle(e,t);if(o.content===`none`||o.content===`normal`||o.display===`none`||o.position!==`absolute`||r.position===`static`||o.visibility!==`visible`)return;let{zoom:s}=i,c=A(n,j(r,`border`).map(e=>e*s)),l={x:c.x+k(o.left)*s,y:c.y+k(o.top)*s,width:k(o.width)*s,height:k(o.height)*s};if(o.transform!==`none`){let{e,f:t}=new DOMMatrixReadOnly(o.transform);l.x+=e*s,l.y+=t*s}let u=Number(o.opacity);u>0&&this.#d(e,l,o,{...i,opacity:i.opacity*u},a)}#p(e,t,n,r,i){let a=n.listStyleType;if(a===`none`||n.listStylePosition===`inside`)return;let{zoom:o}=r,s=mt(getComputedStyle(e,`::marker`),[]),c={disc:`•`,circle:`◦`,square:`▪`},l=[...e.parentElement.children].indexOf(e)+(Number(e.parentElement.getAttribute(`start`))||1),u=c[a]??`${l}.`,d=xt(u,s)*o,f=(k(n.lineHeight)||s.size*1.2)*o,p=t.x-d-s.size*.5*o,m=t.y+k(n.paddingTop)*o;this.#u(r,i,{x:p,y:m,width:d,height:f},`${u}|${s.key}`,(e,t)=>kt(e,{...t,text:u},s,o))}#m(e,t,n,r,i,a){let o=a.backgroundClip.includes(`text`)&&Ve(a.backgroundImage)?a.backgroundImage:``;if(P(t.color)&&!o&&t.shadows.length===0)return;let{zoom:s}=n,c=n.space.into(i.getBoundingClientRect());for(let i of wt(e,t,n.space,s)){if(!i.text)continue;let{text:e,width:l}=i;a.textOverflow===`ellipsis`&&i.x+i.width>c.x+c.width+1&&(l=c.x+c.width-i.x-k(a.paddingRight)*s,e=Et(e,t,l/s)),this.#u(n,r,{...i,width:l},`${e}|${t.key}|${o}`,(n,r)=>{let a=o?{css:o,box:{x:r.x+c.x-i.x,y:r.y+c.y-i.y,width:c.width,height:c.height}}:void 0;kt(n,{...r,text:e},t,s,a)},{box:Yt(i,t.size*.4+Math.max(0,...t.shadows.map(e=>e.blur+Math.abs(e.y))))})}}#h(e,t,n){let r=j(t,`border`);return A(e,j(t,`padding`).map((e,t)=>(e+r[t])*n))}#g(e,t,n,r,i){let a=n.visibility===`visible`&&je(e);if(!a)return;let o=ve(n,t,r.zoom);this.#u(r,i,t,`${e.currentSrc}|${n.objectFit}|${n.objectPosition}|${JSON.stringify(o)}`,(t,i)=>{let s=this.#h(i,n,r.zoom),c=Me(n,s,e.naturalWidth,e.naturalHeight);t.save(),t.beginPath(),t.roundRect(s.x,s.y,s.width,s.height,o.length?o.map(([e,t])=>({x:e,y:t})):0),t.clip(),t.drawImage(a,c.x,c.y,c.width,c.height),t.restore()})}#_(e,t,n,r,i){let{width:a,height:o}=he(e);if(a===0||o===0||!pe(e)||!this.#a(t,r.space))return;let s=this.#h(t,n,r.zoom),{space:c}=r,l=Math.max(0,...ve(n,t,r.zoom).map(([e])=>e));this.live.push(e);let u={...s,space:c,radius:l},d=Me(n,s,a,o);i.push({...qt({...r,cuts:[...r.cuts,u]}),kind:`item`,box:d,key:`live`,paint(){},live:e})}#v(e,t,n,r,i){if(n.visibility!==`visible`||!this.#a(t,r.space))return;let a=Ie(e,n);a&&this.#u(r,i,t,a.src,(e,t)=>{let i=this.#h(t,n,r.zoom);e.drawImage(a,i.x,i.y,i.width,i.height)})}#y(e,t,n,r,i){if(n.visibility!==`visible`||e instanceof HTMLInputElement&&/^(checkbox|radio|range|file|color|hidden)$/.test(e.type))return;let a=e.value===``,o=`placeholder`in e?e.placeholder:``,s=e instanceof HTMLSelectElement?e.selectedOptions[0]?.text??``:e.value||o;if(!s)return;!a&&e instanceof HTMLInputElement&&e.type===`password`&&(s=`•`.repeat(s.length));let c=mt(a&&o?getComputedStyle(e,`::placeholder`):n,[]),{zoom:l}=r,u=this.#h(t,n,l),d=(k(n.lineHeight)||c.size*1.2)*l,f=e instanceof HTMLTextAreaElement;for(let[t,n]of(f?s.split(`
`):[s]).entries()){let a=f?u.y+t*d-e.scrollTop*l:u.y+(u.height-d)/2,o=St(n,c);o&&this.#u(r,i,{...u,y:a,height:d},`${o}|${c.key}`,(e,t)=>kt(e,{...t,text:o},c,l))}}},Gt=[1,0,0,0,0,1,0,0,0,0,1,0],Kt={top:1,right:2,bottom:3,left:4},qt=({space:e,cuts:t,opacity:n,only:r,except:i,front:a,content:o})=>({space:e,cuts:t,opacity:n,only:r,except:i,front:a,content:o}),Jt=({x:e,y:t,width:n,height:r})=>{let i=e=>Math.round(e*16)/16;return{x:i(e),y:i(t),width:i(n),height:i(r)}},Yt=(e,t)=>A(e,[-t,-t,-t,-t]);function Xt(e){for(let t of[e.ownerDocument.documentElement,e.ownerDocument.body]){let{backgroundColor:e}=getComputedStyle(t);if(!P(e))return e}}function Zt(e,t){let n=t.toSorted((e,t)=>e.z-t.z),r=n.findIndex(e=>e.z>=0),i=r<0?n:n.slice(0,r),a=r<0?[]:n.slice(r);return[...i.flatMap(e=>e.entries),...e,...a.flatMap(e=>e.entries)]}function Qt(e,t){return Yt(e,Math.abs(Math.sin(t))*4)}function $t(e,t,n){let r=Math.abs(Math.cos(n)),i=Math.abs(Math.sin(n)),a=r*r-i*i;return Math.abs(a)<.05?[e/(r+i),t/(r+i)]:[(e*r-t*i)/a,(t*r-e*i)/a]}function en(e,t,n,r,i,a){let o=e=>e.length?e.map(([e,t])=>({x:e,y:t})):0,s=a[0];if(a.every(e=>e.color===s.color&&e.style===s.style)&&s.style!==`dashed`&&s.style!==`dotted`){e.fillStyle=s.color,e.beginPath(),e.roundRect(t.x,t.y,t.width,t.height,o(r)),e.roundRect(n.x,n.y,n.width,n.height,o(i)),e.fill(`evenodd`);return}e.save(),e.beginPath(),e.roundRect(t.x,t.y,t.width,t.height,o(r)),e.clip();let c=t.x+t.width,l=t.y+t.height,u=[[t.x,t.y,c,t.y],[c,t.y,c,l],[c,l,t.x,l],[t.x,l,t.x,t.y]];for(let[t,n]of a.entries()){if(n.width<=0)continue;let[r,i,a,o]=u[t];e.strokeStyle=n.color,e.lineWidth=n.width*2,e.setLineDash(n.style===`dashed`?[n.width*2,n.width*2]:n.style===`dotted`?[n.width,n.width]:[]),e.beginPath(),e.moveTo(r,i),e.lineTo(a,o),e.stroke()}e.restore()}function tn(e,t,n){let r=e=>M(e,`,`),[i,a,o,s,c]=[r(e.backgroundSize),r(e.backgroundPositionX),r(e.backgroundPositionY),r(e.backgroundRepeat),r(e.backgroundOrigin)],l=j(e,`border`),u=j(e,`padding`),d=r(e.backgroundImage).map((e,t)=>{let n=e=>e[t%e.length],r=/^url\(["']?(.*?)["']?\)$/s.exec(e)?.[1];return{image:e,size:n(i),x:n(a),y:n(o),repeat:n(s),origin:n(c),source:r?De(r):null}}).filter(e=>e.source||Ve(e.image));return{key:`${d.map(e=>e.source?.src??``).join()} ${e.backgroundSize} ${e.backgroundPosition} ${e.backgroundRepeat} ${t.width}`,paint(e,t){for(let r of d.toReversed()){let{source:i}=r,a=A(t,(r.origin===`border-box`?[0,0,0,0]:r.origin===`content-box`?l.map((e,t)=>e+u[t]):l).map(e=>e*n)),o={width:(i?.naturalWidth||a.width)*(i?n:1),height:(i?.naturalHeight||a.height)*(i?n:1)},s,c;if(r.size===`cover`||r.size===`contain`){let e=r.size===`cover`?Math.max:Math.min,t=i?e(a.width/o.width,a.height/o.height):1;s=o.width*t,c=o.height*t}else{let[e=`auto`,t=`auto`]=M(r.size,` `),l=(e,t)=>N(e,t/n)*n;s=e===`auto`?t===`auto`||!i?o.width:l(t,a.height)*o.width/o.height:l(e,a.width),c=t===`auto`?e===`auto`||!i?o.height:s*o.height/o.width:l(t,a.height)}if(s<.5||c<.5)continue;let d=(e,t,r)=>N(e,(t-r)/n)*n,f=a.x+d(r.x,a.width,s),p=a.y+d(r.y,a.height,c),[m,h=m]={"repeat-x":[`repeat`,`no-repeat`],"repeat-y":[`no-repeat`,`repeat`]}[r.repeat]??r.repeat.split(` `),g=m===`no-repeat`?f:f-Math.ceil((f-t.x)/s)*s,_=h===`no-repeat`?p:p-Math.ceil((p-t.y)/c)*c,v=m===`no-repeat`?f+s:t.x+t.width,y=h===`no-repeat`?p+c:t.y+t.height,b=(v-g)/s*((y-_)/c)>16,x=(e,t)=>{i?e.drawImage(i,t.x,t.y,t.width,t.height):dt(e,r.image,t)};if(b){let t=e.getTransform().a,n=new OffscreenCanvas(Math.max(1,Math.round(s*t)),Math.max(1,Math.round(c*t))),r=n.getContext(`2d`);r.scale(n.width/s,n.height/c),x(r,{x:0,y:0,width:s,height:c});let i=e.createPattern(n,`repeat`);i.setTransform(new DOMMatrix().translate(g,_).scale(s/n.width,c/n.height)),e.fillStyle=i,e.fillRect(g,_,v-g,y-_)}else for(let t=_;t<y-.01;t+=c)for(let n=g;n<v-.01;n+=s)x(e,{x:n,y:t,width:s,height:c})}}}}var nn=`innerAmount.innerHeight.outerAmount.outerHeight.outerOpacity.blur.blurDepth.blurAt0.blurAt1.blurAt2.blurAt3.fillBlur.fillDarken.fillLighten.fillNormal.faceWhite.faceBlack.faceSaturation.faceVeil.maxLuma.bleed.bleedBlur.bleedOpacity.bleedWhite.bleedBlack.bleedSaturation.bleedDarkens.ovalization.ringWidth.ringBlur.ringOffset.ringOpacity.ringMask.shadowOpacity.shadowRadius.shadowOffset.shadowRed.shadowGreen.shadowBlue.shadowAlpha.rimAmount.rimHeight.rimSpread.rimOffset.rimBias.highlight.highlightSpread.highlightSaturation.highlightGain.highlightLift.fringe.fringeAngle.fringeBand.warpAmount.warpHeight.labelAmount.labelHeight.contentAmount.contentHeight.tintRed.tintGreen.tintBlue.tintAmount.glowGain.glow.glowFill.glowX.glowY.glowRadius.opacity.sharp`.split(`.`),rn=nn.length,V=Object.fromEntries(nn.map((e,t)=>[e,t]));function an(e){return Float32Array.from(nn,t=>e[t])}function on(e,t,n){return n<=0?e:e.map((e,r)=>e+(t[r]-e)*n)}var{PI:H,min:U,max:W}=Math,sn=e=>U(1,W(0,e)),cn=(e,t,n)=>e+(t-e)*n,ln={...Object.fromEntries(nn.map(e=>[e,0])),innerHeight:1,outerHeight:1,blurDepth:-10,blurAt0:1,blurAt1:1,blurAt2:1,blurAt3:1,faceWhite:1,faceSaturation:1,maxLuma:1,bleedWhite:1,bleedSaturation:1,ringBlur:1,ringMask:1,shadowRadius:1,shadowOffset:8,shadowAlpha:1,rimAmount:.4,rimSpread:5*H/12,highlightSpread:80*H/180,highlightSaturation:1.1765,highlightGain:.9118,highlightLift:.1471,fringeAngle:H/2,fringeBand:1,warpHeight:1,contentHeight:1,glowGain:1.67,opacity:1,sharp:1};function un(e){let t=1/e;return t<.5?{rimHeight:1.6*t,rimOffset:-1.6*t,rimBias:-.3}:{rimHeight:t,rimOffset:-t,rimBias:-.25}}var dn=e=>cn(80*H/180,H/2,sn((e-96)/96));function fn(e,t,n){let r=sn((e-64)/96);return{...ln,...un(n),innerAmount:-U(e/2,60),innerHeight:U(e/4,20),outerAmount:W(16,e/4),outerHeight:W(16,e/5),outerOpacity:.6,blur:5,blurDepth:-e/2,blurAt0:.8*r,blurAt1:.4*r,blurAt2:.5,blurAt3:1,fillBlur:8,fillDarken:t?.9:0,fillLighten:t?0:.9,fillNormal:.5,faceWhite:t?1.125:1.03,faceBlack:t?.125:.4,faceSaturation:t?1.3:1.2,faceVeil:t?0:.2,maxLuma:t?W(.35,.6*(1-r)):.94,bleed:.35*e,bleedBlur:r>0?U(.35*e,160):0,bleedOpacity:(t?.8:.5)*r,bleedWhite:t?.5:1,bleedBlack:t?.125:.9,bleedSaturation:t?1:1.2,bleedDarkens:+!t,ovalization:r>0?.5:0,ringWidth:4,ringBlur:5,ringOffset:8,ringOpacity:.06,ringMask:1,shadowOpacity:cn(.04,t?.6:.4,r),shadowRadius:cn(4,24,r),shadowAlpha:.3,rimSpread:t?5*H/12:106*H/180,highlight:1,highlightSpread:dn(e),glowGain:t?4:1.67,sharp:0}}function pn(e,t){return{...ln,...un(t),innerAmount:-U(.65*e,60),innerHeight:U(.36*e,20),outerAmount:.2*e,outerHeight:.125*e,blur:.75,blurDepth:-e/2,blurAt0:1,blurAt1:.5,blurAt2:.5,blurAt3:1,faceWhite:1.08,faceBlack:.125,faceSaturation:1.06,ringMask:0,shadowAlpha:.1,highlight:1,highlightSpread:dn(e),highlightSaturation:1.3333,highlightGain:1.2667,highlightLift:.2}}function mn(e,t,n,r){let i=t!==`lens`;return{...ln,innerAmount:-U((i?.3:.15)*e,60),innerHeight:U((i?.18:.1)*e,20),faceBlack:i?.1:0,bleedDarkens:+!n,ringWidth:4,ringBlur:3,ringOffset:8,ringOpacity:i?n?.4:.15:.1,ringMask:0,shadowOpacity:i?.0018:.001,shadowRadius:8,shadowOffset:7,rimAmount:.5,rimHeight:1,rimSpread:2*H/3,rimOffset:-2/r,rimBias:un(r).rimBias,highlight:1,highlightSpread:dn(e),fringe:i?0:e/19,fringeAngle:-H/12,fringeBand:14,warpAmount:t===`thumb`?0:9,warpHeight:36,labelAmount:-17.5,labelHeight:11.2,contentAmount:i?0:-.2*e,contentHeight:i?1:.16*e}}function hn(e,t){let n=`${e} ${t.side} ${t.dark} ${t.pixelRatio}`,r=gn.get(n);return r||(gn.size>200&&gn.clear(),gn.set(n,r=_n(e,t))),r}var gn=new Map;function _n(e,{side:t,dark:n,pixelRatio:r}){switch(e){case`regular`:return an(fn(t,n,r));case`clear`:return an(pn(t,r));default:return an(mn(t,e,n,r))}}var vn={lens:an(ln),knob:an({...ln,blur:6,warpAmount:50,warpHeight:36}),thumb:an({...ln,blur:6})};function yn(e){let t=e[V.shadowOpacity]>.002?e[V.shadowRadius]*1.7+e[V.shadowOffset]:0,n=e[V.ringMask]<1&&e[V.ringOpacity]>0?e[V.ringBlur]*2+e[V.ringOffset]+e[V.ringWidth]:0;return Math.ceil(W(t,n,2))}function bn(e){let t=e[V.bleedOpacity]>0?e[V.bleed]:0,n=e[V.outerOpacity]>0?e[V.outerAmount]:0,r=W(e[V.blur],e[V.fillBlur],e[V.bleedBlur]/2);return W(t,n)+2*r+2}function xn(e,t){return e[V.sharp]>.5?t:e[V.blurAt0]>.4?.75:Math.min(1.5,Math.max(1,t))}function Sn(e,t){let n=xn(e,t);return n<1?2*n:n}function Cn(e,t){let n=1/0,r=1/0,i=-1/0,a=-1/0,{shapes:o}=e;for(let e=0;e<o.length;e+=8)n=Math.min(n,o[e]-o[e+2]),i=Math.max(i,o[e]+o[e+2]),r=Math.min(r,o[e+1]-o[e+3]),a=Math.max(a,o[e+1]+o[e+3]);let s=bn(e.recipe),c=xn(e.recipe,t),l=e=>Math.floor(e*c)/c;return{x:l(e.x+(e.originX+n-s)*e.scaleX),y:l(e.y+(e.originY+r-s)*e.scaleY),width:Math.ceil((i-n+2*s)*e.scaleX)+2,height:Math.ceil((a-r+2*s)*e.scaleY)+2}}var wn=[.2126,.7152,.0722];function Tn(e,t,n,r){let i=1-r,a=new Float32Array(12);for(let o=0;o<3;o++){for(let r=0;r<3;r++)a[o*4+r]=i*(wn[r]*(e-t-n)+(o===r?n:0));a[o*4+3]=i*t+r}return a}function En(e,t,n){let r=Math.max(...e),i=Math.min(...e),a=(r+i)/2,o=r-i,s=e=>1-Math.abs(2*e-1),c=a*n,l=t*s(c)/Math.max(s(a),1e-6);return e.map(e=>c+(o>0?(e-a)*l:0))}function Dn(e,t,n,r){let i=[e,t,n],a=Math.max(...i),o=new Float32Array(12);if(a-Math.min(...i)<1/512){let e=Math.max(a+(1-a)*.8,1/256),t=Math.min(a*.2,255/256);for(let n=0;n<3;n++)o[n*5]=.25/e/(1-t),o[n*4+3]=(.75*a/e+1-1/e)/(1-t);return o}let s=.15,c=r?.75:1,l=r?i:En(i,1.2,.6).map(e=>Math.min(1,Math.max(0,e))),u=r?En(i,.95,1.1):i;for(let e=0;e<3;e++){let t=(u[e]-l[e])/(c-s);for(let n=0;n<3;n++)o[e*4+n]=t*wn[n];o[e*4+3]=l[e]-t*s}return o}var On=`#version 300 es
precision highp float;
uniform sampler2D uImage;
uniform vec2 uTexel;
uniform float uLevel;
in vec2 vUnit;
out vec4 color;
vec4 tap(float x, float y) { return textureLod(uImage, vUnit + vec2(x, y) * uTexel, uLevel); }
void main() {
color = tap(0.0, 0.0) * 0.105004
+ (tap(-1.0, 0.0) + tap(1.0, 0.0) + tap(0.0, -1.0) + tap(0.0, 1.0)) * 0.089989
+ (tap(-1.0, -1.0) + tap(1.0, -1.0) + tap(-1.0, 1.0) + tap(1.0, 1.0)) * 0.077120
+ (tap(-2.0, 0.0) + tap(2.0, 0.0) + tap(0.0, -2.0) + tap(0.0, 2.0)) * 0.056640;
}
`,kn=`#version 300 es
precision highp float;
uniform sampler2D uImage;
uniform vec4 uBox;
uniform vec4 uClip;
uniform float uClipRadius;
uniform float uOpacity;
uniform float uBlur;
uniform int uSide;
uniform vec4 uColor[3];
in vec2 vUnit;
out vec4 color;
const float share[5] = float[](0.0625, 0.125, 0.25, 0.5, 1.0);
const float reach[5] = float[](1.0, 0.82, 0.66, 0.5, 0.36);
void main() {
vec2 q = abs(gl_FragCoord.xy - uClip.xy) - uClip.zw + uClipRadius;
float distance = min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - uClipRadius;
float inside = clamp(0.5 - distance, 0.0, 1.0) * uOpacity;
float radius = uBlur;
if (uSide > 0) {
vec2 depth = (gl_FragCoord.xy - uBox.xy) / uBox.zw;
float away = uSide == 1 ? depth.y : uSide == 2 ? 1.0 - depth.x : uSide == 3 ? 1.0 - depth.y : depth.x;
float sum = 0.0;
for (int i = 0; i < 5; i++) {
float part = share[i] * (1.0 - smoothstep(0.0, reach[i], away));
sum += part * part;
}
radius *= sqrt(sum);
}
float texels = radius * 1.6;
float level = max(0.0, log2(texels < 2.0 ? texels * 0.5 + 1.0 : texels));
vec4 soft = textureLod(uImage, vUnit, level);
vec4 c = vec4(soft.rgb / max(soft.a, 1e-4), 1.0);
c.rgb = clamp(vec3(dot(uColor[0], c), dot(uColor[1], c), dot(uColor[2], c)), 0.0, 1.0);
color = mix(textureLod(uImage, vUnit, 0.0), vec4(c.rgb * soft.a, soft.a), inside);
}
`,An=class{#e;#t;#n;#r;constructor(e,t,n){this.#e=e,this.#n=e.getExtension(`KHR_parallel_shader_compile`),this.#t=e.createProgram();for(let[r,i]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(r);e.shaderSource(t,i),e.compileShader(t),e.attachShader(this.#t,t)}e.linkProgram(this.#t)}get ready(){let{COMPLETION_STATUS_KHR:e}=this.#n??{};return!e||this.#e.getProgramParameter(this.#t,e)}#i(){let e=this.#e;if(!e.getProgramParameter(this.#t,e.LINK_STATUS)){let t=e.getAttachedShaders(this.#t).map(t=>e.getShaderInfoLog(t));throw Error(`Shader failed: ${t.join(` `)} ${e.getProgramInfoLog(this.#t)}`)}let t=new Map,n=e.getProgramParameter(this.#t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;r++){let{name:n,type:i}=e.getActiveUniform(this.#t,r),a=e.getUniformLocation(this.#t,n);t.set(n.replace(`[0]`,``),{location:a,type:i})}return t}draw(e){let t=this.#e;this.#r??=this.#i(),t.useProgram(this.#t);for(let[n,r]of Object.entries(e)){let e=this.#r.get(n);if(!e)continue;let{location:i,type:a}=e;typeof r==`number`?a===t.FLOAT?t.uniform1f(i,r):t.uniform1i(i,r):a===t.FLOAT?t.uniform1fv(i,r):a===t.FLOAT_VEC2?t.uniform2fv(i,r):t.uniform4fv(i,r)}t.drawArrays(t.TRIANGLE_STRIP,0,4)}};function jn(e,t,n,r=1){let i=e.createTexture();return e.bindTexture(e.TEXTURE_2D,i),e.texStorage2D(e.TEXTURE_2D,r,e.RGBA8,t,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,r>1?e.LINEAR_MIPMAP_LINEAR:e.LINEAR),{texture:i,width:t,height:n,levels:r,framebuffers:Array.from({length:r},(t,n)=>{let r=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,r),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,n),r})}}function Mn(e,t){e.deleteTexture(t.texture);for(let n of t.framebuffers)e.deleteFramebuffer(n)}var Nn=class{#e;#t=new Map;#n=0;constructor(e){this.#e=e}get(e,t,n,r){let i=`${e} ${t} ${n}`,a=r&&this.#t.get(i)?.target===r?`${i} other`:i,o=this.#t.get(a);return o||(o={target:jn(this.#e,e,t,n),used:0},this.#t.set(a,o)),o.used=this.#n,o.target}sweep(){this.#n++;for(let[e,{target:t,used:n}]of this.#t)this.#n-n<240||(Mn(this.#e,t),this.#t.delete(e))}},Pn=`#version 300 es
precision highp float;
#define SHAPES 8
uniform sampler2D uBackdrop;
uniform sampler2D uContent;
uniform bool uHasContent;
uniform vec4 uFragment;
uniform vec4 uMap;
uniform float uDensity;
uniform float uPixel;
uniform int uCount;
uniform vec4 uShape[SHAPES];
uniform vec4 uRadii[SHAPES];
uniform float uMelt;
uniform float uSoft;
uniform float uRecipe[RECIPE_LENGTH];
uniform vec4 uFace[3];
uniform vec4 uBleed[3];
uniform vec4 uTint[3];
uniform bool uTintOut;
out vec4 color;
const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);
const float EXPANSION = 1.516390;
float unit(float value) { return clamp(value, 0.0, 1.0); }
vec2 unit2(vec2 value) { return clamp(value, 0.0, 1.0); }
vec3 apply(vec4 rows[3], vec3 c) {
vec4 v = vec4(c, 1.0);
return vec3(dot(rows[0], v), dot(rows[1], v), dot(rows[2], v));
}
vec3 corner(vec2 p, vec2 halfSize, float radius) {
float extent = max(radius, 0.001) * EXPANSION;
vec2 circle = clamp((EXPANSION - halfSize / max(radius, 0.001)) / (EXPANSION - 1.0), 0.0, 1.0);
float inset = mix(extent, radius, max(circle.x, circle.y));
vec2 q = p - halfSize + inset;
vec2 u = max(vec2(0.0), (p - halfSize + extent) / extent);
float along = length(u);
float high = max(u.x, u.y);
float t = high > 0.0 ? min(u.x, u.y) / high : 0.0;
float ease = (((-0.5398552 * t + 1.8142069) * t - 1.9336953) * t + 0.3369532) * t + 0.4460091;
float smooth_ = along + 1.0 - 1.0 / (1.0 - t * t * unit(along) * ease);
float round_ = length(max(EXPANSION * u - (EXPANSION - 1.0), 0.0)) / EXPANSION
+ 1.0 - 1.0 / EXPANSION;
vec2 mixed = mix(vec2(smooth_), vec2(round_), circle);
float turn = u.y > u.x ? 1.0 : -1.0;
float contour = mix(mixed.x, mixed.y, unit(0.5 - turn + turn * t)) - 1.0;
vec2 outside = max(vec2(0.0), q);
vec2 normal = dot(outside, outside) > 0.0
? normalize(outside)
: (q.x > q.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0));
return vec3(min(max(q.x, q.y), 0.0) + extent * contour, normal);
}
vec3 field(vec2 p) {
vec3 result = vec3(1e4, 0.0, 0.0);
vec2 slope = vec2(0.0);
for (int i = 0; i < SHAPES; i++) {
if (i >= uCount) break;
vec2 local = p - uShape[i].xy;
vec2 halfSize = uShape[i].zw;
vec2 side = vec2(local.x < 0.0 ? -1.0 : 1.0, local.y < 0.0 ? -1.0 : 1.0);
vec4 radii = uRadii[i];
float radius = side.y < 0.0
? (side.x < 0.0 ? radii.x : radii.y)
: (side.x < 0.0 ? radii.w : radii.z);
vec3 shape = corner(abs(local), halfSize, radius);
vec2 normal = shape.yz * side;
vec2 ellipse = vec2(local.x, halfSize.x * local.y / halfSize.y);
if (uRecipe[ovalization] > 0.0 && dot(ellipse, ellipse) > 0.0)
normal = normalize(mix(normal, normalize(ellipse), uRecipe[ovalization]));
vec2 steep = normal;
if (uSoft > 0.0) {
float half_ = min(halfSize.x, halfSize.y);
float middle = max(0.0, shape.x + half_);
float round_ = unit(radius / half_) * uSoft;
float blurred = sqrt(middle * middle + 1.57 * round_ * round_);
steep *= middle / max(blurred, 1e-3);
shape.x = blurred - half_;
}
if (i == 0) {
slope = steep;
result = vec3(shape.x, normal);
} else if (uSoft > 0.0) {
float spread = max(uSoft * distance(steep, slope), 1e-3);
float a = (result.x - shape.x) / spread;
float t = 1.0 / (1.0 + exp(-1.702 * a));
result = vec3(
mix(result.x, shape.x, t) - spread * 0.3989 * exp(-0.5 * a * a),
mix(result.yz, normal, t)
);
slope = mix(slope, steep, t);
} else {
float width = max(unit(0.5 - 0.5 * dot(normal, result.yz)) * uMelt, 1e-4);
float t = unit((result.x - shape.x) * 0.5 / width + 0.5);
result = vec3(
mix(result.x, shape.x, t) - width * t * (1.0 - t),
mix(result.yz, normal, t)
);
}
}
return result;
}
float level(float radius) {
float texels = radius * uDensity * 1.6;
return max(0.0, log2(texels < 2.0 ? texels * 0.5 + 1.0 : texels));
}
vec3 page(vec2 p, float radius) {
vec4 c = textureLod(uBackdrop, p * uMap.xy + uMap.zw, level(radius));
return c.rgb / max(c.a, 1e-4);
}
float bend(float depth, float amount, float height) {
float s = unit(depth / height);
return amount * (1.0 - sqrt((2.0 - s) * s));
}
float blurAt(float distance) {
float inner = unit((distance - uRecipe[blurDepth]) / (-1.0 - uRecipe[blurDepth]));
float edge = unit(distance + 1.0);
float share = mix(uRecipe[blurAt0], uRecipe[blurAt1], inner);
share -= (uRecipe[blurAt1] - uRecipe[blurAt2]) * edge;
share -= distance >= 0.0 ? uRecipe[blurAt2] - uRecipe[blurAt3] : 0.0;
return uRecipe[blur] * share;
}
vec3 lens(vec2 p, vec3 shape) {
vec2 normal = shape.yz;
float depth = -shape.x;
if (depth < 0.0) return page(p, 0.0);
vec2 local = p - uShape[0].xy;
vec2 ellipse = vec2(local.x, uShape[0].z * local.y / uShape[0].w);
vec2 lean = normalize(mix(normal, ellipse / max(length(ellipse), 1e-4), 0.5));
float inner = bend(depth, uRecipe[innerAmount], uRecipe[innerHeight]);
float warp = bend(depth - inner, uRecipe[warpAmount], uRecipe[warpHeight]);
vec2 half_ = uShape[0].zw - 0.5 * uPixel;
vec2 from = clamp(local + inner * normal + warp * lean, -half_, half_);
vec3 c = page(uShape[0].xy + from, uRecipe[blur]);
if (uHasContent) {
float outer = bend(depth, uRecipe[contentAmount], uRecipe[contentHeight]);
float label = bend(depth - outer, uRecipe[labelAmount], uRecipe[labelHeight]);
vec2 at = p + outer * normal + label * lean;
vec4 content = textureLod(uContent, at * uMap.xy + uMap.zw, 0.0);
c = c * (1.0 - content.a) + content.rgb;
}
return c;
}
vec3 fringed(vec2 p, vec3 shape) {
float band = uRecipe[fringe] != 0.0 ? unit(1.0 + shape.x / uRecipe[fringeBand]) : 0.0;
vec3 c = lens(p, shape);
if (band <= 0.0) return c;
float a = uRecipe[fringeAngle];
vec2 spread = uRecipe[fringe] * vec2(
sin(a) * shape.y + cos(a) * shape.z,
cos(a) * shape.y - sin(a) * shape.z
);
vec3 sum = vec3(0.0);
for (int i = -3; i <= 3; i++) {
float s = float(i) / 3.0;
vec2 q = p + s * spread;
sum += (i == 0 ? c : lens(q, field(q))) * vec3(max(0.0, s), 1.0 - abs(s), max(0.0, -s));
}
return mix(c, sum * vec3(0.5, 1.0 / 3.0, 0.5), band);
}
vec3 tone(vec3 c) {
float complement = 1.0 - unit(uRecipe[maxLuma]);
if (complement > 0.0) {
float luma = dot(LUMA, c);
float scale = unit(1.0 - luma * complement);
c = mix(vec3(scale * luma), scale * c, 1.0 + 0.3 * (1.0 - scale));
}
return apply(uFace, c);
}
vec3 face(vec2 p, float distance, vec2 normal) {
if (uRecipe[labelHeight] > 0.0) return tone(fringed(p, vec3(distance, normal)));
float depth = -distance;
float inner = bend(depth, uRecipe[innerAmount], uRecipe[innerHeight]);
vec3 c = page(p + inner * normal, blurAt(inner + distance));
if (uRecipe[fillNormal] > 0.0) {
vec3 fill = page(p, uRecipe[fillBlur]);
float light = uRecipe[fillLighten];
float dark = uRecipe[fillDarken];
c = light * max(c, fill) + dark * min(c, fill) + (1.0 - light - dark) * c;
c = mix(c, fill, uRecipe[fillNormal]);
}
float edge = unit(distance + 1.0);
if (uRecipe[outerOpacity] * edge > 0.0) {
float outer = bend(depth, uRecipe[outerAmount], uRecipe[outerHeight]);
c = mix(c, page(p + outer * normal, blurAt(outer + distance)), uRecipe[outerOpacity] * edge);
}
c = tone(c);
if (uRecipe[bleedOpacity] > 0.0) {
float shift = bend(depth, uRecipe[bleed], uRecipe[bleed]);
vec3 beyond = apply(uBleed, page(p + shift * normal, uRecipe[bleedBlur] * 0.5));
float luma = unit(dot(c, LUMA));
float amount = mix(1.0 - luma, luma, uRecipe[bleedDarkens]);
amount *= amount;
c = mix(c, beyond, amount * amount * uRecipe[bleedOpacity] * unit(1.0 - distance));
}
return c;
}
float falloff(float z) {
z = clamp(z, -2.0, 2.0);
float s = z * z;
return unit(0.5 + z * ((((-0.0005269 * s + 0.0076296) * s - 0.0482727) * s + 0.1836938) * s - 0.565899));
}
float lobe(float depth, float height, float cosine, float facing, bool hard) {
float t = unit(depth / height);
float band = hard ? mix(t < 1.0 ? 1.0 : 0.0, 1.0 - t, 0.75) : 1.0 - t;
band *= unit(depth / uPixel + 0.5) * unit((height - depth) / uPixel + 0.5);
return band * unit((facing - cosine) / max(1.0 - cosine, 1e-4));
}
float shine(float value, float amount) {
return value / ((1.0 - value) * (1.0 / amount - 2.0) + 1.0);
}
float rim(float distance, vec2 normal) {
float height = uRecipe[rimHeight];
if (height <= 0.0) return 0.0;
float shifted = distance + uRecipe[rimOffset];
float depth = -shifted;
bool stroke = uRecipe[rimOffset] < 0.0 && abs(height + uRecipe[rimOffset]) < 0.001;
float covered = unit(0.5 - distance / uPixel);
float radial = 1.0;
float inner = 1.0 - covered;
if (!stroke) {
float t = 1.0 - unit(depth / height);
radial = mix(t != 0.0 ? 1.0 : 0.0, t, 0.75);
inner = unit((shifted + height) / uPixel + 0.5);
}
float envelope = radial * inner * unit(depth / uPixel + 0.5);
float cosine = cos(uRecipe[rimSpread]);
vec2 lobes = unit2((vec2(normal.x, -normal.x) - cosine) / max(1.0 - cosine, 1e-4)) * envelope;
return shine(lobes.x, uRecipe[rimAmount]) + shine(lobes.y, uRecipe[rimAmount]);
}
vec3 tinted(vec3 c) {
float amount = uRecipe[tintAmount];
return amount > 0.0 ? mix(c, clamp(apply(uTint, c), 0.0, 1.0), amount) : c;
}
vec3 deepen(vec3 c, float hairline) {
return c * (1.0 + uRecipe[rimBias] * hairline * (3.0 - 2.0 * c));
}
void main() {
vec2 p = gl_FragCoord.xy * uFragment.xy + uFragment.zw;
vec3 shape = field(p);
float distance = shape.x;
vec2 normal = shape.yz;
float covered = unit(0.5 - distance / uPixel);
vec4 result = vec4(0.0);
if (covered < 1.0 && uRecipe[shadowOpacity] > 0.0) {
float d = field(p - vec2(0.0, uRecipe[shadowOffset])).x;
float a = falloff(d / uRecipe[shadowRadius]) * uRecipe[shadowOpacity];
result = vec4(vec3(uRecipe[shadowRed], uRecipe[shadowGreen], uRecipe[shadowBlue]), 1.0)
* (uRecipe[shadowAlpha] * a);
}
if (covered > 0.0) {
vec3 c = face(p, distance, normal);
result = mix(result, vec4(tinted(c), 1.0), covered);
}
if (uRecipe[ringOpacity] > 0.0 && (covered > 0.0 || uRecipe[ringMask] < 1.0)) {
float d = field(p - vec2(0.0, uRecipe[ringOffset])).x / uRecipe[ringBlur];
float band = unit(
falloff(d * 0.70710678) - falloff((d + uRecipe[ringWidth] / uRecipe[ringBlur]) * 0.70710678)
);
float ring = uRecipe[ringOpacity] * band * mix(1.0, covered, uRecipe[ringMask]);
result = result * (1.0 - ring) + vec4(0.0, 0.0, 0.0, ring);
}
float hairline = rim(distance, normal);
if (hairline > 1e-5) {
vec3 behind = vec3(0.0);
vec3 c = result.rgb;
float over = hairline;
if (result.a < 1.0) {
behind = page(p, 0.0);
vec3 toned = tone(behind);
toned = uRecipe[rimBias] < 0.0 ? min(toned, behind) : max(toned, behind);
toned = deepen(mix(behind, toned, hairline), hairline);
if (uTintOut && uRecipe[tintAmount] > 0.0) {
float reached = unit(0.5 - (distance + uRecipe[rimOffset]) / uPixel);
toned = mix(toned, tinted(toned), reached);
over = max(over, reached * uRecipe[tintAmount]);
}
c = deepen(c, hairline) + toned * (1.0 - result.a);
} else c = deepen(c, hairline);
float a = result.a + (1.0 - result.a) * over;
result = vec4(c - (1.0 - a) * behind, a);
}
if (uRecipe[highlight] > 0.0 && distance < uPixel) {
float cosine = cos(uRecipe[highlightSpread]);
float soft = cos(uRecipe[highlightSpread] * 0.65);
float light = 0.0;
for (float up = -1.0; up < 2.0; up += 2.0) {
light += shine(lobe(-distance, 1.0, cosine, normal.y * up, true), 0.5);
light += shine(lobe(-distance, 8.0, soft, normal.y * up, false), 0.5 * 0.15);
}
light = unit(light * uRecipe[highlight]);
float luma = dot(result.rgb, LUMA);
vec3 vivid = uRecipe[highlightSaturation] * (result.rgb - luma) + uRecipe[highlightGain] * luma
+ uRecipe[highlightLift] * result.a;
result.rgb = mix(result.rgb, clamp(vivid, 0.0, result.a), light);
}
if (uRecipe[glowFill] + uRecipe[glow] > 0.0 && covered > 0.0) {
float luma = dot(result.rgb, LUMA);
result.rgb = mix(result.rgb, luma + 1.2 * (result.rgb - luma) + 0.05, uRecipe[glowFill] * covered);
float d = length(p - vec2(uRecipe[glowX], uRecipe[glowY])) / uRecipe[glowRadius];
vec3 lit = (luma + 1.5 * (result.rgb - luma)) * uRecipe[glowGain];
result.rgb = mix(result.rgb, clamp(lit, 0.0, 1.0), uRecipe[glow] * covered * 0.393 * exp(-1.2 * d * d));
}
color = clamp(result, 0.0, 1.0) * uRecipe[opacity];
}
`,Fn=`#version 300 es
uniform vec4 uRect;
uniform vec2 uTarget;
out vec2 vUnit;
void main() {
vUnit = vec2(gl_VertexID & 1, gl_VertexID >> 1);
vec2 position = (uRect.xy + vUnit * uRect.zw) / uTarget * 2.0 - 1.0;
gl_Position = vec4(position, 0.0, 1.0);
}
`,In=`#version 300 es
precision highp float;
uniform sampler2D uImage;
uniform vec4 uSource;
uniform vec4 uClip;
uniform float uClipRadius;
uniform float uOpacity;
in vec2 vUnit;
out vec4 color;
void main() {
vec2 q = abs(gl_FragCoord.xy - uClip.xy) - uClip.zw + uClipRadius;
float distance = min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - uClipRadius;
float inside = clamp(0.5 - distance, 0.0, 1.0);
vec4 texel = texture(uImage, uSource.xy + vUnit * uSource.zw);
color = texel * (uOpacity * inside);
}
`,Ln=8,Rn=240,zn=`${Object.entries(V).map(([e,t])=>`#define ${e} ${t}`).join(`
`)}
#define RECIPE_LENGTH ${rn}
`,Bn=(e,t)=>{let n=Math.max(e.x,t.x),r=Math.max(e.y,t.y);return{x:n,y:r,width:Math.min(e.x+e.width,t.x+t.width)-n,height:Math.min(e.y+e.height,t.y+t.height)-r}},Vn=e=>e.width<=0||e.height<=0,Hn=class{#e=new OffscreenCanvas(1,1);#t;#n;#r;#i;#a;#o;#s=new Map;#c=new Map;#l;#u=[];#d=[];#f=0;#p=0;#m=!1;lost=!1;constructor(e,t){this.#l=t,this.#e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.lost=!0}),this.#e.addEventListener(`webglcontextrestored`,()=>{this.lost=!1,this.#h(),e()});let n=this.#e.getContext(`webgl2`,{alpha:!0,antialias:!1,depth:!1,powerPreference:`high-performance`});if(!n)throw Error(`WebGL2 isn't available in this browser`);this.#t=n,this.#h()}#h(){let e=this.#t;this.#m=!1,this.#s.clear(),this.#u=[];for(let e of this.#c.values())e.signature=[],e.output=null;this.#n=new An(e,Fn,In),this.#r=new An(e,Fn,On),this.#i=new An(e,Fn,kn),this.#a=new An(e,Fn,Pn.replace(`precision highp float;`,`precision highp float;
${zn}`)),this.#o=new Nn(e),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.bindVertexArray(e.createVertexArray())}get ready(){return this.#m||=[this.#n,this.#r,this.#i,this.#a].every(e=>e.ready),this.#m&&!this.lost}addSurface(e,t){let n={id:e,canvas:t,context:t.getContext(`2d`),signature:[],measured:!1,frame:null,output:null,outputUsed:0,version:0};t.addEventListener(`contextrestored`,()=>{n.signature=[],this.#l()}),this.#c.set(e,n)}removeSurface(e){let t=this.#c.get(e)?.output;t&&Mn(this.#t,t),this.#c.delete(e)}setImage(e,t,n,r){let i=this.#t,a=this.#s.get(e);a||(a={texture:i.createTexture(),version:0,width:0,height:0},i.bindTexture(i.TEXTURE_2D,a.texture),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),this.#s.set(e,a)),i.bindTexture(i.TEXTURE_2D,a.texture);let{RGBA:o,UNSIGNED_BYTE:s}=i;i.texImage2D(i.TEXTURE_2D,0,o,n,r,0,o,s,t),a.width=n,a.height=r,a.version=++this.#f}dropImage(e){let t=this.#s.get(e);t&&this.#t.deleteTexture(t.texture),this.#s.delete(e)}draw(e,t,n,r){this.#p++,this.#d=n;for(let e of r)this.#c.get(e.id).frame=e;let i=[],a=0,o=()=>{if(i.length===0)return;let e=this.#e.transferToImageBitmap();for(let{surface:t,row:n,width:r,height:a}of i){let{canvas:i,context:o}=t;(i.width!==r||i.height!==a)&&(i.width=r,i.height=a),o.globalCompositeOperation=`copy`,o.drawImage(e,0,n,r,a,0,0,r,a)}e.close(),i.length=0,a=0};for(let[r,s]of n.entries()){if(s.kind!==`glass`)continue;let n=this.#c.get(s.surface),c=n?.frame;if(!n||!c||c.width<=0||c.height<=0)continue;let l=Cn(c,e),u=[e],d=this.#g(r,t,l,u,e);if(qn(c,u),(n.measured||!c.meter)&&Jn(u,n.signature))continue;n.signature=u,n.measured=c.meter;let f=Math.round(c.width*e),p=Math.round(c.height*e);a>0&&a+p>Math.max(this.#e.height,2048)&&o();let m=a+p;(this.#e.width<f||this.#e.height<m)&&(o(),this.#e.width=Math.max(this.#e.width,f),this.#e.height=Math.max(Math.min(2*this.#e.height,2048),m)),this.#v(n,c,d,l,e,a),i.push({surface:n,row:a,width:f,height:p}),a+=p}o(),this.#o.sweep();for(let e of this.#c.values())e.output&&this.#p-e.outputUsed>Rn&&(Mn(this.#t,e.output),e.output=null)}#g(e,t,n,r,i){let a=(e,{x:n,y:r,width:i,height:a})=>{let o=e*5,s=t[o+2],c=t[o+3];return{x:t[o]+n*s,y:t[o+1]+r*c,width:i*s,height:a*c}},o=[],s=e=>{r.push(G(e.x-n.x),G(e.y-n.y)),r.push(G(e.width),G(e.height))},c=(e,t)=>{Vn(Bn(e.rect,e.clip))||(o.push(e),r.push(t,G(e.opacity),G(e.clipRadius)),s(e.rect),e.clip!==n&&s(e.clip))},l=this.#d[e],u=l.surface;for(let[o,s]of this.#d.slice(0,e).entries()){if(s.kind===`glass`){let e=this.#c.get(s.surface);if(!e?.frame)continue;let{x:r,y:a,width:l,height:u,scaleX:d,scaleY:f}=e.frame,p={x:r,y:a,width:l*d,height:u*f};if(Vn(Bn(p,n)))continue;e.output||this.#_(e,o,t,i),e.outputUsed=this.#p;let{texture:m}=e.output;c({texture:m,source:[0,0,1,1],rect:p,clip:n,clipRadius:0,opacity:1,front:!1,content:!1},e.version);continue}if(s.only&&s.only!==u||s.except===u)continue;let e=s.opacity*t[s.space*5+4],d=n,f=0;for(let e of s.clips){let n=a(e.space,e),r=e.radius*t[e.space*5+2];r>0&&!Un(n,d,r)&&(f=r),d=Bn(d,n)}if(!(Vn(d)||e<=0))for(let n of s.images){if(n.density&&n.density!==l.density)continue;let i=s.frost&&{...s.frost,radius:s.frost.radius*t[s.space*5+2]},o=i?Kn:this.#s.get(n.id);if(!o)continue;i&&r.push(G(i.radius),...i.color);let[p,m]=[n.inset/o.width,n.inset/o.height];c({texture:o.texture,source:[p,m,1-2*p,1-2*m],rect:a(s.space,n),clip:d,clipRadius:f,opacity:e,front:s.front,content:s.content===u,frost:i},o.version)}}return o}#_(e,t,n,r){let i=e.frame,a=Math.max(1,Math.round(i.width*r)),o=Math.max(1,Math.round(i.height*r));e.output=jn(this.#t,a,o);let s=Cn(i,r),c=this.#g(t,n,s,[],r);this.#v(e,i,c,s,r,-1)}#v(e,t,n,r,i,a){let o=this.#t,s=t.recipe,c=xn(s,i),l=Math.max(s[V.blur]*Math.max(s[V.blurAt0],s[V.blurAt2],s[V.blurAt3]),s[V.fillNormal]>0?s[V.fillBlur]:0,s[V.bleedOpacity]>0?s[V.bleedBlur]/2:0),u=Math.max(0,...n.map(({frost:e})=>e?1.2*e.radius:0)),d=Math.max(l,u),f=d>0?Math.max(2,Math.ceil(Math.log2(d*c*1.6))+1):1,p=Math.max(64,2**(f-1)),m=Math.ceil(r.width*c/p)*p,h=Math.ceil(r.height*c/p)*p,g=this.#o.get(m,h,f);o.enable(o.BLEND),o.bindFramebuffer(o.FRAMEBUFFER,g.framebuffers[0]),o.viewport(0,0,m,h),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT);let _=[m,h];for(let e of n)e.front||e.content||(e.frost?g=this.#y(g,e,e.frost,r,c):this.#b(e,r,c,c,_));let v=n.filter(e=>e.content),y=v.length>0?this.#o.get(m,h,1,g):void 0;if(y){o.bindFramebuffer(o.FRAMEBUFFER,y.framebuffers[0]),o.viewport(0,0,m,h),o.clear(o.COLOR_BUFFER_BIT);for(let e of v)this.#b(e,r,c,c,_);o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,y.texture),o.activeTexture(o.TEXTURE0)}o.disable(o.BLEND),this.#x(g);let b=Math.min(Ln,t.shapes.length/8),x=new Float32Array(32),S=new Float32Array(32);for(let e=0;e<b;e++){let n=e*8;x.set(t.shapes.subarray(n,n+4),e*4),S.set(t.shapes.subarray(n+4,n+8),e*4)}let C=1/i,w={uBackdrop:0,uContent:1,uHasContent:+!!y,uCount:b,uShape:x,uRadii:S,uMelt:t.melt,uSoft:t.soft,uRecipe:s,uPixel:C,uDensity:c*t.scaleX,uMap:[t.scaleX*c/m,t.scaleY*c/h,(t.x+t.originX*t.scaleX-r.x)*c/m,(t.y+t.originY*t.scaleY-r.y)*c/h],uFace:Tn(s[V.faceWhite],s[V.faceBlack],s[V.faceSaturation],s[V.faceVeil]),uBleed:Tn(s[V.bleedWhite],s[V.bleedBlack],s[V.bleedSaturation],0),uTint:Dn(s[V.tintRed],s[V.tintGreen],s[V.tintBlue],t.dark),uTintOut:+!t.dark};t.meter&&this.#S(t.id,g,x,b,w.uMap);let T=Math.round(t.width*i),E=Math.round(t.height*i);if(o.bindTexture(o.TEXTURE_2D,g.texture),e.output&&((e.output.width!==T||e.output.height!==E)&&(Mn(o,e.output),e.output=jn(o,T,E),o.bindTexture(o.TEXTURE_2D,g.texture)),o.bindFramebuffer(o.FRAMEBUFFER,e.output.framebuffers[0]),o.viewport(0,0,T,E),this.#a.draw({...w,uTarget:[T,E],uRect:[0,0,T,E],uFragment:[C,C,-t.originX,-t.originY]}),e.version=++this.#f),a<0)return;let D=this.#e.height-a-E,O=[this.#e.width,this.#e.height];o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,...O),e.output?(o.bindTexture(o.TEXTURE_2D,e.output.texture),this.#n.draw({uTarget:O,uRect:[0,D,T,E],uSource:[0,1,1,-1],uClip:[T/2,D+E/2,T,E],uClipRadius:0,uOpacity:1})):this.#a.draw({...w,uTarget:O,uRect:[0,D,T,E],uFragment:[C,-C,-t.originX,(D+E)*C-t.originY]}),o.enable(o.BLEND);let ee=i/t.scaleX,te={x:t.x,y:t.y+(D+E)/ee};for(let e of n)e.front&&this.#b(e,te,ee,-ee,O)}#y(e,t,{radius:n,color:r,side:i},a,o){let s=this.#t,{width:c,height:l,levels:u}=e;s.disable(s.BLEND),this.#x(e);let d=this.#o.get(c,l,u,e);return s.bindTexture(s.TEXTURE_2D,e.texture),s.bindFramebuffer(s.FRAMEBUFFER,d.framebuffers[0]),s.viewport(0,0,c,l),this.#i.draw({uTarget:[c,l],uRect:[0,0,c,l],uBox:Wn(t,a,o,o),...Gn(t,a,o,o),uOpacity:t.opacity,uBlur:n*o,uSide:i,uColor:r}),s.enable(s.BLEND),d}#b(e,t,n,r,i){let a=this.#t;a.bindTexture(a.TEXTURE_2D,e.texture),this.#n.draw({uTarget:i,uRect:Wn(e,t,n,r),uSource:e.source,...Gn(e,t,n,r),uOpacity:e.opacity})}#x({texture:e,width:t,height:n,levels:r}){let i=this.#t;if(r===1)return;let a=this.#o.get(t>>1||1,n>>1||1,1);i.bindTexture(i.TEXTURE_2D,e),i.bindFramebuffer(i.FRAMEBUFFER,a.framebuffers[0]);for(let e=1;e<r;e++){let r=t>>e||1,a=n>>e||1;i.viewport(0,0,r,a),this.#r.draw({uTarget:[r,a],uRect:[0,0,r,a],uTexel:[1/r,1/a],uLevel:e-1}),i.copyTexSubImage2D(i.TEXTURE_2D,e,0,0,0,0,r,a)}}#S(e,t,n,r,[i,a,o,s]){let c=this.#t,l=t.levels-1,[u,d]=[t.width>>l||1,t.height>>l||1],[f,p,m,h]=[1,1,0,0];for(let e=0;e<r*4;e+=4){let[t,r,c,l]=n.subarray(e,e+4);f=Math.min(f,o+(t-c)*i),m=Math.max(m,o+(t+c)*i),p=Math.min(p,s+(r-l)*a),h=Math.max(h,s+(r+l)*a)}let g=Math.min(u-1,Math.max(0,Math.round(f*u))),_=Math.min(d-1,Math.max(0,Math.round(p*d))),v=Math.max(1,Math.min(u,Math.round(m*u))-g),y=Math.max(1,Math.min(d,Math.round(h*d))-_),b=v*y*4,x=c.createBuffer();c.bindBuffer(c.PIXEL_PACK_BUFFER,x),c.bufferData(c.PIXEL_PACK_BUFFER,b,c.STREAM_READ),c.bindFramebuffer(c.FRAMEBUFFER,t.framebuffers[l]),c.readPixels(g,_,v,y,c.RGBA,c.UNSIGNED_BYTE,0),c.bindBuffer(c.PIXEL_PACK_BUFFER,null);let S=c.fenceSync(c.SYNC_GPU_COMMANDS_COMPLETE,0);this.#u.push({id:e,buffer:x,bytes:b,done:S})}get measuring(){return this.#u.length>0}*measured(){let e=this.#t;for(;this.#u[0];){let{id:t,buffer:n,bytes:r,done:i}=this.#u[0];if(e.getSyncParameter(i,e.SYNC_STATUS)!==e.SIGNALED)return;this.#u.shift();let a=new Uint8Array(r);e.bindBuffer(e.PIXEL_PACK_BUFFER,n),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,a),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),e.deleteBuffer(n),e.deleteSync(i);let o=0,s=0;for(let e=0;e<r;e+=4)o+=.2126*a[e]+.7152*a[e+1]+.0722*a[e+2],s+=a[e+3];yield[t,s>0?o/s:1]}}};function Un(e,t,n){return e.x+n<=t.x&&e.y+n<=t.y&&e.x+e.width-n>=t.x+t.width&&e.y+e.height-n>=t.y+t.height}var Wn=({rect:e},t,n,r)=>[(e.x-t.x)*n,(e.y-t.y)*r,e.width*n,e.height*r],Gn=({clip:e,clipRadius:t},n,r,i)=>({uClip:[(e.x+e.width/2-n.x)*r,(e.y+e.height/2-n.y)*i,e.width/2*r,e.height/2*Math.abs(i)],uClipRadius:t*r}),Kn={texture:null,version:0,width:1,height:1},G=e=>Math.round(e*64);function qn(e,t){t.push(e.scaleX,e.scaleY,e.width,e.height),t.push(e.originX,e.originY,e.melt,e.soft,+!!e.dark),t.push(...e.shapes,...e.recipe)}function Jn(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}var Yn=1/30,Xn=class{#e;#t;#n=document.createElement(`span`);#r=0;#i;#a=0;#o=!1;constructor(e,t){this.#e=e,this.#t=t,this.#n.setAttribute(`data-lg-ignore`,``),this.#n.style.cssText=`position:fixed;contain:strict;visibility:hidden;width:1px`,document.documentElement.append(this.#n),new ResizeObserver(this.#c).observe(this.#n)}wake(){this.#r||=requestAnimationFrame(this.#s)}#s=e=>{this.#a=Math.min(Yn,(e-(this.#i??e-1e3/120))/1e3),this.#i=e,this.#r=requestAnimationFrame(this.#s),this.#n.style.height=this.#n.style.height===`1px`?`2px`:`1px`,this.#o=!0,this.#e(e,this.#a)};#c=()=>{this.#o&&(this.#o=!1,cancelAnimationFrame(this.#r),this.#r=0,this.#t(this.#i,this.#a)?this.wake():this.#i=void 0)}},Zn=`[data-lg-layer] {
position: absolute;
inset: 0;
z-index: -1;
contain: layout;
pointer-events: none;
& > canvas {
position: absolute;
max-width: none;
margin: 0;
transform-origin: 0 0;
}
}
[data-lg-layer="above"] {
z-index: 1;
}
:is([data-lg-menu-popup], [data-lg-row]):focus {
outline: none;
}
[data-lg-held],
[data-lg-held] * {
-webkit-user-select: none;
user-select: none;
}
@layer liquid-glass {
:where([data-lg-surface]) {
position: relative;
isolation: isolate;
}
[data-lg-flipped][data-lg-tone="dark"] {
color-scheme: dark;
color: #fff;
}
[data-lg-flipped][data-lg-tone="light"] {
color-scheme: light;
color: #000;
}
:where([data-lg-button], [data-lg-switch], [data-lg-item], [data-lg-toolbar-button]) {
appearance: none;
border: 0;
margin: 0;
padding: 0;
background: none;
color: inherit;
font: inherit;
text-decoration: none;
cursor: default;
}
@media (pointer: fine) {
:where(:root:not([data-lg-sizes="touch"])) {
--lg-button-height: 32px;
--lg-button-padding: 12px;
--lg-toolbar-item-size: 28px;
--lg-toolbar-padding: 2px;
--lg-tab-bar-height: 48px;
--lg-segmented-height: 28px;
--lg-switch-height: 20px;
--lg-slider-height: 24px;
--lg-menu-font: 13px;
--lg-menu-row: 28px;
--lg-menu-padding: 6px;
--lg-menu-width: 176px;
}
}
:where(
[data-lg-button],
[data-lg-switch],
[data-lg-slider],
[data-lg-pad],
[data-lg-segmented],
[data-lg-tabbar],
[data-lg-toolbar],
[data-lg-menu-trigger],
[data-lg-menu-layer]
) {
-webkit-tap-highlight-color: transparent;
-webkit-touch-callout: none;
-webkit-user-select: none;
user-select: none;
touch-action: manipulation;
}
:where(
[data-lg-button],
[data-lg-switch],
[data-lg-slider],
[data-lg-pad],
[data-lg-item],
[data-lg-toolbar-button]
) {
&:disabled,
&[data-disabled] {
opacity: 0.5;
}
&:focus-visible {
outline: var(--lg-focus-ring, 2px solid light-dark(#0088ff, #0091ff));
outline-offset: 2px;
}
}
:where([data-lg-thumb], [data-lg-pill]) {
position: absolute;
left: 0;
top: 0;
border-radius: 999px;
transform-origin: 0 0;
pointer-events: none;
}
:where([data-lg-lens]) {
position: absolute;
inset: 0;
z-index: 1;
pointer-events: none;
}
:where([data-lg-button], [data-lg-toolbar-button]) {
transition: -webkit-text-fill-color 0.4s;
& > :not([data-lg-ignore]) {
transition: opacity 0.4s;
}
&:is([data-lg-pressed], [data-lg-menu-trigger][data-popup-open]) {
-webkit-text-fill-color: color-mix(in srgb, currentcolor 60%, transparent);
transition-duration: 0.1s;
& > :not([data-lg-ignore]) {
-webkit-text-fill-color: currentcolor;
opacity: 0.6;
transition-duration: 0.1s;
}
}
}
:where([data-lg-button]) {
display: inline-flex;
align-items: center;
justify-content: center;
gap: 6px;
height: var(--lg-button-height, 44px);
padding: 0 var(--lg-button-padding, 16px);
box-sizing: border-box;
border-radius: 999px;
white-space: nowrap;
}
:where([data-lg-switch]) {
--height: var(--lg-switch-height, 28px);
position: relative;
flex: none;
display: inline-block;
width: calc(var(--height) * 2.25);
height: var(--height);
border-radius: 999px;
vertical-align: middle;
touch-action: none;
& > [data-lg-track] {
position: absolute;
inset: 0;
overflow: hidden;
border-radius: inherit;
background: light-dark(rgb(60 60 67 / 0.298), rgb(235 235 245 / 0.298));
}
& [data-lg-fill] {
--on: var(--lg-switch-on, light-dark(#34c759, #30d158));
position: absolute;
left: 0;
top: 0;
width: calc(var(--height) * 22.5);
height: 100%;
background: linear-gradient(to right, var(--on) 10%, rgb(from var(--on) r g b / 0) 90%);
&:dir(rtl) {
left: auto;
right: 0;
background-image: linear-gradient(
to left,
var(--on) 10%,
rgb(from var(--on) r g b / 0) 90%
);
}
}
& > [data-lg-thumb] {
background: #fff;
}
}
:where([data-lg-pad]) {
position: relative;
touch-action: none;
& > [data-lg-thumb] {
box-sizing: border-box;
border: 3px solid #fff;
background: var(--lg-pad-fill, transparent);
box-shadow: 0 1px 10px rgb(0 0 0 / 0.3);
}
}
:where([data-lg-slider]) {
position: relative;
--height: var(--lg-slider-height, 34px);
height: var(--height);
min-width: 80px;
border-radius: 999px;
touch-action: pan-y;
& > [data-lg-track] {
position: absolute;
left: 0;
top: 50%;
translate: 0 -50%;
width: 100%;
height: 6px;
overflow: hidden;
border-radius: 999px;
background: var(--lg-slider-track, light-dark(rgb(0 0 0 / 0.1), rgb(255 255 255 / 0.1)));
}
& [data-lg-fill] {
display: block;
height: 100%;
border-radius: 999px;
background: var(--lg-slider-fill, light-dark(#0088ff, #0091ff));
}
& > [data-lg-ticks] {
position: absolute;
inset: calc(50% + var(--height) * 0.235) calc(var(--height) / 2) auto;
display: flex;
justify-content: space-between;
& > span {
width: 3px;
height: 3px;
border-radius: 50%;
background: currentColor;
opacity: 0.3;
}
}
& > [data-lg-thumb] {
background: #fff;
box-shadow: 0 1px 10px rgb(0 0 0 / 0.14);
&::after {
content: "";
position: absolute;
inset: -8px -6px;
pointer-events: auto;
touch-action: none;
}
}
}
:where([data-lg-segmented]) {
position: relative;
display: inline-grid;
grid-auto-flow: column;
grid-auto-columns: 1fr;
height: var(--lg-segmented-height, 32px);
border-radius: 999px;
background: light-dark(rgb(118 118 128 / 0.12), rgb(118 118 128 / 0.24));
font-size: 13px;
touch-action: pan-y;
& > [data-lg-pill] {
background: light-dark(#fff, rgb(235 235 245 / 0.3));
}
&[data-lg-segmented="glass"] {
--height: var(--lg-segmented-height, 48px);
height: var(--height);
background: none;
font-size: clamp(13px, var(--height) * 0.3125, 15px);
& > [data-lg-pill] {
background: none;
}
& > [data-lg-segment] {
font-weight: 400;
}
}
}
:where([data-lg-segment]) {
position: relative;
display: flex;
align-items: center;
justify-content: center;
gap: 6px;
min-width: 32px;
padding: 0 9px;
border-radius: 999px;
white-space: nowrap;
transition: opacity 0.2s ease;
&[data-selected] {
font-weight: 500;
}
&[data-pressed] {
opacity: 0.3;
}
}
:where([data-lg-segmented="glass"], [data-lg-tabbar]) > [data-lg-pill] {
backdrop-filter: blur(2px) saturate(1.062) brightness(0.807) contrast(1.4);
}
:where([data-lg-segmented="glass"], [data-lg-tabbar]):is(
[data-lg-tone="dark"],
[data-lg-tone="dark"] *
)
> [data-lg-pill] {
backdrop-filter: blur(2px) saturate(1.379) brightness(0.763) contrast(1.14);
}
:where([data-lg-tabbar]) {
--tint: var(--lg-tab-tint, light-dark(#0088ff, #0091ff));
--height: var(--lg-tab-bar-height, 62px);
--icon: var(--lg-tab-icon-size, calc(var(--height) * 28 / 62));
position: relative;
width: max-content;
max-width: 100%;
height: var(--height);
border-radius: 999px;
font-size: 10px;
font-weight: 500;
line-height: 12px;
touch-action: none;
& > [data-lg-tabs] {
position: relative;
display: flex;
height: 100%;
padding: 0 8px;
box-sizing: border-box;
}
& > [data-lg-tabs="tinted"] {
position: absolute;
inset: 0;
color: var(--tint);
font-weight: 600;
opacity: 0;
pointer-events: none;
}
&:not([data-lg-lifted]) [data-lg-tab][data-selected] {
color: var(--tint);
font-weight: 600;
}
}
:where([data-lg-tab]) {
position: relative;
flex: 1 1 auto;
width: calc(var(--height) * 1.5 + 1px);
min-width: 0;
height: calc(100% - 8px);
box-sizing: border-box;
margin: 4px -4px;
padding: calc((var(--height) - var(--icon) - 22px) / 2) 4px 0;
display: flex;
flex-direction: column;
align-items: center;
gap: 1px;
border-radius: 999px;
font: inherit;
& > [data-lg-tab-icon] {
flex: none;
display: grid;
width: var(--icon);
height: var(--icon);
& > * {
width: 100%;
height: 100%;
}
}
& > [data-lg-tab-label] {
max-width: 100%;
overflow: hidden;
text-overflow: ellipsis;
white-space: nowrap;
}
}
:where([data-lg-toolbar]) {
display: inline-flex;
align-items: center;
gap: var(--lg-toolbar-gap, 0px);
padding: var(--lg-toolbar-padding, 4px);
box-sizing: border-box;
border-radius: 999px;
}
:where([data-lg-toolbar-button]) {
position: relative;
flex: none;
display: inline-flex;
align-items: center;
justify-content: center;
gap: 6px;
min-width: var(--lg-toolbar-item-size, 36px);
height: var(--lg-toolbar-item-size, 36px);
padding: 0 var(--lg-toolbar-item-padding, 0px);
border-radius: 999px;
white-space: nowrap;
&[aria-pressed="true"] {
background: var(--lg-highlight, light-dark(rgb(0 0 0 / 0.12), rgb(255 255 255 / 0.15)));
}
}
:where([data-lg-toolbar-separator]) {
flex: none;
align-self: center;
width: 1px;
height: 50%;
margin: 0 4px;
background: currentColor;
opacity: 0.15;
}
:where([data-lg-spacer]) {
flex: none;
width: calc(var(--lg-toolbar-space, 8px) + 2 * var(--lg-toolbar-padding, 4px));
}
:where([data-lg-highlight]) {
position: absolute;
left: 0;
top: 0;
border-radius: var(--lg-menu-corner, var(--lg-row-radius, 22px));
background: var(--lg-highlight, light-dark(rgb(0 0 0 / 0.12), rgb(255 255 255 / 0.15)));
opacity: 0;
pointer-events: none;
transition:
transform 0.16s cubic-bezier(0.2, 0.8, 0.3, 1),
opacity 0.3s cubic-bezier(0.2, 0.8, 0.3, 1);
}
:where([data-lg-menu-layer]) {
position: fixed;
inset: 0;
width: auto;
height: auto;
margin: 0;
padding: 0;
border: 0;
overflow: visible;
background: none;
&[data-lg-closing] {
pointer-events: none;
}
}
:where([data-lg-menu-popup]) {
position: absolute;
display: flex;
--row: var(--lg-menu-row, 2.471em);
--around: var(--lg-menu-padding, 0.588em);
--lg-menu-corner: min(var(--lg-row-radius, 999px), var(--row) * 0.524);
border-radius: calc(var(--lg-menu-corner) + var(--around));
width: var(--lg-menu-width, 14.706em);
max-width: calc(100vw - 16px);
max-height: min(30.6em, 100dvh - 16px);
box-sizing: border-box;
outline: none;
color: light-dark(rgb(0 0 0 / 0.96), rgb(255 255 255 / 0.96));
font-size: var(--lg-menu-font, 17px);
line-height: 1.1765;
&[data-lg-closing] {
pointer-events: none;
}
}
:where([data-lg-menu-list]) {
--lead: 1.059em;
--indent: 0em;
position: relative;
flex: 1;
min-width: 0;
padding: var(--around);
overflow: hidden auto;
overscroll-behavior: contain;
scrollbar-width: none;
touch-action: pan-y;
}
:where([data-lg-row]) {
position: relative;
display: flex;
align-items: center;
min-height: var(--row);
padding-block: 0.45em;
padding-inline: var(--lead) 1.059em;
box-sizing: border-box;
border-radius: var(--lg-menu-corner);
outline: none;
color: inherit;
text-decoration: none;
cursor: default;
&[data-current] {
background: var(--lg-highlight, light-dark(rgb(0 0 0 / 0.12), rgb(255 255 255 / 0.15)));
}
&[data-destructive] {
color: light-dark(#ff383c, #ff4245);
}
&[aria-disabled="true"] {
opacity: 0.3;
}
&[data-lg-title] {
font-weight: calc(400 + 200 * var(--lg-unfolded, 1));
}
&[data-lg-open] {
opacity: 0;
}
}
:where([data-lg-title] ~ *) {
opacity: var(--lg-unfolded, 1);
}
:where([data-lg-menu-list]:has([data-lg-row]:not([data-lg-title]) > [data-lg-check])) {
--lead: 1.941em;
}
:where([data-lg-check]) {
position: absolute;
inset-inline-start: 0.647em;
width: 0.765em;
fill: none;
stroke: currentColor;
stroke-width: 2;
stroke-linecap: round;
stroke-linejoin: round;
}
:where([data-lg-row-icon]) {
flex: none;
display: grid;
place-items: center;
width: 1.412em;
height: 1.412em;
margin-block: -0.2em;
margin-inline-end: 0.706em;
& > :is(svg, img) {
width: 1.176em;
height: 1.176em;
}
}
:where([data-lg-menu-list]:has([data-lg-row]:not([data-lg-title]) > [data-lg-row-icon])) {
--indent: 2.118em;
}
:where([data-lg-row]:not(:has(> [data-lg-row-icon])) > [data-lg-row-text]) {
padding-inline-start: var(--indent);
}
:where([data-lg-row-text]) {
flex: 1;
min-width: 0;
overflow-wrap: break-word;
}
:where([data-lg-row-detail]) {
display: block;
margin-top: 0.077em;
font-size: 0.765em;
line-height: 1.385;
opacity: 0.6;
}
:where([data-lg-chevron]) {
flex: none;
width: 0.529em;
margin-inline: 0.235em -0.05em;
fill: none;
stroke: currentColor;
stroke-width: 2.2;
stroke-linecap: round;
stroke-linejoin: round;
&:dir(rtl) {
--down: -90deg;
scale: -1 1;
}
[data-lg-title] > & {
rotate: calc(var(--down, 90deg) * var(--lg-unfolded, 1));
}
}
:where([data-lg-menu-heading]) {
padding-block: 0.92em 0.46em;
padding-inline: 1.385em 2.153em;
font-size: 0.765em;
font-weight: 500;
line-height: 1.385;
opacity: 0.6;
}
:where([data-lg-menu-separator]) {
height: 1px;
margin: var(--around) 0.824em;
background: light-dark(rgb(0 0 0 / 0.08), rgb(255 255 255 / 0.08));
}
}
`;function Qn(){let e=new CSSStyleSheet;e.replaceSync(Zn),document.adoptedStyleSheets=[e,...document.adoptedStyleSheets]}function $n(e){let{x:t,y:n,width:r,height:i}=e.getBoundingClientRect();return{x:t,y:n,width:r,height:i}}function er(e){let{x:t,y:n,width:r,height:i}=e.getBoundingClientRect(),a=(e,t)=>t>0&&Math.abs(e-t)>.5?e/t:1,o=a(r,e.offsetWidth),s=a(i,e.offsetHeight);return{x:t,y:n,width:r/o,height:i/s,scaleX:o,scaleY:s}}function tr(e,t){let n={x:0,y:0},r=e=>Number.isInteger(or(e*devicePixelRatio));if(r(t.x)&&r(t.y))return n;for(let t=e;t;t=t.parentElement){let{transform:e,translate:r}=getComputedStyle(t);if(e!==`none`){let{e:t,f:r}=new DOMMatrixReadOnly(e);n.x+=t,n.y+=r}if(r!==`none`){let[e=`0px`,i=`0px`]=r.split(` `),{offsetWidth:a=0,offsetHeight:o=0}=t;n.x+=N(e,a),n.y+=N(i,o)}}return n}function nr(e,t=getComputedStyle(e)){let[n,r,i,a]=[t.borderTopLeftRadius,t.borderTopRightRadius,t.borderBottomRightRadius,t.borderBottomLeftRadius].map(t=>{let n=Number.parseFloat(t);return t.endsWith(`%`)?n/100*Math.min(e.offsetWidth,e.offsetHeight):n});return[n,r,i,a]}function K(e,t){let{x:n,y:r,width:i,height:a}=e,o=Math.min(i,a)/2,s=typeof t==`object`?t:[0,0,0,0].map(()=>t===`capsule`?o:t);return[n+i/2,r+a/2,i/2,a/2,...s.map(e=>Math.min(e,o))]}var rr=0,ir=class{id=++rr;host;canvas=document.createElement(`canvas`);#e=document.createElement(`span`);options;look;glow;away=new Set;darkness=0;luma;covered;place={x:0,y:0,width:0,height:0,scaleX:1,scaleY:1};#t;#n=`light`;#r=`light`;#i=new Set;#a=0;#o={x:0,y:0};#s;#c;#l=``;#u;#d=!1;constructor(e,t,n=!1){this.host=e,this.options=t,this.#u=n,this.#e.setAttribute(`aria-hidden`,`true`),this.#e.setAttribute(`data-lg-layer`,n?`above`:``);for(let e of[this.#e,this.canvas])e.setAttribute(`data-lg-ignore`,``);this.#e.append(this.canvas),e.setAttribute(`data-lg-surface`,``),this.attach()}attach(){this.host.prepend(this.#e)}get tone(){return this.#t??`light`}onTone(e){return this.#i.add(e),()=>void this.#i.delete(e)}restyle(){let e=getComputedStyle(this.host);e.overflow!==`visible`&&!this.#d&&(this.#d=!0,console.warn("[liquid-glass] `overflow` on glass cuts off its shadow and rim. Put it on a child:",this.host));let{radius:t,tint:n,appearance:r=`auto`}=this.options;this.#a=t??nr(this.host,e),this.#o=tr(this.host,this.place),this.canvas.style.color=n??``,this.#s=n?Qe(getComputedStyle(this.canvas).color):void 0;let i=getComputedStyle(this.host.parentElement??this.host),a=i.colorScheme;this.#n=/^(only )?dark$/.test(a)?`dark`:/^(only )?light$/.test(a)?`light`:a===`normal`?ar(Qe(i.color))>.5?`dark`:`light`:matchMedia(`(prefers-color-scheme: dark)`).matches?`dark`:`light`,this.#r=r===`auto`?this.#n:r}get adapts(){let{appearance:e=`auto`,tint:t}=this.options;return e===`auto`&&!t&&!this.#u&&Math.min(this.place.width,this.place.height)<=88}settle(e){let t=this.#r;if(this.adapts&&this.luma!==void 0){let e=this.#t??t,[n,r]=this.#r===`light`?[.1,.3]:[.7,.9];t=this.luma<n?`dark`:this.luma>r?`light`:e}let n=+(t===`dark`);if(t!==this.#t){this.#t===void 0&&(this.darkness=n),this.#t=t,this.host.setAttribute(`data-lg-tone`,t),this.host.toggleAttribute(`data-lg-flipped`,t!==this.#n);for(let e of this.#i)e()}let r=e/.3;return this.darkness+=Math.max(-r,Math.min(r,n-this.darkness)),this.darkness===n}recipe(e,t,n=this.options.material??`regular`){let r=r=>hn(n,{side:e,dark:r,pixelRatio:t}),i=on(r(!1),r(!0),this.darkness).slice();if(this.#s){let[e,t,n,r]=this.#s;i.set([e,t,n,r],V.tintRed)}if(this.glow){let{amount:e,fill:t,x:n,y:r,radius:a}=this.glow;i.set([e,t,n,r,a],V.glow)}return i}looks(e){let{place:t}=this;if(this.look)return this.look(t,this);if(this.away.has(this.host))return null;let{width:n,height:r}=t;if(n<1||r<1)return null;let i=this.recipe(Math.min(n,r),e),a=yn(i);return{recipe:i,box:{x:-a,y:-a,width:n+2*a,height:r+2*a},shapes:Float32Array.from(K({x:0,y:0,width:n,height:r},this.#a))}}position(e,t){if(this.#c=void 0,!e||e.shapes.length===0)return;let{box:n}=e,{place:r,host:i}=this,a=e=>Math.round(e*t)/t,o=r.scaleX===1&&r.scaleY===1,s=o?a(r.x+n.x)-r.x:n.x,c=o?a(r.y+n.y)-r.y:n.y,l=Math.ceil(n.width*t)/t,u=Math.ceil(n.height*t)/t,d={x:r.x-this.#o.x,y:r.y-this.#o.y},f=a(d.x+n.x)-d.x,p=a(d.y+n.y)-d.y;return this.#c={x:s,y:c,width:l,height:u,pixelRatio:t,left:f-i.clientLeft,top:p-i.clientTop,shiftX:s-f,shiftY:c-p},{x:s,y:c,width:l,height:u}}put(){let e=this.#c,t=e&&Object.values(e).map(or).join();t!==this.#l&&(this.#l=t,this.canvas.hidden=!e,e&&Object.assign(this.canvas.style,{left:`${or(e.left)}px`,top:`${or(e.top)}px`,translate:`${or(e.shiftX)}px ${or(e.shiftY)}px`,width:`${Math.round(e.width*e.pixelRatio)}px`,height:`${Math.round(e.height*e.pixelRatio)}px`,scale:String(1/e.pixelRatio)}))}detach(){this.#e.remove();for(let e of[`data-lg-surface`,`data-lg-tone`,`data-lg-flipped`])this.host.removeAttribute(e)}},ar=([e=0,t=0,n=0])=>.2126*e+.7152*t+.0722*n,or=e=>Math.round(e*1e3)/1e3,sr=250,cr=96,lr=300,ur=/^(transform|translate|scale|opacity|offset|computedOffset|easing|composite)$/,dr=class{#e=new Hn(()=>{this.#r.reset(),this.#n.reset(),this.invalidate()},()=>this.invalidate());#t=document.createElement(`style`);#n=new me(this.#e,()=>this.wake());#r=new Mt(this.#e,this.#n);#i=new Map;#a=new Set;roles=new Map;#o=new Be;#s=new Map;#c=new Set;#l=!0;#u=!0;#d=[];#f=[];#p=``;#m=0;#h=0;#g=!1;#_=[];#v=new ResizeObserver(()=>this.invalidate());#y=new Xn((e,t)=>{for(let n of this.#a)n(t,e)||this.#a.delete(n)},(e,t)=>this.#T(e,t));constructor(){Qn(),this.#t.setAttribute(`data-lg-ignore`,``),document.head.append(this.#t),this.backdrop=`Canvas`,Ee(()=>this.invalidate()),this.#b()}set backdrop(e){this.#t.style.color=e,this.invalidate()}add(e,t={},n=!1){let r=new ir(e,t,n);return this.#i.set(e,r),this.#v.observe(e),this.#e.addSurface(r.id,r.canvas),this.invalidate(),r}remove(e){this.#i.delete(e.host),this.#v.unobserve(e.host),this.#e.removeSurface(e.id),e.detach(),this.#i.size===0&&this.#n.reset(),this.invalidate()}surfaceOf(e){return this.#i.get(e)}animate(e){this.#a.add(e),this.wake()}drive(e){let t=this.#s.get(e)??0;return this.#s.set(e,t+1),this.#o.moving.add(e),t===0&&this.invalidate(),()=>{let t=this.#s.get(e)-1;this.#s.set(e,t),t>0||(this.#s.delete(e),this.#o.moving.delete(e),this.#o.forget(e),this.invalidate())}}drawn(){return this.invalidate(),new Promise(e=>this.#_.push(e))}invalidate(){this.#l=this.#u=!0,this.wake()}wake(){this.#m=performance.now()+lr,this.#i.size>0&&document.visibilityState===`visible`&&this.#y.wake()}#b(){let e=()=>this.invalidate(),t=()=>this.wake(),n={capture:!0,passive:!0};addEventListener(`scroll`,t,n);let r=()=>{this.#o.forgetAll(),this.invalidate()};addEventListener(`resize`,r);let i=()=>{matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener(`change`,()=>(i(),r()),{once:!0})};i(),document.addEventListener(`pointerover`,({buttons:t})=>t===0&&e(),n);for(let t of[`pointerdown`,`pointerup`,`focusin`,`focusout`,`input`,`change`,`toggle`])addEventListener(t,e,n);for(let t of[`transitionrun`,`animationstart`,`transitionend`,`transitioncancel`,`animationend`])addEventListener(t,()=>{this.#g=!0,e()},n);for(let t of[`load`,`loadeddata`,`emptied`])document.addEventListener(t,e,n);document.addEventListener(`visibilitychange`,e),document.fonts.addEventListener(`loadingdone`,()=>{vt(),this.#o.forgetAll(),this.invalidate()}),matchMedia(`(prefers-color-scheme: dark)`).addEventListener(`change`,e),new MutationObserver(e=>this.#x(e)).observe(document,{subtree:!0,childList:!0,attributes:!0,characterData:!0})}#x(e){let t=!1;for(let{target:n,type:r,attributeName:i,addedNodes:a,removedNodes:o}of e){if(r===`attributes`){let e=n;if(e.hasAttribute(`data-lg-ignore`)||i?.startsWith(`data-lg-`)||i===`style`&&this.#s.has(e))continue}else if(r===`childList`){let e=this.#i.get(n);e&&!e.canvas.isConnected&&e.attach();let t=e=>e instanceof Element&&e.hasAttribute(`data-lg-ignore`);if([...a,...o].every(t))continue}this.#o.forget(n),Fe(n),t=!0}t&&(this.#g=!0,this.invalidate())}#S(){this.#g=!1;let e=this.#c.size,t=new Set;for(let e of document.getAnimations()){let{effect:n}=e;if(e.playState!==`running`||!(n instanceof KeyframeEffect))continue;let{target:r}=n;if(!r||n.pseudoElement||r.closest(`[data-lg-ignore]`))continue;this.#g=!0;let i=n.getKeyframes().every(e=>Object.keys(e).every(e=>ur.test(e))&&!/rotate|skew|matrix|3d/.test(String(e.transform)));r.matches(`svg *`)||t.add(r),!i&&this.#w(r)&&(this.#l=!0)}for(let e of this.#c)t.has(e)||(this.#c.delete(e),this.#s.has(e)||this.#o.moving.delete(e),this.#o.forget(e),this.#l=!0);for(let e of t)this.#c.has(e)||(this.#c.add(e),this.#o.moving.add(e),this.#o.forget(e),this.#l=!0);e!==this.#c.size&&(this.#l=!0)}#C(e,t){let n=(n,r)=>t.x>=n&&t.y>=r&&t.x+t.width<=n+e.width&&t.y+t.height<=r+e.height;return n(e.x,e.y)||n(e.x+e.scrollX-scrollX,e.y+e.scrollY-scrollY)}#w(e){let t=e.getBoundingClientRect();return[...this.#i.values()].some(e=>{let{x:n,y:r,width:i,height:a,scaleX:o,scaleY:s}=e.place;return ge(t,{x:n-100,y:r-100,width:i*o+200,height:a*s+200})})}#T(e,t){if(this.#i.size===0||document.visibilityState!==`visible`)return!1;if(!this.#e.ready)return this.#a.size>0||!this.#e.lost;this.#g&&this.#S();let n=devicePixelRatio,r=e-this.#h>sr;r&&(this.#h=e);let i=!0,a=[],o=new Map,s=new Map,c={x:-64,y:-64,width:innerWidth+128,height:innerHeight+128},l=[...this.#i.values()];for(let[e,t]of this.#e.measured())for(let n of l)n.id===e&&(n.luma=t);for(let e of l)e.place=er(e.host),this.#u&&e.restyle();this.#u=!1;for(let e of this.#o.used)e.measure();for(let e of l){e.settle(t)||(i=!1);let l=e.looks(n),u=e.position(l,n);if(!l||!u)continue;let{place:d}=e,f={id:e.id,x:d.x+u.x*d.scaleX,y:d.y+u.y*d.scaleY,scaleX:d.scaleX,scaleY:d.scaleY,width:u.width,height:u.height,originX:-u.x,originY:-u.y,recipe:l.recipe,dark:e.darkness>.5,shapes:l.shapes,melt:l.melt??0,soft:l.soft??0,meter:r&&e.adapts},p=Cn(f,n);if(!ge(p,c))continue;a.push(f);let m=e.covered!==void 0&&!this.#C(e.covered,p);m&&(this.#l=!0);let h=m?cr:0,g={id:e.id,region:{x:p.x-h,y:p.y-h,width:p.width+2*h,height:p.height+2*h},density:Sn(l.recipe,n)};o.set(e.host,g),s.set(e.id,g)}let u=a.map(e=>e.id).join(),d=[...this.#o.used].some(e=>e.strayed);if(this.#l||d||u!==this.#p){this.#l=!1,this.#p=u;for(let e of l){let t=s.get(e.id)?.region;e.covered=t&&{...t,scrollX,scrollY}}this.#E(o,s,n)}let f=new Float32Array(this.#f.length*5);for(let[e,{x:t,y:n,scaleX:r,scaleY:i,opacity:a}]of this.#f.entries())f.set([t,n,r,i,a],e*5);for(let e of l)e.put();this.#n.send(),this.#e.draw(n,f,this.#d,a);for(let e of this.#_.splice(0))e();return this.#a.size>0||this.#g||this.#n.restless||this.#e.measuring||!i||e<this.#m}#E(e,t,n){this.#o.begin();let r=new Wt({root:document.documentElement,spaces:this.#o,glass:e,roles:this.roles,backdrop:getComputedStyle(this.#t).color}),i=r.run();this.#n.watch(r.live),this.#f=[];let a=new Map;this.#d=this.#r.layers(i,t,e=>{let t=a.get(e);return t===void 0&&(t=this.#f.push(e)-1,a.set(e,t)),t},n)}},fr;function q(){return fr??=new dr}var pr=t((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),mr=t(((e,t)=>{t.exports=pr()})),J=mr(),hr=n(),gr=new WeakMap;function _r(e,t){let n=t.closest(`[data-lg-surface]`),r=n?e.surfaceOf(n):void 0;if(r&&n!==t){let e=gr.get(r)?.().find(({elements:e,bar:n})=>e.some(e=>e===t||n&&e.contains(t)));if(e)return{faces:e.elements,pad:e.pad??0,surface:r}}return{faces:[t],pad:0,surface:n===t?r:void 0}}function vr(e){let t=e.map(e=>e.getBoundingClientRect()),n=Math.min(...t.map(e=>e.left)),r=Math.min(...t.map(e=>e.top));return{x:n,y:r,width:Math.max(...t.map(e=>e.right))-n,height:Math.max(...t.map(e=>e.bottom))-r}}function yr({faces:e,pad:t}){let{x:n,y:r,width:i,height:a}=vr(e);return{x:n-t,y:r-t,width:i+2*t,height:a+2*t}}function br(e,t,n){gr.set(e,t),e.look=r=>xr(e,r,t(),n)}function xr(e,t,n,r){let i=[],a=1/0;for(let{elements:r,radius:o,pad:s=0}of n){if(r.some(t=>e.away.has(t)))continue;let n=vr(r),c=n.width/t.scaleX+2*s,l=n.height/t.scaleY+2*s;if(!(c>0&&l>0))continue;a=Math.min(a,c,l);let u={x:(n.x-t.x)/t.scaleX-s,y:(n.y-t.y)/t.scaleY-s,width:c,height:l};i.push(...K(u,o??nr(r[0])))}if(i.length===0)return null;let o=e.recipe(a,devicePixelRatio),s=yn(e.recipe(Math.min(t.width,t.height),devicePixelRatio))+16;return{recipe:o,melt:r,shapes:Float32Array.from(i),box:{x:-s,y:-s,width:t.width+2*s,height:t.height+2*s}}}var Sr=(0,r.createContext)({}),Cr=(0,r.createContext)(null);function wr(e,t,n,i=()=>!0){let a=(0,r.useRef)(null),o=(0,r.useContext)(Sr),{radius:s,tint:c}=t,l=t.material??o.material,u=t.appearance??o.appearance,d=(0,r.useRef)(t);return d.current={radius:s,tint:c,material:l,appearance:u},(0,r.useLayoutEffect)(()=>{if(!i())return;let t=q(),r=t.add(e.current,d.current);a.current=r;let o=n?.(r);return()=>{o?.(),t.remove(r),a.current=null}},[]),(0,r.useLayoutEffect)(()=>{a.current&&a.current.options!==d.current&&(a.current.options=d.current,q().invalidate())},[String(s),c,l,u]),a}function Tr({surface:e,children:t}){return(0,J.jsx)(Cr,{value:e,children:(0,J.jsx)(Er,{value:null,children:t})})}var Er=(0,r.createContext)(null);function Dr(e,{interactive:t,...n},i){let a=(0,r.useContext)(Er),o=()=>a!==null&&e.current.closest(`[data-lg-group]`)!==null,s=jr(n.radius),c=e=>()=>(i?.(e)??[{elements:[e]}]).map(e=>({...e,radius:s.current})),l=wr(e,n,e=>i?br(e,c(e.host),0):void 0,()=>!o());(0,r.useLayoutEffect)(()=>{if(!a||!o())return;let t=c(e.current);return a.pieces.add(t),q().invalidate(),()=>{a.pieces.delete(t),q().invalidate()}},[a]);let[u]=(0,r.useState)(()=>{let t={get current(){return l.current??a?.surface.current??null}},n;return{surface:t,light:r=>{let i=t.current;if(i){if(!r||i===l.current)n=void 0,i.glow=r;else{if(!n){let[t,r]=[e.current,i.host].map(e=>e.getBoundingClientRect());n={x:t.x-r.x,y:t.y-r.y}}i.glow={...r,fill:0,x:r.x+n.x,y:r.y+n.y}}}}}});return(0,r.useLayoutEffect)(()=>t?ce(q(),e.current,u.light):void 0,[t]),u}function Or(e,t){let n={...e,...t};for(let[r,i]of Object.entries(t)){let t=e[r];t!==void 0&&(i===void 0?n[r]=t:r===`className`?n[r]=`${t} ${i}`:r===`style`?n[r]={...t,...i}:r===`ref`?n[r]=kr(t,i):/^on[A-Z]/.test(r)&&typeof i==`function`&&typeof t==`function`&&(n[r]=(...e)=>{i(...e),t(...e)}))}return n}function kr(...e){return t=>{let n=e.map(e=>typeof e==`function`?e(t)??(()=>void e(null)):(e&&(e.current=t),()=>{e&&(e.current=null)}));return()=>{for(let e of n)e()}}}function Ar(e,t,n){if(!t)return(0,r.createElement)(e,n);let i=t.props,{children:a}=n,o=Or(n,i);return(0,r.cloneElement)(t,a===void 0?o:{...o,children:a})}function jr(e){let t=(0,r.useRef)(e);return(0,r.useLayoutEffect)(()=>{t.current=e}),t}var Mr=`minmax(0, 1fr) / minmax(0, 1fr)`,Nr=[`top`,`right`,`bottom`,`left`],Pr=[[1/16,100],[1/8,82],[.25,66],[.5,50],[1,36]],Fr=Array.from({length:9},(e,t)=>{let n=t/8;return[n,n*n*(3-2*n)]}),Ir=(e,t)=>`rgb(0 0 0 / ${e.toFixed(3)}) ${t}`,Lr=(e,t)=>{let n=Fr.map(([e,n])=>Ir(1-n,`${(e*t).toFixed(1)}%`));return`linear-gradient(to ${{top:`bottom`,bottom:`top`,left:`right`,right:`left`}[e]}, ${n.join()})`},Rr=e=>typeof e==`number`?`${e}px`:e;function zr(e,t,n){let r=(e,r,i)=>{let a=(e,r)=>Fr.map(([i,a])=>{let o=(t+i*(n-t)).toFixed(3);return Ir(a,`calc(${r}${Rr(e)} * ${o})`)});return!r&&!i?[]:[`linear-gradient(to ${e}, ${[...r?a(r,``):[],...i?a(i,`100% - `).reverse():[]].join()})`]},i=[...r(`bottom`,e.top,e.bottom),...r(`right`,e.left,e.right)].join();return i?{maskImage:i,WebkitMaskImage:i,maskComposite:`intersect`,WebkitMaskComposite:`source-in`}:{}}function Br({top:e,right:t,bottom:n,left:r,max:i=64,page:a=!1,children:o,style:s,...c}){let l={top:e,right:t,bottom:n,left:r},u=Nr.map(e=>{let t=l[e];return t?(0,J.jsx)(`div`,{"aria-hidden":`true`,"data-lg-blur":`${e} ${i}`,...a&&c,style:{...function(e,t,n){let r=e===`top`||e===`bottom`;return{position:n?`fixed`:`absolute`,pointerEvents:`none`,[e]:0,...r?{left:0,right:0,height:t}:{top:0,bottom:0,width:t}}}(e,t,a),...a&&s},children:Pr.map(([t,n])=>{let r=`blur(${i*t}px)`,a=Lr(e,n);return(0,J.jsx)(`div`,{style:{position:`absolute`,inset:0,backdropFilter:r,WebkitBackdropFilter:r,maskImage:a,WebkitMaskImage:a}},t)})},e):null});return a?u:(0,J.jsxs)(`div`,{...c,style:{position:`relative`,...s,...zr(l,0,.5)},children:[(0,J.jsx)(`div`,{style:{display:`grid`,gridTemplate:Mr,height:`100%`,...zr(l,.1,.85)},children:o}),u]})}var Vr={up:{size:[.27,.625],impulse:.032},down:{size:[.5,.7],impulse:.016}},Hr={size:[.25,1],impulse:0},Ur={knob:Vr,thumb:Vr,lens:{up:Hr,down:Hr}},Wr=[.4,1],Gr=.22,Kr=class{surface;size=new m(0,[.25,1]);glass=new m(0,[.25,1]);#e=new ee;#t;#n;#r;#i=document.createElement(`span`);#a={x:0,y:0};#o=[0,0];#s=[0,0];#c=!1;#l=0;#u=``;constructor(e,t){this.#n=e,this.#t=t,this.#i.setAttribute(`data-lg-lens`,``),t.control.append(this.#i),this.surface=e.add(this.#i,{},!0),this.surface.look=e=>this.#p(e.width,e.height),this.#r=e.drive(t.pill),t.material!==`lens`&&e.roles.set(t.pill,{content:this.surface.id})}get lifted(){return this.#c||this.glass.value>0}lift(){this.#c=!0,this.#l=0;let{size:e,impulse:t}=Ur[this.#t.material].up;this.size.to(1,e,t),this.glass.to(1,e,t)}lower(){this.#c=!1}place(e,t,n){this.#a=e,this.#o=t,this.#s=n}step(e){if(this.#l+=e,!this.#c&&this.size.target===1&&this.#l>=Gr){let{size:e,impulse:t}=Ur[this.#t.material].down;this.size.to(0,e,t),this.glass.to(0,Wr)}let t=this.glass.value>0||this.glass.target>0,n=[this.size.step(e),this.glass.step(e,.002)].includes(!0);if(t){this.#e.step(e)&&(n=!0);let[t,r]=this.size.target===1?this.#s:this.#o,i={x:this.#a.x+this.#e.x.value,y:this.#a.y+this.#e.y.value};this.#e.follow(i,t,r,this.#c,e)}return this.#t.control.toggleAttribute(`data-lg-lifted`,this.glass.value>.5),this.#f(),n||this.size.target===1}#d(){let e=this.size.value,{scaleX:t,scaleY:n,x:r,y:i}=this.#e,a=g(this.#o[0],this.#s[0],e)*t.value,o=g(this.#o[1],this.#s[1],e)*n.value;return{x:this.#a.x+r.value*t.value-a/2,y:this.#a.y+i.value*n.value-o/2,width:a,height:o}}#f(){let{pill:e}=this.#t,[t,n]=this.#o,r=`${t}px ${n}px`;r!==this.#u&&(this.#u=r,e.style.width=`${t}px`,e.style.height=`${n}px`,this.#n.invalidate());let i=this.#d(),[a,o]=[i.width/(t||1),i.height/(n||1)];e.style.transform=a===1&&o===1?`translate(${i.x}px, ${i.y}px)`:`translate(${i.x}px, ${i.y}px) scale(${a}, ${o})`,e.style.opacity=String(1-h(this.glass.value))}#p(e,t){let n=h(this.glass.value);if(n===0)return null;let{margin:r=32,material:i}=this.#t,a=this.#d(),o=hn(i,{side:Math.min(a.width,a.height),dark:this.surface.darkness>.5,pixelRatio:devicePixelRatio});return{recipe:on(vn[i],o,n),box:{x:-r,y:-r,width:e+2*r,height:t+2*r},shapes:Float32Array.from(K(a,`capsule`))}}remove(){this.#r(),this.#n.roles.delete(this.#t.pill),this.#n.remove(this.surface),this.#i.remove()}},[qr,Jr]=[63,28],Yr=4,Xr=16/62,Zr=.16,Qr=class{#e;#t;#n;#r=new O;#i;#a=new m(0,[.4,.85]);#o;#s;#c=[];#l=[];#u=[];#d={width:0,height:0};#f=-1;#p=!1;#m=!1;#h=!1;#g=``;constructor(e,t,n,r){this.#e=e,this.#o=t,this.#i=new se(n.control),this.#t=n,this.#n=new Kr(e,{material:`lens`,control:n.control,pill:n.pill}),e.roles.set(n.row,{except:this.#n.surface.id}),e.roles.set(n.tinted,{only:this.#n.surface.id,content:this.#n.surface.id}),this.#c.push(e.drive(n.control));let i=0,a=0,o=0;this.#s=ie(n.control,{down:(e,t)=>{o=this.#_(e.x),i=e.x-this.#v(o),a=e.x,this.#p=!0,this.#m=this.#h=!1,this.#n.lift(),this.#a.to(this.#v(o),[.4,.85]),this.#r.press(e,this.#d.width,this.#d.height,te(t)),this.#b()},move:e=>{if(this.#r.move(e),Math.abs(e.x-a)>=Yr&&(this.#m=!0),this.#m){let t=(this.#u[o]?.width??0)/2;this.#a.to(h(e.x-i,t,this.#d.width-t),[.2,.85]),o=this.#_(e.x)}this.#b()},up:(e,t)=>{this.#p=!1,this.#r.release();let n=t?this.#f:o,i=n===this.#f;Math.abs(this.#a.value-this.#a.target)<8?this.#n.lower():this.#h=!0,this.#f=n,this.#a.to(this.#v(n),[.4,.85]),t||i&&this.#m||r(n),this.#b()}})}#_(e){let t=({left:t,width:n})=>e>=t&&e<t+n,n=this.#u[this.#f];if(n&&t(n))return this.#f;let r=0;for(let t of this.#u.keys())Math.abs(this.#v(t)-e)<Math.abs(this.#v(r)-e)&&(r=t);return r}#v(e){let t=this.#u[e];return t?t.left+t.width/2:0}select(e){if(this.#p||e===this.#f)return;let t=this.#f<0;this.#f=e,this.#a.to(this.#v(e),[.4,.85]),t&&this.#a.jump(this.#a.target),this.#b()}layout(e,t){let{control:n}=this.#t;if(this.#d={width:n.offsetWidth,height:n.offsetHeight},this.#u=e.map(e=>({left:e.offsetLeft,width:e.offsetWidth})),t.some((e,t)=>e!==this.#l[t])){for(let e of this.#c.splice(1))e();for(let e of t)this.#c.push(this.#e.drive(e));this.#l=[...t]}this.#p||this.#f<0||(this.#a.jump(this.#v(this.#f)),this.#b())}#y=e=>{let t=[this.#a.step(e,.01),this.#r.step(e)].includes(!0);this.#h&&Math.abs(this.#a.value-this.#a.target)<8&&(this.#h=!1,this.#n.lower());let{width:n,height:r}=this.#d,i=[this.#u[Math.max(0,this.#f)]?.width??n,r-8],a=[i[0]+Xr*r,i[1]+Xr*r];this.#n.place({x:this.#a.value,y:r/2},i,a);let o=this.#n.step(e),s=`scale(${1+Zr*h(this.#n.size.value)})`;if(s!==this.#g){this.#g=s;for(let e of this.#l)e.style.transform=s}return this.#i.apply(this.#r),this.#o(this.#r.light),o||t||this.#p};#b(){this.#e.animate(this.#y)}remove(){this.#s();for(let e of this.#c)e();this.#e.roles.delete(this.#t.row),this.#e.roles.delete(this.#t.tinted),this.#n.remove()}},$r=class{#e;#t=null;#n=``;#r=new ResizeObserver(()=>this.#i(!1));constructor(e){this.#e=e}to(e){if(e===this.#t)return;let t=this.#t!==null;if(this.#t=e,this.#r.disconnect(),this.#e.style.opacity=e?`1`:`0`,!e)return;this.#i(t);let n=this.#e.parentElement;for(let t of[e,n,...n.children])t!==this.#e&&this.#r.observe(t,{box:`border-box`})}#i(e){let t=this.#t;if(!t)return;let[n,r]=[0,0];for(let e=t;e&&e!==this.#e.offsetParent;e=e.offsetParent)n+=e.offsetLeft,r+=e.offsetTop;let i=[n,r,t.offsetWidth,t.offsetHeight].join();if(i===this.#n&&!e)return;this.#n=i;let{style:a}=this.#e;a.transitionProperty=e?``:`opacity`,a.width=`${t.offsetWidth}px`,a.height=`${t.offsetHeight}px`,a.transform=`translate(${n}px, ${r}px)`}};function ei({render:e,material:t,appearance:n,tint:i,radius:a,interactive:o,ref:s,...c}){let l=(0,r.useRef)(null),{surface:u}=Dr(l,{material:t,appearance:n,tint:i,radius:a,interactive:o});return(0,J.jsx)(Tr,{surface:u,children:Ar(`div`,e,{...c,ref:kr(l,s)})})}function ti({render:e,radius:t=`capsule`,...n}){return(0,J.jsx)(ei,{type:e?void 0:`button`,"data-lg-button":``,...n,radius:t,interactive:!0,render:e??(0,J.jsx)(`button`,{})})}function ni(e,t,n){let[i,a]=(0,r.useState)(t),o=e===void 0?i:e;return[o,t=>{e===void 0&&a(t),t!==o&&n?.(t)}]}function ri(e,t){let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()}var ii=(0,r.createContext)({value:null,choose:()=>{}}),Y=e=>[...e.querySelectorAll(`[data-lg-item]`)];function ai(e,t){let n=Y(t).filter(e=>!e.matches(`:disabled`)),r=n.indexOf(document.activeElement),i=ne(t)?-1:1,a={ArrowRight:r+i,ArrowDown:r+1,ArrowLeft:r-i,ArrowUp:r-1,Home:0,End:n.length-1}[e.key];if(a===void 0||e.defaultPrevented)return;e.preventDefault();let o=n[(a+n.length)%n.length];o?.focus(),o?.click()}function oi(e,t,n,r){let[i,a]=ni(e,t??null,n);return{value:i,choose:e=>e===i?r?.(e):a(e)}}(0,r.createContext)(`radio`);var si=(0,r.createContext)(!1);function ci({value:e,defaultValue:t,onValueChange:n,onReselect:i,material:a,appearance:o,tint:s,radius:c=`capsule`,children:l,ref:u,...d}){let{value:f,choose:p}=oi(e,t,n,i),m=(0,r.useRef)(null),h=(0,r.useRef)(null),g=(0,r.useRef)(null),_=(0,r.useRef)(null),v=(0,r.useRef)(null),y=jr(p),{light:b}=Dr(m,{material:a,appearance:o,tint:s,radius:c});(0,r.useLayoutEffect)(()=>{let e={control:m.current,pill:h.current,row:g.current,tinted:_.current},t=new Qr(q(),b,e,t=>{let n=Y(e.row)[t]?.dataset.lgItem;n!==void 0&&y.current(n)});v.current=t;let n=ri(e.control,()=>t.layout(Y(e.row),Y(e.tinted)));return()=>{n(),t.remove()}},[]);let x=r.Children.count(l);return(0,r.useLayoutEffect)(()=>{v.current?.layout(Y(g.current),Y(_.current))},[x]),(0,r.useLayoutEffect)(()=>{v.current?.select(Y(g.current).findIndex(e=>e.dataset.lgItem===f))},[f,x]),(0,J.jsxs)(`div`,{role:`tablist`,"data-lg-tabbar":``,...d,ref:kr(m,u),onKeyDown:e=>{d.onKeyDown?.(e),ai(e,g.current)},children:[(0,J.jsx)(`span`,{"data-lg-pill":``,ref:h,hidden:f===null}),(0,J.jsxs)(ii,{value:{value:f,choose:p},children:[(0,J.jsx)(`div`,{"data-lg-tabs":``,ref:g,children:l}),(0,J.jsx)(si,{value:!0,children:(0,J.jsx)(`div`,{"data-lg-tabs":`tinted`,ref:_,"aria-hidden":`true`,inert:!0,children:l})})]})]})}function li({value:e,icon:t,label:n,children:i,ref:a,id:o,...s}){let c=(0,r.useContext)(ii),l=(0,r.useContext)(si),u=c.value===e;return(0,J.jsxs)(`button`,{type:`button`,"data-lg-item":e,"data-lg-tab":``,"data-selected":u?``:void 0,...s,...!l&&{ref:a,id:o,role:`tab`,"aria-selected":u,tabIndex:u||c.value===null?0:-1},onClick:t=>{s.onClick?.(t),t.detail===0&&c.choose(e)},children:[t&&(0,J.jsx)(`span`,{"data-lg-tab-icon":``,children:t}),(0,J.jsx)(`span`,{"data-lg-tab-label":``,children:n??i})]})}function ui({box:e,radius:t},n){let r=Math.min(e.width,e.height)/2,i=Math.min(1,t/(r||1))*n,a=r-Math.sqrt(Math.max(0,r*r-1.57*i*i));return{box:{x:e.x+a,y:e.y+a,width:e.width-2*a,height:e.height-2*a},radius:Math.max(0,t-a)}}function di(e,{box:t,radius:n},r,i){let{offsetWidth:a,offsetHeight:o,style:s}=e,c=(t.x-r.x)/i,l=(t.y-r.y)/i;s.clipPath=`inset(${l}px ${a-c-t.width/i}px ${o-l-t.height/i}px ${c}px round ${n/i}px)`}var{max:X,min:Z}=Math,Q=[.35,.75],fi=[.49,.8],pi=()=>null,$=({x:e,y:t,width:n,height:r})=>({x:e+n/2,y:t+r/2}),mi=class{x=new m(0,Q);y=new m(0,Q);width=new m(0,Q);height=new m(0,Q);scale=new m(0,Q);radius=new m(0,Q);kick=new m(0,Q);to(e,t){for(let n of[`x`,`y`,`width`,`height`,`scale`,`radius`])this[n].to(e[n],t)}jump(e){for(let t of[`x`,`y`,`width`,`height`,`scale`,`radius`])this[t].jump(e[t])}step(e){let{x:t,y:n,width:r,height:i,radius:a,kick:o,scale:s}=this,c=[t,n,r,i,a,o].map(t=>t.step(e,.1));return[s.step(e,.001),...c].includes(!0)}get box(){let e=X(0,this.scale.value),t=X(0,this.width.value)*e,n=X(0,this.height.value)*e;return{x:this.x.value-t/2,y:this.y.value+e*this.kick.value-n/2,width:t,height:n}}get corner(){let e=Z(this.width.value,this.height.value)/2;return h(this.radius.value,0,e)*this.scale.value}},hi=class{#e;#t;#n=new mi;#r=new mi;#i=new m(0,Q);#a=new m(1,Q);#o=new m(0,[.07,1]);#s=new m(0,[.21,1]);#c=new m(1,[.21,1]);#l=new m(0,[.35,.85]);#u;#d;#f;#p;#m;#h=0;#g=[];#_=!1;#v;constructor(e,t,n){this.#e=e,this.#t=t,this.#d=n,this.#y();let{faces:r}=t.source;this.#u=r.map(t=>e.drive(t));for(let n of r)e.roles.set(n,{only:t.surface.id,front:!0});this.#n.jump(this.#b()),this.#r.jump(this.#x())}#y(){let{source:e}=this.#t,{faces:t}=e,n=t.map(({style:e})=>e.transform);for(let{style:e}of t)e.transform=``;this.#p=t.map($n),this.#m=vr(t),this.#f=yr(e);for(let[e,{style:r}]of t.entries())r.transform=n[e]}#b(){let{width:e,height:t}=this.#d,n=Z(this.#f.width,this.#f.height)*.5/X(e,t);return{...$(this.#f),width:e,height:e,scale:n,radius:e/2}}#x(){let{width:e,height:t}=this.#f;return{...$(this.#f),width:e,height:t,scale:1,radius:Z(e,t)/2}}open(){this.#S(!0,Q);let{height:e}=this.#d,t=Q,n={...$(this.#d),width:this.#d.width,height:e,scale:1};this.#n.to({...n,radius:this.#d.width},t);let r=Z(this.#f.width,this.#f.height),i=$(this.#f),a=$(this.#d);this.#r.to({x:g(i.x,a.x,.25),y:g(i.y,a.y,.25),width:r,height:r,scale:.25,radius:r/2},t),this.#r.width.to(r,[.21,1]),this.#r.height.to(r,[.21,1]),this.#T(this.#n,1,t),this.#g.push({at:.07,run:()=>this.#n.radius.to(this.#t.radius,t)},{at:.084,run:()=>this.#C()},{at:.21,run:()=>this.#o.to(0,[.42,1])})}close(e,t){let{source:n,list:r}=this.#t;this.#v=e,this.#d=t,n.faces[0].isConnected&&this.#y(),this.#i.value=Z(this.#i.value,Number(r.style.opacity||1)),this.#S(!1,fi),this.#n.to(this.#b(),fi),this.#r.to(this.#x(),fi),this.#T(this.#n,1,fi),this.#r.kick.to(-this.#w()/2,fi),this.#g.push({at:.07,run:()=>this.#C()},{at:.07,run:()=>this.#o.to(0,[.42,1])},{at:.105,run:()=>this.#r.kick.to(0,fi)})}#S(e,t){this.#_=e,this.#t.surface.look=this.#k,this.#h=0,this.#g=[],this.#i.to(+!!e,v()?[.2,1]:t),this.#a.to(+!e,t),this.#l.to(+!e),this.#o.to(20*h(this.#d.height/64),[.07,1]),this.#s.to(4,[.21,1]),this.#c.to(g(1.65,1.2,h((this.#d.height-215)/305)),[.21,1]),this.#e.animate(this.#E)}#C(){this.#s.to(0,[.315,.8]),this.#c.to(1,[.315,.8])}#w(){return($(this.#d).y>=$(this.#f).y?80:-80)*h((this.#d.height-60)/140,.5,1)}#T(e,t,n){e.kick.to(this.#w()*t,[.14,1]),this.#g.push({at:.07,run:()=>e.kick.to(0,n)})}#E=e=>{let{surface:t}=this.#t,n=[this.#n.step(e),this.#r.step(e),this.#i.step(e),this.#a.step(e),this.#o.step(e,.05),this.#s.step(e,.02),this.#c.step(e),this.#l.step(e)].includes(!0);for(this.#h+=e;this.#g[0]&&this.#g[0].at<=this.#h;)this.#g.shift().run();if(this.#g.length>0&&(n=!0),n){let{surface:e,faces:t}=this.#t.source;for(let n of t)e?.away.add(n);return this.#D(),!0}return this.#_?(this.#t.list.style.cssText=``,!1):(t.look=pi,this.#A(),!1)};resize(e){this.#d=e,this.#g.length>0||(this.#n.jump({...$(e),width:e.width,height:e.height,scale:1,radius:this.#t.radius}),this.#e.invalidate())}#D(){let{list:e,source:t}=this.#t,n=String(h(this.#a.value));if(v()){e.style.opacity=String(h(this.#i.value));for(let{style:e}of t.faces)e.opacity=n;return}let r=this.#n.box,i=X(.001,this.#n.scale.value),a=this.#c.value,o=$(r),s=i*a,c=o.x-this.#d.width*s/2-this.#d.x,l=o.y-r.height*a/2-this.#d.y;e.style.transformOrigin=`0 0`,e.style.transform=`translate(${c}px, ${l}px) scale(${s})`,di(e,ui({box:{...r,x:r.x-this.#d.x,y:r.y-this.#d.y},radius:this.#n.corner},this.#o.value),{x:c,y:l},s),e.style.opacity=String(h(this.#i.value));let u=this.#s.value+4*X(0,1-this.#i.value);e.style.filter=u>.05?`blur(${u/s}px)`:``;let d=ui({box:this.#r.box,radius:this.#r.corner},this.#o.value),f=$(this.#r.box),p=$(this.#f),m=this.#O,g=4*X(0,1-this.#a.value)/m;for(let[e,r]of t.faces.entries()){let t=this.#p[e],i={x:f.x+(t.x-p.x)*m,y:f.y+(t.y-p.y)*m},a=i.x-t.x+t.width*(m-1)/2,o=i.y-t.y+t.height*(m-1)/2;r.style.transform=`translate(${a}px, ${o}px) scale(${m})`,r.style.opacity=n,r.style.filter=g>.05?`blur(${g}px)`:``,di(r,d,i,m*t.width/r.offsetWidth)}}get#O(){return X(.001,this.#r.scale.value)}#k=(e,t)=>{let{x:n,y:r,width:i,height:a}=this.#d,o=Z(i,a),s=t.recipe(o,devicePixelRatio),c=yn(s)+24,l=e=>({...e,x:e.x-n,y:e.y-r}),u=l(this.#f),d=Z(0,u.x)-c,f=Z(0,u.y)-c,p={x:d,y:f,width:X(e.width,u.x+u.width)+c-d,height:X(e.height,u.y+u.height)+c-f};if(v()){let e=s.slice();e[V.opacity]=h(this.#i.value);let t=K({x:0,y:0,width:i,height:a},this.#t.radius);return{box:p,recipe:e,shapes:Float32Array.from(t)}}let{surface:m,faces:g}=this.#t.source,_=(m??t).recipe(Z(this.#f.width,this.#f.height),devicePixelRatio),y=K(l(this.#n.box),this.#n.corner);if(m){let e=vr(g),t=this.#r.box,n=e.width/(this.#m.width*this.#O),r=$(e),[i,a]=[t.width*n,t.height*n],o={x:r.x-i/2,y:r.y-a/2,width:i,height:a};y.push(...K(l(o),this.#r.corner*n))}let b=on(s,_,h(this.#l.value)).slice();return m||(b[V.opacity]=h(this.#i.value*4)),{box:p,recipe:b,shapes:Float32Array.from(y),soft:this.#o.value}};#A(){let{faces:e,surface:t}=this.#t.source;for(let n of e){for(let e of[`transform`,`opacity`,`filter`,`clipPath`])n.style[e]=``;this.#e.roles.delete(n),t?.away.delete(n)}for(let e of this.#u)e();this.#v?.()}remove(){this.#v=void 0,this.#g=[],this.#A()}},gi=class{engine;surface;list;box;#e=!1;#t;constructor(e,t,n,r){this.engine=e,this.surface=t,this.list=n,this.box=r,t.look=this.#n}#n=()=>{let{width:e,height:t}=this.box,{box:n,radius:r,opacity:i}=this.shown(),a=this.surface.recipe(Math.min(e,t),devicePixelRatio).slice();a[V.opacity]=h(i);let o=yn(a)+16;return{recipe:a,shapes:Float32Array.from(K(n,r)),box:{x:-o,y:-o,width:e+2*o,height:t+2*o}}};cut(e,t){di(this.list,this.shown(),e,t)}step=e=>{if(this.surface.look!==this.#n)return!1;let t=this.move(e);return t?this.place():this.#e?this.#t?.():this.list.style.cssText=``,t};resize(e){this.box=e,this.engine.invalidate()}open(){this.#e=!1,this.enter(),this.engine.animate(this.step)}close(e){this.#t=e,this.#e=!0,this.leave(),this.engine.animate(this.step)}},_i=class extends gi{#e=new m(0,[.32,.8]);#t;#n;constructor(e,t,n,r,i,a){super(e,t,n,r),this.#t={x:i.x-r.x,y:i.y-r.y},this.#n=a}shown(){let e=this.#e.value,t=g(.2,1,e),{width:n,height:r}=this.box,i=g(Math.min(r,110),r,e),a=this.#t.y>r/2;return{box:{x:this.#t.x*(1-t),y:a?this.#t.y-i*t*(this.#t.y/r):this.#t.y*(1-t),width:n*t,height:i*t},radius:this.#n*t,opacity:e}}move(e){return this.#e.step(e)}place(){let{box:e,opacity:t}=this.shown(),n=e.width/this.box.width,{style:r}=this.list;r.transformOrigin=`0 0`,r.transform=`translate(${e.x}px, ${e.y}px) scale(${n})`,this.cut(e,n),r.opacity=String(h(t))}enter(){this.#e.to(1)}leave(){this.#e.to(0,[.35,.85])}},vi=8,yi=e=>Number.parseFloat(getComputedStyle(e).borderRadius),bi=(e,t,n)=>Math.max(vi,Math.min(e,n-vi-t));function xi(e,t,n){let r={x:t,y:n,width:e.offsetWidth,height:e.offsetHeight};return e.style.left=`${t}px`,e.style.top=`${n}px`,r}var Si=class{#e;#t;#n;#r;#i;#a;#o;side=.5;#s=!1;constructor(e,t,n){this.#e=e,this.#t=t,this.#r=n,this.#i=[e.drive(t.host),e.drive(t.list)]}open(e){if(this.#s=!0,this.#a&&e===this.#n){this.#a.open();return}this.#n=e;let{host:t,surface:n,list:r}=this.#t,i=yi(t);if(this.#a?.remove(),e instanceof HTMLElement){let t=_r(this.#e,e),a=this.#l(e,t);this.#a=new hi(this.#e,{surface:n,list:r,source:t,radius:i},a),this.#a.open()}else{let t=this.#c(e);this.#o=new _i(this.#e,n,r,t,e,i),this.#o.open()}}#c({x:e,y:t}){let{host:n}=this.#t,{offsetWidth:r,offsetHeight:i}=n;return this.side=0,xi(n,bi(e+2,r,innerWidth),bi(t,i,innerHeight))}#l(e,t){let{host:n}=this.#t,{offsetWidth:r,offsetHeight:i}=n,a=$n(e),o=yr(t),s=o.x+o.width/2,c=ne(e),l=s-innerWidth/2,u=Math.max(innerWidth*.05,2);this.side=this.#r===`center`?.5:this.#r===`auto`?l>u?1:l<-u?0:.5:this.#r===`end`===c?0:1;let d=(e,t)=>e.x+(e.width-r)*t,f=d(o,this.side);if(o.width>r&&t.faces[0]!==e){let e=d(a,this.#r===`auto`?.5:this.side);f=Math.max(o.x,Math.min(e,o.x+o.width-r))}let p=o.y+o.height/2<=innerHeight/2?o.y:o.y+o.height-i;return xi(n,bi(f,r,innerWidth),bi(p,i,innerHeight))}fit(){if(!this.#s)return;let{host:e}=this.#t,{offsetLeft:t,offsetTop:n,offsetWidth:r,offsetHeight:i}=e,a=xi(e,bi(t,r,innerWidth),bi(n,i,innerHeight));this.#a?.resize(a),this.#o?.resize(a)}close(e){this.#s=!1;let{offsetLeft:t,offsetTop:n,offsetWidth:r,offsetHeight:i}=this.#t.host;this.#a?.close(e,{x:t,y:n,width:r,height:i}),this.#o?.close(e)}remove(){this.#a?.remove();for(let e of this.#i)e()}},Ci=10,wi=150,Ti=500,Ei=700,Di=e=>[...e.querySelectorAll(`[data-lg-row]:not([aria-disabled=true])`)],Oi=class{#e;#t;#n=[];#r=new AbortController;#i=null;#a;keyed=!1;#o=0;#s=``;#c=0;constructor(e,t,n){this.#e=e,this.#t=n;let{signal:r}=this.#r;t.addEventListener(`pointerdown`,e=>this.#f(e),{signal:r}),t.addEventListener(`touchmove`,e=>{let t=this.#l?.list,n=t&&t.scrollHeight>t.clientHeight;this.#a&&(this.#a.lit||!n)&&e.cancelable&&e.preventDefault()},{signal:r,passive:!1}),t.addEventListener(`keydown`,e=>this.#y(e),{signal:r}),t.addEventListener(`contextmenu`,e=>e.preventDefault(),{signal:r}),window.addEventListener(`pointermove`,e=>this.#m(e),{signal:r}),window.addEventListener(`pointerup`,e=>this.#g(e),{signal:r}),window.addEventListener(`pointercancel`,e=>this.#_(e),{signal:r})}get#l(){return this.#n.at(-1)}add(e,{from:t,byKey:n=!t&&this.keyed}={}){return this.keyed=n,this.light(null),this.#n.push(e),t?this.#a={id:t.pointerId,from:{x:t.clientX,y:t.clientY},opened:!0,flex:void 0,toLocal:()=>({x:0,y:0}),moved:!1,lit:!1,skip:void 0}:this.#a&&(this.#a.skip=null),n?this.light(Di(e.list)[+!!e.row]??null):e.host.focus({preventScroll:!0}),()=>{this.light(null),this.#n.splice(this.#n.indexOf(e),1),this.#l?.host.focus({preventScroll:!0}),this.keyed&&this.light(e.row??null),this.#a&&(this.#a.skip=null)}}light(e){e!==this.#i&&(this.#i?.removeAttribute(`data-highlighted`),e?.setAttribute(`data-highlighted`,``),this.#i=e,this.#l?.highlight.to(e),e?e.focus({preventScroll:!0}):this.#l?.host.focus({preventScroll:!0}),this.#u())}#u(){clearTimeout(this.#o);let e=this.#i;this.#a&&e?.hasAttribute(`data-lg-leads`)&&(this.#o=window.setTimeout(()=>e.click(),Ti))}#d({clientX:e,clientY:t}){let n=this.#l?.list,r=document.elementFromPoint(e,t)?.closest(`[data-lg-row]`);return r&&n?.contains(r)&&r.ariaDisabled!==`true`?r:null}#f(e){this.keyed=!1;let t=e.target,n=this.#l;if(!n||this.#a)return;if(!n.host.contains(t)){ki(),n.back&&this.#n.some(({host:e})=>e.contains(t))?n.back():this.#t();return}let r=this.#d(e);if(!r&&t.closest(`button, input, textarea, select, a, [role=slider], [role=switch]`))return;let{host:i}=n,a=i.getBoundingClientRect(),o=({clientX:e,clientY:t})=>({x:e-a.x,y:t-a.y}),s=new O,{width:c,height:l}=a;s.press(o(e),c,l,te(e),D(c,l)),this.#p(i,s);let u={id:e.pointerId,from:{x:e.clientX,y:e.clientY},opened:!1,flex:s,toLocal:o,moved:!1,lit:e.pointerType===`mouse`,skip:void 0};this.#a=u,u.lit?this.light(r):this.#o=window.setTimeout(()=>{u.lit=!0,this.light(r)},wi)}#p(e,t){let n=new se(e),r=this.#e.surfaceOf(e);this.#e.animate(e=>{let i=t.step(e);return n.apply(t),r&&(r.glow=t.light),i||t.held})}#m(e){let t=this.#a;t?e.pointerId===t.id&&(t.flex?.move(t.toLocal(e)),Math.max(Math.abs(e.clientX-t.from.x),Math.abs(e.clientY-t.from.y))>=Ci&&(t.moved=t.lit=!0),(!t.opened||t.moved||e.pointerType===`mouse`)&&t.lit&&this.light(this.#h(t,e))):e.pointerType===`mouse`&&this.light(this.#d(e))}#h(e,t){let n=this.#d(t);return e.skip===null&&(e.skip=n??void 0),e.skip===n?null:(e.skip=void 0,n)}#g(e){let t=this.#a;if(!t||e.pointerId!==t.id)return;let n=t.opened&&!t.moved?null:this.#h(t,e);this.#_(e),ki(),n&&this.#v(n,e)}#_(e){e.pointerId===this.#a?.id&&(this.#a.flex?.release(),this.#a=void 0,clearTimeout(this.#o),e.pointerType!==`mouse`&&this.light(null))}#v(e,{metaKey:t,ctrlKey:n,shiftKey:r,altKey:i}){let a={metaKey:t,ctrlKey:n,shiftKey:r,altKey:i};e.dispatchEvent(new MouseEvent(`click`,{bubbles:!0,cancelable:!0,view:window,...a}))}#y(e){let{key:t}=e,n=this.#l;if(!n)return;this.keyed=!0;let[r,i]=ne(n.list)?[`ArrowLeft`,`ArrowRight`]:[`ArrowRight`,`ArrowLeft`],a=e.target.closest(`input, textarea, select, [role=slider]`),o=Di(n.list),s=this.#i?o.indexOf(this.#i):-1,c=e=>{let t=o[(e+o.length)%o.length]??null;this.light(t),t?.scrollIntoView({block:`nearest`})};if(t===`Escape`)n.back?n.back():this.#t();else if(t===`Tab`)this.#t();else if(a)return;else if(t===`ArrowDown`)c(s+1);else if(t===`ArrowUp`)c(s<0?-1:s-1);else if(t===`Home`)c(0);else if(t===`End`)c(-1);else if(t===i)n.back?.();else if(t===`Enter`||t===r||t===` `&&!this.#s)this.#i&&(t!==r||this.#i.hasAttribute(`data-lg-leads`))&&this.#v(this.#i,e);else if(t.length===1&&!e.metaKey&&!e.ctrlKey){e.timeStamp-this.#c>Ei&&(this.#s=``),this.#c=e.timeStamp,this.#s+=t.toLowerCase();let n=[...o.slice(s+(this.#s.length>1?0:1)),...o].find(e=>(e.ariaLabel??e.textContent).trim().toLowerCase().startsWith(this.#s));n&&c(o.indexOf(n))}else return;e.preventDefault(),e.stopPropagation()}remove(){this.#r.abort(),clearTimeout(this.#o)}};function ki(){let e=new AbortController,t=()=>e.abort(),n={capture:!0,signal:e.signal};addEventListener(`click`,e=>{e.isTrusted&&(e.preventDefault(),e.stopImmediatePropagation(),t())},n),addEventListener(`pointerdown`,t,n),addEventListener(`keydown`,t,n)}function Ai(e,t){let n=new AbortController,{signal:r}=n,i,a=!1,o=()=>{clearTimeout(i?.timer),i=void 0},s=()=>e.matches(`:disabled, [aria-disabled=true]`);return e.addEventListener(`pointerdown`,e=>{if(a=!1,e.button!==0||s())return;let n=()=>{o(),a=!0,ki(),t({from:e})};e.pointerType===`mouse`?n():i={event:e,timer:window.setTimeout(n,wi)}},{signal:r}),e.addEventListener(`mousedown`,e=>e.preventDefault(),{signal:r}),window.addEventListener(`pointermove`,({pointerId:e,clientX:t,clientY:n})=>{if(!i||e!==i.event.pointerId)return;let{clientX:r,clientY:a}=i.event;Math.max(Math.abs(t-r),Math.abs(n-a))>Ci&&o()},{signal:r}),window.addEventListener(`pointercancel`,o,{signal:r}),e.addEventListener(`pointerup`,()=>{i&&(o(),ki(),t({}))},{signal:r}),e.addEventListener(`touchmove`,e=>a&&e.preventDefault(),{signal:r,passive:!1}),e.addEventListener(`click`,e=>{e.detail===0&&!s()&&t({byKey:!0})},{signal:r}),e.addEventListener(`keydown`,e=>{e.key!==`ArrowDown`||s()||(e.preventDefault(),t({byKey:!0}))},{signal:r}),()=>{o(),n.abort()}}var ji=(0,r.createContext)(null);function Mi(){let e=(0,r.useContext)(ji);if(!e)throw Error(`[liquid-glass] This belongs in a GlassMenu or a GlassContextMenu.`);return e}function Ni({open:e,defaultOpen:t=!1,onOpenChange:n,children:i}){let[a,o]=(0,r.useState)(t),s=e??a,c=(0,r.useRef)(null),l=(0,r.useRef)(null),u=(0,r.useRef)({}),d=(0,r.useRef)(null);return(0,J.jsx)(ji,{value:{open:s,setOpen:t=>{t!==s&&(e===void 0&&o(t),n?.(t))},trigger:c,from:l,opening:u,focused:d},children:i})}function Pi({render:e,ref:t,...n}){let i=Mi(),a=(0,r.useRef)(null),o=jr(i);(0,r.useLayoutEffect)(()=>Ai(a.current,e=>{let{opening:t,from:n,open:r,setOpen:i}=o.current;t.current=e,n.current=a.current,r||i(!0)}),[]),(0,r.useLayoutEffect)(()=>{i.from.current??=a.current});let s={"aria-haspopup":`menu`,"aria-expanded":i.open,"data-lg-menu-trigger":``,"data-popup-open":i.open?``:void 0,...n,ref:kr(a,i.trigger,t)};return e?Ar(`button`,e,s):(0,J.jsx)(ti,{...s,"aria-haspopup":`menu`})}var Fi=(0,r.createContext)(null);function Ii(e){let[t,n]=(0,r.useState)(e);return e&&!t&&n(!0),[t||e,()=>n(!1)]}var Li=e=>e.stopPropagation();function Ri(e){let t=Mi(),[n,r]=Ii(t.open);if(!n)return null;let i=e.container??[...document.querySelectorAll(`dialog:modal`)].at(-1)??document.body;return(0,hr.createPortal)((0,J.jsx)(zi,{...e,menu:t,gone:r}),i)}function zi({menu:e,gone:t,align:n=`auto`,material:i=`regular`,appearance:a,container:o,children:s,ref:c,...l}){let u=(0,r.useRef)(null),d=(0,r.useRef)(null),f=(0,r.useRef)(null),p=(0,r.useRef)(null),m=(0,r.useRef)(null),h=(0,r.useRef)(null),g=(0,r.useRef)(null),_=jr(e),v=wr(d,{material:i,appearance:a});return(0,r.useLayoutEffect)(()=>{let e=_.current.trigger.current,t=q();if(e?.parentElement){let{colorScheme:n,direction:r}=getComputedStyle(e.parentElement),i=e.closest(`[data-lg-surface]`),a=i&&t.surfaceOf(i)?.options.material===`clear`;Object.assign(u.current.style,{colorScheme:a?`dark`:n,direction:r})}u.current.showPopover();let r={host:d.current,list:f.current},{list:i}=r,a=i.querySelector(`[data-current], [aria-checked=true]`);a&&(i.scrollTop=a.offsetTop-(i.clientHeight-a.offsetHeight)/2);let o=new Si(t,{...r,surface:v.current},n),s=new Oi(t,u.current,()=>_.current.setOpen(!1));m.current=o,h.current={picker:s,layer:u.current,...r,get side(){return o.side}};let c=new ResizeObserver(()=>o.fit());return c.observe(r.host),()=>{c.disconnect(),s.remove(),o.remove()}},[]),(0,r.useLayoutEffect)(()=>{let n=m.current,{picker:r}=h.current;if(e.open){let{from:e,focused:t,opening:i}=_.current;t.current=document.activeElement;let a={host:d.current,list:f.current,highlight:new $r(p.current)};g.current=r.add(a,i.current),n.open(e.current??{x:innerWidth/2,y:innerHeight/2})}else{if(g.current?.(),u.current.contains(document.activeElement)){let{from:e,focused:t}=_.current;(e.current instanceof HTMLElement?e.current:t.current)?.focus({preventScroll:!0,focusVisible:r.keyed})}n.close(t)}},[e.open]),(0,J.jsx)(`div`,{ref:u,popover:`manual`,"data-lg-menu-layer":``,"data-lg-closing":e.open?void 0:``,onClick:Li,onPointerDown:Li,onKeyDown:Li,onContextMenu:Li,children:(0,J.jsx)(Tr,{surface:v,children:(0,J.jsx)(Fi,{value:h,children:(0,J.jsx)(`div`,{role:`menu`,tabIndex:-1,"data-lg-menu-popup":``,...l,ref:kr(d,c),children:(0,J.jsxs)(`div`,{ref:f,"data-lg-menu-list":``,children:[(0,J.jsx)(`span`,{ref:p,"data-lg-highlight":``,"aria-hidden":`true`}),s]})})})})})}var Bi=()=>(0,J.jsx)(`svg`,{"data-lg-check":``,viewBox:`0 0 15 15`,"aria-hidden":`true`,children:(0,J.jsx)(`path`,{d:`M2.2 8.3 5.6 12 12.6 2.9`})});function Vi({icon:e,detail:t,current:n,destructive:r,disabled:i,render:a,children:o,before:s,after:c,...l}){return Ar(`div`,a,{role:`menuitem`,tabIndex:-1,"data-lg-row":``,"data-current":n?``:void 0,"data-destructive":r?``:void 0,"aria-disabled":i||void 0,...l,children:(0,J.jsxs)(J.Fragment,{children:[s,e&&(0,J.jsx)(`span`,{"data-lg-row-icon":``,children:e}),(0,J.jsxs)(`span`,{"data-lg-row-text":``,children:[o,t&&(0,J.jsx)(`span`,{"data-lg-row-detail":``,children:t})]}),c]})})}function Hi({checked:e,closeOnSelect:t=!0,onSelect:n,...r}){let i=Mi();return(0,J.jsx)(Vi,{...e!==void 0&&{role:`menuitemcheckbox`,"aria-checked":e},...r,before:e&&(0,J.jsx)(Bi,{}),onClick:e=>{r.onClick?.(e),n?.(e.nativeEvent),t&&!e.isDefaultPrevented()&&i.setOpen(!1)}})}function Ui(e){return(0,J.jsx)(`div`,{role:`separator`,"data-lg-menu-separator":``,...e})}(0,r.createContext)(null);export{ei as a,li as c,mr as d,ti as i,Ui as l,Ni as n,ci as o,Br as r,Ri as s,Hi as t,Pi as u};