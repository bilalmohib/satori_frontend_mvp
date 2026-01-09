import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { SignupProgress } from './SignupProgress';
import { Footer } from '../Footer';

interface SignupWizardLayoutProps {
  currentStep: number;
  stepTitle: string;
  children: ReactNode;
}

export function SignupWizardLayout({
  currentStep,
  stepTitle,
  children,
}: SignupWizardLayoutProps) {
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
        <div className="bg-[#151641] flex flex-col gap-[96px] items-center px-0 py-[96px] relative rounded-[20px] shrink-0 w-[1321px]">
          {/* Progress Bar */}
          <SignupProgress currentStep={currentStep} />

          {/* Form Content */}
          <div className="flex flex-col gap-[40px] items-start w-[900px]">
            {/* Step Title */}
            <div className="flex flex-col gap-[12px] items-start w-full">
              <p
                className="font-bold leading-[1.2] text-white tracking-[-0.92px] w-full whitespace-pre-wrap"
                style={{
                  fontSize: '46px',
                  fontFamily: 'var(--font-h2-family)',
                  fontWeight: 'var(--font-h2-weight)',
                  lineHeight: '1.2',
                  letterSpacing: '-0.92px',
                }}
              >
                {stepTitle}
              </p>
            </div>

            {/* Step Content */}
            {children}
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

