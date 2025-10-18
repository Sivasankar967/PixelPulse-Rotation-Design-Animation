import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const RotateAnimation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState('next');
  
  const images = [
    'https://uploads.onecompiler.io/43c394yvb/43ekzyudy/images1.png',
    'https://uploads.onecompiler.io/43c394yvb/43ekzyudy/image4-removebg-preview.png',
    'https://uploads.onecompiler.io/43c394yvb/43ekzyudy/image_3-removebg-preview.png',
    'https://uploads.onecompiler.io/43c394yvb/43ekzyudy/images2.png',
    'https://uploads.onecompiler.io/43c394yvb/43ekzyudy/image5-removebg-preview.png'
  ];

  const slides = [
    {
      title: "Welcome to PixelPulse",
      subtitle: "Step into the world of PixelPulse, where gaming meets innovation and excitement.",
      bg: "from-yellow-300 via-purple-400 to-pink-400"
    },
    {
      title: "Welcome to PixelPulse",
      subtitle: "Immerse Yourself in the Ultimate Gaming Experience",
      bg: "from-purple-400 via-blue-300 to-cyan-300"
    },
    {
      title: "All new latest Games",
      subtitle: "Discover the latest and greatest games on PixelPulse. From action-packed adventures to mind-bending puzzles, we've got it all.",
      subtitle2: "Dive into our diverse selection of games and embark on epic quests, solve challenging puzzles, and compete against players from around the world.",
      bg: "from-purple-500 via-purple-400 to-blue-400"
    },
    {
      title: "Community Hub",
      subtitle: "Join our vibrant gaming community and connect with fellow gamers from across the globe.",
      subtitle2: "Share tips and strategies, discuss your favorite games, and stay up-to-date with the latest gaming news and events.",
      bg: "from-blue-500 via-purple-400 to-pink-400"
    },
    {
      title: "Exclusive Offers",
      subtitle: "Unlock special offers and promotions available only to PixelPulse members.",
      subtitle2: "Get access to exclusive content, in-game rewards, and VIP perks that take your gaming experience to the next level.",
      bg: "from-blue-600 via-purple-400 to-yellow-300"
    }
  ];

  const nextSlide = () => {
    if (isAnimating) return;
    setDirection('next');
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setIsAnimating(false);
    }, 1200);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setDirection('prev');
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
      setIsAnimating(false);
    }, 1200);
  };

  const goToSlide = (index) => {
    if (isAnimating || index === currentSlide) return;
    setDirection(index > currentSlide ? 'next' : 'prev');
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentSlide(index);
      setIsAnimating(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white font-serif overflow-hidden">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-4 sm:px-6 md:px-8 py-3 sm:py-4 md:py-6 relative z-20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg"></div>
          <span className="text-base sm:text-lg md:text-xl font-semibold">Abbott LLC</span>
        </div>
        <div className="hidden md:flex gap-8 lg:gap-12 text-base lg:text-lg">
          <a href="#" className="hover:text-purple-300 transition-colors">Home</a>
          <a href="#" className="hover:text-purple-300 transition-colors">Games</a>
          <a href="#" className="hover:text-purple-300 transition-colors">About Us</a>
          <a href="#" className="hover:text-purple-300 transition-colors">Contact Us</a>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative h-[calc(100vh-60px)] sm:h-[calc(100vh-70px)] md:h-[calc(100vh-88px)] overflow-hidden">
        {/* Background with improved circular gradients */}
        <div className={`absolute inset-0 bg-gradient-to-br ${slides[currentSlide].bg} transition-all duration-1000`}>
          {/* Large Circle - Left */}
          <div className={`absolute -left-32 sm:-left-40 md:-left-80 top-1/2 -translate-y-1/2 w-[400px] sm:w-[500px] md:w-[900px] h-[400px] sm:h-[500px] md:h-[900px] rounded-full transition-all duration-1000 ${
            currentSlide === 0 ? 'bg-yellow-300/90' :
            currentSlide === 1 ? 'bg-purple-400/80' :
            currentSlide === 2 ? 'bg-purple-500/85' :
            currentSlide === 3 ? 'bg-blue-400/80' :
            'bg-purple-500/85'
          }`}></div>
          
          {/* Large Circle - Right */}
          <div className={`absolute -right-32 sm:-right-40 md:-right-80 top-1/2 -translate-y-1/2 w-[400px] sm:w-[500px] md:w-[900px] h-[400px] sm:h-[500px] md:h-[900px] rounded-full transition-all duration-1000 ${
            currentSlide === 0 ? 'bg-pink-400/90' :
            currentSlide === 1 ? 'bg-cyan-300/80' :
            currentSlide === 2 ? 'bg-blue-400/85' :
            currentSlide === 3 ? 'bg-pink-400/80' :
            'bg-yellow-300/85'
          }`}></div>

          {/* Center Circle */}
          <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[400px] md:w-[700px] h-[300px] sm:h-[400px] md:h-[700px] rounded-full transition-all duration-1000 ${
            currentSlide === 0 ? 'bg-purple-400/70' :
            currentSlide === 1 ? 'bg-purple-300/60' :
            currentSlide === 2 ? 'bg-purple-400/65' :
            currentSlide === 3 ? 'bg-purple-400/65' :
            'bg-purple-400/70'
          }`}></div>
        </div>

        {/* Content */}
        <div className="relative z-10 h-full flex items-center justify-center px-3 sm:px-4 md:px-8">
          {currentSlide === 0 ? (
            // Slide 1: Astronaut + Sheep (First Load)
            <div className="w-full h-full flex flex-col md:flex-row items-center md:items-end justify-between relative">
              {/* Mobile: Text on top */}
              <div className={`md:hidden absolute top-8 left-0 right-0 flex flex-col items-center justify-center transition-all duration-700 delay-300 px-4 ${
                isAnimating 
                  ? 'opacity-0 scale-90' 
                  : 'opacity-100 scale-100'
              }`}>
                <h1 className="text-2xl sm:text-3xl font-bold text-center mb-2 text-white drop-shadow-lg leading-tight">
                  Welcome to<br/>PixelPulse
                </h1>
                <p className="text-xs sm:text-sm text-center max-w-xs text-white/90 leading-relaxed">
                  {slides[currentSlide].subtitle}
                </p>
              </div>

              {/* Desktop: Text in center */}
              <div className={`hidden md:flex absolute inset-0 flex-col items-center justify-center transition-all duration-700 delay-300 px-4 ${
                isAnimating 
                  ? 'opacity-0 scale-90' 
                  : 'opacity-100 scale-100'
              }`}>
                <h1 className="text-4xl md:text-7xl font-bold text-center mb-3 md:mb-4 text-white drop-shadow-lg leading-tight">
                  Welcome to<br/>PixelPulse
                </h1>
                <p className="text-sm md:text-xl text-center max-w-xl md:max-w-2xl text-white/90 leading-relaxed">
                  {slides[currentSlide].subtitle}
                </p>
              </div>

              {/* Left Image */}
              <div className={`absolute left-0 bottom-0 transition-all duration-1200 ease-in-out`}
                style={{
                  transform: isAnimating && direction === 'next'
                    ? 'translateX(-150%) rotate(-180deg) scale(0.3)'
                    : isAnimating && direction === 'prev'
                    ? 'translateX(-150%) rotate(180deg) scale(0.3)'
                    : 'translateX(0) rotate(0deg) scale(1)',
                  opacity: isAnimating ? 0 : 1
                }}>
                <img 
                  src={images[0]} 
                  alt="Astronaut"
                  className="h-[35vh] sm:h-[40vh] md:h-[85vh] w-auto object-contain drop-shadow-2xl"
                />
              </div>

              {/* Right Image */}
              <div className={`absolute right-0 bottom-0 transition-all duration-1200 ease-in-out`}
                style={{
                  transform: isAnimating && direction === 'next'
                    ? 'translateX(150%) rotate(180deg) scale(0.3)'
                    : isAnimating && direction === 'prev'
                    ? 'translateX(150%) rotate(-180deg) scale(0.3)'
                    : 'translateX(0) rotate(0deg) scale(1)',
                  opacity: isAnimating ? 0 : 1
                }}>
                <img 
                  src={images[3]} 
                  alt="Sheep"
                  className="h-[35vh] sm:h-[40vh] md:h-[85vh] w-auto object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          ) : currentSlide === 1 ? (
            // Slide 2: Dark Figure + Sheep
            <div className="w-full h-full flex flex-col md:flex-row items-center md:items-end justify-between relative">
              {/* Mobile: Text on top */}
              <div className={`md:hidden absolute top-8 left-0 right-0 flex flex-col items-center justify-center transition-all duration-700 delay-300 px-4 ${
                isAnimating 
                  ? 'opacity-0 scale-90' 
                  : 'opacity-100 scale-100'
              }`}>
                <h1 className="text-2xl sm:text-3xl font-bold text-center mb-2 text-white drop-shadow-lg leading-tight">
                  Welcome to<br/>PixelPulse
                </h1>
                <p className="text-xs sm:text-sm text-center max-w-xs text-white/90 leading-relaxed">
                  {slides[currentSlide].subtitle}
                </p>
              </div>

              {/* Desktop: Text in center */}
              <div className={`hidden md:flex absolute inset-0 flex-col items-center justify-center transition-all duration-700 delay-300 px-4 ${
                isAnimating 
                  ? 'opacity-0 scale-90' 
                  : 'opacity-100 scale-100'
              }`}>
                <h1 className="text-4xl md:text-7xl font-bold text-center mb-3 md:mb-4 text-white drop-shadow-lg leading-tight">
                  Welcome to<br/>PixelPulse
                </h1>
                <p className="text-sm md:text-xl text-center max-w-xl md:max-w-2xl text-white/90 leading-relaxed">
                  {slides[currentSlide].subtitle}
                </p>
              </div>

              {/* Left Image */}
              <div className={`absolute left-0 bottom-0 transition-all duration-1200 ease-in-out`}
                style={{
                  transform: isAnimating && direction === 'next'
                    ? 'translateX(-150%) rotate(-180deg) scale(0.3)'
                    : isAnimating && direction === 'prev'
                    ? 'translateX(-150%) rotate(180deg) scale(0.3)'
                    : 'translateX(0) rotate(0deg) scale(1)',
                  opacity: isAnimating ? 0 : 1
                }}>
                <img 
                  src={images[0]} 
                  alt="Dark Figure"
                  className="h-[35vh] sm:h-[40vh] md:h-[85vh] w-auto object-contain drop-shadow-2xl"
                />
              </div>

              {/* Right Image */}
              <div className={`absolute right-0 bottom-0 transition-all duration-1200 ease-in-out`}
                style={{
                  transform: isAnimating && direction === 'next'
                    ? 'translateX(150%) rotate(180deg) scale(0.3)'
                    : isAnimating && direction === 'prev'
                    ? 'translateX(150%) rotate(-180deg) scale(0.3)'
                    : 'translateX(0) rotate(0deg) scale(1)',
                  opacity: isAnimating ? 0 : 1
                }}>
                <img 
                  src={images[3]} 
                  alt="Sheep"
                  className="h-[35vh] sm:h-[40vh] md:h-[85vh] w-auto object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          ) : currentSlide === 2 ? (
            // Slide 3: Colorful Guy (Single)
            <div className="w-full h-full flex flex-col md:flex-row items-center justify-between relative px-3 sm:px-4 md:px-12 py-4">
              <div className={`w-full md:flex-1 flex flex-col items-center md:items-start justify-center transition-all duration-700 delay-300 mb-3 sm:mb-4 md:mb-0 ${
                isAnimating 
                  ? 'opacity-0 -translate-x-32' 
                  : 'opacity-100 translate-x-0'
              }`}>
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-1 sm:mb-2 md:mb-4 text-white drop-shadow-lg leading-tight max-w-md text-center md:text-left">
                  {slides[currentSlide].title}
                </h1>
                <p className="text-xs sm:text-sm md:text-lg max-w-xs sm:max-w-md text-white/90 leading-relaxed text-center md:text-left">
                  {slides[currentSlide].subtitle}
                </p>
              </div>

              <div className={`flex-1 flex justify-center items-end transition-all duration-1200 ease-in-out`}
                style={{
                  transform: isAnimating && direction === 'next' 
                    ? 'rotate(360deg) scale(0.2)' 
                    : isAnimating && direction === 'prev'
                    ? 'rotate(-360deg) scale(0.2)'
                    : 'rotate(0deg) scale(1)',
                  opacity: isAnimating ? 0 : 1
                }}>
                <img 
                  src={images[2]} 
                  alt="Colorful Character"
                  className="h-[35vh] sm:h-[45vh] md:h-[80vh] w-auto object-contain drop-shadow-2xl"
                />
              </div>

              <div className={`hidden md:flex flex-1 flex-col items-end justify-center transition-all duration-700 delay-300 ${
                isAnimating 
                  ? 'opacity-0 translate-x-32' 
                  : 'opacity-100 translate-x-0'
              }`}>
                <p className="text-lg max-w-md text-white/90 leading-relaxed text-right">
                  {slides[currentSlide].subtitle2}
                </p>
              </div>
            </div>
          ) : currentSlide === 3 ? (
            // Slide 4: Community Hub - Dark Figure (Single) with buttons
            <div className="w-full h-full flex flex-col md:flex-row items-center justify-between relative px-3 sm:px-4 md:px-12 py-4">
              <div className={`w-full md:flex-1 flex flex-col items-center md:items-start justify-center transition-all duration-700 delay-300 mb-3 sm:mb-4 md:mb-0 ${
                isAnimating 
                  ? 'opacity-0 -translate-x-32' 
                  : 'opacity-100 translate-x-0'
              }`}>
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-1 sm:mb-2 md:mb-4 text-white drop-shadow-lg leading-tight max-w-md text-center md:text-left">
                  {slides[currentSlide].title}
                </h1>
                <p className="text-xs sm:text-sm md:text-lg max-w-xs sm:max-w-md text-white/90 leading-relaxed mb-3 sm:mb-4 md:mb-8 text-center md:text-left">
                  {slides[currentSlide].subtitle}
                </p>
                <button className="flex items-center gap-2 text-white text-sm sm:text-base md:text-lg font-medium hover:gap-4 transition-all">
                  Browse more
                  <span>→</span>
                </button>
              </div>

              <div className={`flex-1 flex justify-center items-end transition-all duration-1200 ease-in-out`}
                style={{
                  transform: isAnimating && direction === 'next' 
                    ? 'rotate(360deg) scale(0.2)' 
                    : isAnimating && direction === 'prev'
                    ? 'rotate(-360deg) scale(0.2)'
                    : 'rotate(0deg) scale(1)',
                  opacity: isAnimating ? 0 : 1
                }}>
                <img 
                  src={images[1]} 
                  alt="Community Character"
                  className="h-[35vh] sm:h-[45vh] md:h-[85vh] w-auto object-contain drop-shadow-2xl"
                />
              </div>

              <div className={`hidden md:flex flex-1 flex-col items-end justify-center transition-all duration-700 delay-300 ${
                isAnimating 
                  ? 'opacity-0 translate-x-32' 
                  : 'opacity-100 translate-x-0'
              }`}>
                <p className="text-lg max-w-md text-white/90 leading-relaxed text-right mb-8">
                  {slides[currentSlide].subtitle2}
                </p>
                <button className="flex items-center gap-2 text-white text-lg font-medium hover:gap-4 transition-all">
                  Join Now
                  <span>→</span>
                </button>
              </div>
            </div>
          ) : (
            // Slide 5: Two Guys (Single Image)
            <div className="w-full h-full flex flex-col items-center justify-center relative py-4">
              <div className={`absolute top-12 sm:top-16 md:top-1/4 left-1/2 -translate-x-1/2 transition-all duration-700 delay-300 px-3 sm:px-4 ${
                isAnimating 
                  ? 'opacity-0 scale-90' 
                  : 'opacity-100 scale-100'
              }`}>
                <h1 className="text-2xl sm:text-3xl md:text-6xl font-bold text-center text-white drop-shadow-lg leading-tight">
                  {slides[currentSlide].title}
                </h1>
              </div>

              <div className={`absolute left-3 sm:left-4 md:left-12 top-1/3 md:top-1/2 -translate-y-1/2 transition-all duration-700 delay-300 ${
                isAnimating 
                  ? 'opacity-0 -translate-x-32' 
                  : 'opacity-100 translate-x-0'
              }`}>
                <p className="text-[10px] sm:text-xs md:text-lg max-w-[120px] sm:max-w-[150px] md:max-w-xs text-white/90 leading-relaxed">
                  {slides[currentSlide].subtitle}
                </p>
              </div>

              <div className={`flex justify-center items-end transition-all duration-1200 ease-in-out`}
                style={{
                  transform: isAnimating && direction === 'next' 
                    ? 'rotate(360deg) scale(0.2)' 
                    : isAnimating && direction === 'prev'
                    ? 'rotate(-360deg) scale(0.2)'
                    : 'rotate(0deg) scale(1)',
                  opacity: isAnimating ? 0 : 1
                }}>
                <img 
                  src={images[4]} 
                  alt="Two Characters"
                  className="h-[35vh] sm:h-[45vh] md:h-[85vh] w-auto object-contain drop-shadow-2xl"
                />
              </div>

              <div className={`absolute right-3 sm:right-4 md:right-12 top-1/3 md:top-1/2 -translate-y-1/2 transition-all duration-700 delay-300 ${
                isAnimating 
                  ? 'opacity-0 translate-x-32' 
                  : 'opacity-100 translate-x-0'
              }`}>
                <p className="text-[10px] sm:text-xs md:text-lg max-w-[120px] sm:max-w-[150px] md:max-w-xs text-white/90 leading-relaxed text-right">
                  {slides[currentSlide].subtitle2}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Controls */}
        <div className="absolute bottom-6 sm:bottom-8 md:bottom-12 left-1/2 transform -translate-x-1/2 flex items-center gap-2 sm:gap-3 md:gap-4 z-20">
          <button
            onClick={prevSlide}
            disabled={isAnimating}
            className="w-9 h-9 sm:w-10 sm:h-10 md:w-14 md:h-14 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-110"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 md:w-7 md:h-7" />
          </button>

          <div className="px-3 sm:px-4 md:px-8 py-1.5 sm:py-2 md:py-3 bg-black/50 rounded-full backdrop-blur-md text-[10px] sm:text-xs md:text-base font-semibold">
            Next frame
          </div>

          <button
            onClick={nextSlide}
            disabled={isAnimating}
            className="w-9 h-9 sm:w-10 sm:h-10 md:w-14 md:h-14 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-110"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 md:w-7 md:h-7" />
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-16 sm:bottom-18 md:bottom-32 left-1/2 transform -translate-x-1/2 flex gap-1.5 sm:gap-2 md:gap-3 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              disabled={isAnimating}
              className={`h-1.5 sm:h-2 md:h-2.5 rounded-full transition-all duration-300 disabled:cursor-not-allowed ${
                currentSlide === index 
                  ? 'w-6 sm:w-8 md:w-12 bg-white' 
                  : 'w-1.5 sm:w-2 md:w-2.5 bg-white/50 hover:bg-white/70 hover:w-3 sm:hover:w-4 md:hover:w-6'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default RotateAnimation;