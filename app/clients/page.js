import React from 'react'
import TrustedCompanies from '../components/sections/trustedCompanies'
import WhatWeOffer from '../components/contact/weOffers'
import TestimonialsSection from '../components/about/testimonialsSection'
import Certifications from '../components/sections/certifications';
import ContactSection from '../components/sections/contactSection';

function page() {
  return (
    <>
    <TrustedCompanies />
    <WhatWeOffer/>
    <TestimonialsSection />
   <Certifications />
    <ContactSection />
    </>
  )
}

export default page