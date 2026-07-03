import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  app.use(express.json());

  // Instantiate Gemini Client safely using the server-side environment key
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = new GoogleGenAI({
    apiKey: apiKey || '',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // Dynamic AI Placement Roadmap compiler
  app.post('/api/generate-roadmap', async (req, res) => {
    const { role, company } = req.body;
    if (!role) {
      return res.status(400).json({ error: 'Target role is required' });
    }

    try {
      const prompt = `You are an elite corporate technical placement and HFT prep coach. Create an extremely detailed, high-density, 3-stage preparation roadmap for a candidate aiming to get hired as a "${role}" at "${company || 'top-tier tech firms'}".
Return the response in JSON format matching this exact schema:
{
  "role": string,
  "company": string,
  "stages": [
    {
      "name": string, // e.g., "Stage 1: Low-Latency Multi-threading Masterclass"
      "duration": string, // e.g., "Weeks 1-4"
      "description": string,
      "milestones": [
        {
          "title": string, // Milestone name
          "topics": string[], // Specific technical sub-topics (at least 3)
          "challengeProblem": string, // Specific challenge question
          "keyFocus": string // Core objective
        }
      ]
    }
  ]
}
Ensure each stage has exactly 2 detailed milestones. Make the topics and problems highly realistic, technical, and tailored for senior software engineering or elite developer roles at top tech companies.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        }
      });

      const text = response.text || '{}';
      const data = JSON.parse(text);
      res.json(data);
    } catch (error: any) {
      console.error('Gemini Roadmap compilation error:', error);
      res.status(500).json({ error: error.message || 'Failed to compile AI roadmap' });
    }
  });

  // Dynamic Technical Interview Coach API
  app.post('/api/interview-chat', async (req, res) => {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message input is required' });
    }

    try {
      const chat = ai.chats.create({
        model: 'gemini-3.5-flash',
        config: {
          systemInstruction: 'You are an elite, sharp-tongued, but deeply helpful technical interviewer conducting a mock interview for high-paying software developer or quant roles. Ask hard questions about memory, data structures, complexity, databases, CDNs, or concurrency. Keep answers short, direct, and conversational. Ask one follow-up or question at a time to keep it real. Give brutal but constructive feedback if their explanations lack rigor.'
        }
      });

      const response = await chat.sendMessage({ message });
      res.json({ reply: response.text });
    } catch (error: any) {
      console.error('Gemini Interview Coach error:', error);
      res.status(500).json({ error: error.message || 'Failed to generate interview response' });
    }
  });

  // Serve static files in production / Vite middlewares in dev mode
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  } else {
    console.log('Starting Vite server in middleware mode...');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    
    app.use(vite.middlewares);
    
    app.use('*', async (req, res, next) => {
      const url = req.originalUrl;
      try {
        let template = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  }

  const port = 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`[CrackHeads] Elite server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start CrackHeads server:', err);
  process.exit(1);
});
