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

 // The shoulder moves underneath the hood. Leave the pen, cuffs and elbows uncovered.
 const shoulder = joint('M872 523 L965 458 L1025 492 L1078 612 L1040 611 L941 673 L929 690 L909 698 L911 633 L878 603Z',1058,616)
 const fold = new Path2D('M836 550 L945 490 L981 486 L960 502 L852 563 L837 565Z')
 const hood = joint('M770 551 L802 506 L827 463 L814 416 L848 394 L865 386 L882 375 L970 373 L1023 492 L1004 512 L977 494 L947 493 L856 545 L831 550 L831 514 L800 532 L799 553 L770 569Z',774,550,
  'M866 390 L898 377 L962 376 L1004 470 L993 482 L950 418Z')
 const sleeve = joint('M411 588 L433 491 L469 433 L515 420 L551 430 L570 453 L556 497 L526 505 L514 550 L481 543 L442 576 L424 594Z',543,503)
 const cord = joint('M797 576 L832 561 L828 642 L819 715 L780 719 L787 670Z',812,577)
 const cordRoot = new Path2D('M799 593 L825 593 L818 667 L814 713 L787 714 L793 657Z')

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
  const phase=time*2*Math.PI/4.6
  const breath=.5-.5*Math.cos(phase+.19*Math.sin(phase))
  const wind=delay=>Math.sin(phase*1.42-delay)*.62+Math.sin(phase*2.35-delay)*.38+breeze
  pen.clearRect(0,0,1536,1024)
  fringe(5.8*wind(.1))
  tuft(8*wind(.45))
  crown(5.6*wind(.8))
  curl(7*wind(1.05))
  flick(-7.5*wind(1.4))
  nape(-6*wind(1.75))
  sleeve(1.7*breath,2*breath)
  shoulder(2.8*breath)
  pen.fillStyle='#ff5918'
  pen.fill(fold)
  hood(-2.35*breath,1.5*breath)
  pen.fillStyle='#ff5918'
  pen.fill(cordRoot)
  cord(2.1*Math.sin(phase-.48)+breeze,3*breath)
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
