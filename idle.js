// Articulated cutouts in hero.png coordinates. Keep the face, hands and desk pinned.
;(() => {
 const portrait = document.querySelector('.art')
 const source = portrait.querySelector('img')
 const layer = document.createElement('canvas')
 layer.className = 'idle'
 layer.width = 1536
 layer.height = 1024
 layer.setAttribute('aria-hidden','true')
 const pen = layer.getContext('2d')
 if (!pen) return
 source.after(layer)

 // Cut through solid ink at each root so adjoining locks overlap as they turn.
 function joint(outline, px, py, backing) {
  const mask = new Path2D(outline)
  const cover = backing && new Path2D(backing)
  return (degrees, lift=0, shift=0) => {
   if (cover) {
    pen.fillStyle = '#fff'
    pen.fill(cover)
   }
   pen.save()
   pen.translate(px+shift,py-lift)
   pen.rotate(degrees*Math.PI/180)
   pen.translate(-px,-py)
   pen.clip(mask)
   pen.drawImage(source,0,0)
   pen.restore()
  }
 }
 const fringe = joint('M478 159 L505 103 L560 108 L581 120 L607 140 L561 197 L539 223 L480 229Z',569,174,
  'M478 180 L499 116 L563 115 L586 133 L550 179 L521 220 L473 226Z')
 const tuft = joint('M550 74 L607 22 L652 30 L665 120 L606 146 L553 112Z',630,121,
  'M561 67 L612 30 L650 41 L650 107 L607 129 L557 114Z')
 const crown = joint('M655 25 H784 L787 92 L743 72 L728 59 L702 66 L665 90Z',770,75,
  'M662 32 H777 L777 75 L738 64 L713 64 L668 85Z')
 const curl = joint('M784 26 L871 32 L863 91 L845 119 L831 127 L817 85 L786 70Z',837,115,
  'M787 43 L862 43 L856 98 L837 119 L812 82 L786 68Z')
 const flick = joint('M900 196 L946 190 L1000 169 L1000 260 L976 301 L955 300 L931 251 L898 243Z',916,224,
  'M925 199 L960 198 L1000 178 L999 261 L965 300 L953 299 L939 246Z')
 const nape = joint('M895 303 L921 294 L968 321 L945 363 L913 369 L901 352Z',911,319,
  'M919 303 L934 307 L963 329 L942 356 L915 365 L909 340Z')

 // The shoulder moves underneath the hood. The wrist has its own pivot below.
 const shoulder = joint('M865 545 L952 491 Q987 491 1001 511 L1027 516 L1078 612 L1040 611 L941 673 L929 690 L909 698 L911 633 L878 603Z',1058,616)
 const fold = new Path2D('M836 550 L945 490 L981 486 L960 502 L852 563 L837 565Z')
 const hood = joint('M770 551 L802 506 L827 463 L814 416 L848 394 L865 386 L882 375 L970 373 L1023 492 L1004 512 L977 494 L947 493 L856 545 L831 550 L831 514 L800 532 L799 553 L770 569Z',774,550,
  'M866 390 L898 377 L962 376 L1004 470 L993 482 L950 418Z')
 const sleeve = joint('M411 588 L433 491 L469 433 L515 420 L551 430 L570 453 L556 497 L526 505 L514 550 L481 543 L442 576 L424 594Z',543,503)
 const cord = joint('M797 576 L832 561 L828 642 L819 715 L780 719 L787 670Z',812,577)
 const cordRoot = new Path2D('M799 593 L825 593 L818 667 L814 713 L787 714 L793 657Z')

 // Keep the sleeping cat's paws and tail resting on the books.
 const back = joint('M1206 678 L1286 669 L1345 701 L1357 731 L1366 770 L1350 776 L1301 791 L1258 782 L1255 737 L1212 724Z',1230,781)
 const fur = new Path2D('M1210 714 L1263 707 L1338 734 L1357 749 L1362 778 L1282 778 L1257 750 L1249 742 L1213 742Z')
 const leftEar = joint('M1062 720 L1084 719 L1118 734 L1104 764 L1087 775Z',1103,753)
 const rightEar = joint('M1163 719 L1170 688 L1205 667 L1215 691 L1216 730 L1181 746Z',1196,726)
 const earBase = new Path2D('M1067 726 Q1071 722 1117 734 L1105 751 L1085 772Z')
 const earWhite = new Path2D('M1167 718 L1196 675 L1208 675 L1213 726 L1175 738Z')
 const cat=portrait.querySelector('#cat')
 let petTime=-10, nextFlick=2.3, flickTime=-10
 function pet(){
  if(still.matches)return
  petTime=time
  flickTime=time
  nextFlick=time+4
 }
 cat.addEventListener('pointerenter',pet)
 cat.addEventListener('pointermove',e=>{
  if(e.pointerType==='mouse' && time-petTime>1.15)pet()
 })
 cat.addEventListener('click',pet)
 function sleep(){
  if(time>=nextFlick){
   flickTime=time
   nextFlick=time+3.8+Math.random()*3
  }
  const age=time-petTime
  const joy=Math.min(1,age*6)*Math.max(0,Math.min(1,(1.65-age)*2))
  const twitch=delay=>{
   const t=Math.max(0,time-flickTime-delay)
   return Math.sin(t*18)*Math.exp(-t*4)
  }
  const inhale=(1-Math.cos(time*2.16))*.5
  pen.fillStyle='#fff'
  pen.fill(fur)
  back(-2.5*inhale,10*inhale+4*joy)
  pen.fillStyle='#ff5918'
  pen.fill(earBase)
  pen.fillStyle='#fff'
  pen.fill(earWhite)
  leftEar(-22*twitch(.14)-6*joy)
  rightEar(26*twitch(0)+8*joy)
  if(!joy)return
  pen.save()
  pen.globalAlpha=joy*.68
  pen.fillStyle='#ff8666'
  for(const [x,y] of [[1124,811],[1207,790]]){
   pen.beginPath()
   pen.ellipse(x,y,12,5,-.22,0,2*Math.PI)
   pen.fill()
  }
  pen.globalAlpha=joy
  pen.fillStyle='#ff5824'
  pen.translate(1153+6*Math.sin(age*5),692-52*age)
  pen.scale(.8+.2*Math.sin(age*11),1)
  pen.fill(new Path2D('M0 13 C-37 -9 -9 -25 0 -12 C10 -28 37 -12 0 13'))
  pen.restore()
 }

 // Bind the pen to the fingers. The wrist rotates over the fixed sleeve opening.
 const hand=joint('M803 789 L800 748 L808 737 L846 720 L877 662 L898 650 L909 663 L882 716 L898 716 L923 745 Q957 760 951 797 L939 815 L927 816 L913 829 L854 832 L831 817 L804 844 L801 829 L813 794Z',938,792)
 const cuff=joint('M929 734 Q986 714 1015 772 L1016 830 L1001 843 L966 831 L934 817Z',938,792)
 const shirt=new Path2D('M801 783 L798 740 L845 716 L876 654 L903 649 L907 673 L887 712 L905 719 L915 737 L949 756 L956 808 L818 799Z')
 const page=new Path2D('M795 800 Q804 791 820 795 L962 826 L965 837 L828 836 L810 844 L798 842Z')
 const opening=new Path2D('M914 742 Q956 749 964 794 L957 827 L904 819Z')
 const edge=new Path2D('M796 798 Q804 794 817 796 Q897 823 959 827')
 // Pen-tip coordinates and lift above the page, in seconds.
 const strokes=[
  [0,805,841,0],[.30,815,833,0],[.48,816,837,4],
  [.65,812,843,0],[.92,824,833,0],[1.12,823,841,4],
  [1.26,820,846,0],[1.54,833,835,0],[1.92,836,833,6],
  [2.42,833,834,6],[2.78,804,841,5],[3,805,841,0],
  [3.29,815,833,0],[3.55,813,843,0],[3.82,824,833,0],
  [4.2,826,833,6],[5,823,836,5],[5.45,805,841,0]
 ]
 function sketch(){
  const t=time%5.45
  const i=strokes.findIndex(s=>s[0]>t)
  const a=strokes[i-1],b=strokes[i]
  const f=(1-Math.cos(Math.PI*(t-a[0])/(b[0]-a[0])))/2
  const [,x,y,lift]=a.map((v,j)=>v+(b[j]-v)*f)
  pen.save()
  pen.fillStyle='#ff5918'
  pen.fill(shirt)
  pen.fillStyle='#fff'
  pen.fill(page)
  pen.fillStyle=pen.strokeStyle='#151210'
  pen.fill(opening)
  pen.lineWidth=7
  pen.lineCap='round'
  pen.stroke(edge)
  pen.lineWidth=3.5
  pen.globalAlpha=Math.min(1,(5.45-t)*3)
  for(const n of [1,4,7]){
   if(i<n)break
   pen.beginPath()
   pen.moveTo(strokes[n-1][1],strokes[n-1][2])
   pen.lineTo(i===n?x:strokes[n][1],i===n?y:strokes[n][2])
   pen.stroke()
  }
  pen.restore()
  const angle=(841-y+lift)*.007
  // Inverse pivot offset keeps the nib on the same path as the ink.
  const dx=x-938+133*Math.cos(angle)+49*Math.sin(angle)
  const dy=y-lift-792+133*Math.sin(angle)-49*Math.cos(angle)
  cuff(angle*12,0,dx*.48)
  hand(angle*180/Math.PI,-dy,dx)
 }

 let visible=false, ready=false, request=0, previous=0, time=0
 let breeze=0, velocity=0
 const still=matchMedia('(prefers-reduced-motion: reduce)')
 function paint(now) {
  const dt=Math.min(.05,(now-previous)/1000)
  if (dt<1/32) {
   request=requestAnimationFrame(paint)
   return
  }
  previous=now
  time+=dt
  velocity+=(-32*breeze-6*velocity)*dt
  breeze+=velocity*dt
  const phase=time*2*Math.PI/3.85
  const breath=.5-.5*Math.cos(phase+.19*Math.sin(phase))
  const wind=delay=>Math.sin(phase*1.42-delay)*.85+Math.sin(phase*2.35-delay)*.24+breeze
  pen.clearRect(0,0,1536,1024)
  fringe(10*wind(.1))
  tuft(16*wind(.45))
  crown(10*wind(.8))
  curl(12*wind(1.05))
  flick(-13*wind(1.4))
  nape(-12*wind(1.75))
  sleeve(3.5*breath,4*breath)
  shoulder(5.3*breath)
  pen.fillStyle='#ff5918'
  pen.fill(fold)
  hood(-4.5*breath,3*breath)
  pen.fillStyle='#ff5918'
  pen.fill(cordRoot)
  cord(4.2*Math.sin(phase-.48)+breeze,6*breath)
  sketch()
  sleep()
  request=requestAnimationFrame(paint)
 }
 function update() {
  cancelAnimationFrame(request)
  layer.hidden=still.matches||!ready
  if (!layer.hidden && visible && !document.hidden) {
   previous=performance.now()
   request=requestAnimationFrame(paint)
  }
 }
 portrait.addEventListener('pointermove',e=>{
  if(still.matches || e.pointerType!=='mouse')return
  const bounds=portrait.getBoundingClientRect()
  if(e.clientY<bounds.top+bounds.height*.37)
   velocity=Math.max(-4,Math.min(4,velocity+e.movementX*.035))
 })
 new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  update()
 }).observe(portrait)
 still.addEventListener('change',update)
 document.addEventListener('visibilitychange',update)
 function init(){ready=source.naturalWidth===1536;update()}
 if(source.complete)init()
 else source.addEventListener('load',init,{once:true})
})()
