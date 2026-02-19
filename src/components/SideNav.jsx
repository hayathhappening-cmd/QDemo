import { useEffect, useRef } from "react";
import gsap from "gsap";
import CustomEase from "gsap/dist/CustomEase";

gsap.registerPlugin(CustomEase);

CustomEase.create("main", "0.65, 0.01, 0.05, 0.99");

gsap.defaults({
  ease: "main",
  duration: 0.7,
});

export default function SideNav() {
  const navRef = useRef(null);

  useEffect(() => {
    const navWrap = navRef.current;
    const overlay = navWrap.querySelector("[data-sidenav-overlay]");
    const menu = navWrap.querySelector("[data-sidenav-menu]");
    const bgPanels = navWrap.querySelectorAll("[data-sidenav-panel]");
    const menuLinks = navWrap.querySelectorAll("[data-sidenav-link]");
    const fadeTargets = navWrap.querySelectorAll("[data-sidenav-fade]");
    const menuButton = navWrap.querySelector("[data-sidenav-button]");
    const menuButtonTexts =
      menuButton.querySelectorAll("[data-sidenav-label]");
    const menuButtonIcon =
      menuButton.querySelector("[data-sidenav-icon]");

    let tl = gsap.timeline({ paused: true });

    tl.set(navWrap, { display: "block" })
      .fromTo(menuButtonTexts, { yPercent: 0 }, { yPercent: -100, stagger: 0.2 }, 0)
      .fromTo(menuButtonIcon, { rotate: 0 }, { rotate: 315 }, 0)
      .fromTo(overlay, { autoAlpha: 0 }, { autoAlpha: 1 }, 0)
      .fromTo(bgPanels, { xPercent: 101 }, { xPercent: 0, stagger: 0.12, duration: 0.575 }, 0)
      .fromTo(menuLinks, { yPercent: 140, rotate: 10 }, { yPercent: 0, rotate: 0, stagger: 0.05 }, 0.35)
      .fromTo(fadeTargets, { autoAlpha: 0, yPercent: 50 }, { autoAlpha: 1, yPercent: 0, stagger: 0.04 }, 0.55);

    const openNav = () => {
      navWrap.setAttribute("data-nav-state", "open");
      tl.play();
    };

    const closeNav = () => {
      navWrap.setAttribute("data-nav-state", "closed");
      tl.reverse();
    };

    menuButton.addEventListener("click", () => {
      const state = navWrap.getAttribute("data-nav-state");
      state === "open" ? closeNav() : openNav();
    });

    overlay.addEventListener("click", closeNav);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeNav();
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={navRef}
      data-sidenav-wrap
      data-nav-state="closed"
      className="sidenav"
    >
      <header className="sidenav__header">
        <button
          data-sidenav-button
          className="sidenav__button"
        >
          <div className="sidenav__button-text">
            <p data-sidenav-label className="sidenav__button-label">
              Menu
            </p>
            <p data-sidenav-label className="sidenav__button-label">
              Close
            </p>
          </div>

          <div data-sidenav-icon className="sidenav__button-icon">
            <div className="w-4 h-4 bg-black" />
          </div>
        </button>
      </header>

      <div data-sidenav-overlay className="sidenav__overlay" />

      <nav data-sidenav-menu className="sidenav__menu">
        <div className="sidenav__menu-bg">
          <div data-sidenav-panel className="sidenav__menu-bg-panel is--first" />
          <div data-sidenav-panel className="sidenav__menu-bg-panel is--second" />
          <div data-sidenav-panel className="sidenav__menu-bg-panel" />
        </div>

        <div className="sidenav__menu-inner">
          <ul className="sidenav__menu-list">
            {["About us", "Our work", "Services", "Blog", "Contact us"].map(
              (item, i) => (
                <li key={i} className="sidenav__menu-list-item">
                  <a
                    data-sidenav-link
                    href="#"
                    className="sidenav__menu-link"
                  >
                    <p className="sidenav__menu-link-heading">
                      {item}
                    </p>
                    <p className="sidenav__menu-link-eyebrow">
                      0{i + 1}
                    </p>
                  </a>
                </li>
              )
            )}
          </ul>

          <div className="sidenav__menu-details">
            <p data-sidenav-fade className="sidenav__button-label">
              Socials
            </p>
          </div>
        </div>
      </nav>
    </div>
  );
}
