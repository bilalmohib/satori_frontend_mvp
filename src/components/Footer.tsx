import { Link } from 'react-router-dom';
import { useTheme } from '../state/theme';

export function Footer() {
  const { theme, toggleTheme } = useTheme();
  const darkMode = theme === 'dark';

  return (
    <footer className="bg-[#0b0c26] w-full">
      <div className="max-w-[1440px] mx-auto px-[64px] pt-[100px] pb-[30px]">
        {/* Main Footer Content */}
        <div className="flex flex-col gap-[60px]">
          {/* Top Section: Logo, Links, Contact, Newsletter */}
          <div className="flex flex-col lg:flex-row gap-[72px] items-start">
            {/* Left Section: Logo + Quick Links + Contact + Information */}
            <div className="flex flex-col lg:flex-row gap-[47px] items-start flex-1">
              {/* Quick Links Column */}
              <div className="flex flex-col gap-[16px] items-start min-w-[141px]">
                {/* Logo */}
                <div className="h-[54px] flex items-center mb-0">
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
                {/* Quick Links Heading */}
                <div className="flex flex-col justify-center">
                  <p
                    className="text-white font-bold leading-[28px]"
                    style={{
                      fontSize: '18px',
                      fontFamily: 'var(--font-h4-family)',
                      fontWeight: 'var(--font-h4-weight)',
                    }}
                  >
                    Quick Links
                  </p>
                </div>
                {/* Quick Links List */}
                <div className="flex flex-col gap-[12px] items-start">
                  <Link
                    to="/"
                    className="text-white hover:opacity-80 transition-opacity"
                    style={{
                      fontSize: '16px',
                      fontFamily: 'var(--font-p-lg-family)',
                      fontWeight: 'var(--font-p-lg-weight)',
                      lineHeight: '24px',
                    }}
                  >
                    Home
                  </Link>
                  <Link
                    to="/about"
                    className="text-white hover:opacity-80 transition-opacity"
                    style={{
                      fontSize: '16px',
                      fontFamily: 'var(--font-p-lg-family)',
                      fontWeight: 'var(--font-p-lg-weight)',
                      lineHeight: '24px',
                    }}
                  >
                    About Us
                  </Link>
                  <Link
                    to="/blog"
                    className="text-white hover:opacity-80 transition-opacity"
                    style={{
                      fontSize: '16px',
                      fontFamily: 'var(--font-p-lg-family)',
                      fontWeight: 'var(--font-p-lg-weight)',
                      lineHeight: '24px',
                    }}
                  >
                    Blog
                  </Link>
                  <Link
                    to="/contact"
                    className="text-white hover:opacity-80 transition-opacity"
                    style={{
                      fontSize: '16px',
                      fontFamily: 'var(--font-p-lg-family)',
                      fontWeight: 'var(--font-p-lg-weight)',
                      lineHeight: '24px',
                    }}
                  >
                    Contact
                  </Link>
                  <Link
                    to="/press"
                    className="text-white hover:opacity-80 transition-opacity"
                    style={{
                      fontSize: '16px',
                      fontFamily: 'var(--font-p-lg-family)',
                      fontWeight: 'var(--font-p-lg-weight)',
                      lineHeight: '24px',
                    }}
                  >
                    Press
                  </Link>
                  <Link
                    to="/keynote"
                    className="text-white hover:opacity-80 transition-opacity"
                    style={{
                      fontSize: '16px',
                      fontFamily: 'var(--font-p-lg-family)',
                      fontWeight: 'var(--font-p-lg-weight)',
                      lineHeight: '24px',
                    }}
                  >
                    Keynote
                  </Link>
                  <Link
                    to="/faqs"
                    className="text-white hover:opacity-80 transition-opacity"
                    style={{
                      fontSize: '16px',
                      fontFamily: 'var(--font-p-lg-family)',
                      fontWeight: 'var(--font-p-lg-weight)',
                      lineHeight: '24px',
                    }}
                  >
                    FAQs
                  </Link>
                </div>
              </div>

              {/* Contact Us Column */}
              <div className="flex flex-col gap-[16px] items-start min-w-[220px]">
                <div className="flex flex-col justify-center">
                  <p
                    className="text-white font-bold leading-[28px]"
                    style={{
                      fontSize: '18px',
                      fontFamily: 'var(--font-h4-family)',
                      fontWeight: 'var(--font-h4-weight)',
                    }}
                  >
                    Contact Us
                  </p>
                </div>
                {/* Phone */}
                <div className="flex flex-col gap-[4px] items-start leading-[28px]">
                  <p
                    className="text-white font-bold"
                    style={{
                      fontSize: '18px',
                      fontFamily: 'var(--font-p-lg-family)',
                      fontWeight: '700',
                      lineHeight: '28px',
                    }}
                  >
                    Phone
                  </p>
                  <p
                    className="text-white"
                    style={{
                      fontSize: '18px',
                      fontFamily: 'var(--font-p-lg-family)',
                      fontWeight: 'var(--font-p-lg-weight)',
                      lineHeight: '28px',
                    }}
                  >
                    +1 (234) 567-890
                  </p>
                </div>
                {/* Email */}
                <div className="flex flex-col gap-[4px] items-start leading-[28px]">
                  <p
                    className="text-white font-bold"
                    style={{
                      fontSize: '18px',
                      fontFamily: 'var(--font-p-lg-family)',
                      fontWeight: '700',
                      lineHeight: '28px',
                    }}
                  >
                    Email
                  </p>
                  <p
                    className="text-white"
                    style={{
                      fontSize: '18px',
                      fontFamily: 'var(--font-p-lg-family)',
                      fontWeight: 'var(--font-p-lg-weight)',
                      lineHeight: '28px',
                    }}
                  >
                    support@beyondhealth.ai
                  </p>
                </div>
                {/* Social */}
                <div className="flex flex-col gap-[12px] items-start">
                  <p
                    className="text-white font-bold leading-[28px]"
                    style={{
                      fontSize: '18px',
                      fontFamily: 'var(--font-h4-family)',
                      fontWeight: 'var(--font-h4-weight)',
                    }}
                  >
                    Social
                  </p>
                  <div className="flex gap-[22px] items-center justify-center">
                    <a
                      href="https://www.linkedin.com/company/beyond-intelligence"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-[20px] h-[20px] hover:opacity-80 transition-opacity"
                      aria-label="LinkedIn"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M18.3333 0H1.66667C0.75 0 0 0.75 0 1.66667V18.3333C0 19.25 0.75 20 1.66667 20H18.3333C19.25 20 20 19.25 20 18.3333V1.66667C20 0.75 19.25 0 18.3333 0ZM6.25 16.6667H3.33333V7.5H6.25V16.6667ZM4.79167 6.04167C3.83333 6.04167 3.125 5.33333 3.125 4.375C3.125 3.41667 3.83333 2.70833 4.79167 2.70833C5.75 2.70833 6.45833 3.41667 6.45833 4.375C6.45833 5.33333 5.75 6.04167 4.79167 6.04167ZM16.6667 16.6667H13.75V12.0833C13.75 11.0417 13.75 9.79167 12.4167 9.79167C11.0417 9.79167 10.8333 10.875 10.8333 12.0417V16.6667H7.91667V7.5H10.7083V8.75C11.0833 8.08333 11.9167 7.29167 13.3333 7.29167C16.25 7.29167 16.6667 9.375 16.6667 12.5V16.6667Z"
                          fill="white"
                        />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              {/* Information Column */}
              <div className="flex flex-col gap-[16px] items-start">
                <div className="flex flex-col justify-center">
                  <p
                    className="text-white font-bold leading-[28px]"
                    style={{
                      fontSize: '18px',
                      fontFamily: 'var(--font-h4-family)',
                      fontWeight: 'var(--font-h4-weight)',
                    }}
                  >
                    Information
                  </p>
                </div>
                <div className="flex flex-col gap-[12px] items-start">
                  <Link
                    to="/privacy"
                    className="text-white hover:opacity-80 transition-opacity"
                    style={{
                      fontSize: '16px',
                      fontFamily: 'var(--font-p-lg-family)',
                      fontWeight: 'var(--font-p-lg-weight)',
                      lineHeight: '24px',
                    }}
                  >
                    Privacy Statement
                  </Link>
                  <Link
                    to="/policy"
                    className="text-white hover:opacity-80 transition-opacity"
                    style={{
                      fontSize: '16px',
                      fontFamily: 'var(--font-p-lg-family)',
                      fontWeight: 'var(--font-p-lg-weight)',
                      lineHeight: '24px',
                    }}
                  >
                    Policy
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Section: Newsletter Signup */}
            <div className="border border-[#585a7d] border-solid flex flex-col items-start p-[32px] rounded-[20px] flex-1 min-w-0">
              <div className="flex flex-col gap-[32px] items-start w-full">
                {/* Heading */}
                <div className="flex flex-col gap-[16px] items-start text-white w-full">
                  <h3
                    className="font-bold leading-[1.3] tracking-[-0.56px] w-full"
                    style={{
                      fontSize: '28px',
                      fontFamily: 'var(--font-h4-family)',
                      fontWeight: 'var(--font-h4-weight)',
                      lineHeight: '1.3',
                      letterSpacing: '-0.56px',
                    }}
                  >
                    Stay Ahead of the Intelligence Curve
                  </h3>
                  <p
                    className="leading-[28px] w-full"
                    style={{
                      fontSize: '18px',
                      fontFamily: 'var(--font-p-lg-family)',
                      fontWeight: 'var(--font-p-lg-weight)',
                      lineHeight: '28px',
                    }}
                  >
                    Receive insights from the frontier of planetary intelligence, causality-first AI, and the architecture of consciousness.
                  </p>
                </div>

                {/* Form */}
                <form
                  className="flex flex-col gap-[18px] items-start w-full"
                  onSubmit={(e) => {
                    e.preventDefault();
                    // TODO: Implement newsletter signup
                  }}
                >
                  {/* Input Row */}
                  <div className="flex flex-col sm:flex-row gap-[18px] items-start w-full">
                    {/* First Name */}
                    <div className="flex flex-col gap-[8px] items-start flex-1 min-w-0">
                      <label
                        className="text-white"
                        style={{
                          fontSize: '16px',
                          fontFamily: 'var(--font-p-lg-family)',
                          fontWeight: 'var(--font-p-lg-weight)',
                          lineHeight: '24px',
                        }}
                      >
                        First Name
                      </label>
                      <input
                        type="text"
                        placeholder="John"
                        className="w-full h-[40px] px-[8px] bg-transparent border-b border-[#e5e7eb] border-t-0 border-l-0 border-r-0 text-white placeholder:text-[#9ca3af] focus:outline-none focus:border-[#6366f1] transition-colors"
                        style={{
                          fontSize: '14px',
                          fontFamily: 'var(--font-p-lg-family)',
                          fontWeight: 'var(--font-p-lg-weight)',
                          lineHeight: '20px',
                        }}
                      />
                    </div>
                    {/* Last Name */}
                    <div className="flex flex-col gap-[8px] items-start flex-1 min-w-0">
                      <label
                        className="text-white"
                        style={{
                          fontSize: '16px',
                          fontFamily: 'var(--font-p-lg-family)',
                          fontWeight: 'var(--font-p-lg-weight)',
                          lineHeight: '24px',
                        }}
                      >
                        Last Name
                      </label>
                      <input
                        type="text"
                        placeholder="Doe"
                        className="w-full h-[40px] px-[8px] bg-transparent border-b border-[#e5e7eb] border-t-0 border-l-0 border-r-0 text-white placeholder:text-[#9ca3af] focus:outline-none focus:border-[#6366f1] transition-colors"
                        style={{
                          fontSize: '14px',
                          fontFamily: 'var(--font-p-lg-family)',
                          fontWeight: 'var(--font-p-lg-weight)',
                          lineHeight: '20px',
                        }}
                      />
                    </div>
                    {/* Email */}
                    <div className="flex flex-col gap-[8px] items-start flex-1 min-w-0">
                      <label
                        className="text-white"
                        style={{
                          fontSize: '16px',
                          fontFamily: 'var(--font-p-lg-family)',
                          fontWeight: 'var(--font-p-lg-weight)',
                          lineHeight: '24px',
                        }}
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        placeholder="johndoe@gmail.com"
                        className="w-full h-[40px] px-[8px] bg-transparent border-b border-[#e5e7eb] border-t-0 border-l-0 border-r-0 text-white placeholder:text-[#9ca3af] focus:outline-none focus:border-[#6366f1] transition-colors"
                        style={{
                          fontSize: '14px',
                          fontFamily: 'var(--font-p-lg-family)',
                          fontWeight: 'var(--font-p-lg-weight)',
                          lineHeight: '20px',
                        }}
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="bg-[#6366f1] border border-[#6366f1] flex gap-[8px] items-center justify-center px-[20px] py-[14px] rounded-[8px] shadow-[0px_2px_6px_0px_rgba(16,24,40,0.06)] hover:bg-[#5855eb] transition-colors w-full"
                    style={{
                      fontSize: '16px',
                      fontFamily: 'var(--font-button-family)',
                      fontWeight: 'var(--font-button-weight)',
                      lineHeight: '18px',
                    }}
                  >
                    <span className="text-white text-center whitespace-nowrap">Sign Me Up</span>
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Bottom Bar: Copyright + Dark Mode Toggle */}
          <div className="flex items-center justify-between w-full">
            {/* Copyright */}
            <div className="flex flex-col gap-[12px] items-start justify-center">
              <p
                className="text-white text-justify whitespace-nowrap"
                style={{
                  fontSize: '16px',
                  fontFamily: 'var(--font-p-lg-family)',
                  fontWeight: 'var(--font-p-lg-weight)',
                  lineHeight: '24px',
                }}
              >
                Beyond Intelligence © 2025
              </p>
            </div>

            {/* Dark Mode Toggle */}
            <div className="flex gap-[10px] items-center">
              <p
                className="text-white whitespace-nowrap"
                style={{
                  fontSize: '16px',
                  fontFamily: 'var(--font-p-lg-family)',
                  fontWeight: 'var(--font-p-lg-weight)',
                  lineHeight: '24px',
                }}
              >
                Dark Mode
              </p>
              <button
                onClick={toggleTheme}
                className="h-[24px] w-[39px] relative rounded-[27.375px] bg-[#6366f1] focus:outline-none transition-colors"
                aria-label="Toggle dark mode"
              >
                <div
                  className={`absolute top-[6.25%] bottom-[6.25%] rounded-[75px] bg-white transition-all duration-200 ${
                    darkMode ? 'right-[3.85%] left-[42.31%]' : 'right-[42.31%] left-[3.85%]'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

