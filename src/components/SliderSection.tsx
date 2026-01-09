import { useState, useRef, useEffect } from 'react';
import slide1Image from '../assets/figma/first_frame_slide_1.svg';
import slide2Image from '../assets/figma/first_frame_slide_2.svg';
import leftArrow from '../assets/figma/left_arrow.svg';
import rightArrow from '../assets/figma/right_arrow.svg';

const slides = [
  {
    id: 1,
    image: slide1Image,
    text: 'Her breathing changed so suddenly.',
  },
  {
    id: 2,
    image: slide2Image,
    text: 'He was fine this morning.',
  },
];

export function SliderSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  const slideWidth = 900;
  const slideGap = 40;
  const totalWidth = slideWidth + slideGap;

  const goToSlide = (index: number) => {
    if (index < 0 || index >= slides.length) return;
    setCurrentIndex(index);
  };

  const handlePrev = () => {
    goToSlide(currentIndex - 1);
  };

  const handleNext = () => {
    goToSlide(currentIndex + 1);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.clientX - translateX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const x = e.clientX - startX;
    setTranslateX(x);
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);

    const moved = -translateX / totalWidth;
    const index = Math.round(moved);
    goToSlide(Math.max(0, Math.min(index, slides.length - 1)));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX - translateX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const x = e.touches[0].clientX - startX;
    setTranslateX(x);
  };

  const handleTouchEnd = () => {
    handleMouseUp();
  };

  useEffect(() => {
    if (!isDragging) {
      setTranslateX(-currentIndex * totalWidth);
    }
  }, [currentIndex, totalWidth, isDragging]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' && currentIndex > 0) {
        setCurrentIndex((prev) => prev - 1);
      } else if (e.key === 'ArrowRight' && currentIndex < slides.length - 1) {
        setCurrentIndex((prev) => prev + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  return (
    <section className="w-full px-[60px] py-[120px] bg-[#0B0C26]">
      <div className="max-w-[1320px] mx-auto flex flex-col gap-[54px] items-start">
        {/* Heading */}
        <h2
          className="text-white font-bold leading-[1.2] tracking-[-0.92px]"
          style={{
            fontSize: '46px',
            fontFamily: 'var(--font-h2-family)',
            fontWeight: 'var(--font-h2-weight)',
            lineHeight: 'var(--font-h2-line-height)',
            letterSpacing: 'var(--font-h2-letter-spacing)',
          }}
        >
          <span className="block">Asthma feels unpredictable</span>
          <span className="block">even when you do everything right.</span>
        </h2>

        {/* Slider Container */}
        <div className="w-full flex flex-col gap-[32px] items-start">
          {/* Slider */}
          <div
            ref={sliderRef}
            className="relative w-full h-[559px] overflow-hidden"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
          >
            <div
              className="flex h-full"
              style={{
                transform: `translateX(${translateX}px)`,
                gap: '40px',
                transition: isDragging ? 'none' : 'transform 0.3s ease-out',
              }}
            >
              {slides.map((slide) => (
                <div
                  key={slide.id}
                  className="flex-shrink-0 w-[900px] h-[559px] relative rounded-[20px] overflow-hidden"
                >
                  <div className="absolute inset-0 flex flex-col items-end gap-[10px] p-[50px]">
                    {/* Background Image */}
                    <div className="absolute inset-0 pointer-events-none">
                      <img
                        src={slide.image}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover object-center rounded-[20px]"
                      />
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[rgba(0,0,0,0.6)] rounded-[20px]" />
                    </div>

                    {/* Text */}
                    <p
                      className="relative z-10 text-white text-center font-bold leading-[1.3] tracking-[-0.56px]"
                      style={{
                        fontSize: '28px',
                        fontFamily: 'var(--font-h4-family)',
                        fontWeight: 'var(--font-h4-weight)',
                        lineHeight: 'var(--font-h4-line-height)',
                        letterSpacing: 'var(--font-h4-letter-spacing)',
                      }}
                    >
                      {slide.text}
                    </p>

                    {/* Spacer for alignment */}
                    <div className="w-[100px] h-[100px] flex-shrink-0" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="w-full flex gap-[20px] items-center justify-end">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="border border-white rounded-[68px] p-[14px] flex items-center justify-center w-12 h-12 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/10 transition-colors"
              aria-label="Previous slide"
            >
              <img src={leftArrow} alt="" className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex === slides.length - 1}
              className="border border-white rounded-[68px] p-[14px] flex items-center justify-center w-12 h-12 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/10 transition-colors"
              aria-label="Next slide"
            >
              <img src={rightArrow} alt="" className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

