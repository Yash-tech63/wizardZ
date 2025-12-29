var tl=gsap.timeline()
tl.from("#nav h1,#nav h4, #nav button",{
    y:-30,
    duration:1,
    opacity:0,
    delay:1,
    stagger:0.2
})
tl.from("#center-part1 h1",{
    x:-300,
    opacity:0,
    duration:0.5

})
tl.from("#center-part1 p",{
    x:-100,
    opacity:0,
    duration:0.4

})
tl.from("#center-part1 button",{
    opacity:0,
    duration:0.4
})
tl.from("#center-part2 img",{
    opacity:0,
    duration:0.5,
    x:200
    
},"-=0.5")
tl.from(".section1bottom img",{
    opacity:0,
    y:30,
    duration:0.5,
    stagger:0.15
})
gsap.from("#services h3",{
    x:-100,
    opacity:0,
    duration:0.5,
    scrollTrigger:{
        trigger:".services h3",
        scroller:"body",
        start:"top 50%",
        end:"top 0%",
        scrub:2,
        pin:true

    }
})
var tl2=gsap.timeline({
    scrollTrigger:{
        trigger:".section2",
        scroller:"body",
        start:"top 50%",
        end:"top 0%",
        scrub:2,
        pin:true

    }
})
tl2.from("#services",{
    y:-300,
    opacity:0

})
tl2.from("#yash",{
    x:-300,
    opacity:0,
    duration:2,
    delay:2
},"anim")

tl2.from(".elem.line1.right",{
    x:300,
    opacity:0,
    duration:2,
    delay:2
},"anim")
tl2.from(".elem.line3.left",{
    x:300,
    opacity:0,
    duration:2,
},"anim")
tl2.from(".elem.line3.right",{
    x:300,
    opacity:0,
    duration:2,
},"anim")
