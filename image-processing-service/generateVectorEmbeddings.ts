import { client } from "./getGenAIClient";

/* Returns data in the format 
{
  embeddings: [
    {
      values: [0.12, -0.34, 0.56, ...]
    }
  ]
}*/

export async function generateVectorEmbeddings(description: string) {
  try {
    const { embeddings } = await client.models.embedContent({
      model: 'gemini-embedding-001',
      contents: description,
      config: {
        outputDimensionality: 768,
      }
    });
    return {
      embeddings,
    };
  } catch (error) {
    throw new Error(`Error generating embeddings!: ${error}`);
  }
}