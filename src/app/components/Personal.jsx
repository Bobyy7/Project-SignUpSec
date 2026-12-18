import { Input } from "@/components/ui/input";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Personal({ onNext, onBack }) {
  return (
    <div className="w-full max-w-lg space-y-5">
      <div>
        <h2 className="text-2xl font-bold">Personal details</h2>
        <p>Step 2 of 3 - Tell us about yourself</p>
      </div>

      <div className="flex gap-4">
        <div className="flex flex-1 flex-col gap-2">
          <p>First Name</p>
          <Input placeholder="First Name" />
        </div>

        <div className="flex flex-1 flex-col gap-2">
          <p>Last Name</p>
          <Input placeholder="Last Name" />
        </div>
      </div>

      <div className="space-y-2">
        <p>Gender</p>
        <NativeSelect>
          <NativeSelectOption value="">Select Gender</NativeSelectOption>
          <NativeSelectOption value="male">Male</NativeSelectOption>
          <NativeSelectOption value="female">Female</NativeSelectOption>
        </NativeSelect>
      </div>

      <div className="space-y-2">
        <p>Birthday</p>
        <Input type="date" />
      </div>

      <div className="flex gap-3">
        <Button variant="outline" className="flex-1" onClick={onBack}>
          Back
        </Button>

        <Button className="flex-1" onClick={onNext}>
          Continue <ArrowRight />
        </Button>
      </div>
    </div>
  );
}
