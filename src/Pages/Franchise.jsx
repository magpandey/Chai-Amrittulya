import React from 'react';
import FranchiseHero from '../Components/FranchiseHero';
import FranchiseForm from '../Components/FranchiseForm';
import Footer from '../Components/Footer';

const Franchise = () => {
  return (
    <>
      <main>
        <FranchiseHero />
        <FranchiseForm />
      </main>
      <Footer />
    </>
  );
};

export default Franchise;