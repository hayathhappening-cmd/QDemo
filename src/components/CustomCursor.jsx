import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const innerRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const inner = innerRef.current;
    const text = textRef.current;

    // Disable on mobile
    if (window.matchMedia("(hover: none)").matches) {
      cursor.style.display = "none";
      return;
    }

    gsap.set(cursor, { xPercent: -50, yPercent: -50 });

    const xTo = gsap.quickTo(cursor, "x", {
      duration: 0.45,
      ease: "power3.out",
    });

    const yTo = gsap.quickTo(cursor, "y", {
      duration: 0.45,
      ease: "power3.out",
    });

    const moveHandler = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    window.addEventListener("mousemove", moveHandler);

    const hoverElements = document.querySelectorAll(
      "a, button, [data-cursor]"
    );

    hoverElements.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        inner.classList.add("cursor-hover");

        const label = el.getAttribute("data-cursor");
        if (label) {
          text.textContent = label;
          gsap.to(text, { opacity: 1, duration: 0.2 });
        }
      });

      el.addEventListener("mouseleave", () => {
        inner.classList.remove("cursor-hover");
        gsap.to(text, { opacity: 0, duration: 0.2 });
      });

      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(el, {
          x: x * 0.15,
          y: y * 0.15,
          duration: 0.3,
          ease: "power2.out",
        });
      });

      el.addEventListener("mouseleave", () => {
        gsap.to(el, {
          x: 0,
          y: 0,
          duration: 0.3,
          ease: "power2.out",
        });
      });
    });

    return () => {
      window.removeEventListener("mousemove", moveHandler);
    };
  }, []);

  return (
    <div className="cursor" ref={cursorRef}>
      <div className="cursor-inner" ref={innerRef}></div>
      <div className="cursor-text" ref={textRef}></div>
    </div>
  );
}
