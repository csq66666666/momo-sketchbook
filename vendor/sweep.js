(()=>{var Gr=["TopLeft","TopRight","BottomRight","BottomLeft"];function La(t,e,a){let i=t.borderRadius;if(i&&!i.includes("%")&&!i.includes(" ")&&!i.includes("/"))return Math.min(parseFloat(i)||0,e/2,a/2);let r=t.borderTopLeftRadius;return!r.includes("%")&&!r.includes(" ")&&r===t.borderTopRightRadius&&r===t.borderBottomRightRadius&&r===t.borderBottomLeftRadius?Math.min(parseFloat(r)||0,e/2,a/2):Gr.map(s=>{let[d="0",c=d]=t[`border${s}Radius`].split(" ");return{x:Math.max(0,Ot(d,e)),y:Math.max(0,Ot(c,a))}})}var Na=t=>typeof t=="number"?t>0:t.some(e=>e.x>0&&e.y>0),zr=(t,e)=>typeof t=="number"?Math.max(0,t-e):t.map(a=>({x:Math.max(0,a.x-e),y:Math.max(0,a.y-e)})),fn=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function kt(t,e){let a=[],i=0,r=0;for(let s=0;s<t.length;s++){let d=t[s];d==="("?i++:d===")"?i--:d===e&&i===0&&(a.push(t.slice(r,s)),r=s+1)}return a.push(t.slice(r)),a.map(s=>s.trim()).filter(Boolean)}var Ot=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0;function jt(t,e){if(!t)return e/2;let a=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return a?e*Number(a[1])/100+(a[2]==="-"?-1:1)*Number(a[3]):/^-?[\d.]/.test(t)?Ot(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function ea(t,e,a){let[i,r,s,d]=kt(t," ");return d?[i==="right"?e-jt(r,e):jt(r,e),s==="bottom"?a-jt(d,a):jt(d,a)]:((i==="top"||i==="bottom"||r==="left"||r==="right")&&([i,r]=[r,i]),[jt(i,e),jt(r,a)])}var Pa=new WeakMap;function Jt(t,e=""){let a=Pa.get(t);if(a&&a.key===e)return a.ok;let i=!1;try{let r=document.createElement("canvas");r.width=r.height=1;let s=r.getContext("2d",{willReadFrequently:!0});s&&(s.drawImage(t,0,0,1,1),s.getImageData(0,0,1,1),i=!0)}catch{}return Pa.set(t,{key:e,ok:i}),i}var Zn=new WeakMap;function ta(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let a=Zn.get(t);if(!a){let i=a=new Set;Zn.set(t,i),t.addEventListener("load",()=>{Zn.delete(t),i.forEach(r=>r())},{once:!0})}return a.add(e),!1}var Ur=t=>{try{let e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},An=new Map;function Oa(t){let e=An.get(t);return e||(An.size>200&&An.clear(),e=new Image,Ur(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,An.set(t,e)),e}function Fa(t,e,a,i,r,s,d){let c=d.objectFit,l=r.w,h=r.h;if(c!=="fill"){let S=Math.min(r.w/a,r.h/i),C=c==="cover"?Math.max(r.w/a,r.h/i):c==="none"?1:c==="scale-down"?Math.min(1,S):S;l=a*C,h=i*C}let[w,f]=ea(d.objectPosition,r.w-l,r.h-h),v=Na(s)||l>r.w+.5||h>r.h+.5;v&&(t.save(),t.beginPath(),t.roundRect(r.x,r.y,r.w,r.h,s),t.clip()),t.drawImage(e,r.x+w,r.y+f,l,h),v&&t.restore()}var Ba=new WeakMap,Da=!1;function _r(t,e,a,i,r,s){if(Da)return;let d=`${a}|${s}|${Math.round(i.w)}x${Math.round(i.h)}`,c=Ba.get(e);if(!c||c.key!==d){let l=e.cloneNode(!0),h=[e,...e.querySelectorAll("*")],w=[l,...l.querySelectorAll("*")];h.forEach((v,S)=>{let C=getComputedStyle(v),_=w[S];_.removeAttribute("class"),_.style.fill=C.fill,_.style.stroke=C.stroke,_.style.animation="none"}),l.setAttribute("xmlns","http://www.w3.org/2000/svg"),l.setAttribute("width",String(i.w)),l.setAttribute("height",String(i.h)),l.style.color=a;let f=new Image;f.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(l))}`,c={key:d,image:f},Ba.set(e,c)}ta(c.image,r)&&(Jt(c.image)?t.drawImage(c.image,i.x,i.y,i.w,i.h):Da=!0)}function Ga(t,e){let a=[];for(let i of t){let r=kt(i," "),s=[];for(;r.length&&/^-?[\d.]+(%|px)$/.test(r[r.length-1]);)s.unshift(r.pop());if(!r.length)continue;let d=r.join(" ").replace(/currentcolor/gi,e);s.length||a.push({color:d,at:null,px:!1});for(let c of s)a.push({color:d,at:parseFloat(c),px:c.endsWith("px")})}return a.length>1?a:null}function Ia(t,e){let a=/^url\((['"]?)(.*)\1\)$/.exec(t);if(a)return{kind:"url",src:a[2]};let i=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!i)return null;let r=!!i[1],s=kt(i[3],","),d=s[0]??"",c=d.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),l=c===""&&d!=="";if(i[2]==="linear"){let C=Math.PI,_="",N=l;if(/^to\s/.test(c)){let U=/top/.test(c)?"t":/bottom/.test(c)?"b":"",b=/left/.test(c)?"l":/right/.test(c)?"r":"";U&&b?_=U+b:C={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[U||b]??Math.PI,N=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(c)){let U=parseFloat(c);C=c.endsWith("turn")?U*Math.PI*2:c.endsWith("grad")?U*Math.PI/200:c.endsWith("rad")?U:U*Math.PI/180,N=!0}let P=Ga(N?s.slice(1):s,e);return P&&{kind:"linear",repeating:r,stops:P,angle:C,corner:_}}let h=l||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(c),[w="",f="center"]=h?c.split(/\s*\bat\s+/):[],v=w.match(/-?[\d.]+(px|%)/g)??[],S=Ga(h?s.slice(1):s,e);return S&&{kind:"radial",repeating:r,stops:S,circle:/circle/.test(w)||v.length===1,extent:/(closest|farthest)-(side|corner)/.exec(w)?.[0]??"farthest-corner",size:v,at:f}}var Cn=new Map;function Nr(t){let e=t.backgroundImage,a=/currentcolor/i.test(e)?`${e}|${t.color}`:e,i=Cn.get(a);return i||(Cn.size>300&&Cn.clear(),i=kt(e,",").map(r=>Ia(r,t.color)),Cn.set(a,i)),i}function za(t){let e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;let a=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return a?`${a[1]} / 0)`:t}function Ua(t,e,a,i=1){let r=t.map(w=>w.at===null?null:w.px?w.at/Math.max(e,1e-6):w.at/100);r[0]===null&&(r[0]=0),r[r.length-1]===null&&(r[r.length-1]=1);for(let w=1;w<r.length;w++){if(r[w]===null){let f=w;for(;r[f]===null;)f++;let v=r[w-1],S=Math.max(r[f],v);for(let C=w;C<f;C++)r[C]=v+(S-v)*(C-w+1)/(f-w+1)}r[w]=Math.max(r[w],r[w-1])}let s=[];t.forEach((w,f)=>{let v=r[f],S=t[f-1],C=t[f+1],_=!fn(w.color),N=_&&!!S&&fn(S.color),P=_&&!!C&&fn(C.color);N&&s.push([v,za(S.color)]),P&&s.push([v,za(C.color)]),!N&&!P&&s.push([v,w.color])});let d=s[0][0],c=s[s.length-1][0],l=c-d;if(a&&l>1e-4){let w=Math.floor(-d/l),f=Math.ceil((i-d)/l)-w;if(f>200)return null;let v=s;s=[];for(let S=w;S<w+f;S++)for(let[C,_]of v)s.push([C+S*l,_]);d+=w*l,c=d+f*l}let h=Math.max(c-d,.02/Math.max(e,1e-6));return{from:d,to:d+h,stops:s.map(([w,f])=>[Math.min(1,Math.max(0,(w-d)/h)),f])}}function Wa(t,e,a,i){if(e.kind==="linear"){let C=e.angle;if(e.corner){let T=Math.atan2(i,a);C={tr:T,br:Math.PI-T,bl:Math.PI+T,tl:-T}[e.corner]??T}let _=Math.sin(C),N=Math.cos(C),P=Math.abs(a*_)+Math.abs(i*N),U=Ua(e.stops,P,e.repeating);if(!U)return;let b=T=>a/2+_*P*(T-.5),p=T=>i/2-N*P*(T-.5),A=t.createLinearGradient(b(U.from),p(U.from),b(U.to),p(U.to));for(let[T,W]of U.stops)A.addColorStop(T,W);t.fillStyle=A,t.fillRect(0,0,a,i);return}let[r,s]=ea(e.at,a,i),d=[Math.abs(r),Math.abs(a-r)],c=[Math.abs(s),Math.abs(i-s)],l=e.extent.startsWith("closest")?Math.min:Math.max,h=l(...d),w=l(...c);if(e.size.length?(h=Ot(e.size[0],a),w=e.size[1]?Ot(e.size[1],i):h):e.circle?h=w=e.extent.endsWith("corner")?Math.hypot(h,w):l(h,w):e.extent.endsWith("corner")&&(h*=Math.SQRT2,w*=Math.SQRT2),h<.01||w<.01)return;let f=Ua(e.stops,h,e.repeating,Math.hypot(Math.max(...d)/h,Math.max(...c)/w));if(!f)return;let v=Math.max(0,h*f.from),S=t.createRadialGradient(0,0,v,0,0,Math.max(h*f.to,v+.001));for(let[C,_]of f.stops)S.addColorStop(C,_);t.save(),t.translate(r,s),t.scale(1,w/h),t.fillStyle=S,t.fillRect(-r,-s*h/w,a,i*h/w),t.restore()}function Or(t,e,a,i,r){let s=Nr(e),d=kt(e.backgroundSize,","),c=kt(e.backgroundPosition,","),l=kt(e.backgroundRepeat,",");for(let h=s.length-1;h>=0;h--){let w=s[h];if(!w)continue;let f=null,v=a.w,S=a.h;if(w.kind==="url"){if(f=Oa(w.src),!ta(f,r)||!Jt(f))continue;v=f.naturalWidth,S=f.naturalHeight}let C=d[h%d.length]??"auto";if(C==="cover"||C==="contain"){let J=(C==="cover"?Math.max:Math.min)(a.w/v,a.h/S);v*=J,S*=J}else{let[J="auto",ue="auto"]=kt(C," "),me=v/S;J!=="auto"&&(v=Ot(J,a.w)),ue!=="auto"&&(S=Ot(ue,a.h)),f&&J!=="auto"&&ue==="auto"&&(S=v/me),f&&J==="auto"&&ue!=="auto"&&(v=S*me)}if(!(v>=.5&&S>=.5))continue;let[_,N]=ea(c[h%c.length]??"0% 0%",a.w-v,a.h-S),P=l[h%l.length]??"repeat",[U,b=U]=P.split(" "),p=P!=="repeat-y"&&U!=="no-repeat",A=P!=="repeat-x"&&b!=="no-repeat",T=a.x+_,W=a.y+N,z=p?Math.floor((i.x-T)/v):0,q=p?Math.floor((i.x+i.w-T-.01)/v):0,j=A?Math.floor((i.y-W)/S):0,he=A?Math.floor((i.y+i.h-W-.01)/S):0;if(!((q-z+1)*(he-j+1)>400))try{for(let J=j;J<=he;J++)for(let ue=z;ue<=q;ue++)t.save(),t.translate(T+ue*v,W+J*S),f?t.drawImage(f,0,0,v,S):Wa(t,w,v,S),t.restore()}catch{t.restore()}}}function Ir(t,e,a,i,r,s,d,c){let l=e.textContent??"",h=l.replace(/\s+/g," ").trim();if(!h)return;c.selectNodeContents(e);let w=[...c.getClientRects()].filter(b=>b.width>.5);if(!w.some(d))return;let f=a.textTransform;f==="uppercase"?h=h.toLocaleUpperCase(s):f==="lowercase"?h=h.toLocaleLowerCase(s):f==="capitalize"&&(h=h.replace(/(^|\s)(\S)/g,(b,p,A)=>p+A.toUpperCase()));let v=a.direction==="rtl";t.font=`${a.fontStyle} ${a.fontWeight} ${a.fontSize} ${a.fontFamily}`,"letterSpacing"in t&&(t.letterSpacing=a.letterSpacing==="normal"?"0px":a.letterSpacing),t.direction=v?"rtl":"ltr",t.textAlign="left",t.fillStyle=a.color,t.textBaseline="alphabetic";let S=t.measureText("Hg\u0130\u015F"),C=S.fontBoundingBoxAscent,_=S.fontBoundingBoxDescent,N=t.measureText(" ").width,P=h.split(" "),U=0;w.forEach((b,p)=>{let A="";if(p===w.length-1)A=P.slice(U).join(" ");else for(;U<P.length;){let z=A?`${A} ${P[U]}`:P[U];if(A&&t.measureText(z).width>b.width+1)break;A=z,U++}if(!A||!d(b))return;let T=p===0&&!v&&/^\s/.test(l)&&b.width-t.measureText(A).width>N*.5?N:0,W=b.top-r+(b.height-(C+_))/2+C;t.fillText(A,b.left-i+T,W)})}var Tt;function Wr(t,e,a,i){let r=t.getTransform(),s=r.a,d=r.d,c=Math.max(0,Math.floor(e.x*s+r.e)),l=Math.max(0,Math.floor(e.y*d+r.f)),h=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*s+r.e))-c,w=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*d+r.f))-l;if(h<1||w<1)return;let f=Math.ceil(i*s*3);Tt??=document.createElement("canvas"),Tt.width=h+2*f,Tt.height=w+2*f;let v=Tt.getContext("2d");v&&(v.imageSmoothingEnabled=!1,v.drawImage(t.canvas,c,l,h,w,f,f,h,w),v.drawImage(Tt,f,f,1,w,0,f,f,w),v.drawImage(Tt,f+h-1,f,1,w,f+h,f,f,w),v.drawImage(Tt,0,f,h+2*f,1,0,0,h+2*f,f),v.drawImage(Tt,0,f+w-1,h+2*f,1,0,f+w,h+2*f,f),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,a),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(c,l,h,w),t.filter=`blur(${i*s}px)`,t.drawImage(Tt,c-f,l-f),t.restore())}function Hr(t,e){let a=t.maskImage||t.webkitMaskImage;if(!a||a==="none"||!a.includes("gradient(")||kt(a,",").length!==1)return null;let i=t.maskSize||"auto",r=t.maskPosition||"0% 0%";if(i!=="auto"&&i!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(r))return null;let d=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(a)?e.w:e.h,c=a.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(h,w,f,v)=>`${d*Number(w)/100+(f==="-"?-1:1)*Number(v)}px`);if(c.includes("calc("))return null;let l=Ia(c,t.color);return l&&l.kind!=="url"?l:null}var Xr=[],Jn=0;function qr(t,e,a,i){let r=t.getTransform(),s=Math.max(0,Math.floor(e.x*r.a+r.e)),d=Math.max(0,Math.floor(e.y*r.d+r.f)),c=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*r.a+r.e))-s,l=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*r.d+r.f))-d;if(c<1||l<1)return;let h=Xr[Jn]??=[document.createElement("canvas"),document.createElement("canvas")],w=h.map(S=>(S.width=c,S.height=l,S.getContext("2d"))),[f,v]=w;if(!f||!v)return void i();f.drawImage(t.canvas,s,d,c,l,0,0,c,l),t.save(),t.beginPath(),t.rect(e.x,e.y,e.w,e.h),t.clip(),Jn++;try{i()}finally{Jn--,t.restore()}v.drawImage(t.canvas,s,d,c,l,0,0,c,l);try{for(let[S,C]of[[f,"destination-out"],[v,"destination-in"]])S.globalCompositeOperation=C,S.setTransform(r.a,0,0,r.d,r.e-s+e.x*r.a,r.f-d+e.y*r.d),Wa(S,a,e.w,e.h),S.setTransform(1,0,0,1,0,0),S.globalCompositeOperation="source-over"}catch{return}t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.filter="none",t.clearRect(s,d,c,l),t.drawImage(h[0],s,d),t.globalCompositeOperation="lighter",t.drawImage(h[1],s,d),t.restore()}function $r(t,e){let a=t.position!=="static",i=(a||e)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return i?[i<0?0:3,i]:[a||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function Vr(t,e){if(!t||t==="none")return null;let a=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(a){let _=new Path2D;return _.addPath(new Path2D(a[1]),new DOMMatrix().translate(e.x,e.y)),_}let i=/^inset\((.*)\)$/s.exec(t);if(!i)return null;let[r,s=""]=i[1].split(/\s+round\s+/),d=(_,N)=>_.endsWith("%")?parseFloat(_)/100*N:parseFloat(_)||0,c=r.trim().split(/\s+/),l=d(c[0],e.h),h=d(c[1]??c[0],e.w),w=d(c[2]??c[0],e.h),f=d(c[3]??c[1]??c[0],e.w),v=Math.max(0,e.w-f-h),S=Math.max(0,e.h-l-w),C=new Path2D;return C.roundRect(e.x+f,e.y+l,v,S,Math.min(s?d(s.trim().split(/\s+/)[0],Math.min(v,S)):0,v/2,S/2)),C}var Yr=["Top","Right","Bottom","Left"],Zt=(t,e)=>[2*t[0]-e[0],2*t[1]-e[1]],_a=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1,Qn;function Kr(t){if(Qn?.of===t)return Qn.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return Qn={of:t,is:e},e}function Ln(t,e,a){let{origin:i,region:r,pinnedIn:s,skip:d,onStale:c,cacheKey:l=document.documentElement.className,found:h}=a,w=i.left,f=i.top,v=[],S=b=>!r||b.right>r.left&&b.left<r.right&&b.bottom>r.top&&b.top<r.bottom,C=Kr(document.documentElement.lang),_=document.createRange(),N=(b,p,A=!1,T=getComputedStyle(b),W)=>{if(d?.(b))return;let z=T.display;if(z==="none"||T.visibility==="hidden")return;let q=p*Number(T.opacity);if(q<.01)return;let j=A||b===e?"":T.position;if(j==="fixed"||j==="sticky"){v.push({element:b,opacity:p}),h?.pinned.push(b);return}let he=()=>{let $=/flex|grid/.test(z),X=[];if(T.contentVisibility==="hidden")return;let V=b instanceof HTMLDetailsElement&&!b.open?b.querySelector(":scope > summary"):void 0;for(let Q of b.childNodes){if(V!==void 0&&Q!==V)continue;if(!(Q instanceof Element)){X.push({node:Q,childStyle:null,layer:1,z:0});continue}let ee=getComputedStyle(Q),Y,ve=ee.position;if(ve!=="fixed"&&ve!=="sticky"&&ee.display!=="contents"&&(Y=Q.getBoundingClientRect(),_a(Y)||!S(Y)))continue;let[xe,F]=$r(ee,$);X.push({node:Q,childStyle:ee,layer:xe,z:F,rect:Y})}X.sort((Q,ee)=>Q.layer-ee.layer||Q.z-ee.z);for(let{node:Q,childStyle:ee,rect:Y}of X)ee?N(Q,q,!1,ee,Y):Q.nodeType===Node.TEXT_NODE&&(t.globalAlpha=q,Ir(t,Q,T,w,f,C,S,_))};if(z==="contents"){he();return}let J=W??b.getBoundingClientRect();if(_a(J)||!S(J))return;if(h){if(A)h.touched=!0;else if(!h.loose){let $=b.style;h.loose=T.animationName!=="none"||T.backgroundImage!=="none"&&T.backgroundAttachment.includes("fixed")||!!$&&!!($.transform||$.translate||$.rotate||$.scale)}}let ue={x:J.left-w,y:J.top-f,w:J.width,h:J.height},me=Vr(T.clipPath,ue);me&&(t.save(),t.clip(me));try{let $=Hr(T,ue);$?qr(t,ue,$,()=>U(b,T,J,ue,q,he,z==="inline")):U(b,T,J,ue,q,he,z==="inline")}finally{me&&t.restore()}},P=(b,p,A)=>{let T=b.backgroundClip!=="text",W=T?b.backgroundColor:"";if(T&&fn(W)&&(t.beginPath(),t.roundRect(p.x,p.y,p.w,p.h,A()),t.fillStyle=W,t.fill()),T&&b.backgroundImage!=="none"){let z={...p};r&&(z.x=Math.max(p.x,r.left-w),z.y=Math.max(p.y,r.top-f),z.w=Math.min(p.x+p.w,r.right-w)-z.x,z.h=Math.min(p.y+p.h,r.bottom-f)-z.y);let q=b.backgroundAttachment.includes("fixed")?{x:-w,y:-f,w:innerWidth,h:innerHeight}:p;t.save(),t.beginPath(),t.roundRect(p.x,p.y,p.w,p.h,A()),t.clip(),Or(t,b,q,z,c),t.restore()}if(b.borderWidth!=="0px"){let z=Yr.map(X=>({width:parseFloat(b[`border${X}Width`])||0,line:b[`border${X}Style`],color:b[`border${X}Color`]})),[q,j,he,J]=z.map(X=>X.width),ue=z.every(X=>X.width===q&&X.line===z[0].line&&X.color===z[0].color),me=[[p.x,p.y],[p.x+p.w,p.y],[p.x+p.w,p.y+p.h],[p.x,p.y+p.h]],$=[[p.x+J,p.y+q],[p.x+p.w-j,p.y+q],[p.x+p.w-j,p.y+p.h-he],[p.x+J,p.y+p.h-he]];z.forEach(({width:X,line:V,color:Q},ee)=>{if(!(!(X>0)||V==="none"||!fn(Q)||ue&&ee>0)){if(t.save(),t.beginPath(),ue)t.roundRect(p.x+X/2,p.y+X/2,p.w-X,p.h-X,zr(A(),X/2));else{let[Y,ve,xe,F]=[me[ee],me[(ee+1)%4],$[(ee+1)%4],$[ee]];Na(A())&&(t.roundRect(p.x,p.y,p.w,p.h,A()),t.clip(),t.beginPath());for(let[Te,H]of[Zt(Y,F),Zt(ve,xe),Zt(xe,ve),Zt(F,Y)])t.lineTo(Te,H);t.clip(),t.beginPath();let Me=[(Y[0]+F[0])/2,(Y[1]+F[1])/2],Ee=[(ve[0]+xe[0])/2,(ve[1]+xe[1])/2];t.moveTo(...Zt(Me,Ee)),t.lineTo(...Zt(Ee,Me))}t.lineWidth=X,t.strokeStyle=Q,t.setLineDash(V==="dashed"?[4,3]:[]),t.stroke(),t.restore()}})}},U=(b,p,A,T,W,z,q)=>{let j,he=()=>j??=La(p,A.width,A.height),J=/blur\(([\d.]+)px\)/.exec(p.backdropFilter);J&&Wr(t,T,he(),Number(J[1])),t.globalAlpha=W;let ue=q?b.getClientRects():void 0;if(ue&&ue.length>1){let $=(p.boxDecorationBreak||p.getPropertyValue("-webkit-box-decoration-break"))==="clone",X=p.direction==="rtl",V=0;for(let ee of ue)V+=ee.width;let Q=0;for(let ee of ue){let Y={x:ee.left-w,y:ee.top-f,w:ee.width,h:ee.height};t.save(),t.beginPath(),t.rect(Y.x,Y.y,Y.w,Y.h),t.clip(),$||(Y.x-=X?V-Q-ee.width:Q,Y.w=V),Q+=ee.width;let ve;P(p,Y,()=>ve??=La(p,Y.w,Y.h)),t.restore()}}else P(p,T,he);if(b instanceof SVGSVGElement){_r(t,b,p.color,T,c,l);return}if(b instanceof HTMLCanvasElement){b.width&&b.height&&Jt(b)&&t.drawImage(b,T.x,T.y,T.w,T.h);return}if(b instanceof HTMLImageElement){let $=b.currentSrc||b.src;if(!$)return;let X=b.complete&&b.naturalWidth&&Jt(b,$)?b:Oa($);ta(X,c)&&Jt(X,$)&&Fa(t,X,X.naturalWidth,X.naturalHeight,T,he(),p);return}if(b instanceof HTMLVideoElement){b.readyState>=2&&b.videoWidth&&Jt(b,b.currentSrc)&&Fa(t,b,b.videoWidth,b.videoHeight,T,he(),p);return}let me=b!==e&&p.overflow!=="visible"&&b!==document.body&&b!==document.documentElement;me&&(t.save(),t.beginPath(),t.roundRect(T.x,T.y,T.w,T.h,he()),t.clip()),z(),me&&t.restore()};N(e,1);for(let b=0;b<v.length;b++){if(s){let p=v[b].element.getBoundingClientRect();if(!(p.right>s.left&&p.left<s.right&&p.bottom>s.top&&p.top<s.bottom))continue}N(v[b].element,v[b].opacity,!0)}t.globalAlpha=1}function mn(t,e,{omega:a,zeta:i},r){let s=t.x-e;if(i>.9995){let l=t.v+a*s,h=Math.exp(-a*r);t.x=e+(s+l*r)*h,t.v=(t.v-a*l*r)*h}else{let l=a*Math.sqrt(1-i*i),h=(t.v+i*a*s)/l,w=Math.exp(-i*a*r),f=Math.cos(l*r),v=Math.sin(l*r),S=(s*f+h*v)*w;t.x=e+S,t.v=w*l*(h*f-s*v)-i*a*S}let d=Math.max(1,Math.abs(e)),c=Math.abs(t.x-e)<5e-4*d&&Math.abs(t.v)<.005*d;return c&&(t.x=e,t.v=0),!c}var pn={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},fe={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},aa={...pn,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},jr={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Ha={...pn,stack:3.5,hold:.5},Ho={...aa,stack:Ha.stack,hold:Ha.hold},Je={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42};var Le={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Mt={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Zr(t){return Mt.on?Math.min(Math.max(Mt.reach*t,Mt.reachMin),Math.max(Mt.reachMin,Mt.reachMax)):0}var na=new WeakSet;function Xa(t,e,a=.55){return e>0?Math.sign(t)*e*(1-1/(Math.abs(t)*a/e+1)):0}var qa=(t,e,a)=>t+(e-t)*a,D=(t,e=0,a=1)=>Math.max(e,Math.min(a,t)),Pn=(t,e,a)=>{let i=D((a-t)/(e-t));return i*i*(3-2*i)};var Jr=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function gn(t){for(let e=t;e;e=e.parentElement){let a=getComputedStyle(e).backgroundColor;if(Jr(a))return a}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var Qr=120,$a=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],eo=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,to=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,no=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, \xD7 this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (\xD7 its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + \u03A3 r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  // (uRoom: what the canvas keeps at its sides and top for the glass alone. The shadow ends before it.)
  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  // One glass over the other, the upper one's shadow falls across the line between the two, onto
  // the lower one's side, and the shared place (ny) there says "above my middle: no shadow": the
  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both
  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses
  // side by side, where nothing of this is done, to 1 for one right over the other.
  float stacked = 0.0;
  if (uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    // (Stacked, each casts its own shadow on both sides: see stacked above.)
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function ao(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;let a=(n,o)=>{let m=e.createShader(n);return m?(e.shaderSource(m,o),e.compileShader(m),m):null},i=a(e.VERTEX_SHADER,eo),r=a(e.FRAGMENT_SHADER,no),s=e.createProgram();if(!i||!r||!s)return null;if(e.attachShader(s,i),e.attachShader(s,r),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS)){for(let n of[i,r])e.getShaderParameter(n,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(n));return null}e.useProgram(s),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let d=e.getAttribLocation(s,"a");e.enableVertexAttribArray(d),e.vertexAttribPointer(d,2,e.FLOAT,!1,0,0);let c=()=>{let n=document.createElement("canvas");return{canvas:n,ctx:n.getContext("2d")}},l=n=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},h=n=>{let o=e.createTexture();return e.bindTexture(e.TEXTURE_2D,o),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),l(n),n&&e.generateMipmap(e.TEXTURE_2D),o},w=c(),f=(n,o,m,g)=>n.tex&&n.w===o&&n.h===m?(e.bindTexture(e.TEXTURE_2D,n.tex),!1):(n.tex&&e.deleteTexture(n.tex),n.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,n.tex),l(g),e.texStorage2D(e.TEXTURE_2D,g?Math.floor(Math.log2(Math.max(o,m)))+1:1,e.RGBA8,o,m),n.w=o,n.h=m,!0),v=(n,o,m,g)=>{let M=o.width,x=o.height;if(f(n,M,x,m)&&(g=null),g&&w.ctx){let u=Math.min(M,Math.max(w.canvas.width,g.w)),k=Math.min(x,Math.max(w.canvas.height,g.h));(w.canvas.width!==u||w.canvas.height!==k)&&(w.canvas.width=u,w.canvas.height=k),g={x:Math.min(g.x,M-u),y:Math.min(g.y,x-k),w:u,h:k};let L=w.ctx;L.globalCompositeOperation="copy",L.imageSmoothingEnabled=!1,L.drawImage(o,g.x,g.y,g.w,g.h,0,0,g.w,g.h),e.texSubImage2D(e.TEXTURE_2D,0,g.x,x-g.y-g.h,e.RGBA,e.UNSIGNED_BYTE,w.canvas)}else g=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,o);return m&&e.generateMipmap(e.TEXTURE_2D),g??null},S=c(),C=c();if(!S.ctx||!C.ctx)return null;let _=12,N=new Map,P=0,U=(n,o)=>{let m=c();return m.canvas.width=n,m.canvas.height=o,m},b=(n,o,m,g)=>{let M=`${n}x${o}|${m}x${g}`,x=N.get(M);if(!x){if(N.size>=_){let u="",k=1/0;for(let[O,Z]of N)Z.used<k&&([u,k]=[O,Z.used]);let L=N.get(u);for(let O of L?[L.back,L.front]:[])O&&(O.canvas.width=O.canvas.height=0);N.delete(u)}N.set(M,x={back:U(n,o),front:null,used:0})}return m&&!x.front&&(x.front=U(m,g)),x.used=++P,x},p={most:2},A=(n,o)=>{let m=n.refraction;if(!m||n.blob?.material||D(m.blurMix??1)<1)return 0;let g=Math.max(0,m.blur??0)*Math.min(1,Math.max(.05,n.tune?.frostEdge??1))*o;return g>0?D(Math.floor(Math.log2(g*.8)-.5),0,p.most):0},T=new Map,W=c();if(!W.ctx)return null;let z=[],q=new Map,j=.5,he=new Set,J=.25,ue=2,me=document.createElement("canvas"),$=me.getContext("2d",{willReadFrequently:!0}),X=n=>{if(!$)return null;let o=Math.max(1,Math.round(n.width*J)),m=Math.max(1,Math.round(n.height*J));return(me.width<o||me.height<m)&&(me.width=Math.max(me.width,o),me.height=Math.max(me.height,m)),$.globalCompositeOperation="copy",$.imageSmoothingQuality="high",$.drawImage(n,0,0,n.width,n.height,0,0,o,m),$.getImageData(0,0,o,m).data},V=(n,o)=>{if(n.length!==o.length)return!0;for(let m=0;m<n.length;m++)if(Math.abs(n[m]-o[m])>ue)return!0;return!1},Q,ee=()=>{if(Q!==void 0)return Q;Q=null;let n=a(e.FRAGMENT_SHADER,to),o=e.createProgram(),m=e.createFramebuffer();return!n||!o||!m||(e.attachShader(o,i),e.attachShader(o,n),e.bindAttribLocation(o,d,"a"),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))?null:(e.useProgram(o),e.uniform1i(e.getUniformLocation(o,"uWas"),4),e.uniform1i(e.getUniformLocation(o,"uNext"),5),e.useProgram(s),Q={program:o,at:e.getUniformLocation(o,"uMix"),fbo:m,sure:!1})},Y=n=>{[n.pic,n.next]=[n.next,n.pic],n.since=0},ve=(n,o,m,g)=>{let M=ee();if(!M)return Y(n);if(e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,n.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,n.next.tex),e.activeTexture(e.TEXTURE2),f(n.pic,n.w,n.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,M.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n.pic.tex,0),!M.sure&&(M.sure=!0,e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE))return e.bindFramebuffer(e.FRAMEBUFFER,null),Q=null,Y(n);e.viewport(0,0,n.w,n.h),e.useProgram(M.program),e.uniform4f(M.at,n.dx,n.dy,o,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(s),e.viewport(0,0,m,g),e.generateMipmap(e.TEXTURE_2D)},xe=400,F=2e3,Me=!1,Ee=!1,Te={back:h(!0),front:h(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Te.front),e.activeTexture(e.TEXTURE0);let H=120,be={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(s,"uBack"),0),e.uniform1i(e.getUniformLocation(s,"uFront"),1),e.uniform1i(e.getUniformLocation(s,"uAround"),2);let ne={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(s,"uFrostPic"),3);let Ke=e.getUniformLocation(s,"uFrostPass"),Pe=0,de={tex:null,fbo:null,w:0,h:0,broken:!1},ft=(n,o)=>{if(de.broken)return!1;if(de.tex&&de.w>=n&&de.h>=o)return!0;let m=Math.max(de.w,n),g=Math.max(de.h,o);return de.tex&&e.deleteTexture(de.tex),de.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,de.tex),l(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,m,g),de.fbo??=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,de.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,de.tex,0),de.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),de.w=m,de.h=g,!de.broken},ze=new Map,At=n=>(ze.has(n)||ze.set(n,e.getUniformLocation(s,n)),ze.get(n)??null),Ie=[],ct=[],rt=[],E=(n,o,m,g,M)=>{ct.push(n),rt.push(m===void 0?1:g===void 0?2:M===void 0?3:4),Ie.push(o,m??0,g??0,M??0)},Dt=new Map,Fe=()=>{for(let n=0;n<ct.length;n++){let o=n*4,m=Ie[o],g=Ie[o+1],M=Ie[o+2],x=Ie[o+3],u=Dt.get(ct[n]);if(u&&u[0]===m&&u[1]===g&&u[2]===M&&u[3]===x)continue;u?[u[0],u[1],u[2],u[3]]=[m,g,M,x]:Dt.set(ct[n],u=[m,g,M,x]);let k=At(ct[n]);rt[n]===1?e.uniform1f(k,m):rt[n]===2?e.uniform2f(k,m,g):rt[n]===3?e.uniform3f(k,m,g,M):e.uniform4f(k,m,g,M,x)}},qt=new WeakMap,je=new Set,ot=window.matchMedia("(prefers-reduced-motion: reduce)"),xt=!1,mt=document.createElement("canvas");mt.width=mt.height=1;let et=mt.getContext("2d",{willReadFrequently:!0}),it=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,$e=new Map,tt=n=>{if(!et)return[1,1,1,1];let o=it.test(n)&&!/currentcolor/i.test(n),m=o?$e.get(n):void 0;if(m)return[m[0],m[1],m[2],m[3]];let g=document.createElement("span");g.style.color=n,document.body.appendChild(g);let M=getComputedStyle(g).color;g.remove(),et.clearRect(0,0,1,1),et.fillStyle=M,et.fillRect(0,0,1,1);let[x,u,k,L]=et.getImageData(0,0,1,1).data;return o&&($e.size>400&&$e.clear(),$e.set(n,[x/255,u/255,k/255,L/255])),[x/255,u/255,k/255,L/255]},ge={x:0,y:0,active:!1,moved:!1,mix:0},we={x:0,y:0,over:null,id:-1},Ue=new Map,Ct=!1,_e=n=>n.canvas.parentElement,Gt=n=>!!n.blob&&Math.abs(we.x-(n.sx-n.bodyX+n.blob.x))<=n.blob.hx&&Math.abs(we.y-(n.sy+n.blob.y))<=n.blob.hy,Lt=(n,o)=>{if((Math.abs(we.x-o.sx)>o.hx||Math.abs(we.y-o.sy)>o.hy)&&!Gt(o))return!1;if(o.free)return!0;let m=_e(n);return!!m&&we.over instanceof Node&&m.contains(we.over)&&!m.matches(':disabled, [data-disabled], [aria-disabled="true"]')},K=n=>{let o=_e(n);for(let[m,g]of Ue){let M=_e(m);if(m!==n&&!g.free&&m.visible&&o&&M&&M!==o&&o.contains(M)&&Lt(m,g))return!1}return!0},Se=(n,o,m)=>{let g=Ue.get(n);if(!g)return!1;let M=g.press||g.key,x=Je.on&&M?Je.press:0;if(m){let u=g.glow.x!==x;return g.glow.x=x,g.glow.v=0,u}return mn(g.glow,x,M?{omega:2*Math.PI/Math.max(Je.rise,.01),zeta:D(1-Je.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Je.fade,.01),zeta:1},o)},Ge=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",G=new Map,se=(n,o=!1)=>{if(o)return{...se(n),...jr};if(n<=0)return pn;if(n>=1)return aa;let m={...pn};for(let g of Object.keys(m))m[g]=qa(pn[g],aa[g],n);return m},ae=(n,o,m,g,M,x=!1,u=!1)=>{let k=_e(n);if(!k)return null;let L=G.get(n);L||G.set(n,L={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let O=k.getBoundingClientRect();L.glow.x<.08&&(L.spread.x=L.spread.v=0),L.x=o===void 0?0:D(o-(O.left+O.width/2),-O.width/2,O.width/2),L.y=m===void 0?0:D(m-(O.top+O.height/2),-O.height/2,O.height/2),L.choice=!!g,L.halo=x,L.brief=u,L.height=(g??M??k).offsetHeight,L.small=g?0:1-Pn(2,2.4,(M??k).offsetWidth/Math.max(L.height,1));let Z=se(L.small,L.brief);return L.level=Math.min(Math.max(L.glow.x,0)+(g?Z.select:1),Z.stack),L.hold=Z.hold,Ce(),L},oe=(n,o,m)=>{let g=G.get(n);if(!g)return!1;if(m){let O=g.glow.x!==0;return g.glow.x=g.glow.v=g.spread.x=g.spread.v=g.hold=0,O}let M=g.by!==-1||g.key||g.hold>0,x=g.hold>0;g.hold=Math.max(0,g.hold-o);let u=se(g.small,g.brief),k=mn(g.glow,M?g.level:0,{omega:M?u.riseSpeed:u.fadeSpeed,zeta:1},o),L=mn(g.spread,M||g.glow.x>.004?1:0,{omega:u.spreadSpeed,zeta:1},o);return x||k||L&&g.glow.x>.004},te=n=>{let o=G.get(n);if(!o||o.glow.x<=.004)return;let m=se(o.small,o.brief),g=Math.max(.5,n.grow??1),M=D(o.spread.x),x=o.choice?m.selectReach+m.selectSpread*M:m.reach+m.spread*M;return{x:o.x/g,y:o.y/g,r:o.height*x,amount:Math.max(0,o.glow.x)*m.amount,blob:1,halo:o.halo?{around:"body",amount:m.halo}:void 0}},ie=new Map,pe=n=>{let o=ie.get(n);return o||ie.set(n,o={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),o},Re=(n,o)=>{let m=n.getBoundingClientRect();return{x:m.left+m.width/2-o.x.x,y:m.top+m.height/2-o.y.x}},lt=(n,o)=>{o.by=null,n.held=!1},zt=(n,o,m)=>{let g=ie.get(n);if(!g&&n.grow===void 0)return!1;let M=_e(n);if(!M)return!1;let x=g??pe(n);x.by&&(n.pull!==!0||!Le.on)&&lt(n,x);let u=1,k=1,L=!1;if(m)x.x.x=x.x.v=x.y.x=x.y.v=x.driftX=x.driftY=0;else if(x.by||x.x.x!==0||x.y.x!==0||x.x.v!==0||x.y.v!==0||x.driftX!==0||x.driftY!==0){let Ne=Math.max(M.offsetWidth,1),ye=Math.max(M.offsetHeight,1),We=Math.max(Ne,ye),He=We<=Le.smallUntil,Xe=0,Be=0,ce=x.by;if(ce){let Oe=Re(M,x),Vt=He?ce.nowX-ce.x-(Oe.x-ce.cx):ce.nowX-D(ce.nowX,Oe.x-Ne/2,Oe.x+Ne/2),Yt=He?ce.nowY-ce.y-(Oe.y-ce.cy):ce.nowY-D(ce.nowY,Oe.y-ye/2,Oe.y+ye/2),hn=He?Le.smallReach+Le.smallReachPerPx*We:Math.min(Le.reachMax,Le.reach+Le.reachPerPx*We);Xe=Xa(Vt,hn,Le.resistance),Be=Xa(Yt,hn,Le.resistance),o>0&&(x.driftX+=((Oe.x-ce.lastX)/o-x.driftX)*Math.min(1,o*Le.driftIn),x.driftY+=((Oe.y-ce.lastY)/o-x.driftY)*Math.min(1,o*Le.driftIn)),ce.lastX=Oe.x,ce.lastY=Oe.y}else x.driftX=Math.abs(x.driftX)<1?0:x.driftX*Math.exp(-o*Le.driftOut),x.driftY=Math.abs(x.driftY)<1?0:x.driftY*Math.exp(-o*Le.driftOut);let gt=ce?{omega:2*Math.PI/(Le.follow+Le.followPerPx*ce.size),zeta:1}:{omega:2*Math.PI/Le.release,zeta:1-Le.releaseBounce},_t=mn(x.x,Xe,gt,o),un=mn(x.y,Be,gt,o),Tn=He?Le.smallStretchMax:Le.stretchMax,nt=(Oe,Vt,Yt)=>Math.min(Tn,Le.stretch*Math.abs(Oe.x)/Vt+Le.stretchPerSpeed*Math.abs(Oe.v)+Le.stretchPerDrift*Math.abs(Yt)),St=nt(x.x,Ne,x.driftX),cn=nt(x.y,ye,x.driftY);u=(1+St)/Math.sqrt(1+cn),k=(1+cn)/Math.sqrt(1+St),L=!!ce||_t||un||x.driftX!==0||x.driftY!==0}let O=Math.abs(x.x.x)>.01||Math.abs(x.y.x)>.01,Z=`${x.x.x.toFixed(3)}px`,re=`${x.y.x.toFixed(3)}px`,y=O?x.own?`calc(${x.own[0]} + ${Z}) calc(${x.own[1]??"0px"} + ${re})`:`${Z} ${re}`:"",I=n.grow??1,le=Math.abs(u-1)<1e-4&&Math.abs(k-1)<1e-4,B=le?I===1?"":I.toFixed(4):`${(I*u).toFixed(5)} ${(I*k).toFixed(5)}`;(y!==x.moved||B!==x.scaled)&&(L=!0),y!==x.moved&&(M.style.translate=x.moved=y),B!==x.scaled&&(M.style.scale=x.scaled=B);let ke=n.pulled??(n.pulled={x:0,y:0,sx:1,sy:1});return ke.x=O?x.x.x:0,ke.y=O?x.y.x:0,ke.sx=le?1:u,ke.sy=le?1:k,L},Pt=n=>{let o=ge.x-n.screenX,m=ge.y-n.screenY,g=Math.hypot(o,m),M=n.cursorLight?ge.mix:0;return{aim:M>0&&g>.5?Math.round(Math.atan2(m,o)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:M}},Ut=(n,o)=>{let m=Je.on&&o.pointerLight!==!1?D(n.glow.x):0;if(m<=0)return null;let g=.2126*o.surface[0]+.7152*o.surface[1]+.0722*o.surface[2],M=n.onBlob&&n.blob?Math.max(n.blob.hx,n.blob.hy):Math.max(o.hx,o.hy),x=D(Je.size*2*M,Je.sizeMin,Math.max(Je.sizeMin,Je.sizeMax));return[n.x,n.y,x,m*D(qa(Je.strengthDark,Je.strength,Pn(.25,.6,g)))]},vt=4,on=Array.from({length:vt},(n,o)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(m=>`${m}[${o}]`)),Rr=Array.from({length:vt},(n,o)=>`uNearPair[${o}]`),$t=on[0].length*4+2,Wn=n=>n.refraction?n.strength*Math.max(0,n.tune?.mirror??1)*D((1-n.refraction.frost)/.4):0,Er=n=>{let o=n.reflection?D(n.reflection.height*fe.reach,fe.reachMin,Math.max(fe.reachMin,fe.reachMax)):0;return{deep:Math.max(.01,fe.depth)*Math.max(1,Math.min(n.hx,n.hy,o||1/0)),reach:Wn(n)>0&&n.reflection?o:0,soft:Math.max(0,fe.soft)*o}},pt=new Map,Hn=new Set,vn=!1,Tr=(n,o)=>{let m=_e(n);if(!m||!o||o.width<2||o.height<2)return null;let g=o.scale&&o.scale>0?o.scale:1,M=Math.max(0,Math.min(o.radius,o.hx-.5,o.hy-.5)),x=o.refraction?(o.band??0)*o.unit:0;return{v:n,m:o,host:m,g,sx:o.screenX,sy:o.screenY,x:o.screenX+o.bodyX*g,y:o.screenY,hx:Math.max(o.hx,.5*o.unit)*g,hy:Math.max(o.hy,.5*o.unit)*g,r:M*g,fr:Math.min(Math.max(M,x),Math.max(0,Math.min(o.hx,o.hy)-.5))*g,rest:Qr*o.unit*g,du:o.unit*g}},ca=n=>Number.parseInt(getComputedStyle(n).zIndex)||0,kr=(n,o,m,g,M)=>{let x=1/n.du,u=o.m,k=u.refraction,L=u.border?Math.max(0,u.borderWidth??1):0,O=u.border??u.color;M.push((o.x-n.sx)*x,(o.y-n.sy)*x,o.hx*x,o.hy*x),M.push(o.r*x,o.fr*x,Math.max(m*x,.001),Math.max(u.bevel,2)*o.du*x),M.push(u.color[0],u.color[1],u.color[2],k?D(k.frost):0),M.push(O[0],O[1],O[2],L>0?D(u.borderAlpha??1):0),M.push((k?.refract??0)*o.du*x,k?1:0,L*o.g*x,Pt(u).aim),M.push(u.shadow*u.strength,u.shadowSoftness*o.du*x,u.shadowOffset*o.du*x,o.du*x);let Z=Er(u),re=Wn(n.m);M.push(Z.deep*o.g*x,Z.reach*o.g*x,Z.soft*o.g*x,re>0?Wn(u)/re:0);let y=u.glow??te(o.v);y?M.push((o.sx+y.x*o.g-n.sx)*x,(o.sy+y.y*o.g-n.sy)*x,y.r*o.g*x,Math.max(0,y.amount)):M.push(0,0,1,0);let I=Ue.get(o.v),le=I?Ut(I,u):null;le?M.push((o.sx+le[0]*o.g-n.sx)*x,(o.sy+le[1]*o.g-n.sy)*x,le[2]*o.g*x,le[3]):M.push(0,0,1,0);let[B,ke]=[ca(n.host),ca(o.host)];M.push((B!==ke?ke>B:n.host.compareDocumentPosition(o.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,g)},Ar=n=>{let o=[],m=new Set;for(let u of je){if(u.button!==!0||!u.visible)continue;m.add(u);let k=n.get(u);k===void 0&&n.set(u,k=u.lens(!1));let L=Tr(u,k);L&&o.push(L)}Hn=m;let g=new Set,M=new Set,x=new Set;for(let u of o){let k=[];for(let y of o){if(y===u||u.host.contains(y.host)||y.host.contains(u.host))continue;let I=Zr(Math.min(u.rest,y.rest));if(I<=0)continue;let le=Math.max(Math.abs(y.x-u.x)-u.hx-y.hx,Math.abs(y.y-u.y)-u.hy-y.hy),B=I*(1-Pn(.5,1,le/I));B>.05&&k.push({b:y,gap:le,k:B,join:(1-Pn(I/4,I/2,le))*D(Mt.light)})}k.sort((y,I)=>y.gap-I.gap);let L=[],O=[];for(let{b:y,k:I,join:le}of k.slice(0,vt))kr(u,y,I,le,L),O.push(y.host);let Z=pt.get(u.v);((Z?.length??0)!==L.length||L.some((y,I)=>y!==Z[I]))&&g.add(u.v),L.length?(pt.set(u.v,L),x.add(u.v)):pt.delete(u.v);let re=u.v.near??[];(re.length!==O.length||O.some(y=>!re.includes(y)))&&(u.v.near=O.length?O:void 0,M.add(u.v))}for(let u of[...pt.keys()])x.has(u)||(pt.delete(u),g.add(u));return{changed:g,regrouped:M}},Xn={grain:32,most:.85},Cr=(n,o,m,g,M,x)=>{let u=o.refraction;if(!u?.part||x||(u.blur??0)>0||(u.radial??0)>0||u.bezel&&u.bezel.depth>0||u.magnify<=-1||o.blob||o.droplet&&o.droplet.r>0||o.droplets?.length||n.button===!0&&Mt.on&&pt.get(n)?.length)return null;let k=o.unit,L=u.magnify>=0?1:1/(1+u.magnify),O=Math.max(o.hx,k/2)+2,Z=Math.max(o.hy,k/2)+2,re=Math.abs(u.refract)*(1+.35*Math.abs(u.dispersion))*k,y=Math.max(u.blurCenter,u.blurEdge)+Math.log2(Math.max(k*m/2.27,.001)),I=2**(Math.ceil(Math.max(y,0))+2)+4,le=(We,He,Xe)=>{let Be=Math.max(0,Math.floor(D(We*m,0,Xe)-I)),ce=Math.min(Xe,Math.ceil(D(He*m,0,Xe)+I)),gt=Math.min(Xe,Math.ceil((ce-Be)/Xn.grain)*Xn.grain);return[Math.max(0,Math.min(Be,Xe-gt)),gt]},[B,ke]=le(o.cx+Math.min(0,L*(o.bodyX-O))-re,o.cx+Math.max(0,L*(o.bodyX+O))+re,g),[Ne,ye]=le(o.cy-L*Z-re,o.cy+L*Z+re,M);return ke*ye<Xn.most*g*M?{x:B,y:Ne,w:ke,h:ye}:null},Lr=(n,o)=>!n||!!o&&n.x<=o.x&&n.y<=o.y&&n.x+n.w>=o.x+o.w&&n.y+n.h>=o.y+o.h,sn={pad:3,most:.85},Pr=(n,o,m,g,M,x)=>{if(M||x||n.blob||n.droplet&&n.droplet.r>0||n.droplets?.length)return null;let u=n.unit,k=Math.max(n.hx/u,.5),L=Math.max(n.hy/u,.5),O=k,Z=L,re=L;if(n.shadow*n.strength>0){let We=n.shadowSoftness,He=n.shadowOffset;if(!(We>0)||!Number.isFinite(He))return null;O=k+1.5*We,Z=L+Math.max(0,We-He,1.5*We-1.6*He),re=L+Math.max(0,We+He,1.5*We+1.6*He)}let y=u*o,I=(n.cx+n.bodyX)/u,le=n.cy/u,B=Math.max(0,Math.floor((I-O)*y)-sn.pad),ke=Math.min(m,Math.ceil((I+O)*y)+sn.pad),Ne=Math.max(0,Math.floor((le-Z)*y)-sn.pad),ye=Math.min(g,Math.ceil((le+re)*y)+sn.pad);return ke>B&&ye>Ne&&(ke-B)*(ye-Ne)<sn.most*m*g?{x:B,y:Ne,w:ke-B,h:ye-Ne}:null},qn=(n,o,m,g,M=!1,x=!1)=>{let u=g!==void 0?g:n.lens(o),k=qt.get(n);if(k||qt.set(n,k={sent:[],box:""}),!u||u.width<2||u.height<2){n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height),k.sent.length=0;return}let L=`${u.left}|${u.top}|${u.width}|${u.height}`;if(L!==k.box){k.box=L;let R=n.canvas.style;R.left=`${u.left}px`,R.top=`${u.top}px`,R.width=`${u.width}px`,R.height=`${u.height}px`}let O=Math.min(window.devicePixelRatio||1,2),Z=Math.max(2,Math.round(u.width*O)),re=Math.max(2,Math.round(u.height*O));(n.canvas.width!==Z||n.canvas.height!==re)&&(n.canvas.width=Z,n.canvas.height=re,k.sent.length=0);let y=u.unit,I=u.refraction,le=!0,B,ke,Ne=!!I&&I.paint.length>1,ye=A(u,O),We=I?.part?Cr(n,u,O,Z,re,ye):null;if(I){B=T.get(n),B||T.set(n,B={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let R=performance.now(),Ze=B.w===Z&&B.h===re&&B.skip===ye,Ve=Lr(B.held,We);ge.active&&Math.abs(ge.x-u.screenX)<=u.width/2+be.reach&&Math.abs(ge.y-u.screenY)<=u.height/2+be.reach&&(B.near=R);let st=x&&R-B.near>be.after;if(le=!m&&Ze&&Ve&&(M||st||R-B.at<H),!le){let bt=ye?Math.max(2,Math.ceil(Z/2**ye)):Z,wt=ye?Math.max(2,Math.ceil(re/2**ye)):re,De=b(bt,wt,Ne?Z:0,Ne?re:0);De.back.ctx.setTransform(1,0,0,1,0,0),De.back.ctx.clearRect(0,0,bt,wt),ye?De.back.ctx.setTransform(bt/u.width,0,0,wt/u.height,0,0):De.back.ctx.setTransform(O,0,0,O,0,0),Ne&&De.front&&(De.front.ctx.setTransform(1,0,0,1,0,0),De.front.ctx.clearRect(0,0,Z,re),De.front.ctx.setTransform(O,0,0,O,0,0)),le=I.paint(De.back.ctx,(De.front??C).ctx)===!1&&Ze&&Ve,le||(ke=De,B.w=Z,B.h=re,B.skip=ye,B.at=R)}}Ie.length=ct.length=rt.length=0;let He=I?D((1-I.frost)/.4):0,Xe=u.strength*Math.max(0,u.tune?.mirror??1)*He,Be=Xe>.001?u.reflection:void 0;if(o&&u.reflection&&!Be){let R=q.get(n);R&&(R.due=!0)}let ce,gt=!1,_t,un=-1;if(Be){let R=q.get(n);R||(fe.fade>0&&ee(),q.set(n,R={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),_t=R;let Ze=R,Ve=D(Be.height*fe.reach,fe.reachMin,Math.max(fe.reachMin,fe.reachMax)),st=Math.max(2,Math.ceil((u.width+2*Ve)*j)),bt=Math.max(2,Math.ceil((u.height+2*Ve)*j)),wt=performance.now();if((o||Be.live&&m||R.w!==st||R.h!==bt||R.reach!==Ve)&&(R.due=!0),!(R.due&&R.w&&n.around==="moving"&&!Be.live)){if(R.due&&R.w&&Me&&!Be.live&&wt-R.at<F)R.busy=!0;else if(R.due&&R.w&&wt-R.at<xe)R.timer||(R.timer=window.setTimeout(()=>{Ze.timer=0,q.get(n)===Ze&&(n.repaint=!0,Ce())},xe-(wt-R.at)));else if(R.due){R.due=!1,(W.canvas.width!==st||W.canvas.height!==bt)&&(W.canvas.width=st,W.canvas.height=bt);let De=W.ctx;De.setTransform(1,0,0,1,0,0),De.clearRect(0,0,st,bt),De.setTransform(j,0,0,j,Ve*j,Ve*j),Be.paint(De,Ve),ce=R,R.since&&wt-R.since>=R.over&&Y(R);let Aa=Math.max(0,Be.live?Math.min(fe.fade,xe):fe.fade),Ca=R.pic.tex!==null&&R.w===st&&R.h===bt&&R.reach===Ve,jn=Aa>0?X(W.canvas):null;Ca&&jn&&R.glance&&V(jn,R.glance)&&ee()?(gt=!0,R.since=wt,R.over=Aa,R.even=!!Be.live,R.dx=(u.left-R.left)*j/st,R.dy=-(u.top-R.top)*j/bt):Ca||(R.since=0),R.glance=jn,R.w=st,R.h=bt,R.at=wt,R.left=u.left,R.top=u.top,R.reach=Ve,z.push(R),le=!1}}if(R.since){le=!1;let De=(wt-R.since)/R.over;un=De>=1?1:R.even?De:.5-.5*Math.cos(Math.PI*De),De<1&&he.add(n)}E("uAroundBox",(R.left-u.left-R.reach)/y,(R.top-u.top-R.reach)/y,R.w/j/y,R.h/j/y),E("uAroundScale",j*y),E("uReach",Ve/y)}else E("uAroundBox",0,0,1,1),E("uAroundScale",1),E("uReach",0);E("uTextured",I?1:0),E("uRefract",I?.refract??0),E("uMag",I?.magnify??0),E("uDisp",I?.dispersion??0),E("uBlurCenter",I?.blurCenter??0),E("uBlurEdge",I?.blurEdge??0),E("uBlurShift",Math.log2(Math.max(y*O/2.27,.001))),E("uFrost",I?.frost??0),E("uBackSkip",ye),E("uFrostBlur",Math.max(0,I?.blur??0)/y),E("uFrostMix",D(I?.blurMix??1));let Tn=Math.max(0,I?.radial??0);E("uRadial",Tn*window.innerWidth/y,Tn*window.innerHeight/y);let nt=I?.bezel&&I.bezel.depth>0?I.bezel:void 0;E("uBezel",nt?nt.depth/y:0,nt?nt.bend/y:0,nt?D(nt.zoom??1,.25,8):1,nt?Math.max(0,nt.split??0):0),E("uBezelShine",nt?D(nt.shine??0):0),E("uCssPx",1/y),E("uSize",Z,re),E("uRoom",Math.max(0,u.room?.x??0)*O,Math.max(0,u.room?.top??0)*O),E("uUnit",y*O),E("uDevicePx",1/(y*O)),E("uCenter",u.cx/y,u.cy/y),E("uHalf",Math.max(u.hx/y,.5),Math.max(u.hy/y,.5));let St=Math.max(0,Math.min(u.radius,u.hx-.5,u.hy-.5)/y);E("uRadius",St);let cn=I?nt?nt.depth/y:u.band??0:0;E("uBand",cn);let Oe=R=>Math.min(Math.max(R,cn),Math.max(0,(Math.min(u.hx,u.hy)-.5)/y));E("uFieldRadius",Oe(St));let[Vt,Yt,hn,ya]=u.corners?u.corners.map(R=>Math.max(0,Math.min(R,u.hx-.5,u.hy-.5)/y)):[St,St,St,St];E("uCorners",Vt,Yt,hn,ya),E("uFieldCorners",Oe(Vt),Oe(Yt),Oe(hn),Oe(ya)),E("uBodyX",u.bodyX/y),E("uDrop",(u.droplet?.x??0)/y,(u.droplet?.r??0)/y,(u.droplet?.k??0)/y);let Kt=u.droplets,Ma=Kt?Math.min($a.length,Kt.length):0;E("uDropCount",Ma);for(let R=0;R<Ma;R++)E($a[R],Kt[R].x/y,Kt[R].y/y,Kt[R].r/y,Kt[R].k/y);let qe=u.blob;E("uBlob",(qe?.x??0)/y,(qe?.y??0)/y,(qe?.hx??0)/y,(qe?.hy??0)/y),E("uBlobShape",(qe?.r??0)/y,(qe?.k??0)/y),E("uBlobNeck",(qe?.neck?.x??0)/y,(qe?.neck?.w??0)/y),E("uBlobFade",qe?.fade?.amount??0,qe?.fade?.reach??.5);let yt=qe?.material;E("uBlobMat",D(yt?.frost??0),Math.max(0,yt?.blur??0)/y,Math.max(.05,yt?.bendCurve??1.6),.35*Math.max(.05,yt?.bendDepth??1)),E("uBlobLine",Math.max(0,yt?.borderWidth??0)/y,D(yt?.borderAlpha??0),yt?1:0,D(yt?.borderShade??1));let Vn=yt?.color??u.color;E("uBlobLook",Vn[0],Vn[1],Vn[2],Math.max(0,yt?.saturation??u.tune?.saturation??1)),E("uBevel",Math.max(u.bevel,2));let ht=u.tune??{};E("uRim",.55*u.strength*(ht.rim??1)),E("uCaustic",.08*u.strength*(ht.caustic??1)),E("uInner",.1*u.strength*(ht.inner??1)),E("uTopRefl",.3*u.strength*(ht.reflection??1)),E("uTopBase",.02*u.strength*(ht.reflection??1)),E("uRimWidth",Math.max(.05,ht.rimWidth??1)),E("uFresnel",.02*(ht.fresnel??1));let Sa=u.reflection?D(u.reflection.height*fe.reach,fe.reachMin,Math.max(fe.reachMin,fe.reachMax)):0,Br=Math.max(.01,fe.depth)*Math.max(1,Math.min(u.hx,u.hy,Sa||1/0))/y;E("uMirror",D(fe.line)*Xe,fe.band*Xe,Br,D(fe.dim)),E("uSoft",Math.max(0,fe.soft)*Sa/y);let Yn=Math.max(fe.near+fe.mid+fe.far,.001);E("uSeen",fe.near/Yn,fe.mid/Yn,fe.far/Yn,Math.max(0,fe.gain)),E("uBounce",Math.max(0,fe.bounce),D(fe.tint)*He),E("uFall",Math.max(.05,fe.fall)),E("uUnder",Math.max(0,fe.under),Math.max(fe.under+.001,fe.underFull)),E("uBendCurve",Math.max(.05,ht.bendCurve??1.6)),E("uEdgeBand",.35*Math.max(.05,ht.bendDepth??1)),E("uSaturation",Math.max(0,ht.saturation??1)),E("uFrostEdge",Math.max(.05,ht.frostEdge??1)),E("uShadow",u.shadow*u.strength),E("uShadowSoft",u.shadowSoftness),E("uShadowOffset",u.shadowOffset),E("uShadowFlush",u.shadowFlush?1:0),E("uSurface",...u.surface),E("uColor",...u.color),E("uEdgeClear",u.edgeClear),E("uBorder",...u.border??u.color);let Kn=u.outline&&u.outline.alpha>0?Math.max(0,u.outline.width):0;E("uBorderWidth",u.border?(Math.max(0,u.borderWidth??1)+Kn)/y:0),E("uOutline",...u.outline?.color??u.color,Kn?D(u.outline.alpha):0),E("uOutlineWidth",Kn/y),E("uBorderAlpha",D(u.borderAlpha??1));let{aim:Ra,mix:Dr}=Pt(u);E("uLightDir",Math.cos(Ra),Math.sin(Ra)),E("uLightMix",Dr);let Rt=u.glow??te(n);E("uGlow",(Rt?.x??0)/y,(Rt?.y??0)/y,(Rt?.r??0)/y,Math.max(0,Rt?.amount??0)),E("uGlowHalo",Rt?.halo?Rt.halo.around==="blob"&&qe?2:1:0,D(Rt?.halo?.amount??0)),E("uGlowBlob",D(Rt?.blob??1));let Ae=Ue.get(n),Nt=u.lightOf&&u.lightOf!==n?Ue.get(u.lightOf):void 0;if(Nt)Ae={...Nt,x:Nt.x+Nt.sx-Nt.bodyX-u.screenX,y:Nt.y+Nt.sy-u.screenY};else if(Je.on&&u.pointerLight!==!1){if(!Ae){let Ze=_e(n);Ae={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Ze&&getComputedStyle(Ze).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},Ue.set(n,Ae)}Ae.sx=u.screenX+u.bodyX,Ae.sy=u.screenY,Ae.hx=u.hx,Ae.hy=u.hy,Ae.bodyX=u.bodyX,Ae.blob=qe?{x:qe.x,y:qe.y,hx:qe.hx,hy:qe.hy}:null;let R=Ae.press||we.id!==-1&&Lt(n,Ae)&&K(n);R!==Ae.press&&(Ct=!0,R&&(Ae.x=we.x-u.screenX,Ae.y=we.y-u.screenY,Ae.onBlob=Gt(Ae)&&(Math.abs(we.x-Ae.sx)>Ae.hx||Math.abs(we.y-Ae.sy)>Ae.hy))),Ae.press=R}let dn=Ae?Ut(Ae,u):null;dn?E("uLight",dn[0]/y,dn[1]/y,dn[2]/y,dn[3]):E("uLight",0,0,1,0);let Ft=n.button===!0&&Mt.on?pt.get(n):void 0,kn=Ft?Math.min(vt,Ft.length/$t):0;E("uNearCount",kn),kn&&E("uNearFade",Math.max(.01,Mt.lightFade));for(let R=0;R<kn;R++){let Ze=on[R];for(let Ve=0;Ve<Ze.length;Ve++){let st=R*$t+Ve*4;E(Ze[Ve],Ft[st],Ft[st+1],Ft[st+2],Ft[st+3])}E(Rr[R],Ft[R*$t+$t-2],Ft[R*$t+$t-1])}if(le&&k.sent.length===Ie.length&&Ie.every((R,Ze)=>R===k.sent[Ze]))return;k.sent=Ie.slice(),(t.width<Z||t.height<re)&&(t.width=Math.max(t.width,Z),t.height=Math.max(t.height,re)),e.viewport(0,0,Z,re),e.activeTexture(e.TEXTURE0),B&&ke?B.held=v(B.back,ke.back.canvas,!0,We):e.bindTexture(e.TEXTURE_2D,B?.back.tex??Te.back),e.activeTexture(e.TEXTURE1),B&&ke?.front&&Ne?v(B.front,ke.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,Ne&&B?.front.tex||Te.front),ce&&gt?([ce.pic,ce.was]=[ce.was,ce.pic],e.activeTexture(e.TEXTURE5),v(ce.next,W.canvas,!0)):ce&&(e.activeTexture(ce.since?e.TEXTURE5:e.TEXTURE2),v(ce.since?ce.next:ce.pic,W.canvas,!0)),_t?.since&&(un>=1?Y(_t):ve(_t,un,Z,re)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,_t?.pic.tex||Te.back),Fe();let Ea=I&&!qe?.material?Math.max(0,I.blur??0)*Math.min(1,Math.max(.05,ht.frostEdge??1))*O:0,Et=Ea>=ne.sigma&&4*u.hx*u.hy*O*O>=ne.area?Math.min(ne.most,Math.floor(Ea/ne.texel)):0,Ta=Et>=2?Math.ceil(Z/Et)+1:0,ka=Et>=2?Math.ceil(re/Et)+1:0;if(Et>=2&&ft(Ta,ka)){let R=1/(Et*de.w),Ze=1/(Et*de.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Te.front),e.bindFramebuffer(e.FRAMEBUFFER,de.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,Ta,ka),e.uniform4f(Ke,1,Et,R,Ze),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,Z,re),e.bindTexture(e.TEXTURE_2D,de.tex),e.uniform4f(Ke,2,Et,R,Ze),Pe=2}else Pe&&(e.uniform4f(Ke,0,1,0,0),Pe=0);let at=Pr(u,O,Z,re,kn,!!Rt?.halo);at&&(e.enable(e.SCISSOR_TEST),e.scissor(at.x,re-at.y-at.h,at.w,at.h)),e.drawArrays(e.TRIANGLES,0,3),n.ctx.clearRect(0,0,Z,re),at?(e.disable(e.SCISSOR_TEST),n.ctx.drawImage(t,at.x,t.height-re+at.y,at.w,at.h,at.x,at.y,at.w,at.h)):n.ctx.drawImage(t,0,t.height-re,Z,re,0,0,Z,re),n.drawn?.()},ln=new Set,ha=n=>{let o=!1;for(let m of[...ln])m(n)?o=!0:ln.delete(m);return o},yn=!1,Mn=0,da=n=>{let o=Mn?Math.min((n-Mn)/1e3,.03333333333333333):.016666666666666666;Mn=n,yn=ha(o),yn?requestAnimationFrame(da):Mn=0},fa=()=>{yn||!ln.size||(yn=!0,requestAnimationFrame(da))},Sn=0,Rn=0,Fr=n=>{if(Sn=0,xt)return;let o=Rn?Math.min((n-Rn)/1e3,1/30):1/60;Rn=n;let m=ot.matches,g=ge.active&&!m?1:0,M=ge.mix;ge.mix+=(g-ge.mix)*Math.min(1,o*6),Math.abs(ge.mix-g)<.002&&(ge.mix=g);let x=ge.moved||ge.mix!==M;ge.moved=!1;let u=ge.mix!==g;Me=Ee||u,ha(o)&&(u=Me=!0);let k=Mt.on;if(!k&&pt.size){for(let y of pt.keys())y.near=void 0,y.dirty=!0;pt.clear()}let L=[],O=!1,Z=!1,re=vn;vn=!1;for(let y of je){let I=y.step(o,m),le=zt(y,o,m),B=I||le,ke=Se(y,o,m),Ne=oe(y,o,m),ye=ke||Ne;(B||ye)&&(u=Me=!0);let We=k&&y.button===!0;We&&y.visible!==Hn.has(y)&&(re=!0);let He=he.delete(y);if(!y.visible)continue;let Xe=y.repaint===!0;if(y.around==="changed"){let Be=q.get(y);Be&&O?Z=!0:(y.around=void 0,Be&&(O=He=Be.due=!0))}if(B||ye||y.dirty||Xe||x||He){let Be=!(B||ye||y.dirty||Xe||x),ce=y.dirty;y.dirty=!1,y.repaint=!1;let gt=!(B||ye||ce||Xe);We?L.push({v:y,refresh:ce,repaint:B||ce||Xe,kept:Be,lightOnly:gt}):qn(y,ce,B||ce||Xe,void 0,Be,gt)}}if(k&&(L.length||re)){let y=new Map;for(let B of L)y.set(B.v,B.v.lens(B.refresh));let{changed:I,regrouped:le}=Ar(y);for(let B of L)qn(B.v,B.refresh,B.repaint||le.has(B.v),y.get(B.v),B.kept,B.lightOnly&&!I.has(B.v)&&!le.has(B.v));for(let B of I)B.visible&&!L.some(ke=>ke.v===B)&&qn(B,!1,le.has(B),y.get(B))}if(Ct&&(u=!0),Ct=!1,u)for(let y of z)y.busy=!0;if(z.length=0,Ee=u,u)Ce();else{Sn||(Rn=0);let y=!1;for(let[I,le]of q)le.busy&&(le.busy=!1,le.due=!0,le.at=0,I.repaint=!0,y=!0);y&&Ce()}(he.size||Z)&&Ce()},Ce=()=>{!Sn&&!xt&&(Sn=requestAnimationFrame(Fr))},En=()=>{for(let n of je)n.dirty=!0;Ce()},ma=120,ut={at:0,timer:0,boxes:new Set,beside:new Set},pa=()=>{let n=ma-(performance.now()-ut.at);if(n>1){ut.timer=window.setTimeout(pa,n);return}ut.timer=0,ut.boxes.clear();let o=!1;for(let m of ut.beside)je.has(m)&&(m.around="changed",o=!0);ut.beside.clear(),o&&Ce()};window.addEventListener("scroll",n=>{let o=n.target instanceof Element?n.target:null;if(!(!o||!q.size)){if(!ut.boxes.has(o)){ut.boxes.add(o);let m;for(let[g,M]of q){if(!g.visible||!M.w||ut.beside.has(g)||o.contains(g.canvas))continue;m??=o.getBoundingClientRect();let x=g.canvas.getBoundingClientRect();m.right>x.left-M.reach&&m.left<x.right+M.reach&&m.bottom>x.top-M.reach&&m.top<x.bottom+M.reach&&(ut.beside.add(g),g.around="moving")}}ut.at=n.timeStamp,ut.timer||(ut.timer=window.setTimeout(pa,ma))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",n=>{n.pointerType==="mouse"&&(ge.x=n.clientX,ge.y=n.clientY,ge.active=!0,ge.moved=!0,Ce())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{ge.active=!1,ge.moved=!0,Ce()}),window.addEventListener("pointerdown",n=>{if(!Le.on||n.button!==0||ot.matches||!(n.target instanceof Node)||na.has(n))return;let o=null,m=null;for(let x of je){let u=_e(x);if(!(x.pull!==!0||!u||!u.contains(n.target)||u.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(ie.get(x)?.by)return;(!m||m.contains(u))&&(o=x,m=u)}}if(!o||!m)return;let g=pe(o);if(!g.moved){let x=getComputedStyle(m).translate;g.own=!x||x==="none"?null:x.split(" ")}let M=Re(m,g);g.by={id:n.pointerId,x:n.clientX,y:n.clientY,nowX:n.clientX,nowY:n.clientY,cx:M.x,cy:M.y,lastX:M.x,lastY:M.y,size:Math.max(m.offsetWidth,m.offsetHeight)},g.driftX=g.driftY=0,o.held=!0,Ce()},{passive:!0,capture:!0}),window.addEventListener("pointermove",n=>{for(let o of ie.values())o.by?.id===n.pointerId&&(o.by.nowX=n.clientX,o.by.nowY=n.clientY,Ce())},{passive:!0,capture:!0});let ga=n=>{for(let[o,m]of ie)m.by?.id===n.pointerId&&(lt(o,m),Ce())};window.addEventListener("pointerup",ga,{passive:!0,capture:!0}),window.addEventListener("pointercancel",ga,{passive:!0,capture:!0});let $n=()=>{ge.moved=!0,Ce()};window.addEventListener("pointermove",n=>{!Je.on||n.pointerId!==we.id||(we.x=n.clientX,we.y=n.clientY,we.over=n.target,$n())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",n=>{!Je.on||n.button!==0||na.has(n)||(we.x=n.clientX,we.y=n.clientY,we.over=n.target,we.id=n.pointerId,$n())},{passive:!0,capture:!0});let ba=n=>{if(n.pointerId===we.id){we.id=-1;for(let o of Ue.values())o.press=!1;$n()}};window.addEventListener("pointerup",ba,{passive:!0,capture:!0}),window.addEventListener("pointercancel",ba,{passive:!0,capture:!0}),window.addEventListener("pointerdown",n=>{if(n.button!==0||na.has(n)||!(n.target instanceof Node))return;let o=n.target instanceof Element?n.target.closest(Ge):null,m=o&&!o.matches('[data-disabled], [aria-disabled="true"]')?o:null,g=null,M=null;for(let u of je){let k=_e(u);!k||k.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(u.button===!0?!(u.pressArea??k).contains(n.target):!m||u.choices===!1||!u.visible||!k.contains(m))||(!M||M.contains(k))&&(g=u,M=k)}let x=g&&ae(g,n.clientX,n.clientY,g.button===!0?void 0:m??void 0);x&&(x.by=n.pointerId)},{passive:!0,capture:!0});let wa=n=>{for(let o of G.values())o.by===n.pointerId&&(o.by=-1,Ce())};window.addEventListener("pointerup",wa,{passive:!0,capture:!0}),window.addEventListener("pointercancel",wa,{passive:!0,capture:!0});let xa=n=>{if(n.key!==" "&&n.key!=="Enter")return;let o=n.type==="keydown";if(o&&n.repeat)return;if(!o){for(let k of G.values())k.key=!1;return Ce()}let m=document.activeElement;if(!m)return;let g=m.closest(Ge),M=g&&!g.matches('[data-disabled], [aria-disabled="true"]')?g:null,x=null,u=null;for(let k of je){let L=_e(k);if(!(!L||L.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(k.button===!0){if(!m.contains(k.canvas))continue;let O=ae(k);O&&(O.key=!0)}else M&&k.choices!==!1&&k.visible&&L.contains(M)&&(!u||u.contains(L))&&(x=k,u=L)}if(x&&M){let k=M.getBoundingClientRect(),L=ae(x,k.left+k.width/2,k.top+k.height/2,M);L&&(L.key=!0)}Ce()};window.addEventListener("keydown",xa,!0),window.addEventListener("keyup",xa,!0),window.addEventListener("focusout",()=>{for(let n of G.values())n.key=!1;Ce()},!0);let va=n=>{if(n.key!==" "&&n.key!=="Enter")return;let o=n.type==="keydown";if(o&&(!Je.on||n.repeat))return;let m=document.activeElement;for(let[g,M]of Ue){let x=o&&!M.free&&!!m&&m.contains(g.canvas);x&&!M.key&&!M.press&&(M.x=M.bodyX,M.y=0),M.key=x}Ce()};return window.addEventListener("keydown",va,!0),window.addEventListener("keyup",va,!0),window.addEventListener("focusout",()=>{for(let n of Ue.values())n.key=!1;Ce()},!0),new MutationObserver(En).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(En).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",En),window.addEventListener("resize",En,{passive:!0}),t.addEventListener("webglcontextlost",()=>{xt=!0;for(let n of je)n.lost(),n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height);for(let[n,o]of ie){let m=_e(n);n.held=!1,m&&o.moved&&(m.style.translate=""),m&&o.scaled&&(m.style.scale="")}ie.clear(),fa(),Fn=void 0}),{add:n=>{je.add(n),vn=!0,Ce()},remove:n=>{je.delete(n),Ue.delete(n),G.delete(n),n.button===!0&&(vn=!0,Ce()),pt.delete(n),Hn.delete(n),n.near=void 0;let o=ie.get(n);if(o){ie.delete(n),n.held=!1;let M=_e(n);M&&o.moved&&(M.style.translate=""),M&&o.scaled&&(M.style.scale="")}let m=q.get(n);m&&(q.delete(n),he.delete(n),clearTimeout(m.timer),e.deleteTexture(m.pic.tex),e.deleteTexture(m.was.tex),e.deleteTexture(m.next.tex));let g=T.get(n);g&&(T.delete(n),e.deleteTexture(g.back.tex),e.deleteTexture(g.front.tex))},wake:Ce,light:(n,o)=>{n.button===!0||o?.press?ae(n,void 0,void 0,void 0,o?.on,o?.press===!0&&n.button!==!0,o?.brief):ae(n,void 0,void 0,o?.on??_e(n)??void 0,void 0,!1,o?.brief)},lit:n=>(G.get(n)?.glow.x??0)>.004||(Ue.get(n)?.glow.x??0)>.004,drive:n=>(ln.add(n),xt?fa():Ce(),()=>{ln.delete(n)}),resolveColor:tt}}var Fn;function Qt(){return typeof window>"u"?null:(Fn===void 0&&(Fn=ao()),Fn)}var Ye={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},ro=120,oo=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,io=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px
uniform float uKeepSoft; // how far in from its edge the picture fades out, CSS px (0: at the edge)

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow(abs((u + 2.6) / 1.4), 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow(abs((u * 0.5 + 0.2) / 0.9), 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    // (A box of room around what was pressed lets the picture go softly, over its room: light
    // that reaches past the glass, a lit thumb's halo, fades there and is not cut off on a line.)
    shown *= smoothstep(-0.5 - uKeepSoft, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`,Bn=.19;function so(t,e,a,i){let r=c=>c*t*Math.exp(-c/a)+e*Math.exp(-2*c/a);if(t*a/Math.E+e*Math.exp(-96/a)<Bn)return 0;if(r(i)>=Bn)return i;let s=Math.min(a,i);if(r(s)<Bn)return s;let d=i;for(let c=0;c<24;c++){let l=(s+d)/2;r(l)>=Bn?s=l:d=l}return d}var en;function Ya(){if(en!==void 0)return en;en=null;let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1}),a=document.createElement("canvas"),i=a.getContext("2d");if(!e||!i)return null;let r=(w,f)=>{let v=e.createShader(w);return v?(e.shaderSource(v,f),e.compileShader(v),v):null},s=r(e.VERTEX_SHADER,oo),d=r(e.FRAGMENT_SHADER,io),c=e.createProgram();if(!s||!d||!c)return null;if(e.attachShader(c,s),e.attachShader(c,d),e.linkProgram(c),!e.getProgramParameter(c,e.LINK_STATUS)){for(let w of[s,d])e.getShaderParameter(w,e.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",e.getShaderInfoLog(w));return null}e.useProgram(c),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let l=e.getAttribLocation(c,"aPos");e.enableVertexAttribArray(l),e.vertexAttribPointer(l,2,e.FLOAT,!1,0,0),e.uniform1i(e.getUniformLocation(c,"uPage"),0);let h={};for(let w of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR","uKeepSoft"])h[w]=e.getUniformLocation(c,w);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-glass-gather",""),t.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{It?.end(),en=null}),en={canvas:t,gl:e,at:h,tex:null,tw:0,th:0,picture:a,ctx:i},en}var It=null;function Ka(t,e,a,i){if(!lo())return null;let r=Qt(),s=Ya();if(!r||!s)return null;let{canvas:d,gl:c,at:l,picture:h,ctx:w}=s,f=Math.max(120,e.span??Ye.span),v=f*Ye.reach,S=Math.max(0,Math.floor(t.x-v)),C=Math.max(0,Math.ceil(e.above??0),Math.floor(t.y-v)),_=Math.min(innerWidth,Math.ceil(t.x+v)),N=Math.min(innerHeight,Math.ceil(t.y+v)),P=_-S,U=N-C;if(P<8||U<8)return null;let b=Math.min(2,devicePixelRatio||1),p=It?.gather??0;It?.end();let A=H=>H.hasAttribute("data-glass-skip")||!!e.skip?.(H),T=!1,W=()=>{T=!1,w.setTransform(b,0,0,b,0,0),w.fillStyle=gn(document.body),w.fillRect(0,0,P,U),Ln(w,document.body,{origin:{left:S,top:C},region:{left:S,top:C,right:_,bottom:N},skip:A,onStale:()=>{T=!0}}),c.texSubImage2D(c.TEXTURE_2D,0,0,0,c.RGBA,c.UNSIGNED_BYTE,h),c.generateMipmap(c.TEXTURE_2D)},z=()=>document.getAnimations().some(H=>{if(H.playState!=="running")return!1;let be=H.effect?.target;if(!be)return!1;for(let Ke=be;Ke;Ke=Ke.parentElement)if(A(Ke))return!1;let ne=be.getBoundingClientRect();return ne.width>0&&ne.height>0&&ne.right>S&&ne.left<_&&ne.bottom>C&&ne.top<N});h.width=Math.round(P*b),h.height=Math.round(U*b),d.width=h.width,d.height=h.height,d.style.left=`${S}px`,d.style.top=`${C}px`,d.style.width=`${P}px`,d.style.height=`${U}px`,c.viewport(0,0,d.width,d.height),c.activeTexture(c.TEXTURE0),!s.tex||s.tw!==h.width||s.th!==h.height?(s.tex&&c.deleteTexture(s.tex),s.tex=c.createTexture(),c.bindTexture(c.TEXTURE_2D,s.tex),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR_MIPMAP_LINEAR),c.texStorage2D(c.TEXTURE_2D,Math.floor(Math.log2(Math.max(h.width,h.height)))+1,c.RGBA8,h.width,h.height),s.tw=h.width,s.th=h.height):c.bindTexture(c.TEXTURE_2D,s.tex),W();let q=performance.now(),j=D(f/600,.25,1),he=.5*v/Math.sqrt(Ye.tight);c.uniform2f(l.uRes,P,U),c.uniform1f(l.uDpr,b),c.uniform2f(l.uO,t.x-S,t.y-C),c.uniform1f(l.uSpan,f),c.uniform1f(l.uReach,v),c.uniform1f(l.uScale,j),c.uniform1f(l.uWidth,he);let J=Ye.pull,ue=Ye.falloff*f,me=(e.haze??Ye.haze)*j;c.uniform2f(l.uLean,J,Ye.falloff),c.uniform4f(l.uWave,e.haze??Ye.haze,Ye.crest,Ye.trough,Ye.wake),c.uniform1f(l.uSplit,Ye.split);let $=e.keep&&parseFloat(getComputedStyle(e.keep).borderTopLeftRadius)||0,X=Math.max(0,e.soft??0),V="",Q=()=>{let H=e.keep?.getBoundingClientRect(),be=H?`${H.left},${H.top},${H.width},${H.height}`:"";if(!H||be===V)return;V=be,c.uniform4f(l.uKeep,H.left+H.width/2-S,H.top+H.height/2-C,H.width/2,H.height/2),c.uniform1f(l.uKeepR,Math.min(H.width/2,H.height/2,$));let ne=e.keep instanceof HTMLElement&&e.keep.offsetWidth?H.width/e.keep.offsetWidth:1;c.uniform1f(l.uKeepSoft,X*ne)};c.uniform4f(l.uKeep,0,0,0,0),c.uniform1f(l.uKeepR,0),c.uniform1f(l.uKeepSoft,0),Q();let ee=performance.now(),Y=!1,ve=()=>{},xe=()=>{Y||(Y=!0,ve(),removeEventListener("scroll",F,{capture:!0}),removeEventListener("resize",xe),d.remove(),It===Me&&(It=null))},F=()=>{i?.()||xe()},Me={end:xe,gather:p};It=Me;let Ee=!0,Te=()=>{if(Y)return!1;let H=performance.now();i?.()||(T?W():H-q>=ro&&(q=H,z()&&W())),e.keep?.isConnected&&!i?.()&&Q();let be=a(H-ee,p,v);if(!be)return xe(),!1;Me.gather=be.gather;let ne=be.ring>0?v:so(Math.abs(be.gather)*J,Math.abs(be.haze)*me,ue,v);if(ne<=0)return Ee||(Ee=!0,c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT)),!0;Ee=!1,c.uniform1f(l.uGather,be.gather),c.uniform1f(l.uHaze,be.haze),c.uniform1f(l.uFront,be.front),c.uniform1f(l.uRing,be.ring),c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT);let Ke=Math.max(0,Math.floor((t.x-S-ne-1)*b)),Pe=Math.min(d.width,Math.ceil((t.x-S+ne+1)*b)),de=Math.max(0,Math.floor((t.y-C-ne-1)*b)),ft=Math.min(d.height,Math.ceil((t.y-C+ne+1)*b)),ze=Pe-Ke<d.width||ft-de<d.height;return ze&&(c.enable(c.SCISSOR_TEST),c.scissor(Ke,d.height-ft,Math.max(0,Pe-Ke),Math.max(0,ft-de))),c.drawArrays(c.TRIANGLES,0,3),ze&&c.disable(c.SCISSOR_TEST),!0};return addEventListener("scroll",F,{capture:!0,passive:!0}),addEventListener("resize",xe),c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT),document.body.appendChild(d),ve=r.drive(Te),{end:xe,canvas:d}}function lo(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!Qt()&&!!Ya()}function ja(t,e={}){It||Ka(t,e,()=>null)?.end()}var Va=2;function Za(t,e={}){let a=0,i=0,r=0,s=0,d=!1,c=Ka(t,e,(l,h,w)=>({gather:a,haze:i,front:r*w,ring:s}),()=>d);return c&&{lean:(l,h=l)=>{a=D(l,0,Va),i=D(h)},ripple:(l,h)=>{r=D(l),s=D(h,0,Va)},still:()=>{d=!0},end:c.end,canvas:c.canvas}}var wn={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}};var er={colorful:{colors:[[255,186,0],[70,160,255],[180,40,230],[235,90,150],[255,140,80],[120,110,255],[40,190,220]],ahead:[235,90,150],behind:[70,160,255]},green:{colors:[[53,186,0],[40,160,60],[0,196,110],[90,210,40],[0,150,70],[60,200,120],[70,180,20]],ahead:[53,186,0],behind:[0,150,70]},ocean:{colors:[[40,120,255],[20,80,200],[60,150,255],[0,140,220],[30,70,220],[90,130,255],[0,160,230]],ahead:[60,150,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[240,150,40],[240,70,90],[255,120,80],[220,90,200],[235,100,60]],ahead:[255,140,60],behind:[200,60,160]},mono:{colors:[[150,154,162],[120,124,134],[175,178,186],[105,109,118],[140,144,152],[165,168,176],[128,132,140]],ahead:[175,178,186],behind:[100,104,112]}};function uo(t){for(let e in wn)if(wn[e]===t)return er[e];return t}var tn={colour:.6,blur:.35,trail:.5};function tr(t){let e={...t};return e.strength*=tn.colour,e.rimStrength*=tn.colour,e.hairlineOpacity*=tn.colour,e.gatherGlow*=tn.colour,e.blur*=tn.blur,e.blurBehind*=tn.trail,(t.palette===wn.mono||t.palette===er.mono)&&(e.hairlineOpacity=0),e.palette=uo(t.palette),e}function nr(t){let e={type:t,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:wn.colorful};return t!=="center"?e:{...e,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:wn.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function oa(t){return t.anticipation+Math.max(t.travel*.6,t.linger+t.rimFade,t.linger+t.hairlineLinger+t.hairlineFade,t.particleLife)}function ia(t,e,a,i){let r=(s,d,c)=>{let l=1-s;return 3*l*l*s*d+3*l*s*s*c+s*s*s};return s=>{if(s<=0)return 0;if(s>=1)return 1;let d=0,c=1;for(let l=0;l<24;l++){let h=(d+c)/2;r(h,t,a)<s?d=h:c=h}return r((d+c)/2,e,i)}}var ar=ia(.22,1,.36,1),bn=[.22,1,.36,1],Ja=ar;function co(t){let e=t.easeX1??.22,a=t.easeY1??1,i=t.easeX2??.36,r=t.easeY2??1;return e===.22&&a===1&&i===.36&&r===1?ar:((e!==bn[0]||a!==bn[1]||i!==bn[2]||r!==bn[3])&&(bn=[e,a,i,r],Ja=ia(Math.min(Math.max(e,0),1),a,Math.min(Math.max(i,0),1),r)),Ja)}var Qa=ia(.42,0,.58,1),Qe=(t,e,a)=>{let i=Math.min(Math.max((a-t)/(e-t),0),1);return i*i*(3-2*i)};function sa(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var nn=60,ho=1.4,fo=.22,mo=.5,po=100,go=.45,bo=.2,wo=.55;function rr(t,e,a,i,r,s,d){let c=oa(r),l=Math.min(Math.max(t,0),1)*c,h=l-r.anticipation,w=Qe(0,Math.max(r.anticipation,.001),l),f=Math.min(Math.max(h/r.travel,0),1),v=co(r)(f),S=r.type==="center",C=r.type==="horizontal",_=S?1:ho,N=e.x+e.w/2,P=e.y+e.h/2,U=Math.min(e.w,e.h)/2,b=C?e.h:e.w,p=S?0:Math.max(0,b/2-U),A=C?Math.PI/2:0,T=Math.cos(A),W=Math.sin(A),z=0;if(!S&&s){let Ee=C?s.y-P:s.x-N;z=Math.min(Math.max(Ee/Math.max(b/2,1),-1),1)}let q=z*b/2*r.orientation,j=z*r.orientation*go,he=A+j,J=Qe(0,.45,v),ue=Math.cos(he),me=Math.sin(he),$=0;for(let Ee=0;Ee<4;Ee++){let Te=(Ee&1?a:0)-N-q*T,H=(Ee&2?i:0)-P-q*W;$=Math.max($,Math.hypot((ue*Te+me*H)*_,-me*Te+ue*H))}let X=$+(r.swell+nn)*_,V=1-Qe(bo,wo,f),Q=U+Math.max(r.launchGap,0),ee=h<0?Q+r.inhale*(1-w):Q+(X+po-Q)*v,Y=Math.min(mo*Math.max(r.gatherGlow,0),1),ve=U-r.rimSoftness,xe=$+(r.rimSoftness+r.swell)*_,F=d??sa(),Me=Qe(0,.1,v);return F.ox=N+q*Me*T,F.oy=P+q*Me*W,F.tilt=A+j*Me,F.spine=p*(1-J),F.radius=ee,F.moved=v,F.squash=1+(_-1)*Qe(0,.5,v),F.time=l,F.energy=Qe(0,.05,f)*V,F.swell=r.swell*Qe(0,.3,v),F.width=a,F.height=i,F.gravity=r.pull*w*(1-Qe(0,fo,h)),F.glow=h<0?Y*w:(Y+(1-Y)*Qe(0,.07,f))*V,F.clearRadius=ve+(xe-ve)*Qa((h-r.linger)/Math.max(r.rimFade,.01)),F.hairClearRadius=ve+(xe-ve)*Qa((h-r.linger-r.hairlineLinger)/Math.max(r.hairlineFade,.01)),F.rim=r.rimStrength*Qe(0,.1,f)*(1-Qe(.9,1,l/c)),F.sparkle=Qe(0,Math.max(r.anticipation,.001)*.35,l),F.flying=Math.max(h,0),F.launched=h>0,F.hasCleared=ee>X,F.ring=S,F.sideways=C,F.hold=S?U:0,F}var Wt=7,xo=new Float32Array(Wt*3),ra=(t,e,a)=>{let i=Math.sin(t*e+a)*43758.5453;return i-Math.floor(i)};function or(t,e,a,i,r){let s=Math.max(e/2-i,0),d=Math.max(a/2-i,0),c=4*(s+d+.5*Math.PI*i),l=xo;for(let h=0;h<Wt;h++){let w=ra(h,12.9898,1.3),f=ra(h,78.233,4.1),v=ra(h,39.425,2.7),S=c*(h+.35*w)/Wt+t*(-22+44*f)*(1+2*r),C=c/Wt*(.2+.25*v),_=(.25+.3*r)*Math.sin(t*(1.1+1.2*w)*(1+r)+h*2.4);l[h*3]=S,l[h*3+1]=C,l[h*3+2]=(.2+2.6*f)*(1+_)}return l}var vo=.22,yo=.3,Dn=(t,e,a)=>{let i=Math.sin(t*12.9898+e*78.233+a*37.719)*43758.5453;return i-Math.floor(i)};function ir(t){let e=[];for(let a=0;a<Math.round(t.particleCount);a++){let i=a+1,r=d=>i*d%1,s=r(.5497004779);e.push({index:i,column:(r(.7548776662)*2-1)*.92,heading:r(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(r(.8191725134)),drift:15+50*r(.6710436067),sway:3+11*r(.4142135624),swayRate:2.5+3.5*r(.7320508076),twinkleRate:8+12*r(.2360679775),phase:r(.6180339887)*2*Math.PI,life:t.particleLife*(.4+.6*r(.6457513111)),size:t.particleSize*(.55+.45*s*s),brightness:.3+.7*r(.6055512755),hop:.16+.14*r(.1231056256),hopOffset:r(.472135955)})}return e}function sr(t,e,a,i,r={x:0,y:0,a:0}){let s=.5+.5*Math.sin(e.time*t.twinkleRate+t.phase),d=t.brightness*(.7+.3*s),c=Math.min(Math.max(i.particleSpread,0),1),l=a.x+a.w/2,h=a.y+a.h/2;if(!e.launched){let b=e.time/t.hop+t.hopOffset,p=Math.floor(b),A=b-p,T=Qe(0,.25,A)*(1-Qe(.55,1,A)),W=1-Qe(i.anticipation*.75,i.anticipation,e.time),z=e.sparkle*T*W*d*i.gatherDots;if(e.ring){let F=Dn(t.index,p,1)*2*Math.PI,Me=Math.min(a.w,a.h)/2+i.particleGap+i.particleFlight,Te=Me+Math.max(i.particleReach-Me,0)*Dn(t.index,p,2)-i.particleFlight*A*A;return r.x=l+Math.cos(F)*Te,r.y=h+Math.sin(F)*Te,r.a=z,r}let q=(e.sideways?a.h:a.w)/2,j=(e.sideways?a.w:a.h)/2,he=(Dn(t.index,p,1)*2-1)*(q+24),J=i.particleGap+i.particleFlight,ue=J+Math.max(i.particleReach-J,0)*Dn(t.index,p,2),me=Math.min(a.w,a.h)/2,$=j+ue,X=Math.min(Math.max(he,-q+me),q-me),V=e.sideways?l+$:l+he,Q=e.sideways?h+he:h-$,ee=(e.sideways?l+j:l+X)-V,Y=(e.sideways?h+X:h-j)-Q,ve=Math.max(Math.hypot(ee,Y),1),xe=i.particleFlight*A*A;return r.x=V+ee/ve*xe,r.y=Q+Y/ve*xe,r.a=z,r}let f=(1-Qe(t.life*.55,t.life,e.flying))*d,v=t.sway*Math.sin(t.swayRate*e.flying+t.phase)*Math.min(e.flying/.25,1);if(e.ring){let b=Math.min(a.w,a.h)/2,p=b+((e.radius-b)*t.pace+t.drift*e.flying)*c,A=Math.cos(t.heading),T=Math.sin(t.heading);return r.x=e.ox+A*p-T*v,r.y=e.oy+T*p+A*v,r.a=f,r}let S=Math.min(a.w,a.h)/2,C=1+vo*e.moved*t.pace*c,_=t.column*(e.sideways?a.h:a.w)/2*C+v,N=(S+(e.radius-S)*t.pace*c)*(1-yo*t.column*t.column)+t.drift*e.flying*c,P=Math.cos(e.tilt),U=Math.sin(e.tilt);return r.x=e.ox+P*_+U*N,r.y=e.oy+U*_-P*N,r.a=f,r}function Gn(t){let e=l=>{let h=l/255;return h<=.04045?h/12.92:Math.pow((h+.055)/1.055,2.4)},[a,i,r]=[e(t[0]),e(t[1]),e(t[2])],s=Math.cbrt(.4122214708*a+.5363325363*i+.0514459929*r),d=Math.cbrt(.2119034982*a+.6806995451*i+.1073969566*r),c=Math.cbrt(.0883024619*a+.2817188376*i+.6299787005*r);return[.2104542553*s+.793617785*d-.0040720468*c,1.9779984951*s-2.428592205*d+.4505937099*c,.0259040371*s+.7827717662*d-.808675766*c]}var la=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Mo=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,So=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,Ro=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform float uLight;
uniform vec3 uLumps[${Wt}];
out vec4 outColor;

const float coverZone = ${nn.toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < ${Wt}; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // \u2500\u2500\u2500 The two screens, through the swell (waveLens) \u2500\u2500\u2500
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // \u2500\u2500\u2500 The colour (waveBand) \u2500\u2500\u2500
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow(abs((d - 30.0) / 50.0), 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow(abs((d + 84.0) / 72.0), 2.0)));
  lab.yz *= 1.22;
  // the near-white core just behind the front: a glow on a dark screen, a milky ring on a light one
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * (1.0 - uLight) * exp(-pow(abs((d + 8.0) / 26.0), 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    // the edge line leans to white on a dark surface, to near-black on a light one
    vec3 hair = mix(oklabToSRGB(rimLab), mix(vec3(1.0), vec3(0.05), uLight), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition \u2014
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,Eo=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,To=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
uniform float uLight;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  // white particles on a dark surface, near-black on a light one
  outColor = vec4(mix(vec3(1.0), vec3(0.05), uLight) * a * cov, a * cov);
}`;function lr(t,e,a){let i=t.createShader(e);if(t.shaderSource(i,a),t.compileShader(i),!t.getShaderParameter(i,t.COMPILE_STATUS))throw new Error(`${e===t.VERTEX_SHADER?"vertex":"fragment"} shader: ${t.isContextLost()?"context lost":t.getShaderInfoLog(i)}`);return i}function zn(t,e,a){let i=t.createProgram();if(t.attachShader(i,lr(t,t.VERTEX_SHADER,e)),t.attachShader(i,lr(t,t.FRAGMENT_SHADER,a)),t.bindAttribLocation(i,0,"aPos"),t.bindAttribLocation(i,0,"aDot"),t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(i)||"link");let r=new Map;return{p:i,loc:d=>(r.has(d)||r.set(d,t.getUniformLocation(i,d)),r.get(d))}}var ko=["uC0","uC1","uC2","uR0","uR1","uR2"],Ht=7;function ur(t){let e=t;return{w:e.naturalWidth||e.videoWidth||e.displayWidth||e.width||1,h:e.naturalHeight||e.videoHeight||e.displayHeight||e.height||1}}var Un=class{constructor(e,a={}){this.canvas=e;this.alpha=!!a.alpha;let i=e.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!i,this.gl=i,!i){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=zn(i,la,Ro),this.blur=zn(i,la,Mo),this.copy=zn(i,la,So),this.dot=zn(i,Eo,To),this.quad=i.createBuffer(),i.bindBuffer(i.ARRAY_BUFFER,this.quad),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),i.STATIC_DRAW),this.dots=i.createBuffer()}canvas;gl;quad;dots;main;blur;copy;dot;screens={content:null,revealed:null};blank=null;sizePt={w:1,h:1};farBlur=-1;field=new Float32Array(19);dotsSize=0;pal=new Float32Array(27);palKey=null;ahead=new Float32Array(3);behind=new Float32Array(3);alpha;ok;get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(e){return!!this.screens[e]}texture(e,a,i,r=!1){let s=this.gl,d=s.createTexture();return s.bindTexture(s.TEXTURE_2D,d),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i?s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,i):s.texImage2D(s.TEXTURE_2D,0,s.RGBA,e,a,0,s.RGBA,s.UNSIGNED_BYTE,null),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,r?s.LINEAR_MIPMAP_LINEAR:s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),r&&s.generateMipmap(s.TEXTURE_2D),d}target(e,a){let i=this.gl,r=this.texture(e,a),s=i.createFramebuffer();return i.bindFramebuffer(i.FRAMEBUFFER,s),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,r,0),{tex:r,fb:s,w:e,h:a}}drop(e){e&&(this.gl.deleteTexture(e.tex),this.gl.deleteFramebuffer(e.fb))}quadDraw(e){let a=this.gl;a.useProgram(e.p),a.bindBuffer(a.ARRAY_BUFFER,this.quad),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,2,a.FLOAT,!1,0,0),a.drawArrays(a.TRIANGLE_STRIP,0,4)}blurred(e,a,i,r,s){let d=this.gl,c=a/this.sizePt.w,l=r*c,h=Math.max(1,Math.round(l/5)),w=Math.max(1,Math.round(a/h)),f=Math.max(1,Math.round(i/h)),v=s;(!v||v.w!==w||v.h!==f)&&(this.drop(v),v=this.target(w,f));let S=this.scratch(w,f);d.viewport(0,0,w,f),d.bindFramebuffer(d.FRAMEBUFFER,v.fb),d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,e),d.useProgram(this.copy.p),d.uniform1i(this.copy.loc("uTex"),0),d.uniform1f(this.copy.loc("uLod"),Math.log2(h)),this.quadDraw(this.copy);let C=l/h;return d.useProgram(this.blur.p),d.uniform1i(this.blur.loc("uTex"),0),d.uniform1f(this.blur.loc("uSigma"),Math.max(C,.01)),d.bindFramebuffer(d.FRAMEBUFFER,S.fb),d.bindTexture(d.TEXTURE_2D,v.tex),d.uniform2f(this.blur.loc("uStep"),1/w,0),this.quadDraw(this.blur),d.bindFramebuffer(d.FRAMEBUFFER,v.fb),d.bindTexture(d.TEXTURE_2D,S.tex),d.uniform2f(this.blur.loc("uStep"),0,1/f),this.quadDraw(this.blur),d.bindFramebuffer(d.FRAMEBUFFER,null),v}scratches=new Map;scratch(e,a){let i=`${e}x${a}`,r=this.scratches.get(i);return r||(r=this.target(e,a),this.scratches.set(i,r)),r}setScreen(e,a,i,r,s="content"){if(!this.ok)return;let d=this.gl,{w:c,h:l}=ur(e);this.sizePt.w=a,this.sizePt.h=i;let h=this.screens[s];h&&(h.w!==c||h.h!==l)&&(this.dropScreen(h),h=null),h?(d.bindTexture(d.TEXTURE_2D,h.sharp),d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,e),d.generateMipmap(d.TEXTURE_2D)):h={sharp:this.texture(c,l,e,!0),near:null,far:null,w:c,h:l},h.near=this.blurred(h.sharp,h.w,h.h,Ht,h.near),h.far=this.blurred(h.sharp,h.w,h.h,Math.max(r,Ht),h.far),this.screens[s]=h,this.farBlur=r}setSize(e,a){this.sizePt.w=Math.max(e,1),this.sizePt.h=Math.max(a,1)}clearScreen(e){this.ok&&(this.dropScreen(this.screens[e]),this.screens[e]=null)}dropScreen(e){e&&(this.gl.deleteTexture(e.sharp),this.drop(e.near),this.drop(e.far))}patchScreen(e,a,i,r){if(!this.ok)return;let s=this.screens[e];if(!s)return;let{w:d,h:c}=ur(a);if(i<0||r<0||i+d>s.w||r+c>s.h)return;let l=this.gl;l.bindTexture(l.TEXTURE_2D,s.sharp),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l.texSubImage2D(l.TEXTURE_2D,0,i,r,l.RGBA,l.UNSIGNED_BYTE,a),l.generateMipmap(l.TEXTURE_2D)}reblur(e){if(!this.ok)return;let a=this.screens[e];a&&(a.near=this.blurred(a.sharp,a.w,a.h,Ht,a.near),a.far=this.blurred(a.sharp,a.w,a.h,Math.max(this.farBlur,Ht),a.far))}setBlur(e){if(!(!this.ok||e===this.farBlur)){this.farBlur=e;for(let a of[this.screens.content,this.screens.revealed])a&&(a.far=this.blurred(a.sharp,a.w,a.h,Math.max(e,Ht),a.far))}}clear(){if(!this.ok)return;let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let e=this.gl;this.blank=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.blank),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}return this.blank}render(e,a,i,r,s={}){if(!this.ok)return;let d=this.screens.content;if(!d&&!this.alpha)return;if(!e&&this.alpha){this.clear();return}let c=s.same?d:this.screens.revealed??d,l=this.gl,h=this.canvas.width,w=this.canvas.height;l.bindFramebuffer(l.FRAMEBUFFER,null),l.viewport(0,0,h,w),l.disable(l.BLEND);let f=this.main;l.useProgram(f.p);let v=d?null:this.blankTexture();for(let p=0;p<6;p++){let A=p<3?d:c,T=A?p%3===0?A.sharp:p%3===1?A.near.tex:A.far.tex:v;l.activeTexture(l.TEXTURE0+p),l.bindTexture(l.TEXTURE_2D,T),l.uniform1i(f.loc(ko[p]),p)}l.uniform2f(f.loc("uSize"),this.sizePt.w,this.sizePt.h),l.uniform2f(f.loc("uPx"),h,w);let S=!!e;if(l.uniform1i(f.loc("uLive"),S?1:0),!e){l.uniform1i(f.loc("uRevealed"),0),this.quadDraw(f);return}let C=d?Math.min(Math.max(s.gain??1,0),1):0,_=e.energy*C,N=e.gravity*C,P=this.field;P[0]=e.ox,P[1]=e.oy,P[2]=e.spine,P[3]=e.radius,P[4]=e.squash,P[5]=e.time,P[6]=_,P[7]=e.swell,P[8]=e.width,P[9]=e.height,P[10]=N,P[11]=e.glow,P[12]=e.clearRadius,P[13]=e.rim,P[14]=e.tilt,P[15]=e.ring?1:0,P[16]=e.hold,P[17]=e.launched?1:0,P[18]=e.hairClearRadius,l.uniform1fv(f.loc("uF"),P);let U=_>0;l.uniform1i(f.loc("uContent"),e.hasCleared?0:1),l.uniform1i(f.loc("uRevealed"),e.launched?1:0),l.uniform1i(f.loc("uLens"),U||N>0?1:0),l.uniform1i(f.loc("uSame"),s.same||c===d?1:0),l.uniform1i(f.loc("uRound"),s.round?1:0),l.uniform1f(f.loc("uFloor"),Math.min(Math.max(s.floor??(this.alpha?0:1),0),1)),l.uniform1f(f.loc("uRelease"),Math.max(s.release??0,0)),l.uniform1f(f.loc("uAmplitude"),a.amplitude),l.uniform1f(f.loc("uLensWidth"),a.lensWidth),l.uniform1f(f.loc("uAberration"),a.aberration),l.uniform1f(f.loc("uBlur"),U?Math.max(a.blur,Ht):0),l.uniform1f(f.loc("uBlurAhead"),a.blurAhead),l.uniform1f(f.loc("uBlurBehind"),a.blurBehind),l.uniform1f(f.loc("uNear"),Ht);let b=Math.min(a.palette.colors.length,9);if(this.palKey!==a.palette){this.palKey=a.palette;for(let p=0;p<b;p++)this.pal.set(Gn(a.palette.colors[p]),p*3);this.ahead.set(Gn(a.palette.ahead)),this.behind.set(Gn(a.palette.behind))}if(l.uniform3fv(f.loc("uPal"),this.pal),l.uniform1i(f.loc("uPalCount"),Math.max(b,1)),l.uniform3fv(f.loc("uAhead"),this.ahead),l.uniform3fv(f.loc("uBehind"),this.behind),l.uniform1f(f.loc("uLead"),a.lead),l.uniform1f(f.loc("uTail"),a.tail),l.uniform1f(f.loc("uStrength"),a.strength),l.uniform1f(f.loc("uRimWidth"),a.rimWidth),l.uniform1f(f.loc("uRimSoftness"),a.rimSoftness),l.uniform1f(f.loc("uCorner"),a.cornerRadius),l.uniform1f(f.loc("uUneven"),a.rimUnevenness),l.uniform1f(f.loc("uPulse"),a.rimPulse),l.uniform1f(f.loc("uHairW"),a.hairlineWidth),l.uniform1f(f.loc("uHairO"),a.hairlineOpacity),l.uniform1f(f.loc("uHairWhite"),a.hairlineWhite),l.uniform1f(f.loc("uLight"),s.light?1:0),l.uniform3fv(f.loc("uLumps"),i),this.quadDraw(f),r&&r.count>0){let p=this.dot;l.enable(l.BLEND),l.blendFunc(l.ONE,l.ONE_MINUS_SRC_ALPHA),l.useProgram(p.p),l.uniform2f(p.loc("uSize"),this.sizePt.w,this.sizePt.h);let A=h/this.sizePt.w;l.uniform1f(p.loc("uScale"),A),l.uniform1f(p.loc("uLight"),s.light?1:0),l.uniform1f(p.loc("uPoint"),Math.ceil((a.particleSize+1)*A)+2),l.bindBuffer(l.ARRAY_BUFFER,this.dots),this.dotsSize<r.data.length&&(l.bufferData(l.ARRAY_BUFFER,r.data.byteLength,l.DYNAMIC_DRAW),this.dotsSize=r.data.length),l.bufferSubData(l.ARRAY_BUFFER,0,r.data,0,r.count*3),l.enableVertexAttribArray(0),l.vertexAttribPointer(0,3,l.FLOAT,!1,0,0),l.drawArrays(l.POINTS,0,r.count),l.disable(l.BLEND)}}prime(e,a,i,r,s={}){if(!this.ok)return;let d=this.gl;d.enable(d.SCISSOR_TEST),d.scissor(0,0,1,1),this.render(e,a,i,r,s),d.disable(d.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let e=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&e.deleteTexture(this.blank),this.blank=null;for(let a of this.scratches.values())this.drop(a);this.scratches.clear();for(let a of[this.main,this.blur,this.copy,this.dot])e.deleteProgram(a.p);e.deleteBuffer(this.quad),e.deleteBuffer(this.dots)}};var Ao=["top","bottom","left","right","center"],Nn={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},Co=`
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`,cr=200,On=["pointerdown","wheel","keydown"],Lo=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,Po=`
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`,an;function hr(){if(an!==void 0)return an;an=null;let t=document.createElement("canvas"),e=t.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0,depth:!1,stencil:!1});if(!e)return null;let a=(l,h)=>{let w=e.createShader(l);return w?(e.shaderSource(w,h),e.compileShader(w),w):null},i=a(e.VERTEX_SHADER,Lo),r=a(e.FRAGMENT_SHADER,Po),s=e.createProgram();if(!i||!r||!s)return null;if(e.attachShader(s,i),e.attachShader(s,r),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",e.getShaderInfoLog(r)),null;e.useProgram(s),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);let d=e.getAttribLocation(s,"a");e.enableVertexAttribArray(d),e.vertexAttribPointer(d,2,e.FLOAT,!1,0,0);let c={};for(let l of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])c[l]=e.getUniformLocation(s,l);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{t.remove(),an=void 0}),dr(),an={canvas:t,gl:e,at:c,hue:Math.random()*.4,born:performance.now()},an}function dr(){if(document.querySelector("style[data-sweep-css]"))return;let t=document.createElement("style");t.setAttribute("data-sweep-css",""),t.textContent=Co,document.head.appendChild(t)}function In(t){let e=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),a=e.nextNode();for(;a;){let i=!0;if(!t.has(a)&&!a.hasAttribute("data-glass-gather")&&!a.hasAttribute("data-sweep-band")){let r=getComputedStyle(a),s=r.getPropertyValue("view-transition-name");s&&s!=="none"&&(a.setAttribute("data-sweep-unnamed",""),t.add(a)),i=r.display!=="none"}a=i?e.nextNode():Fo(e)}}function Fo(t){do if(t.nextSibling())return t.currentNode;while(t.parentNode());return null}function fr(t){for(let e of t)e.removeAttribute("data-sweep-unnamed");t.clear()}var xn,Bo=393*852,Do=9e6,Go={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function mr(){if(xn!==void 0)return xn;xn=null;let t=document.createElement("canvas"),e=new Un(t,{alpha:!0});if(!e.ok)return null;t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";let a=()=>{let r=document.createElement("canvas");return r.setAttribute("aria-hidden","true"),r.setAttribute("data-glass-skip",""),r.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",r},i={canvas:t,renderer:e,pictures:[a(),a()],cut:null};t.addEventListener("webglcontextlost",()=>{t.remove();for(let r of i.pictures)r.remove();xn=void 0}),dr();try{let r=document.createElement("style");r.setAttribute("data-sweep-cut",""),document.head.appendChild(r);let s=r.sheet;s&&(s.insertRule("html[data-sweep]::view-transition-old(root) {}",0),s.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),i.cut=[s.cssRules[0],s.cssRules[1]])}catch{}return xn=i,i}var zo=t=>{let[e,a,i]=gr(t);return[e*255,a*255,i*255]},_n=(t,e,a)=>[t[0]+(e[0]-t[0])*a,t[1]+(e[1]-t[1])*a,t[2]+(e[2]-t[2])*a];function Uo(t,e){if(t){let[i,r,s,d]=[0,1,2,3].map(c=>zo(t[c%t.length]));return{colors:[r,s,i,d,r,_n(s,d,.5),_n(r,i,.5)],ahead:d,behind:i}}let a=i=>[0,1,2].map(r=>D(e.a[r]+e.b[r]*Math.cos(2*Math.PI*(e.c[r]*i+e.d[r])))*255);return{colors:[0,1,2,3,4,5,6].map(i=>a(i/7)),ahead:_n(a(.2),[255,255,255],.45),behind:_n(a(.7),[0,0,0],.3)}}var Xt=null;function _o(t){if(!Xt){let s=document.createElement("canvas");s.width=s.height=1,Xt=s.getContext("2d",{willReadFrequently:!0})}if(!Xt)return!1;Xt.clearRect(0,0,1,1),Xt.fillStyle=t,Xt.fillRect(0,0,1,1);let[e,a,i]=Xt.getImageData(0,0,1,1).data,r=s=>(s/=255)<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4);return .2126*r(e)+.7152*r(a)+.0722*r(i)>.3}function No({point:t,keep:e,under:a,span:i,above:r,work:s,change:d,S:c,from:l,colors:h,taken:w,engine:f,w:v}){Bt=!0;let S=e instanceof HTMLElement?e:null,C=S?.contains(document.activeElement)?document.activeElement:null;S&&(S.inert=!0);let _=()=>{!S||!S.inert||(S.inert=!1,C?.isConnected&&document.activeElement===document.body&&C.focus({preventScroll:!0}))},{canvas:N,renderer:P,pictures:U}=v,b=document.documentElement,p=innerWidth,A=innerHeight,T=w?.lean.canvas.isConnected?w:null,W=!T,z=T?T.lean:W?null:xr(t,i,e,r),q=T?.gather??0,j=T?.haze??0,he=yr(e,t,c.sink,q),J=()=>c.beat>0?rn(c.beat):void 0,ue=l==="center",me=ue?"center":l==="left"||l==="right"?"horizontal":"vertical",$=l==="right",X=l==="top",V=D(Math.sqrt(p*A/Bo),.6,2.2),Q=p/V,ee=A/V,Y=nr(me),ve=Y;for(let[G,se]of Object.entries({...ue&&!W?Go:null,...c.wave}))typeof se=="number"&&Number.isFinite(se)&&(ve[G]=se);Y.palette=Uo(h,c.palette),Y.cornerRadius=0,Y.hairlineWidth/=Math.sqrt(V),Y.particleSize/=Math.sqrt(V);let xe=_o(gn(document.body)),F=xe?tr(Y):Y,Me=oa(F),Ee=ir(F),Te={data:new Float32Array(Ee.length*3),count:0},H=sa(),be={x:0,y:0,a:0},ne=ue&&a?.isConnected?a.getBoundingClientRect():null,Ke=$?p-t.x:t.x,Pe=X?A-t.y:t.y,de;if(ue)de=ne&&ne.width>0?{x:ne.left,y:ne.top,w:ne.width,h:ne.height}:{x:Ke-29*V,y:Pe-29*V,w:58*V,h:58*V};else if(me==="horizontal"){let G=A-48*V;de={x:-20*V,y:(A-G)/2,w:40*V,h:G}}else{let G=p-48*V;de={x:(p-G)/2,y:A-20*V,w:G,h:40*V}}let ft={x:de.x/V,y:de.y/V,w:de.w/V,h:de.h/V},ze=Math.min(2,devicePixelRatio||1,Math.sqrt(Do/(p*A))),At=Math.max(1,Math.round(p*ze)),Ie=Math.max(1,Math.round(A*ze)),ct=G=>G.hasAttribute("data-glass-skip")||G===e,rt=(G,se)=>{let ae=U[G];ae.isConnected||document.body.appendChild(ae),(ae.width!==At||ae.height!==Ie)&&(ae.width=At,ae.height=Ie);let oe=ae.getContext("2d");return oe?(oe.setTransform($?-ze:ze,0,0,X?-ze:ze,$?At:0,X?Ie:0),oe.globalAlpha=1,oe.fillStyle=gn(document.body),oe.fillRect(0,0,p,A),Ln(oe,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:p,bottom:A},skip:ct}),P.setScreen(ae,Q,ee,F.blur,se),!0):!1};N.width=At,N.height=Ie,N.style.width=`${p}px`,N.style.height=`${A}px`,N.style.transform=$||X?`scale(${$?-1:1}, ${X?-1:1})`:"",P.clear();let E=(G=0,se=0)=>{let ae=H.radius-nn;if(ae<=0)return"none";let oe=[],te=(Re,lt)=>oe.push(`${(Re-G).toFixed(1)}px ${(lt-se).toFixed(1)}px`);for(let[Re,lt]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])te(Re*p,lt*A);let ie=Math.cos(H.tilt),pe=Math.sin(H.tilt);for(let Re=0;Re<=56;Re++){let lt=Re/56*Math.PI*2,zt=((Math.cos(lt)>=0?H.spine:-H.spine)+ae*Math.cos(lt))/H.squash,Pt=ae*Math.sin(lt),Ut=(H.ox+ie*zt-pe*Pt)*V,vt=(H.oy+pe*zt+ie*Pt)*V;te($?p-Ut:Ut,X?A-vt:vt)}return`polygon(evenodd, ${oe.join(", ")})`},Dt=nn+F.swell+12,Fe="waiting",qt=performance.now(),je=0,ot=0,xt=0,mt=1,et={gather:q,haze:j},it=!1,$e=null,tt=null,ge=new Set,we=()=>{for(let G of v.cut??[])G.style.clipPath=""},Ue=()=>{let G=!!$e&&!H.hasCleared;$e?.skipTransition(),z?.end(),z=null,_(),G&&it&&(it=!1,rt(1,"content"))},Ct=G=>{Ue(),G instanceof PointerEvent&&G.isPrimary&&G.button===0&&br(G)},_e=()=>{$e=null,tt?.cancel(),tt=null,we();for(let G of On)removeEventListener(G,Ct,!0);b.removeAttribute("data-sweep"),fr(ge),e?.removeAttribute("data-sweep-kept"),Fe==="run"&&Ue()},Gt=()=>{xt=performance.now(),mt=et.gather,Fe="run"},Lt=G=>G.catch(()=>{}).then(()=>{Ue(),it=!1,rt(0,"content"),requestAnimationFrame(Gt)}),K=()=>{Fe="turn",z?.still(),rt(0,"content"),document.body.appendChild(N),In(ge),b.setAttribute("data-sweep",""),ne&&e?.setAttribute("data-sweep-kept","");let G=Promise.resolve(),se=!1,ae=document.startViewTransition(async()=>{G=Promise.resolve().then(d),se=!await Promise.race([G.then(()=>!0,()=>!0),rn(cr).then(()=>!1)]),se||(it=rt(1,"revealed"),In(ge))});$e=ae,ae.finished.catch(()=>{}).then(_e),ae.ready.then(()=>{if(se){ae.skipTransition(),Lt(G);return}if(ne)try{tt=b.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),tt.pause()}catch{}for(let oe of On)addEventListener(oe,Ct,{capture:!0,passive:!0});Gt()},()=>{Lt(G)})},Se=()=>{z?.end(),z=null,he.end(),$e?.skipTransition(),we(),P.lost||P.clear(),N.remove(),Bt=!1,_()};Promise.all([s,rn(W?0:c.gather)]).then(J).then(()=>{je=performance.now(),ot=et.gather,Fe="snap"},Se);let Ge=ne?Math.max(...[ne.left,ne.right].flatMap(G=>[ne.top,ne.bottom].map(se=>Math.hypot(G-(ne.left+ne.width/2),se-(ne.top+ne.height/2))))):0;return f.drive(()=>{if(!Bt)return!1;let G=performance.now(),{gather:se,haze:ae}=et;if(W&&Fe==="snap")return K(),!0;if(W&&Fe==="waiting")return!0;if(Fe==="waiting"||Fe==="snap"){let oe=D((G-qt)/(c.gather+c.beat));if(se=q+Math.max(0,c.hold-q)*dt(oe)*oe,ae=j,Fe==="snap"){let te=Math.max(c.strike,ot),ie=te>0?c.snap*(1-ot/te):0,pe=ie>0?D((G-je)/ie):1;if(se=ot+(te-ot)*pr(pe),ae=j+(1-j)*dt(pe),pe>=1)return et={gather:se,haze:ae},z?.lean(se,ae),he.to(se),K(),!0}}else if(Fe==="run"){if(P.lost)return Se(),!1;let oe=G-xt,te=D(oe/(Me*1e3)),ie=Math.max(0,1-Math.max(0,oe-F.anticipation*1e3)/Math.max(1,c.letGo))**2;if(se=mt*ie,ae=Math.min(1,mt)*ie,te>=1)return Se(),!1;if(rr(te,ft,Q,ee,F,null,H),$e){if(H.hasCleared)Ue();else if(v.cut){v.cut[0].style.clipPath=E();let Re=z?.canvas.getBoundingClientRect();v.cut[1].style.clipPath=Re?E(Re.left,Re.top):""}tt&&(tt.currentTime=dt(D((H.radius*V-Ge-24)/(.3*A)))*1e3)}let pe=0;for(let Re of Ee)sr(Re,H,ft,F,be),!(be.a<=.002)&&(Te.data[pe*3]=be.x,Te.data[pe*3+1]=be.y,Te.data[pe*3+2]=Math.floor(Re.size*10)+Math.min(be.a,.999),pe++);Te.count=pe,P.setSize(Q,ee),P.setBlur(F.blur),P.render(H,F,or(te*Me,Q,ee,0,F.rimPulse),Te,{floor:0,gain:1,round:!0,same:!it,light:xe,release:it?Dt:0})}return et={gather:se,haze:ae},z?.lean(se,ae),he.to(se),!0}),!0}var dt=t=>t*t*(3-2*t),pr=t=>1-(1-t)**3,gr=t=>{let e=t.replace("#",""),a=parseInt(e.length===3?e.replace(/./g,"$&$&"):e,16)||0;return[(a>>16)/255,(a>>8&255)/255,(a&255)/255]},rn=t=>new Promise(e=>setTimeout(e,t));function br(t){let e=r=>{if(i(),r.target!==document.documentElement)return;let s=document.elementFromPoint(t.clientX,t.clientY);!(s instanceof HTMLElement)||s===document.documentElement||(r.stopImmediatePropagation(),s.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({preventScroll:!0}),s.click())},a=setTimeout(()=>i(),1500),i=()=>{clearTimeout(a),removeEventListener("click",e,!0)};addEventListener("click",e,!0)}function Oo({zone:t,along:e,lag:a,center:i,sideways:r,far:s}){let l=a+t,h=Math.ceil((l+t+1.5*e)/4),w=h*4,f=document.createElement("canvas");f.width=r?h:96,f.height=r?96:h;let v=f.getContext("2d");if(!v)return null;let S=v.createImageData(f.width,f.height);for(let N=0;N<96;N++){let P=D(((N+.5)/96-i)/.5,-1,1),U=l-a*P*P;for(let b=0;b<h;b++){let p=D(((b+.5)*4-U+t)/(2*t)),A=s?h-1-b:b;S.data[(r?N*f.width+A:A*f.width+N)*4+3]=Math.round(255*p*p*(3-2*p))}}v.putImageData(S,0,0);let C=f.toDataURL("image/png"),_=new Image;return _.src=C,_.decode?.().catch(()=>{}),{url:C,length:w,crest:l,read:_}}var Bt=!1,wr=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,xr=(t,e,a,i)=>Za(t,{span:e??Math.min(innerWidth,innerHeight),keep:a,soft:vr(a),above:i,skip:a&&(r=>r===a)}),vr=t=>{if(!t?.hasAttribute("data-sweep-keep"))return 0;let e=getComputedStyle(t);return Math.max(0,Math.min(parseFloat(e.paddingTop),parseFloat(e.paddingRight),parseFloat(e.paddingBottom),parseFloat(e.paddingLeft))||0)};function yr(t,e,a,i){let r=a>0&&t instanceof HTMLElement?t:null;if(!r)return{to:c=>{},end:()=>{}};let s=r.getBoundingClientRect(),d={origin:r.style.transformOrigin,transform:r.style.transform};return r.style.transformOrigin=`${e.x-s.left}px ${e.y-s.top}px`,{to:c=>{r.style.transform=`scale(${(1/(1+a*Ye.pull*Math.max(0,c-i))).toFixed(4)})`},end:()=>{r.style.transformOrigin=d.origin,r.style.transform=d.transform}}}var ua=null;function Mr({at:t,keep:e,under:a=e,span:i,above:r,tune:s,work:d,change:c,...l}){let h={...Nn,...s},w=l.from??h.from,f=l.colors!==void 0?l.colors:h.colors,v=ua;ua=null;let S=wr()&&!Bt?Qt():null,C=S&&h.look==="wave"?mr():null;if(S&&C)return No({point:t,keep:e,under:a,span:i,above:r,work:d,change:c,S:h,from:w,colors:f?.length?f:null,taken:v,engine:S,w:C});let _=S&&hr();if(!S||!_)return v?.lean.end(),!1;Bt=!0;let N=e instanceof HTMLElement?e:null,P=N?.contains(document.activeElement)?document.activeElement:null;N&&(N.inert=!0);let{canvas:U,gl:b,at:p}=_,A=document.documentElement,T=innerWidth,W=innerHeight,z=Math.min(2,devicePixelRatio||1),q=v?.lean.canvas.isConnected?v:null,j=q?q.lean:xr(t,i,e,r),he=q?.gather??0,J=q?.haze??0,ue=yr(e,t,h.sink,he),me=()=>h.beat>0?rn(h.beat):void 0,$=f?.length?f:null,X=w==="center",V=w==="left"||w==="right",Q=w==="bottom"||w==="right",ee=h.wake>0&&!!$,Y=Math.max(.2,h.linger),ve=ee?Y:Math.max(.2,Math.sqrt(4.6/h.tight)),xe=Math.hypot(Math.max(t.x,T-t.x),Math.max(t.y,W-t.y))/W,F=X?{start:0,end:xe+ve}:{start:-.2,end:1+ve+h.curve},Me=D(V?t.y/W:t.x/T),Ee=(K,Se)=>{let Ge=Q?1-Se:Se;return V?[Ge*T,K*W]:[K*T,Ge*W]},Te=(K,Se=0,Ge=0)=>{let G=F.start+(F.end-F.start)*K,se=[],ae=(oe,te)=>se.push(`${(oe-Se).toFixed(1)}px ${(te-Ge).toFixed(1)}px`);if(X){let oe=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(let[te,ie]of oe)ae(te*T,ie*W);for(let te=0;te<=48;te++){let ie=te/48*Math.PI*2;ae(t.x+Math.cos(ie)*G*W,t.y+Math.sin(ie)*G*W)}return`polygon(evenodd, ${se.join(", ")})`}for(let oe=0;oe<=32;oe++){let te=-.02+1.04*oe/32,ie=D((te-Me)/.5,-1,1);ae(...Ee(te,G-h.curve*ie*ie))}return ae(...Ee(1.02,G+3)),ae(...Ee(-.02,G+3)),`polygon(${se.join(", ")})`},H=V?T:W,be=X?0:Math.max(0,h.soft)*.5*H/Math.sqrt(h.tight),ne=be>0?Oo({zone:be,along:H,lag:h.curve*H,center:Me,sideways:V,far:Q}):null,Ke=((X?xe:1+h.curve+be/H)-F.start)/(F.end-F.start);U.width=Math.round(T*z),U.height=Math.round(W*z),U.style.width=`${T}px`,U.style.height=`${W}px`,b.viewport(0,0,U.width,U.height),b.uniform2f(p.uRes,U.width,U.height),b.uniform1f(p.uTight,h.tight),b.uniform2f(p.uTravel,F.start,F.end),b.uniform1f(p.uHue,_.hue),b.uniform1f(p.uBrightness,A.getAttribute("data-theme")==="dark"?h.dim:h.brightness),b.uniform1f(p.uSwell,h.swell),b.uniform1f(p.uCurve,h.curve),b.uniform1f(p.uCenter,Me),b.uniform1f(p.uFrom,Ao.indexOf(w)),b.uniform2f(p.uOrigin,t.x*z,t.y*z),b.uniform1f(p.uEdge,h.edge*z),b.uniform1f(p.uTones,h.tones),b.uniform1f(p.uWake,h.wake*z),b.uniform1f(p.uLine,Math.max(.5,h.line)*z),b.uniform1f(p.uDots,h.dots),b.uniform1f(p.uDpr,z),b.uniform1f(p.uLinger,Y);let Pe=X&&a?a.getBoundingClientRect():null,de=()=>{let K=a?.isConnected?a.getBoundingClientRect():null;if(!a||!K||K.width<=0)return;let Se=Math.min(K.width/2,K.height/2,parseFloat(getComputedStyle(a).borderTopLeftRadius)||0);b.uniform4f(p.uUnder,(K.left+K.width/2)*z,(K.top+K.height/2)*z,K.width/2*z,K.height/2*z),b.uniform1f(p.uUnderR,Se*z)};b.uniform4f(p.uUnder,0,0,0,0),Pe&&de();let ft=Pe?Math.max(Math.hypot(Pe.left-t.x,Pe.top-t.y),Math.hypot(Pe.right-t.x,Pe.top-t.y),Math.hypot(Pe.left-t.x,Pe.bottom-t.y),Math.hypot(Pe.right-t.x,Pe.bottom-t.y)):0,ze=[(ft+24)/(F.end*W),(ft+24)/(F.end*W)+.3/F.end].map(K=>D(K,0,.98)),At=K=>1-dt(D((K-ze[0])/Math.max(.001,ze[1]-ze[0])));if(b.uniform1f(p.uStops,$?1:0),$)for(let K=0;K<4;K++)b.uniform3f(p[`uC${K}`],...gr($[K%$.length]));let{a:Ie,b:ct,c:rt,d:E}=h.palette;b.uniform3f(p.uPalA,Ie[0],Ie[1],Ie[2]),b.uniform3f(p.uPalB,ct[0],ct[1],ct[2]),b.uniform3f(p.uPalC,rt[0],rt[1],rt[2]),b.uniform3f(p.uPalD,E[0],E[1],E[2]),b.clearColor(0,0,0,0),b.clear(b.COLOR_BUFFER_BIT),document.body.appendChild(U);let Dt=h.hold>=h.strike,Fe="waiting",qt=performance.now(),je=0,ot=0,xt=0,mt=1,et=1,it={gather:he,haze:J,progress:0,strength:0},$e=null,tt=[],ge=new Set,we=()=>{$e?.skipTransition(),j?.end(),j=null},Ue=K=>{we(),K instanceof PointerEvent&&K.isPrimary&&K.button===0&&br(K)},Ct=()=>{$e=null;for(let K of tt)K.cancel();tt=[];for(let K of On)removeEventListener(K,Ue,!0);A.removeAttribute("data-sweep"),fr(ge),e?.removeAttribute("data-sweep-kept"),Fe==="run"&&we()},_e=()=>{xt=performance.now(),mt=it.strength,et=it.gather,Fe="run"},Gt=()=>{Fe="turn",j?.still(),In(ge),A.setAttribute("data-sweep",""),Pe&&e?.setAttribute("data-sweep-kept","");let K=Promise.resolve(),Se=!1,Ge=document.startViewTransition(async()=>{K=Promise.resolve().then(c),Se=!await Promise.race([K.then(()=>!0,()=>!0),rn(cr).then(()=>!1)]),Se||In(ge)});$e=Ge,Ge.finished.catch(()=>{}).then(Ct),Ge.ready.then(()=>{if(Se){Ge.skipTransition(),K.catch(()=>{}).then(()=>{we(),requestAnimationFrame(_e)});return}let G=(te,ie=0,pe=0)=>{try{let Re=A.animate({clipPath:[Te(0,ie,pe),Te(1,ie,pe)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:te});Re.pause(),tt.push(Re)}catch{}},se=(te,ie=0,pe=0)=>{if(!ne)return!1;try{let Re=Ut=>{let vt=(F.start+(F.end-F.start)*Ut)*H-ne.crest,on=Q?H-vt-ne.length:vt;return V?`${(on-ie).toFixed(1)}px ${-pe}px`:`${-ie}px ${(on-pe).toFixed(1)}px`},lt=V?`${ne.length}px ${W}px`:`${T}px ${ne.length}px`,zt=`url("${ne.url}")`,Pt=A.animate({maskImage:[zt,zt],maskSize:[lt,lt],maskRepeat:["no-repeat","no-repeat"],maskPosition:[Re(0),Re(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:te});return Pt.pause(),tt.push(Pt),!0}catch{return!1}},ae=(te,ie=0,pe=0)=>{se(te,ie,pe)||G(te,ie,pe)};ae("::view-transition-old(root)");let oe=j?.canvas.getBoundingClientRect();if(oe&&ae("::view-transition-new(sweep-lean)",oe.left,oe.top),Pe)try{let te=A.animate({opacity:[1,1,0,0],offset:[0,ze[0],ze[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});te.pause(),tt.push(te)}catch{}for(let te of On)addEventListener(te,Ue,{capture:!0,passive:!0});_e()},()=>K.catch(()=>{}).then(()=>{we(),_e()}))},Lt=()=>{j?.end(),j=null,ue.end(),$e?.skipTransition(),U.remove(),Bt=!1,N&&(N.inert=!1,P?.isConnected&&document.activeElement===document.body&&P.focus({preventScroll:!0}))};return Promise.all([d,rn(h.gather)]).then(me).then(()=>{je=performance.now(),ot=it.gather,Fe="snap"},Lt),S.drive(()=>{if(!Bt)return!1;let K=performance.now(),{gather:Se,haze:Ge,progress:G,strength:se}=it,ae={along:0,ring:0};if(Fe==="waiting"||Fe==="snap"){let oe=D((K-qt)/(h.gather+h.beat));if(Se=he+Math.max(0,h.hold-he)*dt(oe)*oe,Ge=Dt?Math.max(J,Math.min(1,Se)):J,se=(Dt?1:.55)*dt(oe),G=h.peek*dt(oe),Fe==="snap"){let te=Math.max(h.strike,ot),ie=te>0?h.snap*(1-ot/te):0,pe=ie>0?D((K-je)/ie):1;Se=ot+(te-ot)*pr(pe),Ge=J+(1-J)*dt(pe),se=Math.max(se,dt(pe)),pe>=1&&Gt()}}else if(Fe==="run"){let oe=K-xt,te=D(oe/h.run),ie=Math.max(0,1-oe/h.release)**2;Se=et*ie,Ge=Math.min(1,et)*ie;let pe=h.rippleRun>0?D(oe/h.rippleRun):1;ae={along:Ye.peek+(1-Ye.peek)*(1-(1-pe)**2.4),ring:h.ripple*(1-pe)**1.2*dt(D(oe/h.ramp))},G=h.peek+(1-h.peek)*(1-(1-te)**2.4),se=(ee?1-dt(D((te-.7)/.3)):(1-te)**1.2)*(mt+(1-mt)*dt(D(oe/h.ramp)));for(let Re of tt)Re.currentTime=D(G)*1e3;if($e&&G>=Ke&&we(),te>=1)return Lt(),!1}return it={gather:Se,haze:Ge,progress:G,strength:se},j?.lean(Se,Ge),ue.to(Se),j?.ripple(ae.along,ae.ring),b.uniform1f(p.uTime,(K-_.born)/1e3),b.uniform1f(p.uProgress,G),b.uniform1f(p.uAlpha,D(se*h.alpha,0,1.5)),b.uniform1f(p.uUnderA,Fe==="run"?At(G):1),b.uniform1f(p.uDusk,D(h.dusk)*D(Se)),Pe&&de(),b.clear(b.COLOR_BUFFER_BIT),b.drawArrays(b.TRIANGLE_STRIP,0,4),!0}),!0}function Io(t,e=Nn.from){let a=t.getBoundingClientRect(),i=e==="center"&&t.matches('[role="slider"]'),r={x:i?a.right-a.height/2:a.left+a.width/2,y:a.top+a.height/2},s=0;for(let w of document.querySelectorAll("[data-sweep-above]"))s=Math.max(s,w.getBoundingClientRect().bottom);let d=s<r.y?s:0,c=e==="top"?{x:r.x,y:d}:e==="bottom"?{x:r.x,y:innerHeight}:e==="left"?{x:0,y:r.y}:e==="right"?{x:innerWidth,y:r.y}:r,l=e==="center"&&s<r.y?(r.y-s)/Ye.reach:1/0,h=i&&t.querySelector('[data-glass-slide="disc"]')||t;return{at:c,keep:t.closest("[data-sweep-keep]")??t,under:h,span:Math.min(innerWidth,innerHeight,l),above:d,from:e}}function Sr(t,e=Nn.from){if(typeof window>"u")return()=>{};let a=0,i=0,r=!1,s=[()=>{if(!t?.isConnected)return;let{at:l,keep:h,span:w,above:f}=Io(t,e);ja(l,{span:w??Math.min(innerWidth,innerHeight),keep:h,soft:vr(h),above:f,skip:h&&(v=>v===h)})},()=>{Nn.look==="wave"&&mr()?null:hr()}],d=()=>{if(r)return;let l=!Bt&&!ua&&wr()&&Qt()?s.shift():void 0;if(l){try{l()}catch{}s.length&&c()}},c=()=>{typeof requestIdleCallback=="function"?i=requestIdleCallback(d,{timeout:2e3}):a=window.setTimeout(d,120)};return c(),()=>{r=!0,window.clearTimeout(a),i&&typeof cancelIdleCallback=="function"&&cancelIdleCallback(i)}}window.gallerySweep=(t,e,a)=>Mr({at:t,from:"center",work:e,change:a,colors:["#394594","#8585fa","#bfe6ff","#f3faff"],tune:{gather:260,snap:210,run:950,release:540}});document.startViewTransition&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&Sr(document.querySelector(".hanging .photo"),"center");})();
