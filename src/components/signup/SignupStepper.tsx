interface Step {
  number: string;
  label: string;
  labelLine2?: string;
}

interface SignupStepperProps {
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

export function SignupStepper({ currentStep }: SignupStepperProps) {
  return (
    <div className="flex items-start">
      {steps.map((step, index) => {
        const stepNum = index + 1;
        const isActive = stepNum === currentStep;
        const isCompleted = stepNum < currentStep;
        
        return (
          <div key={stepNum} className="flex items-start">
            {/* Step Circle */}
            <div className="flex flex-col gap-[8px] items-center">
              <div className="flex items-center">
                <div
                  className={`flex items-center justify-center p-[30px] rounded-[80px] size-[70px] ${
                    isActive
                      ? 'bg-[#6366f1]'
                      : isCompleted
                      ? 'bg-[#e0e7ff]'
                      : 'bg-white'
                  }`}
                >
                  <div
                    className={`font-bold text-center tracking-[-0.4px] whitespace-nowrap ${
                      isActive
                        ? 'text-white'
                        : isCompleted
                        ? 'text-[#050620]'
                        : 'text-[#050620]'
                    }`}
                    style={{
                      fontSize: '20px',
                      fontFamily: 'var(--font-h4-family)',
                      fontWeight: 'var(--font-h4-weight)',
                      lineHeight: '28px',
                    }}
                  >
                    {step.number}
                  </div>
                </div>
              </div>
              <div
                className="font-semibold leading-[1.2] text-center text-white w-[126px] whitespace-pre-wrap"
                style={{
                  fontSize: '13px',
                  fontFamily: 'var(--font-p-lg-family)',
                  fontWeight: '600',
                }}
              >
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

            {/* Connector Line (not shown after last step) */}
            {index < steps.length - 1 && (
              <div className="h-[70px] w-[23px] relative shrink-0 flex items-center justify-center">
                <svg
                  width="23"
                  height="70"
                  viewBox="0 0 23 70"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M11.5 0L11.5 70"
                    stroke="white"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                </svg>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

