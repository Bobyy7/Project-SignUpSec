import { Input } from "@/components/ui/input";
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/components/ui/native-select";
import pages from "@/app/pages";
import { Calendar } from "lucide-react";
export const Personal = () => {
  return (
    <div>
      <h2>Personal details</h2>
      <p>Step 2 of 3 - Tell us abour yourself </p>
      <div className="flex">
        <div className="flex flex-col">
          <p>First Name</p>
          <Input className="w-22" />
        </div>

        <div>
          <p>Last Name</p>
          <Input className="w-22" />
        </div>
      </div>

      <div>
        <p>Gender</p>
        <NativeSelect>
          <NativeSelectOption value="">Select Gender</NativeSelectOption>
          <NativeSelectOption value="todo">Male</NativeSelectOption>
          <NativeSelectOption value="in-progress">Female</NativeSelectOption>
        </NativeSelect>
      </div>

      <div>
        <p>Birthday</p>
      </div>
    </div>
  );
};
