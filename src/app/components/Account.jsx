import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import pages from "@/app/pages";
export function Account({ onNext }) {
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
        <Input />
        <p>Must be at least 8 characters</p>
      </div>
      <Button onClick={onNext}>Continue →</Button>
    </div>
  );
}
