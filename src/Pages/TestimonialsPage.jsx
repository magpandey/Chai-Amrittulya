import React from 'react'
import TestimonialHero from '../Components/TestimonialHero'
import TestimonialBrief from '../Components/TestimonialBrief'
import AnimationOnScroll from '../Animation/AnimationOnScroll'
import Rating from '../Components/Rating'
import Footer from '../Components/Footer'
 const TestimonialsPage = () => {
  return (
    <>
        <TestimonialHero/>
        <AnimationOnScroll>
        <TestimonialBrief/>
        </AnimationOnScroll>
        <AnimationOnScroll>
        <Rating/>
        </AnimationOnScroll>
        <Footer/>
    </>
  )
}
export default TestimonialsPage;