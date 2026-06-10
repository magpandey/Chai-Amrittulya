import React from 'react';
import AboutHero from '../Components/AboutHero';
import Footer from '../Components/Footer';
import AnimateOnScroll from '../Animation/AnimationOnScroll';
import Rating from '../Components/Rating';
import WelcomeAbout from '../Components/WelcomeAbout';
const AboutPage = () => {
  return (
    <>
      <main>
        <AboutHero />
        <AnimateOnScroll>
            <WelcomeAbout/>
        </AnimateOnScroll>
        {/* Mission Section */}
        <AnimateOnScroll>
          <section className="py-16 px-4 md:px-8 bg-white">
            <div className="container mx-auto max-w-4xl text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-amber-800 mb-4 font-['Playfair_Display',serif]">
                Our Mission
              </h2>
              <div className="w-20 h-1 bg-amber-500 mx-auto mb-6 rounded-full"></div>
              <p className="text-gray-600 text-lg leading-relaxed">
               At Chai Amrittulya, our mission is to create meaningful moments through exceptional tea.
We are committed to sourcing the finest, ethically grown tea leaves and crafting blends that nourish the body, uplift the spirit, and bring people together. Through sustainable practices, warm hospitality, and a passion for quality, we strive to make every cup a comforting experience that customers can trust and cherish.
              </p>
            </div>
          </section>
        </AnimateOnScroll>

        <AnimateOnScroll>
            <Rating/>
        </AnimateOnScroll>
        {/* Story Section */}
        <AnimateOnScroll>
          <section className="py-16 px-4 md:px-8 bg-amber-50">
            <div className="container mx-auto max-w-4xl text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-amber-800 mb-4 font-['Playfair_Display',serif]">
                Our Vision
              </h2>
              <div className="w-20 h-1 bg-amber-500 mx-auto mb-6 rounded-full"></div>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                Our vision is to become a beloved destination for tea lovers—locally and globally—where tradition meets innovation.
We aim to inspire a culture of mindfulness, wellness, and connection by transforming everyday tea drinking into an intentional ritual.
By continuously exploring new flavors, supporting small farmers, and reducing our environmental impact, we envision a world where premium, responsible tea is accessible to everyone.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Today, we are proud to serve a community that values quality, warmth, and the timeless
                ritual of tea drinking.
              </p>
            </div>
          </section>
        </AnimateOnScroll>

        {/* Values (optional) */}
        <AnimateOnScroll>
          <section className="py-16 px-4 md:px-8 bg-white">
            <div className="container mx-auto max-w-5xl">
              <h2 className="text-3xl md:text-4xl font-bold text-amber-800 text-center mb-4 font-['Playfair_Display',serif]">
                What We Believe
              </h2>
              <div className="w-20 h-1 bg-amber-500 mx-auto mb-10 rounded-full"></div>
              <div className="grid md:grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-4xl mb-3">🌱</div>
                  <h3 className="text-xl font-semibold text-amber-800">Sustainability</h3>
                  <p className="text-gray-600 mt-2">Direct trade with small farms</p>
                </div>
                <div>
                  <div className="text-4xl mb-3">🤝</div>
                  <h3 className="text-xl font-semibold text-amber-800">Community</h3>
                  <p className="text-gray-600 mt-2">Bringing people together over chai</p>
                </div>
                <div>
                  <div className="text-4xl mb-3">✨</div>
                  <h3 className="text-xl font-semibold text-amber-800">Quality</h3>
                  <p className="text-gray-600 mt-2">Small‑batch, handcrafted blends</p>
                </div>
              </div>
            </div>
          </section>
        </AnimateOnScroll>
      </main>
      <Footer />
    </>
  );
};

export default AboutPage;