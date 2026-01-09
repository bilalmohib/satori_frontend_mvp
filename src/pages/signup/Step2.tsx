import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SignupWizardLayout } from '../../components/signup/SignupWizardLayout';
import { useSignupWizard } from '../../state/signupWizard';

function SeeWhyThisMatters() {
  return (
    <div className="flex gap-[5px] items-center opacity-60">
      <div className="w-[11px] h-[11px] relative shrink-0">
        <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="5.5" cy="5.5" r="5.5" fill="white" />
          <path d="M5.5 3V5.5M5.5 8H5.5" stroke="#0b0c26" strokeWidth="1" strokeLinecap="round" />
        </svg>
      </div>
      <p
        className="font-semibold leading-[1.2] text-center text-white"
        style={{
          fontSize: '12px',
          fontFamily: 'var(--font-p-lg-family)',
          fontWeight: '600',
        }}
      >
        See why this matters?
      </p>
    </div>
  );
}

export function Step2() {
  const navigate = useNavigate();
  const { data, update } = useSignupWizard();
  
  const [firstName, setFirstName] = useState(data.child_first_name || '');
  const [lastName, setLastName] = useState(data.child_last_name || '');
  const [age, setAge] = useState(data.child_age || '');
  const [asthmaDescription, setAsthmaDescription] = useState(data.asthma_description || '');

  const handleContinue = () => {
    update({
      child_first_name: firstName,
      child_last_name: lastName,
      child_age: age,
      asthma_description: asthmaDescription,
    });
    navigate('/signup/3');
  };

  return (
    <SignupWizardLayout currentStep={2} stepTitle="Child Information">
      {/* First Name & Last Name */}
      <div className="flex flex-col gap-[10px] items-start w-full">
        <div className="flex gap-[16px] h-[85px] items-start w-full">
          {/* First Name */}
          <div className="flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-0">
            <label
              className="text-white"
              style={{
                fontSize: '14px',
                fontFamily: 'var(--font-p-lg-family)',
                fontWeight: 'var(--font-p-lg-weight)',
                lineHeight: '20px',
              }}
            >
              First Name*
            </label>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="bg-white border border-[#0b0c26] border-solid flex-1 gap-[12px] items-center min-h-0 px-[20px] py-[16px] rounded-[16px] w-full text-[#050620] focus:outline-none focus:ring-2 focus:ring-[#6366f1]"
              style={{
                fontSize: '16px',
                fontFamily: 'var(--font-p-lg-family)',
                fontWeight: 'var(--font-p-lg-weight)',
              }}
            />
          </div>
          {/* Last Name */}
          <div className="flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-0">
            <label
              className="text-white"
              style={{
                fontSize: '14px',
                fontFamily: 'var(--font-p-lg-family)',
                fontWeight: 'var(--font-p-lg-weight)',
                lineHeight: '20px',
              }}
            >
              Last Name*
            </label>
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="bg-white border border-[#0b0c26] border-solid flex-1 gap-[12px] items-center min-h-0 px-[20px] py-[16px] rounded-[16px] w-full text-[#050620] focus:outline-none focus:ring-2 focus:ring-[#6366f1]"
              style={{
                fontSize: '16px',
                fontFamily: 'var(--font-p-lg-family)',
                fontWeight: 'var(--font-p-lg-weight)',
              }}
            />
          </div>
        </div>
        <div className="flex items-center justify-between w-full">
          <p
            className="opacity-60 text-white"
            style={{
              fontSize: '12px',
              fontFamily: 'var(--font-p-lg-family)',
              fontWeight: 'var(--font-p-lg-weight)',
              lineHeight: '20px',
            }}
          >
            Your child is a living, breathing person — not a data point.
          </p>
          <SeeWhyThisMatters />
        </div>
      </div>

      {/* Child Age */}
      <div className="flex flex-col gap-[10px] items-start w-full">
        <div className="flex gap-[16px] h-[85px] items-start w-full">
          <div className="flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-0">
            <label
              className="text-white"
              style={{
                fontSize: '14px',
                fontFamily: 'var(--font-p-lg-family)',
                fontWeight: 'var(--font-p-lg-weight)',
                lineHeight: '20px',
              }}
            >
              Child age
            </label>
            <input
              type="text"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="bg-white border border-[#0b0c26] border-solid flex-1 gap-[12px] items-center min-h-0 px-[20px] py-[16px] rounded-[16px] w-full text-[#050620] focus:outline-none focus:ring-2 focus:ring-[#6366f1]"
              style={{
                fontSize: '16px',
                fontFamily: 'var(--font-p-lg-family)',
                fontWeight: 'var(--font-p-lg-weight)',
              }}
            />
          </div>
        </div>
        <div className="flex items-center justify-between w-full">
          <p
            className="opacity-60 text-white"
            style={{
              fontSize: '12px',
              fontFamily: 'var(--font-p-lg-family)',
              fontWeight: 'var(--font-p-lg-weight)',
              lineHeight: '20px',
            }}
          >
            Age affects how sensitive a child's breathing is to cold, heat, activity, and environmental shifts.
          </p>
          <SeeWhyThisMatters />
        </div>
      </div>

      {/* Asthma Description */}
      <div className="flex flex-col gap-[10px] items-start w-full">
        <div className="flex gap-[16px] h-[85px] items-start w-full">
          <div className="flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-0">
            <label
              className="text-white"
              style={{
                fontSize: '14px',
                fontFamily: 'var(--font-p-lg-family)',
                fontWeight: 'var(--font-p-lg-weight)',
                lineHeight: '20px',
              }}
            >
              How would you describe their asthma right now?
            </label>
            <input
              type="text"
              value={asthmaDescription}
              onChange={(e) => setAsthmaDescription(e.target.value)}
              className="bg-white border border-[#0b0c26] border-solid flex-1 gap-[12px] items-center min-h-0 px-[20px] py-[16px] rounded-[16px] w-full text-[#050620] focus:outline-none focus:ring-2 focus:ring-[#6366f1]"
              style={{
                fontSize: '16px',
                fontFamily: 'var(--font-p-lg-family)',
                fontWeight: 'var(--font-p-lg-weight)',
              }}
            />
          </div>
        </div>
        <div className="flex items-center justify-between w-full">
          <p
            className="opacity-60 text-white"
            style={{
              fontSize: '12px',
              fontFamily: 'var(--font-p-lg-family)',
              fontWeight: 'var(--font-p-lg-weight)',
              lineHeight: '20px',
            }}
          >
            This helps Satori understand how fragile or stable your child's breathing feels day to day.
          </p>
          <SeeWhyThisMatters />
        </div>
      </div>

      {/* Continue Button */}
      <div className="flex gap-[20px] items-center justify-end w-full">
        <button
          onClick={handleContinue}
          className="bg-[#6366f1] border border-[#6366f1] flex gap-[8px] items-center justify-center px-[20px] py-[14px] rounded-[8px] shadow-[0px_2px_6px_0px_rgba(16,24,40,0.06)] hover:bg-[#5855eb] transition-colors"
          style={{
            fontSize: '16px',
            fontFamily: 'var(--font-button-family)',
            fontWeight: 'var(--font-button-weight)',
            lineHeight: '18px',
          }}
        >
          <span className="text-white text-center whitespace-nowrap">Continue</span>
        </button>
      </div>
    </SignupWizardLayout>
  );
}

