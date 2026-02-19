import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Dr. Michael Roberts",
    role: "Chief Medical Officer",
    company: "Global Health Systems",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 5,
    message:
      "Qualizeal redefined our digital transformation journey with AI-powered automation and enterprise-grade reliability.",
  },
  {
    id: 2,
    name: "Anita Sharma",
    role: "VP Technology",
    company: "MedTech Innovations",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5,
    message:
      "Their quality engineering frameworks accelerated our releases while dramatically reducing production risk.",
  },
  {
    id: 3,
    name: "David Chen",
    role: "Director of Engineering",
    company: "FinSecure Corp",
    image: "https://randomuser.me/api/portraits/men/65.jpg",
    rating: 5,
    message:
      "A strategic partner delivering precision, performance, and world-class automation capabilities.",
  },
];

export default function UltraTestimonials() {
  const [index, setIndex] = useState(0);
  const length = testimonials.length;

  const next = () => setIndex((prev) => (prev + 1) % length);

  useEffect(() => {
    const interval = setInterval(next, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-32 bg-black overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900 via-purple-900 to-black opacity-80"></div>
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-blue-600 opacity-20 blur-3xl rounded-full animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600 opacity-20 blur-3xl rounded-full animate-pulse"></div>

      <div className="relative max-w-7xl mx-auto px-6 text-center text-white">
        <h2 className="text-6xl font-bold mb-6">
          Loved by Visionary Leaders
        </h2>
        <p className="text-gray-400 mb-20 max-w-2xl mx-auto">
          Precision-driven quality engineering trusted across healthcare,
          fintech, and enterprise ecosystems.
        </p>

        {/* 3D Carousel */}
        <div className="flex justify-center items-center relative h-[420px]">
          {testimonials.map((item, i) => {
            const position =
              i === index
                ? "center"
                : i === (index + 1) % length
                ? "right"
                : "left";

            return (
              <motion.div
                key={item.id}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(e, info) => {
                  if (info.offset.x < -100) next();
                  if (info.offset.x > 100)
                    setIndex((prev) => (prev - 1 + length) % length);
                }}
                animate={{
                  scale: position === "center" ? 1 : 0.8,
                  opacity: position === "center" ? 1 : 0.4,
                  x:
                    position === "center"
                      ? 0
                      : position === "left"
                      ? -320
                      : 320,
                }}
                transition={{ duration: 0.6 }}
                className="absolute w-[600px] backdrop-blur-2xl bg-white/10 border border-white/20 p-10 rounded-3xl shadow-2xl"
              >
                {/* Stars */}
                <div className="flex justify-center mb-4">
                  {[...Array(item.rating)].map((_, idx) => (
                    <FaStar key={idx} className="text-yellow-400 mx-1" />
                  ))}
                </div>

                <p className="text-xl text-gray-200 mb-8">
                  “{item.message}”
                </p>

                <div className="flex items-center justify-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 rounded-full border-2 border-white/40"
                  />
                  <div className="text-left">
                    <h4 className="font-semibold text-lg">
                      {item.name}
                    </h4>
                    <p className="text-gray-400 text-sm">
                      {item.role} · {item.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Floating Trust Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 text-center">
          <div>
            <h3 className="text-4xl font-bold text-blue-400">100+</h3>
            <p className="text-gray-400 text-sm">Enterprise Clients</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-purple-400">98%</h3>
            <p className="text-gray-400 text-sm">Client Retention</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-indigo-400">40%</h3>
            <p className="text-gray-400 text-sm">Defect Reduction</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-pink-400">24/7</h3>
            <p className="text-gray-400 text-sm">Global Support</p>
          </div>
        </div>
      </div>
    </section>
  );
}
