import { Link, useNavigate } from 'react-router-dom';
import backgroundImage from '../assets/figma/Background_Image.svg';
import { Footer } from '../components/Footer';

export function SignupStartPage() {
  const navigate = useNavigate();

  const handleContinue = () => {
    navigate('/signup/1');
  };

  return (
    <div className="bg-[#0b0c26] min-h-screen flex flex-col items-center justify-center p-[10px]">
      <div className="flex flex-col items-center w-full max-w-[1420px]">
        {/* Hero Section with Background - Exact Figma dimensions */}
        <div className="relative w-full h-[411px] rounded-[20px] overflow-hidden">
          {/* Background Image Layer */}
          <div className="absolute inset-0 bg-[#6366f1] rounded-[20px]">
            <img
              src={backgroundImage}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>

          {/* Header */}
          <div className="absolute top-0 left-0 right-0 z-10 p-[20px] flex items-center justify-between">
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
            <div className="flex items-center gap-[20px]">
              <div className="flex items-center gap-[8px]">
                <Link
                  to="/blog"
                  className="px-[16px] py-[10px] text-white rounded-[8px] hover:opacity-80 transition-opacity"
                  style={{
                    fontSize: '14px',
                    fontFamily: 'var(--font-nav-family)',
                    fontWeight: 'var(--font-nav-weight)',
                    lineHeight: '16px',
                  }}
                >
                  Blog
                </Link>
                <Link
                  to="/contact"
                  className="px-[16px] py-[10px] text-white rounded-[8px] hover:opacity-80 transition-opacity"
                  style={{
                    fontSize: '14px',
                    fontFamily: 'var(--font-nav-family)',
                    fontWeight: 'var(--font-nav-weight)',
                    lineHeight: '16px',
                  }}
                >
                  Contact
                </Link>
                <Link
                  to="/press"
                  className="px-[16px] py-[10px] text-white rounded-[8px] hover:opacity-80 transition-opacity"
                  style={{
                    fontSize: '14px',
                    fontFamily: 'var(--font-nav-family)',
                    fontWeight: 'var(--font-nav-weight)',
                    lineHeight: '16px',
                  }}
                >
                  Press
                </Link>
                <Link
                  to="/keynote"
                  className="px-[16px] py-[10px] text-white rounded-[8px] hover:opacity-80 transition-opacity"
                  style={{
                    fontSize: '14px',
                    fontFamily: 'var(--font-nav-family)',
                    fontWeight: 'var(--font-nav-weight)',
                    lineHeight: '16px',
                  }}
                >
                  Keynote
                </Link>
                <Link
                  to="/about"
                  className="px-[16px] py-[10px] text-white rounded-[8px] hover:opacity-80 transition-opacity"
                  style={{
                    fontSize: '14px',
                    fontFamily: 'var(--font-nav-family)',
                    fontWeight: 'var(--font-nav-weight)',
                    lineHeight: '16px',
                  }}
                >
                  About Us
                </Link>
              </div>
              <Link
                to="/contact"
                className="border border-white px-[20px] py-[14px] rounded-[8px] text-white hover:bg-white/10 transition-colors"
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

          {/* Main Content Overlay - Exact Figma positioning */}
          <div className="absolute bottom-0 left-0 right-0 z-10 flex gap-[40px] items-end px-[50px] pb-[92px] pt-[92px]">
            <div className="flex flex-col gap-[16px] items-start text-white max-w-[1056px]">
              <h1
                className="font-bold leading-[normal] tracking-[-1.04px]"
                style={{
                  fontSize: '52px',
                  fontFamily: 'var(--font-h1-family)',
                  fontWeight: 'var(--font-h1-weight)',
                  lineHeight: 'normal',
                  letterSpacing: '-1.04px',
                }}
              >
                Create your child's Satori account
              </h1>
              <div
                className="leading-[28px]"
                style={{
                  fontSize: '18px',
                  fontFamily: 'var(--font-p-lg-family)',
                  fontWeight: 'var(--font-p-lg-weight)',
                  lineHeight: '28px',
                }}
              >
                <p className="mb-0">Your phone becomes your security key. No app. No login.</p>
                <p>Enjoy a complimentary 14-day trial no credit card required to begin.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Content Section */}
        <div className="flex flex-col items-center px-[50px] py-[96px] w-full">
          <div className="bg-[#151641] flex flex-col gap-[32px] items-end p-[32px] rounded-[20px] w-full max-w-[900px]">
            <div
              className="flex flex-col gap-[20px] items-start leading-[28px] text-white w-full whitespace-pre-wrap"
              style={{
                fontSize: '18px',
                fontFamily: 'var(--font-p-lg-family)',
                fontWeight: 'var(--font-p-lg-weight)',
                lineHeight: '28px',
              }}
            >
              <p className="w-full">
                The questions below are designed with great intention so Satori can learn your child's unique breathing patterns and daily environment. The more precisely we understand your home, school, and routines, the more Satori can transform complex environmental signals into hyperlocal, deeply personalized guidance tuned to your child's neighborhood and lifestyle.
              </p>
              <p className="w-full">
                Please take your time — every detail you share helps Satori protect your child more intelligently. Most parents complete this in under 5 minutes.
              </p>
            </div>
            <button
              onClick={handleContinue}
              className="bg-[#6366f1] border border-[#6366f1] flex gap-[8px] items-center justify-center px-[20px] py-[14px] rounded-[8px] shadow-[0px_2px_6px_0px_rgba(16,24,40,0.06)] hover:bg-[#5855eb] transition-colors"
              style={{
                fontSize: '16px',
                fontFamily: 'var(--font-button-family)',
                fontWeight: '600',
                lineHeight: '18px',
              }}
            >
              <span className="text-white text-center whitespace-nowrap">Continue</span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

