import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import img1 from "../assets/carousel-1.webp";
import img2 from "../assets/carousel-2.webp";
import img3 from "../assets/carousel-3.webp";
import img4 from "../assets/carousel-4.webp";
import img5 from "../assets/carousel-5.webp";

gsap.registerPlugin(ScrollTrigger);

const images = [img1, img2, img3, img4, img5];

export default function OsmoSection() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const slides = gsap.utils.toArray(".slide");
    const inners = gsap.utils.toArray(".slide-inner");
    const thumbs = gsap.utils.toArray(".thumb");

    // Initial state
    gsap.set(slides, { xPercent: 100 });
    gsap.set(slides[0], { xPercent: 0 });
    slides[0].classList.add("active");
    thumbs[0].classList.add("active");

    const total = slides.length;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: `+=${total * 100}%`,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      }
    });

    slides.forEach((slide, i) => {
      if (i === 0) return;

      tl.to(slides[i - 1], {
        xPercent: -100,
        duration: 1,
        onStart: () => {
          slides[i].classList.add("active");
          thumbs[i - 1].classList.remove("active");
          thumbs[i].classList.add("active");
        }
      })
      .fromTo(
        slide,
        { xPercent: 100 },
        { xPercent: 0, duration: 1 },
        "<"
      );
    });

    // Thumbnail click → jump to scroll position
    thumbs.forEach((thumb, index) => {
      thumb.addEventListener("click", () => {
        const scrollTo =
          container.offsetTop +
          (index * window.innerHeight);

        gsap.to(window, {
          scrollTo: scrollTo,
          duration: 1,
          ease: "power2.out"
        });
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section
      ref={containerRef}
      style={{
        height: "100vh",
        position: "relative"
      }}
      className="crisp-section"
    >
      <div className="slider">
        {images.map((src, i) => (
          <div key={i} className="slide">
            <img
              src={src}
              className="slide-inner"
              draggable="false"
              alt=""
            />
          </div>
        ))}
      </div>

      <div className="nav">
        {images.map((src, i) => (
          <div key={i} className="thumb">
            <img src={src} alt="" />
          </div>
        ))}
      </div>
    </section>
  );
}