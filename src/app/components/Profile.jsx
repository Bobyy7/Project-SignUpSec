import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { CloudUpload, User } from "lucide-react";
import { useState } from "react";

export function Profile({ onNext, onBack }) {
  const [imageURL, setimageURL] = useState("");
  const handleImageUpload = (event) => {
    const file = event.target.files[0];

    if (!file) return null;
    const url = URL.createObjectURL(file);
    setimageURL(url);
  };
  return (
    <div className="w-full max-w-lg space-y-5">
      <div>
        <h2 className="text-2xl font-bold">Profile image</h2>
        <p>Step 3 of 3 - Upload a photo to personalize your profile</p>
      </div>

      <Empty>
        <EmptyHeader>
          <EmptyMedia className="w-44 h-44" variant="icon">
            {imageURL ? (
              <img src={imageURL} alt="" />
            ) : (
              <div>
                <User />
              </div>
            )}
          </EmptyMedia>
          <EmptyTitle>
            <CloudUpload />
          </EmptyTitle>
          <EmptyDescription>Click to Upload or drag and drop</EmptyDescription>
        </EmptyHeader>

        <EmptyContent>
          <Button>
            <input type="file" onChange={handleImageUpload} />
          </Button>
        </EmptyContent>
      </Empty>

      <div className="flex gap-3">
        <Button variant="outline" className="flex-1" onClick={onBack}>
          Back
        </Button>

        <Button onClick={onNext}>Complete registration</Button>
      </div>
    </div>
  );
}
