import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "QMENTISAI",
    desc:
      "An AI-first testing intelligence platform that unifies QE, GenAI validation, automation, and predictive insights to accelerate enterprise quality transformation.",
    glow: "rgba(0,174,239,0.25)",
    link: "https://qualizeal.com/qmentisai/",
    logo: "/Services/QMentis-Logo-Dark.webp",
  },
  {
    title: "QUALICENTRAL",
    desc:
      "A centralized quality engineering command center providing real-time visibility, governance, analytics, and enterprise-wide test orchestration.",
    glow: "rgba(168,85,247,0.25)",
    link: "https://qualizeal.com/qualicentral/",
    logo: "/Services/QualiCentral-Logo (1).webp",
  },
  {
    title: "NEXAAI",
    desc:
      "Enterprise AI development services delivering scalable GenAI, LLM-powered solutions, AI integration, and intelligent automation across business ecosystems.",
    glow: "rgba(16,185,129,0.25)",
    link: "https://qualizeal.com/nexaai-enterprise-ai-development-services/",
    logo: "/Services/Nexa-White-logo (2).webp",
    isWhiteLogo: true,
  },
  {
    title: "VALIDATEAI",
    desc:
      "Comprehensive QE for GenAI applications ensuring model reliability, bias detection, prompt validation, performance testing, and responsible AI governance.",
    glow: "rgba(59,130,246,0.25)",
    link: "https://qualizeal.com/services/qe-for-genai-applications/",
    logo: "/Services/Validateai.webp",
  },
];

export default function Services() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(track.children);

      const getDistance = () => {
        const lastCard = cards[cards.length - 1];

        const lastCardRight =
          lastCard.offsetLeft + lastCard.offsetWidth;

        const viewportWidth = window.innerWidth;

        // 🔥 Real exact horizontal travel
        return lastCardRight - viewportWidth;
      };

      gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => "+=" + getDistance(),
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, section);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen bg-white overflow-hidden z-30"
    >
      <div
        ref={trackRef}
        className="flex items-center h-full gap-16 px-[8vw] will-change-transform"
      >
        {services.map((service, index) => (
          <div
            key={index}
            className="
              w-[600px]
              h-[420px]
              flex-shrink-0
              bg-white
              rounded-3xl
              border
              border-gray-200
              shadow-xl
              p-12
              flex
              flex-col
              justify-between
              transition-all
              duration-500
              hover:-translate-y-4
              hover:shadow-2xl
            "
            style={{
              boxShadow: `0 60px 120px -40px ${service.glow}`,
            }}
          >
            <div>
              <div className="text-sm tracking-widest text-gray-400 mb-6">
                0{index + 1} / 0{services.length}
              </div>

              <div className="mb-8 h-14 flex items-center">
                <div
                  className={`px-5 py-3 rounded-xl ${
                    service.isWhiteLogo ? "bg-gray-900" : ""
                  }`}
                >
                  <img
                    src={service.logo}
                    alt={service.title}
                    className="h-12 object-contain"
                  />
                </div>
              </div>

              <h3 className="text-2xl font-semibold mb-4 text-gray-900">
                {service.title}
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed">
                {service.desc}
              </p>
            </div>

            <a
              href={service.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-semibold text-sm"
            >
              Explore More →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}