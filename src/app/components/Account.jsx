import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import pages from "@/app/pages";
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
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-eye preview-icon"
            >
              <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-eye-off preview-icon"
            >
              <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49" />
              <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
              <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
              <path d="m2 2 20 20" />
            </svg>
          </button>
        </div>
        <p>Must be at least 8 characters</p>
      </div>
      <Button onClick={onNext}>Continue →</Button>
    </div>
  );
}
