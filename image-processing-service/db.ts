import { DocumentData } from '@google-cloud/firestore';
import { db } from './dbConfig';
import { ImageDb } from './types';

async function getDocumentById(id: string): Promise<ImageDb> {
  try {
    const document: DocumentData = await db
      .collection(process.env.FIRESTORE_COLLECTION || 'image_analysis_results')
      .doc(id)
      .get();
    
    if (document.exists) {
      return document.data() as ImageDb
    } else {
      return {} as ImageDb;
    }
  } catch (error) {
    throw new Error(`Error fetching documents from database: ${error}`);
  }
};

async function getDocumentsByPrompt(queryEmbedding: number[]): Promise<ImageDb[]> {
  try {
    const querySnapshot = await db
      .collection(process.env.FIRESTORE_COLLECTION || 'image_analysis_results')
      .findNearest({
        vectorField: 'embedding',
        queryVector: queryEmbedding,
        limit: 10,
        distanceMeasure: 'COSINE'
      })
      .get();

    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data()
    })) as ImageDb[];
  } catch (error) {
    throw new Error(`Error fetching documents with vector embeddings!: ${error}`);
  }
}

export { getDocumentById, getDocumentsByPrompt };
