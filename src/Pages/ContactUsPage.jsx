// src/Pages/ContactPage.jsx
import React from 'react';
import ContactUsHero from '../Components/ContactUsHero';
import Footer from '../Components/Footer';
import ContactForm from '../Components/ContactForm';
const ContactUsPage = () => {
  return (
    <>
      <main>
        <ContactUsHero />
        <ContactForm />
        <Footer />
      </main>
    </>
  );
};

export default ContactUsPage;