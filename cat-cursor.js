// Cat Cursor (web version): the brocketdesign/cat-cursor project is a native
// Mac/Windows app, so this is an original in-page adaptation of the same idea:
// a little orange cat runs after the pointer, sits down when it catches up,
// falls asleep when left alone, and pounces on click. Ctrl+Alt+Shift+C toggles.
;(() => {
 const fine = matchMedia('(hover:hover) and (pointer:fine)')
 const still = matchMedia('(prefers-reduced-motion:reduce)')
 let enabled = true
 try { enabled = localStorage.getItem('sketchCatCursor') !== 'off' } catch {}
 if (!fine.matches || still.matches) return

 const cat = document.createElement('div')
 cat.className = 'cat-cursor'
 cat.setAttribute('aria-hidden', 'true')
 cat.innerHTML = `
  <div class="bubble">喵！</div>
  <div class="cat-inner"><svg viewBox="0 0 80 56">
   <path class="tail" d="M22 38Q4 36 7 18"/>
   <path class="tail-line" d="M22 38Q4 36 7 18"/>
   <line class="leg leg-b" x1="27" y1="42" x2="25" y2="53"/>
   <line class="leg leg-a" x1="35" y1="43" x2="36" y2="54"/>
   <ellipse class="fur" cx="39" cy="34" rx="21" ry="13"/>
   <path class="stripe" d="M31 23q2 5 0 9M40 21q2 6 0 11M49 23q2 5 0 9"/>
   <ellipse class="cream" cx="45" cy="40" rx="12" ry="6.5"/>
   <line class="leg leg-a" x1="48" y1="43" x2="49" y2="54"/>
   <line class="leg leg-b" x1="55" y1="42" x2="57" y2="53"/>
   <g class="head">
    <polygon class="fur" points="48,15 45,3 56,10"/>
    <polygon class="fur" points="63,10 71,2 71,15"/>
    <polygon class="pink" points="49,12 48,7 53,10"/>
    <polygon class="pink" points="65,10 69,6 69,13"/>
    <circle class="fur" cx="59" cy="23" r="14"/>
    <path class="stripe" d="M54 11v5M60 10v5M66 11v5"/>
    <ellipse class="cream" cx="64" cy="29" rx="7.5" ry="5.5"/>
    <circle class="eye ink" cx="55" cy="22" r="2.1"/>
    <circle class="eye ink" cx="66" cy="22" r="2.1"/>
    <path class="pink" d="M60 27h4l-2 2.6z"/>
    <path class="line" d="M62 30q0 2.4-3 2.4M62 30q.4 2.4 3.4 2"/>
    <path class="line" d="M47 26l-7-1.6M47 30l-7 1.4M72 26l6-2M72 30l6 1"/>
   </g>
  </svg></div>`
 document.body.append(cat)
 const bubble = cat.querySelector('.bubble')

 let mx = innerWidth / 2, my = innerHeight / 2
 let x = mx - 90, y = my + 30, vx = 0, vy = 0
 let seen = false, raf = 0, last = 0, lastMove = performance.now(), talkTimer = 0
 let side = -1 // cat sits on this side of the pointer (-1 left, 1 right)

 function say(text, ms = 750) {
  bubble.textContent = text
  cat.classList.add('talk')
  clearTimeout(talkTimer)
  talkTimer = setTimeout(() => cat.classList.remove('talk'), ms)
 }
 function frame(now) {
  raf = requestAnimationFrame(frame)
  const dt = Math.min(.033, Math.max(.001, (now - last) / 1000 || .016))
  last = now
  // Stop beside the pointer instead of covering the click point.
  if (Math.abs(mx - x) > 70) side = mx > x ? -1 : 1
  const tx = mx + side * 46, ty = my + 26
  const dx = tx - x, dy = ty - y
  const dist = Math.hypot(dx, dy)
  const maxSpeed = Math.min(1500, 260 + dist * 4.2)
  vx += dx * 34 * dt; vy += dy * 34 * dt
  const damp = Math.exp(-7.5 * dt); vx *= damp; vy *= damp
  const speed = Math.hypot(vx, vy)
  if (speed > maxSpeed) { vx *= maxSpeed / speed; vy *= maxSpeed / speed }
  x += vx * dt; y += vy * dt
  x = Math.max(30, Math.min(innerWidth - 30, x))
  y = Math.max(36, Math.min(innerHeight - 24, y))
  const running = dist > 7 || speed > 55
  const flip = vx < -18 || (Math.abs(vx) <= 18 && side === 1)
  cat.classList.toggle('flip', flip)
  cat.classList.toggle('running', running)
  cat.classList.toggle('idle', !running)
  const sleepy = !running && now - lastMove > 6500
  if (sleepy && !cat.classList.contains('sleep')) bubble.textContent = 'Z z z'
  cat.classList.toggle('sleep', sleepy)
  if (running) cat.style.setProperty('--run-dur', Math.max(.13, .34 - speed / 4200) + 's')
  const tilt = Math.max(-9, Math.min(9, vy * .012)) * (flip ? -1 : 1)
  cat.style.transform = `translate3d(${x}px,${y}px,0) scaleX(${flip ? -1 : 1}) rotate(${tilt}deg)`
 }
 function wake() {
  if (!enabled || !seen) return
  cat.classList.add('on')
  if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame) }
 }
 function hide() {
  cat.classList.remove('on')
  cancelAnimationFrame(raf); raf = 0
 }
 window.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return
  if (!seen) { seen = true; x = e.clientX - 110; y = e.clientY + 34 }
  mx = e.clientX; my = e.clientY; lastMove = performance.now()
  cat.classList.remove('sleep')
  cat.classList.toggle('perk', !!e.target.closest?.('a,button,input,[role=button]'))
  wake()
 }, { passive: true })
 window.addEventListener('pointerdown', e => {
  if (e.pointerType !== 'mouse' || !enabled || !seen) return
  cat.classList.remove('pounce'); void cat.offsetWidth
  cat.classList.add('pounce'); say('喵！')
  setTimeout(() => cat.classList.remove('pounce'), 480)
 }, { passive: true })
 document.documentElement.addEventListener('pointerleave', hide)
 window.addEventListener('blur', hide)
 document.addEventListener('visibilitychange', () => { if (document.hidden) hide() })
 window.addEventListener('keydown', e => {
  if (e.ctrlKey && e.altKey && e.shiftKey && e.code === 'KeyC') {
   enabled = !enabled
   try { localStorage.setItem('sketchCatCursor', enabled ? 'on' : 'off') } catch {}
   if (enabled) { wake(); say('喵，我回来啦') } else hide()
  }
 })
 fine.addEventListener?.('change', () => { if (!fine.matches) hide() })
 still.addEventListener?.('change', () => { if (still.matches) hide() })
})()
