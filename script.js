gsap.registerPlugin(ScrollTrigger);
const lenis=new Lenis({duration:1.15,smoothWheel:true});
lenis.on('scroll',ScrollTrigger.update);
gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
gsap.from('h1 .line',{yPercent:35,opacity:0,duration:1.2,stagger:.14,ease:'expo.out'});
document.querySelectorAll('.reveal').forEach(el=>gsap.from(el,{y:55,opacity:0,duration:1,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));
document.querySelectorAll('.project img').forEach(img=>gsap.fromTo(img,{y:-24},{y:24,ease:'none',scrollTrigger:{trigger:img,start:'top bottom',end:'bottom top',scrub:true}}));
