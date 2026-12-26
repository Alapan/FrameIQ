'use client';

import { useState } from "react";
import FileUploadInput from "../FileUploadInput/FileUploadInput";
import ImagePreview from "../ImagePreview/ImagePreview";
import Button from "../Button/Button";
import uploadImageToBucket from "@/app/helpers/uploadImageToBucket";
import Spinner from "../Spinner/Spinner";

interface ImageUploadSectionProps {
  updateImageId: (id: string) => void;
};

const ImageUploadSection = ({
  updateImageId
}: ImageUploadSectionProps) => {
  const [file, setFile] = useState<File | null>(null);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const updateFile = (file: File | null) => {
    if (!file) return;

    setFile(file);
  };

  const onClick = async () => {
    if (!file) return;
    setIsLoading(true);
    await uploadImageToBucket(file)
      .then((data) => {
        updateImageId(data.uploadId);
        setIsSuccess(true);
      })
      .catch((error) => {
        console.error(error);
        setIsError(true);
      })
      .finally(() => {
        setIsLoading(false);
      })
  };

  return (
    <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
      <h1 className="max-w-xs text-5xl leading-10 tracking-tight text-black dark:text-zinc-50">
        <span className='font-thin'>Frame</span><span className='font-semibold'>IQ</span>
      </h1>
      <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
        Transform images into meaningful information with AI.
      </p>
      <FileUploadInput label="Upload your image here" onFileSelect={updateFile} file={file}/>
      <ImagePreview file={file} />
      <Button label={'Upload'} onClick={onClick} disabled={!file} variant={'primary'}/>
      {isLoading && <Spinner />}
      {isSuccess && (
        <p className="text-green-500">Image uploaded successfully!</p>
      )}
      {isError && <p className="text-red-500">Error uploading image!</p>}
    </div>
  );
};

export default ImageUploadSection;
