import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import onboarding1 from "../assets/images/onboarding/1.png";
import onboarding2 from "../assets/images/onboarding/2.png";
import onboarding3 from "../assets/images/onboarding/3.png";

const slides = [
  {
    image: onboarding1,
    title: "Invest in Paradise",
    subtitle: "Own a piece of luxury resort properties. Start with as little as $100 and earn rental income.",
  },
  {
    image: onboarding2,
    title: "Fractional Ownership",
    subtitle: "Buy tokens representing real estate ownership. Transparent, secure, and powered by blockchain.",
  },
  {
    image: onboarding3,
    title: "Earn Passive Income",
    subtitle: "Receive proportional rental income from your property investments directly to your wallet.",
  },
];

function Onboarding() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  function handleNext() {
    if (currentIndex === slides.length - 1) {
      navigate("/connect-wallet");
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  }

  function handlePrevious() {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  }

  function handleDotClick(index: number) {
    setCurrentIndex(index);
  }

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
  }

  function handleTouchMove(e: React.TouchEvent) {
    touchEndX.current = e.touches[0].clientX;
  }

  function handleTouchEnd() {
    if (touchStartX.current - touchEndX.current > 75) {
      handleNext();
    }

    if (touchStartX.current - touchEndX.current < -75) {
      handlePrevious();
    }
  }

  return (
    <div
      className="fixed inset-0 bg-background-0 overflow-hidden touch-none max-w-lg mx-auto"
      style={{ height: "100dvh" }}
    >
      {/* Slides Container with bottom padding for controls */}
      <div
        className="absolute inset-0 pb-24"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex h-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div key={index} className="w-full flex-shrink-0 flex flex-col gap-6 pt-8 px-5 justify-center items-center">
              <div className="w-full flex justify-center items-center h-[40vh] md:h-[50vh] pointer-events-none">
                <img
                  src={slide.image}
                  className="h-full w-full object-contain select-none"
                  alt={`onboarding-${index + 1}`}
                  draggable={false}
                />
              </div>

              <div className="flex flex-col gap-2 pointer-events-none select-none max-w-md">
                <h2 className="text-typography-900 text-2xl md:text-3xl leading-8 md:leading-9 font-semibold">
                  {slide.title}
                </h2>
                <p className="text-typography-600 text-base md:text-lg leading-6 md:leading-7">{slide.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        {currentIndex > 0 && (
          <button
            onClick={handlePrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background-100/80 backdrop-blur-sm border border-background-300 hover:bg-background-200 transition-all flex items-center justify-center z-10"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6 text-typography-900" />
          </button>
        )}

        {currentIndex < slides.length - 1 && (
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background-100/80 backdrop-blur-sm border border-background-300 hover:bg-background-200 transition-all flex items-center justify-center z-10"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6 text-typography-900" />
          </button>
        )}
      </div>

      {/* Bottom Section - Fixed at bottom */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-between items-center max-w-lg mx-auto p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] bg-background-0 z-20">
        <div className="flex-1 flex items-center gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentIndex === index ? "w-10 bg-primary-500" : "w-4 bg-background-300"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          disabled={currentIndex !== slides.length - 1}
          className={`rounded-full w-14 h-14 bg-primary-500 hover:bg-primary-600 flex items-center justify-center transition-all duration-300 ${
            currentIndex === slides.length - 1 ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <ArrowRight className="h-6 w-6 text-white" />
        </button>
      </div>
    </div>
  );
}

export default Onboarding;
