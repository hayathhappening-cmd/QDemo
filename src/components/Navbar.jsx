import { useState, useEffect } from "react";
import logo from "../assets/logo.png";
import "./navbar.css";

export default function Navbar() {
  const [status, setStatus] = useState("not-active");
  const isActive = status === "active";

  const toggleNav = () =>
    setStatus(isActive ? "not-active" : "active");

  const closeNav = () => setStatus("not-active");

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape" && isActive) closeNav();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isActive]);

  useEffect(() => {
    document.body.style.overflow = isActive ? "hidden" : "auto";
  }, [isActive]);

  const menuItems = [
    "Services",
    "Industries",
    "QMentisAI",
    "Innovations",
    "Insights",
    "About",
    "Contact",
  ];

  return (
    <nav
      data-twostep-nav
      data-nav-status={status}
      className="twostep-nav"
    >
      {/* Overlay */}
      <div className="twostep-nav__bg" onClick={closeNav}></div>

      <div className="twostep-nav__wrap">
        <div className="twostep-nav__width">
          <div className="twostep-nav__bar">

            <div className="twostep-nav__back">
              <div className="twostep-nav__back-bg"></div>
            </div>

            {/* TOP */}
            <div className="twostep-nav__top">
              <a href="/" className="twostep-nav__logo">
                <img src={logo} alt="Logo" />
              </a>

              <button
                className="twostep-nav__toggle"
                onClick={toggleNav}
              >
                <div className="twostep-nav__toggle-bar"></div>
                <div className="twostep-nav__toggle-bar"></div>
              </button>

              <div className="twostep-nav__top-line"></div>
            </div>

            {/* BOTTOM */}
            <div className="twostep-nav__bottom">
              <div className="twostep-nav__bottom-overflow">
                <div className="twostep-nav__bottom-inner">
                  <div className="twostep-nav__bottom-row">

                    <div className="twostep-nav__bottom-col">
                      <ul className="twostep-nav__ul">
                        {menuItems.map((item, index) => (
                          <li key={index} className="twostep-nav__li">
                            <a href="#" className="twostep-nav__link">
                              <span className="twostep-nav__link-span">
                                {item}
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="twostep-nav__bottom-col is--visual">
                      <div className="twostep-nav__visual">
                        <img
                          src="https://images.unsplash.com/photo-1492724441997-5dc865305da7"
                          alt="visual"
                          className="twostep-nav__visual-img"
                        />
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </nav>
  );
}
