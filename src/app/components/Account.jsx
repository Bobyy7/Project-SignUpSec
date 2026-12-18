import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import pages from "@/app/pages";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
export function Account({ onNext }) {
  const passEyeOnOff = () => {};
  return (
    <div className="p-auto m-auto items-center w-[512] h-[491] ">
      <div>
        <h2>Create your Account</h2>
        <p>Step 1 of 3 - Set up your login credentials</p>
      </div>
      <p>Username</p>
      <Input />
      <p>This will be your public handle</p>

      <div>
        <p>Email</p>
        <Input />
      </div>
      <div className="border-b-2 ">
        <p>Password</p>
        <div className="flex">
          <Input />
          <button>
            <Eye />
            <EyeOff />
          </button>
        </div>
        <p>Must be at least 8 characters</p>
      </div>
      <Button onClick={onNext}>
        Continue <ArrowRight />
      </Button>
    </div>
  );
}
