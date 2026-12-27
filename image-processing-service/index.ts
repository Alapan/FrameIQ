import express, {Request, Response} from 'express';
import cors from 'cors';
import { analyseImage } from './analyseImage';
import { saveResponseToDb } from './saveResponseToDb';
import { getDocumentById, getDocumentsByPrompt } from './db';
import { generateVectorEmbeddings } from './generateVectorEmbeddings';

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 9000;

app.get('/image/:imageId', async (req: Request, res: Response) => {
  try {
    const imageId = req.params.imageId as string;
    if (!imageId) {
      return res.status(400).json({ error: 'No document ID provided! '});
    }

    const result = await getDocumentById(imageId);

    if (!result) {
      return res.status(404).json({ error: 'No image found in database with given ID! '});
    }

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ error: `Internal server error! - ${error}`});
  }
});

app.get('/search/:prompt', async (req: Request, res: Response) => {
  try {
    const prompt = req.params.prompt as string;

    if (!prompt) {
      return res.status(400).json({ error: 'No prompt found! '});
    }

    const { embeddings } = await generateVectorEmbeddings(prompt) || [];
    const promptEmbedding = embeddings?.[0]?.values;

    if (!promptEmbedding) {
      return res.status(400).json({ error: 'Failed to generate query embedding '})
    }

    const results = await getDocumentsByPrompt(promptEmbedding)

    return res.status(200).json({ results })


  } catch (error) {
    return res.status(500).json({ error: `Error in search!: ${error}`});
  }
});

app.post('/image-processing', async (req: Request, res: Response) => {
  try{
    if (!req.body) {
      return res.status(400).json({ error: 'No Pub/Sub message received!' });
    }

    if(!req.body.message) {
      return res.status(400).json({ error: 'Invalid Pub/Sub message format!' });
    }

    const pubSubMessage = req.body.message;
    const data = pubSubMessage.data ? JSON.parse(Buffer.from(pubSubMessage.data, 'base64').toString().trim()): null;
    console.log(`Received image data: ${JSON.stringify(data)}`);

    const aiResponse = await analyseImage({
      bucket: data?.bucket,
      name: data?.name,
      type: data?.contentType,
    });

    await saveResponseToDb({
      name: data?.name,
      contentType: data?.contentType,
    }, aiResponse);

    return res.status(200).json({
      analysisOutput: aiResponse,
      name: data?.name,
      success: true,
    });
  } catch (error) {
    console.log(`Error in processing image! ${error}`);
    return res.status(200).json({ error: 'Error in processing image!' });
  }
});

app.listen(PORT, () => {
  console.log(`Image processing service is running on port ${PORT}`);
});
