import {
  FaLinkedinIn,
  FaXTwitter,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="h-screen bg-[#050E22] text-white overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-cyan-500/10 blur-[180px] rounded-full" />
      </div>

      <div className="relative h-full max-w-7xl mx-auto px-6 flex flex-col justify-end pt-28 pb-16">

        {/* ================= TOP GRID ================= */}
        <div className="grid lg:grid-cols-5 gap-20">

          {/* BRAND */}
          <div className="space-y-6">
            <h2 className="text-4xl font-semibold leading-tight">
              Quality Is Core<span className="text-cyan-400">.</span>
            </h2>

            <p className="text-gray-400 text-sm leading-relaxed">
              We are a next-gen Quality Engineering company delivering
              AI-first testing, digital transformation, and scalable
              innovation for enterprises worldwide.
            </p>

            <div className="flex gap-4 pt-4">
              <SocialIcon><FaLinkedinIn /></SocialIcon>
              <SocialIcon><FaXTwitter /></SocialIcon>
              <SocialIcon><FaFacebookF /></SocialIcon>
              <SocialIcon><FaInstagram /></SocialIcon>
              <SocialIcon><FaYoutube /></SocialIcon>
            </div>
          </div>

          <FooterColumn
            title="Services"
            items={[
              "Quality Engineering",
              "Emerging Tech Testing",
              "Advisory and Transformation",
              "Digital Engineering",
            ]}
          />

          <FooterColumn
            title="Industries"
            items={[
              "Banking & Financial",
              "Retail",
              "Utilities & Energy",
              "Healthcare & Life Sciences",
              "Travel & Hospitality",
              "Hi-Tech ISVs",
            ]}
          />

          <FooterColumn
            title="Insights"
            items={[
              "Blogs",
              "Case Studies",
              "Whitepapers",
              "Qualibytes",
              "Tech Bites",
            ]}
          />

          <FooterColumn
            title="About"
            items={[
              "Who We Are",
              "Partners",
              "Careers",
            ]}
          />
        </div>

        {/* ================= LOCATIONS ================= */}
        <div className="mt-20 grid lg:grid-cols-3 gap-20 text-sm">

          <div>
            <h4 className="font-semibold mb-4">United States</h4>
            <p className="text-gray-400">
              Texas: 9901 Valley Ranch Pkwy, Suite 2037, Irving, Texas 75063
            </p>
            <p className="text-gray-400 mt-2">
              Pennsylvania: 250 Sugartown Road, Suite 215, Wayne PA - 19087
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">India</h4>
            <p className="text-gray-400">
              iLabs Centre, Block B, 2nd Floor, Software Unit Layout,
              Madhapur, Hyderabad – 500081
            </p>
            <p className="text-gray-400 mt-2">
              Phone: +91 7351414126
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Certified By</h4>
            <div className="flex flex-wrap gap-3">
              {[
                "ISO 13485:2016",
                "ISO 9001:2015",
                "ISO/IEC 27001:2022",
                "SOC 2 Type II",
                "Great Place To Work",
                "ANAB Accredited",
              ].map((cert, index) => (
                <span
                  key={index}
                  className="px-4 py-2 rounded-full border border-white/10 text-xs text-gray-300 hover:border-cyan-400 hover:text-white transition"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-16 border-t border-white/10 pt-6" />

        {/* Bottom Bar */}
        <div className="flex justify-between text-xs text-gray-500">
          <p>© 2025 Qualizeal. All Rights Reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer transition">
              Sitemap
            </span>
            <span className="hover:text-white cursor-pointer transition">
              Privacy Policy
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}

/* ================= Footer Column ================= */

function FooterColumn({ title, items }) {
  return (
    <div>
      <h4 className="font-semibold mb-6">{title}</h4>
      <ul className="space-y-3 text-gray-400 text-sm">
        {items.map((item, index) => (
          <li
            key={index}
            className="hover:text-white cursor-pointer transition duration-200"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ================= Social Icon ================= */

function SocialIcon({ children }) {
  return (
    <div className="w-9 h-9 flex items-center justify-center rounded-full border border-white/10 text-gray-400 hover:text-white hover:border-cyan-400 transition cursor-pointer">
      {children}
    </div>
  );
}