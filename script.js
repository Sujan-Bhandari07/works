

let video= document.querySelector(".video")
video.playbackRate=1.0;


document.body.style.overflow="hidden"

let tl=gsap.timeline()
function loader(){
    tl.from(".video",{
        scale:0,
        opacity:0,
        duration:3,
        delay:.2,
        
        
        })
        tl.to(video,{
        top:"-100%",
        duration:.3
        },"anim")
        tl.from(".yellow1",{
            top:"100%",
            color:"black",
            duration:.1
        
        },"anim")
        
        
        tl.to(".loader",{
            display:"none",
        })
}
loader()
    
document.body.style.overflow="auto"

    tl.to(".page1 nav ul .project",{
        x:400,
        duration:.6,

        ease:"none",

        scrollTrigger:{
            trigger:"page1 ul",
            scroller:"body",
            // markers:"true",
            start:"top -10%",
            end:"top -20%",
            scrub:4
        }
       

    },"sangai")
    tl.to(".page1 nav ul .luk",{
        x:30,
        opacity:-1,
        
        duration:.6,

        ease:"none",
        stagger:.2,

        scrollTrigger:{
            trigger:"page1 nav ul .luk ",
            scroller:"body",
            // markers:"true",
            start:"top -10%",
            end:"top -20%",
            scrub:5
        }
       

    },"sangai")
    tl.to(".page1 nav ul .xmark",{
        
rotate:"45%",
        
        duration:2,
        delay:2,

        ease:"none",
        stagger:1,

        scrollTrigger:{
            trigger:"page1 nav ul .xmark ",
            scroller:"body",
            // markers:"true",
            start:"top -10%",
            end:"top -15%",
            scrub:1
        }
       

    },"sangai",)

    gsap.to(".scrolldivs",{
        x:"-100%",
        repeat:-1,
        duration:5,
        ease:"none"
    })


