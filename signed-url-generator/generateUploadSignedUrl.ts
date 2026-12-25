import {Storage} from '@google-cloud/storage';
import { v4 as uuidv4 } from 'uuid';

const storage = new Storage();

async function generateUploadSignedUrl(fileName: string, contentType: string) {
  try {
    const uploadId = uuidv4();

    const objectPath = `uploads/${uploadId}/${fileName}`;
    const options = {
      version: 'v4' as const,
      action: 'write' as const,
      expires: Date.now() + 15 * 60 * 1000,
      contentType,
      
    };
    
    const [url] = await storage.bucket(process.env.BUCKET_NAME || '').file(objectPath).getSignedUrl(options);
    return {
      url,
      uploadId,
    };
  } catch (error) {
    console.error("Error in generating signed URL! ", error);
  }
}

export default generateUploadSignedUrl;
