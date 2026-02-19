import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./logoWall.css";

gsap.registerPlugin(ScrollTrigger);

export default function LogoWallCycle() {
  const rootRef = useRef(null);

  // Exact filenames
  const logos = Array.from(
    { length: 14 },
    (_, i) => `/logos/Logo-${i + 1}.webp`
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const duration = 0.8;
    const loopDelay = 2;

    // -------------------------------
    // 🔥 1. TAKEOVER ANIMATION
    // -------------------------------
    gsap.fromTo(
      root,
      { y: 150, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root,
          start: "top bottom",
          end: "top center",
          scrub: true
        }
      }
    );

    // -------------------------------
    // 🔥 2. LOGO SHUFFLE LOOP
    // -------------------------------
    const tl = gsap.timeline({
      repeat: -1,
      repeatDelay: loopDelay
    });

    tl.to(".logo-wall__logo-target", {
      yPercent: -40,
      autoAlpha: 0,
      duration,
      stagger: 0.1,
      ease: "expo.inOut"
    }).to(".logo-wall__logo-target", {
      yPercent: 0,
      autoAlpha: 1,
      duration,
      stagger: 0.1,
      ease: "expo.inOut"
    });

    // -------------------------------
    // 🔥 3. PLAY / PAUSE ON VIEW
    // -------------------------------
    const trigger = ScrollTrigger.create({
      trigger: root,
      start: "top 90%",
      end: "bottom top",
      onEnter: () => tl.play(),
      onLeave: () => tl.pause(),
      onEnterBack: () => tl.play(),
      onLeaveBack: () => tl.pause()
    });

    return () => {
      tl.kill();
      trigger.kill();
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <section ref={rootRef} className="logo-wall">
      <div className="logo-wall__collection">
        <div className="logo-wall__list">
          {logos.map((logo, i) => (
            <div key={i} className="logo-wall__item">
              <div className="logo-wall__logo">
                <div className="logo-wall__logo-target">
                  <img
                    src={logo}
                    alt={`Client Logo ${i + 1}`}
                    loading="lazy"
                    decoding="async"
                    className="logo-wall__logo-img"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}