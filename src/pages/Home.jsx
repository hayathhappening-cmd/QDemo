import Navbar from "../components/Navbar";
import OsmoSection from "../components/OsmoSection";
import LogoWallCycle from "../components/LogoWallCycle";
import Services from "../components/Services";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="relative overflow-x-hidden bg-[#050B14]">
      
      <Navbar />

      <OsmoSection />

      <LogoWallCycle />

      <Services />

      <Testimonials />

      <Footer />

    </div>
  );
}
