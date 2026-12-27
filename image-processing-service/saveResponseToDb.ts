import { FieldValue } from '@google-cloud/firestore';
import { db } from './dbConfig';
import { generateVectorEmbeddings } from './generateVectorEmbeddings';
import { ContentEmbedding } from '@google/genai';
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
    const embeddings: ContentEmbedding[] | undefined = (await generateVectorEmbeddings(aiResponse)).embeddings;

    if (embeddings?.length) {
      await docRef.set({
        name: image.name,
        contentType: image.contentType,
        analysisOutput: aiResponse,
        timestamp: new Date().toISOString(),
        embedding: FieldValue.vector(embeddings[0]?.values),
        embeddingDimensions: embeddings?.length
      });
    }
  } catch (error) {
    throw new Error(`Error saving AI response to Firestore: ${error}`);
  }
};

export { saveResponseToDb };
