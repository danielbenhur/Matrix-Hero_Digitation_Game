
import React, { useState } from 'react';
import { Lang } from '../types';
import { getTutorialContent, getTranslation } from '../lib/i18n';

interface TutorialScreenProps {
  onComplete: () => void;
  onBack: () => void;
  lang: Lang;
}

const TutorialScreen: React.FC<TutorialScreenProps> = ({ onComplete, onBack, lang }) => {
  const [step, setStep] = useState(0);
  const TUTORIAL_STEPS = getTutorialContent(lang);
  const t = (key: Parameters<typeof getTranslation>[0]) => getTranslation(key, lang);

  const handleNext = () => {
    if (step < TUTORIAL_STEPS.length - 1) {
      setStep(s => s + 1);
    } else {
      onComplete();
    }
  };

  const handlePrev = () => {
    if (step > 0) {
      setStep(s => s - 1);
    }
  };

  const currentStep = TUTORIAL_STEPS[step];
  const isLastStep = step === TUTORIAL_STEPS.length - 1;

  return (
    <div className="flex flex-col items-center text-green-400 max-w-2xl text-center">
      <div className="bg-green-900 bg-opacity-70 border-2 border-green-500 p-8 rounded-xl shadow-lg shadow-green-500/20">
        <h1 className="text-5xl text-glow mb-4">{currentStep.title}</h1>
        <p className="text-2xl mb-8 min-h-[96px] flex items-center justify-center">
          {currentStep.text}
        </p>

        <div className="flex justify-center items-center mb-8">
          {TUTORIAL_STEPS.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full mx-2 transition-all duration-300 ${
                step >= index ? 'bg-cyan-400' : 'bg-green-800'
              }`}
            ></div>
          ))}
        </div>

        <div className="flex justify-center space-x-6">
          <button
            onClick={handlePrev}
            disabled={step === 0}
            className="text-2xl bg-gray-800 bg-opacity-50 border-2 border-green-400 px-8 py-3 rounded-lg hover:bg-green-400 hover:text-black transition-all duration-300 text-glow disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t('tutorial_previous')}
          </button>
          <button
            onClick={handleNext}
            className={`text-2xl border-2 px-8 py-3 rounded-lg transition-all duration-300 text-glow ${
              isLastStep 
                ? 'bg-cyan-600 border-cyan-400 hover:bg-cyan-400 hover:text-black'
                : 'bg-green-900 bg-opacity-50 border-green-400 hover:bg-green-400 hover:text-black'
            }`}
          >
            {isLastStep ? t('tutorial_begin') : t('tutorial_next')}
          </button>
        </div>
      </div>
      <button
          onClick={onBack}
          className="mt-8 text-xl text-glow hover:text-cyan-400 transition-colors"
        >
          {t('tutorial_abort')}
        </button>
    </div>
  );
};

export default TutorialScreen;
