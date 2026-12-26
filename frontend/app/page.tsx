'use client';

import { useState } from "react";

import ImageDescriptionSection from "./components/ImageDescriptionSection/ImageDescriptionSection";
import ImageUploadSection from "@/app/components/ImageUploadSection/ImageUploadSection";
import Button from "./components/Button/Button";
import Spinner from "./components/Spinner/Spinner";
import { ImageResponse } from "./types";

export default function Home() {
  const [imageId, setImageId] = useState<string>("");
  const [imageAnalysisResult, setImageAnalysisResult] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const fetchImageData = async () => {
    setIsLoading(true);
    setImageAnalysisResult("");

    try {
      const response = await fetch(`/api/image/${imageId}`);

      if (!response.ok) {
        throw new Error("Failed to fetch image data!");
      }

      const data: ImageResponse = await response.json();

      setImageAnalysisResult(data.analysisOutput);
    } catch (error) {
      console.error("Error fetching data: ", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <ImageUploadSection
          updateImageId={setImageId}
        />
        {imageId && (
          <div className="mt-4 mb-4">
            <Button
              onClick={fetchImageData}
              label="View image description"
              disabled={isLoading}
              variant={"secondary"}
            />
          </div>

        )}
        {isLoading && <Spinner />}
        {imageAnalysisResult && (
          <ImageDescriptionSection imageAnalysisResult={imageAnalysisResult}/>
        )}
      </main>
    </div>
  );
}
