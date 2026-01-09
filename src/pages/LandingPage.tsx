import { Link } from 'react-router-dom';
import satoriLogo from '../assets/figma/satori-logo.png';
import backgroundImage from '../assets/figma/Background_Image.svg';
import { SliderSection } from '../components/SliderSection';
import { MomentsCollageSection } from '../components/MomentsCollageSection';
import { Section_7843_14247 } from '../components/Section_7843_14247';
import { Footer } from '../components/Footer';

export function LandingPage() {
  return (
    <>
    <div className="min-h-screen bg-[#0B0C26] flex items-center justify-center p-4">
      <div className="relative w-full max-w-[1420px] min-h-[904px] rounded-[20px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 rounded-[20px] overflow-hidden">
        <img
          src={backgroundImage}
          alt=""
          className="w-full h-full object-cover"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-10 p-5">
        <div className="w-full max-w-[1420px] mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <div
              className="text-white font-bold leading-normal whitespace-nowrap"
              style={{
                fontSize: '21px',
                fontFamily: 'var(--font-logo-family)',
                fontWeight: 'var(--font-logo-weight)',
                lineHeight: 'var(--font-logo-line-height)',
              }}
            >
              Beyond
              <br />
              Intelligence
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center">
            <nav className="hidden md:flex items-center gap-0">
              <Link
                to="/blog"
                className="px-4 py-2.5 text-white hover:opacity-80 transition-opacity"
                style={{
                  fontSize: '14px',
                  fontFamily: 'var(--font-nav-family)',
                  fontWeight: 'var(--font-nav-weight)',
                  lineHeight: 'var(--font-nav-line-height)',
                }}
              >
                Blog
              </Link>
              <Link
                to="/contact"
                className="px-4 py-2.5 text-white hover:opacity-80 transition-opacity"
                style={{
                  fontSize: '14px',
                  fontFamily: 'var(--font-nav-family)',
                  fontWeight: 'var(--font-nav-weight)',
                  lineHeight: 'var(--font-nav-line-height)',
                }}
              >
                Contact
              </Link>
              <Link
                to="/press"
                className="px-4 py-2.5 text-white hover:opacity-80 transition-opacity"
                style={{
                  fontSize: '14px',
                  fontFamily: 'var(--font-nav-family)',
                  fontWeight: 'var(--font-nav-weight)',
                  lineHeight: 'var(--font-nav-line-height)',
                }}
              >
                Press
              </Link>
              <Link
                to="/keynote"
                className="px-4 py-2.5 text-white hover:opacity-80 transition-opacity"
                style={{
                  fontSize: '14px',
                  fontFamily: 'var(--font-nav-family)',
                  fontWeight: 'var(--font-nav-weight)',
                  lineHeight: 'var(--font-nav-line-height)',
                }}
              >
                Keynote
              </Link>
              <Link
                to="/about"
                className="px-4 py-2.5 text-white hover:opacity-80 transition-opacity"
                style={{
                  fontSize: '14px',
                  fontFamily: 'var(--font-nav-family)',
                  fontWeight: 'var(--font-nav-weight)',
                  lineHeight: 'var(--font-nav-line-height)',
                }}
              >
                About Us
              </Link>
            </nav>
            <Link
              to="/signup"
              className="ml-5 px-5 py-3.5 border border-white rounded-lg text-white hover:bg-white/10 transition-colors"
              style={{
                fontSize: '16px',
                fontFamily: 'var(--font-button-family)',
                fontWeight: '500',
                lineHeight: '18px',
              }}
            >
              Speak to an Expert
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="absolute bottom-0 left-0 right-0 z-10 pb-[50px] px-[50px] pt-0">
        <div className="max-w-[1420px] mx-auto flex flex-col lg:flex-row items-start lg:items-end justify-between">
          {/* Left Content */}
          <div className="flex flex-col gap-[16px] max-w-[1056px]">
            {/* Logo + Beta Badge */}
            <div className="flex items-end gap-2">
              <img
                src={satoriLogo}
                alt="Satori"
                className="h-[31.111px] w-auto"
              />
              <div className="bg-white px-1.5 py-0.5 rounded-[56px]">
                <span className="text-[#050620] text-[11.648px] font-semibold leading-[1.2] tracking-[0.4659px] whitespace-nowrap">
                  BETA
                </span>
              </div>
            </div>

            {/* Headline */}
            <h1
              className="text-white font-bold leading-[52px] tracking-[-2px]"
              style={{
                fontSize: 'clamp(32px, 5vw, 52px)',
                fontFamily: 'var(--font-h1-family)',
                fontWeight: 'var(--font-h1-weight)',
                lineHeight: 'var(--font-h1-line-height)',
                letterSpacing: 'var(--font-h1-letter-spacing)',
              }}
            >
              <span className="block">We Protect Your Child</span>
              <span className="block">Before Asthma Can Hurt Them.</span>
            </h1>

            {/* Description */}
            <p
              className="text-white leading-[28px]"
              style={{
                fontSize: 'clamp(16px, 2vw, 18px)',
                fontFamily: 'var(--font-p-lg-family)',
                fontWeight: 'var(--font-p-lg-weight)',
                lineHeight: 'var(--font-p-lg-line-height)',
                letterSpacing: 'var(--font-p-lg-letter-spacing)',
              }}
            >
              Satori is a text-first asthma & allergy guardian —{' '}
              <span className="italic">no app</span>,{' '}
              <span className="italic">no passwords</span>,{' '}
              <span className="italic">no friction</span>.
            </p>
          </div>

          {/* Right Content - CTA */}
          <div className="flex flex-col gap-[12px] items-start lg:items-center">
            {/* Disclaimer */}
            <p
              className="text-white leading-[20px]"
              style={{
                fontSize: '12px',
                fontFamily: 'var(--font-p-xs-family)',
                fontWeight: 'var(--font-p-xs-weight)',
                lineHeight: 'var(--font-p-xs-line-height)',
                letterSpacing: 'var(--font-p-xs-letter-spacing)',
              }}
            >
              <span className="block">No credit card required.</span>
              <span className="block">Get immediate protection.</span>
            </p>

            {/* CTA Button */}
            <Link
              to="/signup/start"
              className="bg-[#6366f1] border border-[#6366f1] rounded-lg px-5 py-3.5 flex items-center justify-center gap-2 shadow-[0px_2px_6px_0px_rgba(16,24,40,0.06)] hover:bg-[#5855eb] transition-colors w-full lg:w-auto"
            >
              <span
                className="text-white text-center whitespace-nowrap"
                style={{
                  fontSize: '16px',
                  fontFamily: 'var(--font-button-family)',
                  fontWeight: 'var(--font-button-weight)',
                  lineHeight: 'var(--font-button-line-height)',
                }}
              >
                Start Free 14-Day Trial
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
    </div>
    
    {/* Slider Section */}
    <SliderSection />
    
    {/* Moments Collage Section */}
    <MomentsCollageSection />
    
    {/* Section 7843-14247 */}
    <Section_7843_14247 />
    
    {/* Footer */}
    <Footer />
    </>
  );
}
