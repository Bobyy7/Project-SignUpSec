import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

export function Profile({ onBack }) {
  return (
    <div className="w-full max-w-lg space-y-5">
      <div>
        <h2 className="text-2xl font-bold">Profile image</h2>
        <p>Step 3 of 3 - Upload a photo to personalize your profile</p>
      </div>

      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon" />
          <EmptyTitle>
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
              class="lucide lucide-cloud-upload preview-icon"
            >
              <path d="M12 13v8" />
              <path d="M5 16.75A7 7 0 1 1 15.71 9h1.79a4.5 4.5 0 0 1 1.5 8.742" />
              <path d="m9 16 3-3 3 3" />
            </svg>
          </EmptyTitle>
          <EmptyDescription>Click to Upload or drag and drop</EmptyDescription>
        </EmptyHeader>

        <EmptyContent>
          <Button>Add data</Button>
        </EmptyContent>
      </Empty>

      <div className="flex gap-3">
        <Button variant="outline" className="flex-1" onClick={onBack}>
          Back
        </Button>

        <Button>Complete registration</Button>
      </div>
    </div>
  );
}
