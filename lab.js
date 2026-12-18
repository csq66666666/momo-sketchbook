;(()=>{
 const canvas=$('#experiment'),g=canvas.getContext('2d'),W=760,H=460
 const clamp=(n,a,b)=>Math.min(b,Math.max(a,n))
 const tabs=[...document.querySelectorAll('[data-lab]')]
 const pages={
  arm:['Inverse Kinematics','追踪橙色靶心','拖动橙色靶心，或用方向键移动它。把小臂伸到够不到的地方，看看工作范围的边界。','换个目标','两根定长连杆 · 平面逆运动学'],
  pid:['Feedback','调出平稳的曲线','调节三个滑块，让响应曲线尽快贴近虚线。试试提高比例增益，再用微分抑制振荡。','再跑一次','单位阶跃 · 二阶系统  y″ + 0.7y′ + y = u'],
  balance:['Balance','别让它倒下','拖动摆杆或按空格推一下。对比开启与关闭反馈时，小车如何移动。','推一下','直立点附近的简化模型 · 小车加速度控制'],
  gravity:['Gravity','画一场重力雨','在方格纸上画圈、写字或点一下。松手后笔迹会落下，试试改变重力和弹性。','落下一颗球','笔迹作为刚体平移 · 外接圆近似碰撞']
 }
 let mode,ink,orange,paper,params,drag=null,frame=0,last=0,t=0
 let target,tip,points,balls,pend,stroke,report='',lastReport=0
 const award=()=>document.dispatchEvent(new CustomEvent('lab-play',{detail:mode}))
 function strokePath(ps,color=ink,width=2,fill=null){
  g.beginPath();for(const p of ps)g.lineTo(...p)
  if(fill){g.closePath();g.fillStyle=fill;g.fill()}
  g.lineWidth=width;g.strokeStyle=color;g.stroke()
 }
 function dot(x,y,r,fill=paper,c=ink,w=2.4){
  g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=fill;g.fill();g.strokeStyle=c;g.lineWidth=w;g.stroke()
 }
 function text(s,x,y,c=ink,size=17){
  g.fillStyle=c;g.font=size+'px Consolas, monospace';g.fillText(s,x,y)
 }
 function dashed(ps,c=ink){
  g.setLineDash([5,7]);strokePath(ps,c,1.6);g.setLineDash([])
 }
 function field(){
  const s=getComputedStyle(document.body)
  ink=s.getPropertyValue('--black').trim();paper=s.getPropertyValue('--paper').trim();orange=s.getPropertyValue('--orange').trim()
  g.clearRect(0,0,W,H);g.lineCap='round';g.lineJoin='round'
  text('FIG. 0'+(Object.keys(pages).indexOf(mode)+1),24,32,orange,15)
  text('CSQ / LAB',638,32,ink,15)
 }
 function to(x,y){return [clamp(x,46,714),clamp(y,54,334)]}
 function arm(dt){
  const O=[232,338],a=params[0],b=params[1]
  const dx=target[0]-O[0],dy=target[1]-O[1],dist=Math.hypot(dx,dy)
  const r=clamp(dist,Math.abs(a-b)+.001,a+b-.001)
  const phi=Math.atan2(dy,dx)
  const angle=phi-(dx<0?-1:1)*Math.acos(clamp((a*a+r*r-b*b)/(2*a*r),-1,1))
  const joint=[O[0]+a*Math.cos(angle),O[1]+a*Math.sin(angle)]
  tip=[O[0]+r*Math.cos(phi),O[1]+r*Math.sin(phi)]
  g.save();g.globalAlpha=.4;g.setLineDash([6,8]);g.strokeStyle=ink;g.lineWidth=1.6
  g.beginPath();g.arc(...O,a+b,-Math.PI*.72,.1);g.stroke();g.restore()
  strokePath([[54,393],[712,393]],ink,2)
  for(let i=0;i<8;i++)strokePath([[132+i*20,396],[122+i*20,405]],ink,1.3)
  strokePath([[156,392],[164,364],[300,364],[308,392]],ink,3,orange)
  strokePath([[199,365],[203,333],[263,333],[267,365]],ink,3,paper)
  for(const [p,q,col] of [[O,joint,paper],[joint,tip,orange]]){
   strokePath([p,q],ink,40);strokePath([p,q],col,33)
   strokePath([[p[0],p[1]-6],[q[0],q[1]-6]],'#ad855880',2)
  }
  for(const p of [O,joint,tip]){
   dot(...p,23,paper,ink,3.5);dot(...p,14,orange);dot(...p,5,paper)
  }
  const [x,y]=target
  if(dist>a+b||dist<Math.abs(a-b))dashed([tip,target],orange)
  g.strokeStyle=orange;g.lineWidth=2.4;g.setLineDash([6,5]);g.beginPath();g.arc(x,y,36,0,Math.PI*2);g.stroke();g.setLineDash([])
  for(const k of [-1,1]){
   strokePath([[x+29*k,y],[x+44*k,y]],orange,2.5)
   strokePath([[x,y+29*k],[x,y+44*k]],orange,2.5)
  }
  dot(x,y,4,orange,ink,1)
  text('A',O[0]-49,O[1]);text('B',joint[0]-8,joint[1]-34)
  text('x '+Math.round(dx)+'   y '+Math.round(-dy),clamp(x-48,18,588),y>300?y-49:y+63)
  report='末端误差  '+Math.abs(dist-r).toFixed(1)+' px   /   '+(Math.abs(dist-r)<.1?'可达':'超出范围')
 }
 function response(){
  const [p,i,d]=params
  let y=0,v=0,sum=0
  points=[0]
  for(let j=1;j<=2000;j++){
   sum+=(1-y)*.005
   v+=(p*(1-y)+i*sum-d*v-y-.7*v)*.005
   y+=v*.005
   if(j%4===0)points.push(y)
  }
 }
 function pid(){
  const top=Math.max(1.6,Math.max(...points)*1.12)
  const low=Math.min(0,Math.min(...points)*1.1)
  const Y=y=>380-(y-low)*300/(top-low)
  strokePath([[68,62],[68,380]]);strokePath([[68,Y(0)],[708,Y(0)]],ink,2)
  dashed([[68,Y(1)],[709,Y(1)]])
  text('1.0',22,Y(1)+5);text('GOAL',647,Y(1)-10)
  for(let i=0;i<=10;i+=2)text(i+'s',60+62*i,410)
  const n=Math.min(500,Math.floor(500*t/3.4))
  const line=points.slice(0,n+1).map((y,i)=>[68+1.24*i,Y(y)])
  strokePath(line,orange,3.5);dot(...line[n],6,orange)
  report='响应 '+points[n].toFixed(2)+'   /   峰值 '+Math.max(...points.slice(0,n+1)).toFixed(2)
  return n<500
 }
 function balance(dt){
  const p=pend,L=204
  if(drag===null){
   for(let i=0;i<6;i++){
    const h=dt/6
    const acc=params[0]?clamp(4400*p.a+1390*p.w+2.4*p.x+4.2*p.v,-3500,3500):-p.v*3
    p.v+=acc*h;p.x+=p.v*h
    if(Math.abs(p.x)>276){p.x=clamp(p.x,-276,276);p.v=0}
    p.w+=((980*Math.sin(p.a)-acc*Math.cos(p.a))/L-.34*p.w)*h
    p.a+=p.w*h
    if(Math.abs(p.a)>1.56){p.a=Math.sign(p.a)*1.56;p.w*=-.12}
   }
  }
  const x=380+p.x,tip=[x+L*Math.sin(p.a),330-L*Math.cos(p.a)]
  dashed([[x,84],[x,345]])
  strokePath([[30,391],[735,391]])
  for(const k of [-1,1]){dot(x+k*38,374,17,ink);dot(x+k*38,374,7,paper)}
  strokePath([[x-64,324],[x+64,324],[x+63,366],[x-63,366]],ink,3,paper)
  strokePath([[x,330],tip],ink,14);strokePath([[x,330],tip],'#dfa867',8)
  dot(x,330,11);dot(...tip,23,orange,ink,3)
  text(params[0]?'AUTO':'FREE',x-22,355)
  report='倾角 '+(p.a*180/Math.PI).toFixed(1)+'°   /   '+(params[0]?'反馈开启':'自由摆动')
  return drag===null&&Math.abs(p.a)<1.56&&Math.abs(p.a)+Math.abs(p.w)+Math.abs(p.v)>.001
 }
 function add(ps){
  if(balls.length>=32)balls.shift()
  const xs=ps.map(p=>p[0]),ys=ps.map(p=>p[1])
  const x=(Math.min(...xs)+Math.max(...xs))/2,y=(Math.min(...ys)+Math.max(...ys))/2
  const size=Math.max(1,...ps.map(p=>Math.hypot(p[0]-x,p[1]-y)))
  const scale=Math.min(1,98/size)
  balls.push({x,y,vx:0,vy:0,r:Math.max(13,size*scale+2),ps:ps.map(p=>[(p[0]-x)*scale,(p[1]-y)*scale]),accent:balls.length%2})
 }
 function gravity(dt){
  const [acc,e]=params
  for(let step=0;step<5;step++){
   const h=dt/5
   for(const b of balls){
    b.vy+=acc*h;b.x+=b.vx*h;b.y+=b.vy*h
    if(b.y>412-b.r){b.y=412-b.r;b.vy=b.vy>14?-b.vy*e:0;b.vx*=.97}
    if(b.x<b.r+10||b.x>750-b.r){b.x=clamp(b.x,b.r+10,750-b.r);b.vx*=-e}
   }
   balls.forEach((a,i)=>{
    for(let j=0;j<i;j++){
     const b=balls[j],x=a.x-b.x,y=a.y-b.y,d=Math.hypot(x,y)
     if(d>=a.r+b.r)continue
     const u=d?x/d:1,v=d?y/d:0,k=(a.r+b.r-d)/2
     a.x+=u*k;b.x-=u*k;a.y+=v*k;b.y-=v*k
     const impulse=Math.min(0,(a.vx-b.vx)*u+(a.vy-b.vy)*v)*(1+e)/2
     a.vx-=u*impulse;b.vx+=u*impulse;a.vy-=v*impulse;b.vy+=v*impulse
    }
   })
  }
  strokePath([[12,412],[748,412]])
  for(const b of balls){
   const color=b.accent?orange:ink
   if(b.ps.length<2)dot(b.x,b.y,b.r,color)
   else strokePath(b.ps.map(([x,y])=>[b.x+x,b.y+y]),color,4)
  }
  if(stroke)strokePath(stroke,orange,4)
  report='物体 '+balls.length+' / 32'
  return balls.some(b=>Math.abs(b.vx)+Math.abs(b.vy)>4)
 }
 function knob(title,min,max,value,step){
  const i=params.push(value)-1,label=document.createElement('label')
  label.innerHTML='<span>'+title+'</span><output></output><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'">'
  const out=label.querySelector('output')
  function show(){out.value=title==='反馈'?(params[i]?'开':'关'):params[i]}
  show()
  label.querySelector('input').oninput=e=>{
   params[i]=Number(e.target.value);show()
   if(mode==='pid'){response();t=3.4}
   if(mode==='balance')pend={x:0,v:0,a:.12,w:0}
   award();wake()
  }
  $('#knobs').append(label)
 }
 function tick(now){
  frame=0
  const dt=Math.min(.04,(now-last)/1000)
  last=now;t+=dt
  field()
  const more={arm,pid,balance,gravity}[mode](dt)
  if(!more||now-lastReport>90){$('#meter').textContent=report;lastReport=now}
  if(more&&!document.hidden)frame=requestAnimationFrame(tick)
 }
 function wake(){
  if(!frame){last=performance.now();frame=requestAnimationFrame(tick)}
 }
 function select(id){
  mode=id;drag=stroke=null;params=[];t=0
  tabs.forEach(el=>el.setAttribute('aria-pressed',el.dataset.lab===mode))
  const [plate,name,hint,run,caption]=pages[mode]
  $('#plate').textContent=plate;$('#lab-name').textContent=name;$('#lab-help').textContent=hint
  canvas.setAttribute('aria-label',name+'。'+hint)
  $('#run').textContent=run;$('#lab-caption').textContent=caption
  $('#knobs').replaceChildren()
  if(mode==='arm'){target=[538,195];knob('大臂长度',120,240,212,2);knob('小臂长度',100,230,184,2)}
  if(mode==='pid'){knob('P 比例',1,40,14,1);knob('I 积分',0,5,2,.1);knob('D 微分',0,12,1.2,.1);response()}
  if(mode==='balance'){pend={x:0,v:0,a:.11,w:0};knob('反馈',0,1,1,1)}
  if(mode==='gravity'){balls=[];knob('重力',80,1600,790,10);knob('弹性',0,.94,.66,.01);add([[380,100]])}
  wake()
 }
 function run(){
  if(mode==='arm')target=[300+Math.random()*340,110+Math.random()*225]
  if(mode==='pid')t=0
  if(mode==='balance'){
   if(Math.abs(pend.a)>1.4)pend={x:0,v:0,a:0,w:0}
   pend.w+=pend.a>0?-.65:.65
  }
  if(mode==='gravity')add([[65+Math.random()*630,70]])
  award();wake()
 }
 function move(e){
  const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height
  if(mode==='arm')target=to(x,y)
  if(mode==='balance'){pend.a=clamp(Math.atan2(x-380-pend.x,330-y),-1.4,1.4);pend.w=0}
  if(mode==='gravity'&&stroke.length<800){stroke.push([x,y]);document.dispatchEvent(new Event('sketch-stroke'))}
  wake()
 }
 canvas.onpointerdown=e=>{
  if(e.button!==0||mode==='pid'||!e.isPrimary)return
  drag=e.pointerId;stroke=[];canvas.setPointerCapture(drag);move(e);award()
 }
 canvas.onpointermove=e=>{if(e.pointerId===drag)move(e)}
 canvas.onlostpointercapture=e=>{
  if(e.pointerId!==drag)return
  if(mode==='gravity'&&stroke.length)add(stroke)
  drag=stroke=null;wake()
 }
 document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey||e.repeat||document.querySelector('dialog[open]')||e.target.closest('input,textarea,button,a,[contenteditable]'))return
  if(/^[1-4]$/.test(e.key)){
   select(tabs[Number(e.key)-1].dataset.lab)
   canvas.focus({preventScroll:true})
  }else if(e.key===' '&&e.target!==canvas){e.preventDefault();run()}
 })
 canvas.onkeydown=e=>{
  if(e.key===' '){e.preventDefault();run();return}
  const dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key]
  if(dir&&mode==='arm'){e.preventDefault();target=to(target[0]+dir[0]*10,target[1]+dir[1]*10);award();wake()}
 }
 tabs.forEach(btn=>btn.onclick=()=>{select(btn.dataset.lab);canvas.focus({preventScroll:true})})
 $('#run').onclick=run
 $('#reset-lab').onclick=()=>select(mode)
 function resize(){
  const k=Math.min(3,Math.max(1,canvas.clientWidth*devicePixelRatio/W))
  canvas.width=W*k;canvas.height=H*k;g.setTransform(k,0,0,k,0,0);wake()
 }
 new ResizeObserver(resize).observe(canvas)
 new MutationObserver(wake).observe(document.body,{attributes:true,attributeFilter:['class']})
 document.addEventListener('visibilitychange',wake)
 select('arm');resize()
})()
