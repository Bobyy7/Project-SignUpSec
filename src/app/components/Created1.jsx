import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Created1({ onNext, onBack }) {
  return (
    <div>
      <div>
        <h2>Account created</h2>
        <p>Your registration is complete. All three steps have been saved.</p>
      </div>
      <div>
        <div>
          <p>Account</p>
          <p></p>
        </div>
        <div>
          <p>Personal details</p>
          <p></p>
        </div>
        <div>
          <p>Profile image</p>
          <p></p>
        </div>
      </div>
      <div className="flex gap-5">
        <Button onClick={onBack}>Start Over</Button>
        <Button className="flex">
          Go to Dashboard
          <ArrowRight />
        </Button>
      </div>
    </div>
  );
}
