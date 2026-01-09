import React from 'react';

interface Step {
  number: string;
  label: string;
  labelLine2?: string;
}

interface SignupProgressProps {
  currentStep: number;
}

const steps: Step[] = [
  { number: '01', label: 'Parent', labelLine2: 'Information' },
  { number: '02', label: 'Child', labelLine2: 'Information' },
  { number: '03', label: 'How their breathing behaves' },
  { number: '04', label: 'Home & school environment' },
  { number: '05', label: 'Allergies &', labelLine2: 'sensitivities' },
  { number: '06', label: 'Indoor Air' },
  { number: '07', label: 'Illness & recovery tendencies' },
  { number: '08', label: 'Your experience', labelLine2: 'as a parent' },
];

export const SignupProgress: React.FC<SignupProgressProps> = ({ currentStep }) => {
  return (
    <div className="content-stretch flex flex-col gap-[28px] items-center relative shrink-0">
      <div className="content-stretch flex items-start relative shrink-0">
        {steps.map((step, index) => {
          const stepNum = index + 1;
          const isActive = stepNum === currentStep;
          
          return (
            <React.Fragment key={stepNum}>
              <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0">
                <div className="content-stretch flex items-center relative shrink-0">
                  <div
                    className={`content-stretch flex items-center justify-center p-[30px] relative rounded-[80px] shrink-0 size-[70px] ${
                      isActive ? 'bg-[#6366f1]' : 'bg-white'
                    }`}
                  >
                    <div
                      className={`flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-center tracking-[-0.4px] whitespace-nowrap ${
                        isActive ? 'text-white' : 'text-[#050620]'
                      }`}
                    >
                      <p className="leading-[28px]">{step.number}</p>
                    </div>
                  </div>
                </div>
                <div className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[13px] text-center text-white w-[126px] whitespace-pre-wrap">
                  {step.labelLine2 ? (
                    <>
                      <p className="mb-0">{step.label}</p>
                      <p>{step.labelLine2}</p>
                    </>
                  ) : (
                    <p>{step.label}</p>
                  )}
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className="h-[70px] relative shrink-0 w-[23px]">
                  <div className="absolute inset-[0_-4.35%]">
                    <svg width="23" height="70" viewBox="0 0 23 70" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M11.5 0V70"
                        stroke="white"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                      />
                    </svg>
                  </div>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

