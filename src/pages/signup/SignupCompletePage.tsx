import { Link } from 'react-router-dom';
import { Footer } from '../../components/Footer';

export function SignupCompletePage() {
  return (
    <div className="bg-[#0b0c26] min-h-screen flex flex-col items-center justify-center p-[10px]">
      <div className="flex flex-col items-center w-full max-w-[1420px]">
        {/* Header */}
        <div className="flex items-center justify-between p-[20px] relative rounded-[20px] shrink-0 w-full">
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

        {/* Page Title */}
        <div className="flex items-center px-[50px] py-[32px] relative shrink-0 w-full">
          <p
            className="font-bold leading-[1.3] text-white tracking-[-0.56px]"
            style={{
              fontSize: '28px',
              fontFamily: 'var(--font-h4-family)',
              fontWeight: 'var(--font-h4-weight)',
              lineHeight: '1.3',
              letterSpacing: '-0.56px',
            }}
          >
            Create your child's Satori account
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-[#151641] content-stretch flex flex-col gap-[32px] items-center p-[32px] relative rounded-[20px] shrink-0 w-full max-w-[1321px]">
          {/* Content */}
          <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[20px] items-start leading-[28px] not-italic relative shrink-0 text-[18px] text-white w-full whitespace-pre-wrap">
            <p className="relative shrink-0 w-full">
              Please check your SMS for a special link — your child's Environmental Safety Map — a powerful visualization of the neighborhood-level patterns Satori will monitor 24/7 to keep your child safer.
            </p>
            <p className="relative shrink-0 w-full">
              You can talk to Satori anytime. Your SMS thread is now your simple control center — where you can update your child's settings, change notification preferences, and manage daily forecasts just by using natural language.
            </p>
          </div>

          {/* Buttons */}
          <div className="content-stretch flex gap-[12px] items-start relative shrink-0">
            <Link
              to="/"
              className="bg-[#6366f1] border border-[#6366f1] border-solid content-stretch flex gap-[8px] items-center justify-center px-[20px] py-[14px] relative rounded-[8px] shadow-[0px_2px_6px_0px_rgba(16,24,40,0.06)] shrink-0 hover:opacity-90 transition-opacity"
            >
              <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
                <p className="leading-[18px]">Return to Home Page</p>
              </div>
            </Link>
            <Link
              to="/help"
              className="bg-[#6366f1] border border-[#6366f1] border-solid content-stretch flex gap-[8px] items-center justify-center px-[20px] py-[14px] relative rounded-[8px] shadow-[0px_2px_6px_0px_rgba(16,24,40,0.06)] shrink-0 hover:opacity-90 transition-opacity"
            >
              <div className="overflow-clip relative shrink-0 size-[20px]">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M12.5 5L7.5 10L12.5 15"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
                <p className="leading-[18px]">Visit Our Help Center</p>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

