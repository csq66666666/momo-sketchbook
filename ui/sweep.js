import {sweepPage,warmSweep} from '@/components/liquid-glass/glass-sweep'

window.gallerySweep=(at,work,change)=>sweepPage({
 at,from:'center',work,change,
 colors:['#394594','#8585fa','#bfe6ff','#f3faff'],
 tune:{gather:260,snap:210,run:950,release:540}
})
if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 warmSweep(document.querySelector('.hanging .photo'),'center')
}
