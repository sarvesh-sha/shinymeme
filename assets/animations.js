 gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray(".animate").forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, y: 120 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "back.out(2)",
       
        scrollTrigger: {
          trigger: el,
           markers:false,
          start: "top 90%", // when the top of el hits 80% of viewport
          toggleActions: "play none none none", // only animate once
        }
      }
    );
  });