import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rakesh Singh",
    review:
      "Every time I visit, I discover a new favorite blend. The flavors are rich, fresh, and truly unique. The staff is warm and always happy to recommend something new. This has become my daily stop!",
    heading: "The best tea I've ever tasted!",
  },
  {
    name: "Amit Kumar",
    review:
      "Amazing chai and excellent service. The atmosphere is welcoming and the quality remains consistent every time.",
    heading: "Wonderful experience!",
  },
  {
    name: "Priya Sharma",
    review:
      "The taste is authentic and memorable. I especially loved the special masala chai. Highly recommended.",
    heading: "Authentic taste!",
  },
];

function Rating() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrent(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section className="bg-red-600 text-white py-10 px-4 md:py-20 md:px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-center mb-8 md:mb-16">
          What Our Client Says
        </h2>

        <div className="grid md:grid-cols-3 gap-6 md:gap-10 items-center">
          {/* Left Icon */}
          <div className="flex flex-col items-center justify-center">
            <div className="w-20 h-20 md:w-32 md:h-32 rounded-full border-4 border-white flex items-center justify-center text-3xl md:text-5xl">
              👤
            </div>
            <Quote size={48} className="mt-4 md:mt-10 opacity-80 w-12 md:w-20" />
          </div>

          {/* Right Content */}
          <div className="md:col-span-2 text-center md:text-left">
            <h3 className="text-xl md:text-3xl font-bold mb-3 md:mb-6">
              "{testimonials[current].heading}"
            </h3>

            <p className="text-base md:text-2xl leading-relaxed mb-4 md:mb-8">
              {testimonials[current].review}
            </p>

            <p className="text-xl md:text-3xl italic">
              - {testimonials[current].name}
            </p>

            <div className="flex justify-center md:justify-start gap-3 md:gap-4 mt-6 md:mt-10">
              <button
                onClick={prevSlide}
                className="w-10 h-10 md:w-14 md:h-14 border-2 border-white rounded-full flex items-center justify-center hover:bg-white hover:text-red-600 transition"
              >
                <ChevronLeft size={20} className="md:w-6 md:h-6" />
              </button>
              <button
                onClick={nextSlide}
                className="w-10 h-10 md:w-14 md:h-14 border-2 border-white rounded-full flex items-center justify-center hover:bg-white hover:text-red-600 transition"
              >
                <ChevronRight size={20} className="md:w-6 md:h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Rating;