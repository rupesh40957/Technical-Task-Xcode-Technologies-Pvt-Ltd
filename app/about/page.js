import React from 'react';
import OurStory from '../components/about/ourStory';
import VisionMissionValues from '../components/about/visionMissionValues';
import MeetTheFounders from '../components/about/meetTheFounders';
import OurJourney from '../components/about/ourJourney';
import TrustedCompanies from "../components/sections/trustedCompanies";
import TestimonialsSection from '../components/about/testimonialsSection';
import Certifications from '../components/sections/certifications';
import FaqSection from '../components/sections/faqSection';
import NewsUpdates from '../components/sections/newsUpdates';
import ContactSection from '../components/sections/contactSection';

export default function CorporateHero() {
  return (
    <>
    <section className="bg-white py-44 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Text Content */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
            India’s Premier<br />
            <span className="text-black">Chauffeur Partner</span> for<br />
            <span className="text-black">Corporates & Expats</span>
          </h1>

          <p className="text-gray-600 text-lg leading-relaxed mb-6 max-w-xl">
            ENTREX delivers reliable, professional, and tech-enabled ground transportation
            services across India. Backed by premium vehicles, multilingual chauffeurs, and
            24x7 operational support, we’re the preferred choice for corporates, expats, and
            high-value travelers seeking more than just a ride.
          </p>

          {/* CTA Buttons */}
          <div className="flex gap-4">
            <button className="px-5 py-3 bg-red-500 text-white rounded-full font-medium hover:bg-red-600 transition">
              Explore Our Services
            </button>
            <button className="px-5 py-3 bg-gray-900 text-white rounded-full font-medium hover:bg-gray-800 transition">
              Talk to Our Team
            </button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="flex justify-center">
          <img
            src="/img/working.png"
            alt="Entrex Team"
            className="rounded-xl w-full max-w-md md:max-w-full object-cover"
          />
        </div>
      </div>
    </section>
    <OurStory />
    <VisionMissionValues />
    <MeetTheFounders />
    <OurJourney />
    <TestimonialsSection />
    <TrustedCompanies />
    <Certifications />
    <FaqSection />
    <NewsUpdates />
    <ContactSection />
    </>
  );
}
