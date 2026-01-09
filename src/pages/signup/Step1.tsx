import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SignupWizardLayout } from '../../components/signup/SignupWizardLayout';
import { useSignupWizard } from '../../state/signupWizard';

function SeeWhyThisMatters({ className }: { className?: string }) {
  return (
    <div className={`${className} content-stretch flex gap-[5px] items-center opacity-60 relative shrink-0`}>
      <div className="overflow-clip relative shrink-0 size-[11px]">
        <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="5.5" cy="5.5" r="5" stroke="currentColor" strokeWidth="1" fill="none" />
          <path d="M5.5 3V5.5M5.5 8H5.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
        </svg>
      </div>
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[12px] text-center text-white">
        See why this matters?
      </p>
    </div>
  );
}

export function Step1() {
  const navigate = useNavigate();
  const { data, update } = useSignupWizard();
  
  const [firstName, setFirstName] = useState(data.parent_first_name || '');
  const [lastName, setLastName] = useState(data.parent_last_name || '');
  const [email, setEmail] = useState(data.parent_email || '');
  const [phone, setPhone] = useState(data.parent_phone || '');
  const [smsConsent, setSmsConsent] = useState<'allow' | 'no_for_now' | undefined>(
    data.sms_consent || undefined
  );

  const handleContinue = () => {
    update({
      parent_first_name: firstName,
      parent_last_name: lastName,
      parent_email: email,
      parent_phone: phone,
      sms_consent: smsConsent,
    });
    navigate('/signup/2');
  };

  return (
    <SignupWizardLayout currentStep={1} stepTitle="Parent Information">
      {/* First Name & Last Name */}
      <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
        <div className="content-stretch flex gap-[16px] h-[85px] items-start relative shrink-0 w-full">
          {/* First Name */}
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-h-px min-w-px relative shrink-0">
            <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-full">
              <p className="leading-[20px] whitespace-pre-wrap">First Name*</p>
            </div>
            <div className="bg-white border border-[#0b0c26] border-solid content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px px-[20px] py-[16px] relative rounded-[16px] shrink-0 w-full">
              <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative shrink-0">
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none text-[#050620] placeholder:text-[#050620]/60"
                  style={{
                    fontSize: '16px',
                    fontFamily: 'var(--font-p-lg-family)',
                    fontWeight: 'var(--font-p-lg-weight)',
                    lineHeight: '20px',
                  }}
                />
              </div>
            </div>
          </div>
          {/* Last Name */}
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-h-px min-w-px relative shrink-0">
            <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-full">
              <p className="leading-[20px] whitespace-pre-wrap">Last Name*</p>
            </div>
            <div className="bg-white border border-[#0b0c26] border-solid content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px px-[20px] py-[16px] relative rounded-[16px] shrink-0 w-full">
              <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative shrink-0">
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none text-[#050620] placeholder:text-[#050620]/60"
                  style={{
                    fontSize: '16px',
                    fontFamily: 'var(--font-p-lg-family)',
                    fontWeight: 'var(--font-p-lg-weight)',
                    lineHeight: '20px',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic opacity-60 relative shrink-0 text-[12px] text-white whitespace-nowrap">
            <p className="leading-[20px]">We'll use your name to speak with care, clarity, and respect — always as your child's partner in protection.</p>
          </div>
          <SeeWhyThisMatters />
        </div>
      </div>

      {/* Email Address */}
      <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
        <div className="content-stretch flex gap-[16px] h-[85px] items-start relative shrink-0 w-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-h-px min-w-px relative shrink-0">
            <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-full">
              <p className="leading-[20px] whitespace-pre-wrap">Email Address*</p>
            </div>
            <div className="bg-white border border-[#0b0c26] border-solid content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px px-[20px] py-[16px] relative rounded-[16px] shrink-0 w-full">
              <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative shrink-0">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none text-[#050620] placeholder:text-[#050620]/60"
                  style={{
                    fontSize: '16px',
                    fontFamily: 'var(--font-p-lg-family)',
                    fontWeight: 'var(--font-p-lg-weight)',
                    lineHeight: '20px',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic opacity-60 relative shrink-0 text-[12px] text-white whitespace-nowrap">
            <p className="leading-[20px]">Email lets Satori send longer-form insights that don't fit into SMS — like seasonal guides and important updates.</p>
          </div>
          <SeeWhyThisMatters />
        </div>
      </div>

      {/* Parent Phone */}
      <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
        <div className="content-stretch flex gap-[16px] h-[85px] items-start relative shrink-0 w-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-h-px min-w-px relative shrink-0">
            <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-full">
              <p className="leading-[20px] whitespace-pre-wrap">Parent Phone*</p>
            </div>
            <div className="bg-white border border-[#0b0c26] border-solid content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px px-[20px] py-[16px] relative rounded-[16px] shrink-0 w-full">
              <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative shrink-0">
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none text-[#050620] placeholder:text-[#050620]/60"
                  style={{
                    fontSize: '16px',
                    fontFamily: 'var(--font-p-lg-family)',
                    fontWeight: 'var(--font-p-lg-weight)',
                    lineHeight: '20px',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic opacity-60 relative shrink-0 text-[12px] text-white whitespace-nowrap">
            <p className="leading-[20px]">Your phone is your secure login and the channel Satori uses to protect your child in real time.</p>
          </div>
          <SeeWhyThisMatters />
        </div>
      </div>

      {/* SMS Consent */}
      <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-white w-full whitespace-pre-wrap">
          Consent to Receive SMS Alerts
        </p>
        <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
          <div className="content-stretch flex gap-[16px] items-start relative shrink-0">
            {/* Allow Button */}
            <button
              type="button"
              onClick={() => setSmsConsent('allow')}
              className={`bg-[var(--white,white)] border-solid content-stretch flex gap-[8px] items-center overflow-clip px-[20px] py-[20px] relative rounded-[16px] shrink-0 w-[171.2px] transition-colors ${
                smsConsent === 'allow'
                  ? 'border-[#6366f1] border-[3px]'
                  : 'border border-[#0b0c26]'
              }`}
            >
              <div className="relative shrink-0 size-[18px]">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="9" cy="9" r="8.5" fill="white" stroke={smsConsent === 'allow' ? '#232323' : '#232323'} />
                  {smsConsent === 'allow' && <circle cx="9" cy="9" r="4.5" fill="#232323" />}
                </svg>
              </div>
              <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-[color:var(--black,#232323)] text-center whitespace-nowrap">
                <p className="leading-[28px]">Allow</p>
              </div>
            </button>
            {/* No for now Button */}
            <button
              type="button"
              onClick={() => setSmsConsent('no_for_now')}
              className={`bg-[var(--white,white)] border-solid content-stretch flex gap-[8px] items-center overflow-clip px-[20px] py-[20px] relative rounded-[16px] shrink-0 w-[171.2px] transition-colors ${
                smsConsent === 'no_for_now'
                  ? 'border-[#6366f1] border-[3px]'
                  : 'border border-[#0b0c26]'
              }`}
            >
              <div className="relative shrink-0 size-[18px]">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="9" cy="9" r="8.5" fill="white" stroke="#232323" />
                  {smsConsent === 'no_for_now' && <circle cx="9" cy="9" r="4.5" fill="#232323" />}
                </svg>
              </div>
              <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-[color:var(--black,#232323)] text-center whitespace-nowrap">
                <p className="leading-[28px]">No for now</p>
              </div>
            </button>
          </div>
          <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
            <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic opacity-60 relative shrink-0 text-[12px] text-white whitespace-nowrap">
              <p className="leading-[20px]">Satori sends life-simplifying guidance when environmental or meteorological conditions may affect your child's breathing.</p>
            </div>
            <SeeWhyThisMatters />
          </div>
        </div>
      </div>

      {/* Continue Button */}
      <div className="content-stretch flex gap-[20px] items-center justify-end relative shrink-0 w-full">
        <button
          onClick={handleContinue}
          className="bg-[#6366f1] border border-[#6366f1] border-solid content-stretch flex gap-[8px] items-center justify-center px-[20px] py-[14px] relative rounded-[8px] shadow-[0px_2px_6px_0px_rgba(16,24,40,0.06)] shrink-0 hover:opacity-90 transition-opacity"
        >
          <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
            <p className="leading-[18px]">Continue</p>
          </div>
        </button>
      </div>
    </SignupWizardLayout>
  );
}
