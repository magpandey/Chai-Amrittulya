import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import GalleryHero from '../Components/GalleryHero';
import GalleryContent from '../Components/GalleryContent';
import Footer from '../Components/Footer';
import AnimateOnScroll from '../Animation/AnimationOnScroll';

const GalleryPage = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <main>
      <GalleryHero />
      <AnimateOnScroll threshold={0.1} rootMargin="0px 0px -30px 0px">
        <GalleryContent />
      </AnimateOnScroll>
      <Footer />
    </main>
  );
};

export default GalleryPage;