"use client";

import { Account } from "./components/Account";
import { Created1 } from "./components/Created1";
import { Personal } from "./components/Personal";
import { Profile } from "./components/Profile";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Home() {
  const [step, setStep] = useState(1);

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const startOver = () => {
    {
      setStep(1);
    }
  };

  return (
    <div>
      {step === 1 && <Account onNext={handleNext} />}

      {step === 2 && <Personal onNext={handleNext} onBack={handleBack} />}

      {step === 3 && <Profile onBack={handleBack} onNext={handleNext} />}
      {step === 4 && <Created1 onBack={startOver} />}
    </div>
  );
}
