import React from 'react'
import ContactForm from '../components/contact/ContactSection';
import WhatWeOffer from '../components/contact/weOffers';
import TrustedCompanies from '../components/sections/trustedCompanies';

function page() {
  return (
    <>
    <ContactForm />
    <WhatWeOffer />
    <TrustedCompanies />
    </>
  )
}

export default page