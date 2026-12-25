'use client';

import { useState } from "react";

import ImageDescriptionSection from "./components/ImageDescriptionSection/ImageDescriptionSection";
import ImageUploadSection from "@/app/components/ImageUploadSection/ImageUploadSection";
import Button from "./components/Button/Button";

export default function Home() {
  const [imageId, setImageId] = useState<string>("");
  const [imageAnalysisResult, setImageAnalysisResult] = useState<string>("");

  const updateImageId = (imageId: string) => {
    setImageId(imageId);
  };

  const fetchImageData = async () => {
    await fetch(`/api/image/${imageId}`)
      .then(response => response.json())
      .then(data => setImageAnalysisResult(data.analysisOutput));
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <ImageUploadSection
          updateImageId={(updateImageId)}
          fetchImageData={fetchImageData}
        />
        {imageId && (
          <div className="mt-4 mb-4">
            <Button
              onClick={fetchImageData}
              label="View image description"
              disabled={false}
              variant={"secondary"}
            />
          </div>

        )}
        {imageAnalysisResult && (
          <ImageDescriptionSection imageAnalysisResult={imageAnalysisResult}/>
        )}
      </main>
    </div>
  );
}
