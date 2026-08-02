import 'dotenv/config';
import express from 'express';
import multer from 'multer';
import { GoogleGenAI } from '@google/genai';

const app = express();
const upload = multer();
const port = process.env.PORT || 3000;

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const GEMINI_MODEL = 'gemini-3.6-flash';

app.use(express.json());

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

app.post('/generate-text', async (req, res) => {
  const prompt = req.body.prompt;

  try {
    const response = await genAI.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
    });
    res.status(200).json({ result: response.text });
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    res.status(500).json({ error: 'Failed to generate content' });
  }
});

app.post('/generate-from-image', upload.single('image'), async (req, res) => {
  const prompt = req.body.prompt;
  const base64Image = req.file.buffer.toString('base64'); //base64 image here

  try {
    const response = await genAI.models.generateContent({
      model: GEMINI_MODEL,
      contents: [
        {
          text: prompt,
          type: 'text',
        },
        {
          inlineData: { data: base64Image, mimeType: req.file.mimetype },
        },
      ],
    });
    res.status(200).json({ result: response.text });
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    res.status(500).json({ error: 'Failed to generate content' });
  }
});

app.post('/generate-from-document', upload.single('document'), async (req, res) => {
  const prompt = req.body.prompt;
  const base64Image = req.file.buffer.toString('base64'); //base64 image here

  try {
    const response = await genAI.models.generateContent({
      model: GEMINI_MODEL,
      contents: [
        {
          text: prompt ?? 'Buatkan ringkasan dari dokumen ini.',
          type: 'text',
        },
        {
          inlineData: { data: base64Image, mimeType: req.file.mimetype },
        },
      ],
    });
    res.status(200).json({ result: response.text });
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    res.status(500).json({ error: 'Failed to generate content' });
  }
});
