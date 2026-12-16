import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import pages from "@/app/pages";
export const Account = () => {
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
      <Button
        className="bg-[#1B1B1E] text-[#ffff] rounded-[6]"
        variant="outline"
      >
        Continue{" "}
        <svg
          className="text-[#ffff]"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="lucide lucide-arrow-right preview-icon"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </Button>
    </div>
  );
};
