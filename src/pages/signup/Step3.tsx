import { useNavigate } from 'react-router-dom';
import { SignupWizardLayout } from '../../components/signup/SignupWizardLayout';

export function Step3() {
  const navigate = useNavigate();

  const handleContinue = () => {
    navigate('/signup/4');
  };

  return (
    <SignupWizardLayout currentStep={3} stepTitle="How their breathing behaves">
      <div className="flex flex-col gap-[40px] items-start w-full">
        <div className="flex flex-col gap-[12px] items-start w-full">
          <p
            className="text-white opacity-60"
            style={{
              fontSize: '18px',
              fontFamily: 'var(--font-p-lg-family)',
              fontWeight: 'var(--font-p-lg-weight)',
              lineHeight: '28px',
            }}
          >
            Coming next: Questions about breathing patterns, triggers, symptoms, and activity levels.
          </p>
        </div>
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
      </div>
    </SignupWizardLayout>
  );
}

