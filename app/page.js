import Image from "next/image";
import HeroSection from "./components/sections/hero";
import Entrex from "./components/sections/entrex";
import OurServices from "./components/sections/ourServices";
import InCarProvisions from "./components/sections/inCarProvisions";
import TrustedCompanies from "./components/sections/trustedCompanies";
import Certifications from "./components/sections/certifications";
import FaqSection from "./components/sections/faqSection";
import NewsUpdates from "./components/sections/newsUpdates";
import ContactSection from "./components/sections/contactSection";

export default function Home() {
  return (
   <div>
      <HeroSection />
      <Entrex />
      <OurServices />
      <InCarProvisions />
      <TrustedCompanies />
      <Certifications />
      <FaqSection />
      <NewsUpdates />
      <ContactSection />
   </div>
  );
}
