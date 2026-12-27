import 'dotenv/config';
import { client } from './getGenAIClient';

type ImageMimeType = 'image/jpeg' | 'image/png' | 'image/gif' | 'image/bmp' | 'image/webp';

interface Image {
  bucket: string;
  name: string;
  type: ImageMimeType;
}

async function analyseImage(imageData: Image): Promise<string> {
  const uri = `gs://${imageData.bucket}/${imageData.name}`;
  const image = {
    fileData: {
      fileUri: uri,
      mimeType: imageData.type,
    },
  };

  const response = await client.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: [image, 'What is shown in this image?'],
  });

  return response.text || 'No response from AI model';
}

export { analyseImage };
