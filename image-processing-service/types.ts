import { VectorQuery } from "@google-cloud/firestore";

type ContentType = 'image/jpeg';

export interface ImageDb {
  id: string;
  analysisOutput: string;
  contentType: ContentType;
  name: string;
  timestamp: string;
  embeddings: VectorQuery;
}
