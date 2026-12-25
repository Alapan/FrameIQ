import { db } from './dbConfig';
interface Image {
  name: string;
  contentType: string;
};

// uploads/<ID>/<file_name> => ID
const getDocumentId = (objectName: string): string => {
  return objectName.split('/')[1];
};

async function saveResponseToDb(image: Image, aiResponse: string): Promise<void> {
  try {
    const documentId = getDocumentId(image.name);
    const docRef = db.collection('image_analysis_results').doc(documentId);
    await docRef.set({
      name: image.name,
      contentType: image.contentType,
      analysisOutput: aiResponse,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    throw new Error(`Error saving AI response to Firestore: ${error}`);
  }
};

export { saveResponseToDb };
