import { SignedUrlResponse } from "../types";

async function uploadImageToBucket(file: File): Promise<SignedUrlResponse> {
  const options = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      filename: file?.name,
      contentType: file?.type,
    }),
  }

   return fetch(`${process.env.NEXT_PUBLIC_SIGNED_SERVICE_BASE_URL}/uploads/sign`, options)
    .then(response => response.json())
    .then(async data => {
      await fetch(data.signedUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': file?.type,
        },
        body: file,
      });

      return data;
    })
    .catch(error => {
      throw new Error(`Error in uploading file to bucket! ${error}`);
    });
};

export default uploadImageToBucket;
