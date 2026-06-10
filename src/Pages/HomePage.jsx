// src/Pages/HomePage.jsx
import React from 'react';
import Hero from '../Components/Hero';
import WelcomeBakery from '../Components/WelcomeBakery';
import HotBeverages from '../Components/HotBeverage';
import ColdBeverages from '../Components/ColdBeverage';
import SubPromo from '../Components/SubPromo';
import DiscoverMenu from '../Components/DiscoverMenu';
import TestimonialBrief from '../Components/TestimonialBrief';
import Rating from '../Components/Rating';
import Footer from '../Components/Footer';
import AnimateOnScroll from '../Animation/AnimationOnScroll';
import { fadeInLeft, fadeInRight } from '../Animation/variants';

const HomePage = () => {
  return (
    <main>
      <Hero />
       <AnimateOnScroll>
        <WelcomeBakery />
      </AnimateOnScroll>

      <AnimateOnScroll>
        <TestimonialBrief />
      </AnimateOnScroll>

      <AnimateOnScroll variant={fadeInLeft}>
        <HotBeverages />
      </AnimateOnScroll>

      <AnimateOnScroll variant={fadeInRight}>
        <ColdBeverages />
      </AnimateOnScroll>
     
       <AnimateOnScroll>
        <SubPromo />
      </AnimateOnScroll>

      <AnimateOnScroll>
        <DiscoverMenu />
      </AnimateOnScroll>
      <AnimateOnScroll>
        <Rating/>
      </AnimateOnScroll>
      <Footer />

    </main>
  );
};

export default HomePage;