import express, { Request, Response } from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type, FunctionDeclaration } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Knowledge File Helper
const KNOWLEDGE_PATH = path.join(process.cwd(), 'knowledge');

function readKnowledgeFile(filename: string): string {
  try {
    const filePath = path.join(KNOWLEDGE_PATH, filename);
    if (!fs.existsSync(filePath)) {
      return 'File not found.';
    }
    return fs.readFileSync(filePath, 'utf-8');
  } catch (err: any) {
    return `Error reading file: ${err.message}`;
  }
}

// Tool Implementations
function read_about(): string {
  return readKnowledgeFile('about.txt');
}

function read_projects(): string {
  return readKnowledgeFile('projects.txt');
}

function read_skills(): string {
  return readKnowledgeFile('skills.txt');
}

function read_resume(): string {
  return readKnowledgeFile('resume.txt');
}

function calculator(expression: string): string {
  try {
    // Sanitize expression for safe math evaluation
    const sanitized = expression.replace(/[^0-9+\-*/().%\s^]/g, '');
    if (!sanitized) return 'Invalid mathematical expression.';
    // Standard safe eval for math expressions
    const result = Function(`"use strict"; return (${sanitized})`)();
    return String(result);
  } catch (err: any) {
    return `Calculation Error: ${err.message}`;
  }
}

// Function Declarations for Gemini
const readAboutDecl: FunctionDeclaration = {
  name: 'read_about',
  description: 'Read detailed background information about Soham Gonbhare.',
  parameters: { type: Type.OBJECT, properties: {} },
};

const readProjectsDecl: FunctionDeclaration = {
  name: 'read_projects',
  description: 'Get information about Soham Gonbhare projects including RailGuard AI, BrandGuard AI, and Weather App.',
  parameters: { type: Type.OBJECT, properties: {} },
};

const readSkillsDecl: FunctionDeclaration = {
  name: 'read_skills',
  description: 'Get list of technical skills mastered by Soham Gonbhare.',
  parameters: { type: Type.OBJECT, properties: {} },
};

const readResumeDecl: FunctionDeclaration = {
  name: 'read_resume',
  description: 'Get full resume details of Soham Gonbhare.',
  parameters: { type: Type.OBJECT, properties: {} },
};

const calculatorDecl: FunctionDeclaration = {
  name: 'calculator',
  description: 'Calculate mathematical expressions e.g. 25 * 4 + 10.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      expression: {
        type: Type.STRING,
        description: 'The mathematical expression to evaluate',
      },
    },
    required: ['expression'],
  },
};

const tools = [
  readAboutDecl,
  readProjectsDecl,
  readSkillsDecl,
  readResumeDecl,
  calculatorDecl,
];

// Execute AI agent query
async function runAgent(userMessage: string): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    // Smart offline fallback if no GEMINI_API_KEY is present
    const lower = userMessage.toLowerCase();
    if (lower.includes('project') || lower.includes('railguard') || lower.includes('brandguard') || lower.includes('weather')) {
      return `Here are Soham's featured projects:\n\n` + read_projects();
    }
    if (lower.includes('skill') || lower.includes('tech') || lower.includes('stack')) {
      return `Here are Soham's technical skills:\n\n` + read_skills();
    }
    if (lower.includes('resume') || lower.includes('cv') || lower.includes('education')) {
      return `Here is Soham's resume information:\n\n` + read_resume();
    }
    if (lower.includes('about') || lower.includes('who is') || lower.includes('background') || lower.includes('soham')) {
      return `About Soham:\n\n` + read_about();
    }
    if (/[\d+\-*/()]/.test(userMessage) && (lower.includes('calc') || lower.includes('what is') || lower.includes('calculate') || /^[\d\s+\-*/().%]+$/.test(userMessage.trim()))) {
      const match = userMessage.match(/[\d\s+\-*/().%]+/);
      if (match) {
        return `Calculation result: ${calculator(match[0].trim())}`;
      }
    }
    return `Hello! I am Soham's AI Portfolio Assistant.\n\nSoham Gonbhare is an Electronics & Computer Science Engineering student and AI product developer skilled in Python, OpenAI Agents, FastAPI, React, and Machine Learning.\n\nAsk me about his projects, skills, resume, or background!`;
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const systemInstruction = `You are Soham's AI Portfolio Assistant.

Whenever someone asks about:
- Resume
- Projects
- Skills
- About Soham

Always call the appropriate tool.
For mathematical questions, use the calculator tool.

Be professional, concise, enthusiastic, and helpful. Highlight Soham's expertise in AI applications, Python, React, FastAPI, and engineering.`;

    let contents: any[] = [{ role: 'user', parts: [{ text: userMessage }] }];

    // Turn 1
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents,
      config: {
        systemInstruction,
        tools: [{ functionDeclarations: tools }],
      },
    });

    const candidate = response.candidates?.[0];
    const functionCalls = response.functionCalls;

    if (functionCalls && functionCalls.length > 0) {
      // Execute function calls
      const toolResponseParts: any[] = [];

      for (const call of functionCalls) {
        let toolOutput = '';
        if (call.name === 'read_about') toolOutput = read_about();
        else if (call.name === 'read_projects') toolOutput = read_projects();
        else if (call.name === 'read_skills') toolOutput = read_skills();
        else if (call.name === 'read_resume') toolOutput = read_resume();
        else if (call.name === 'calculator') {
          const expr = (call.args as any)?.expression || '';
          toolOutput = calculator(expr);
        }

        toolResponseParts.push({
          functionResponse: {
            name: call.name,
            response: { result: toolOutput },
          },
        });
      }

      // Append model's message and tool responses
      contents.push(candidate?.content || { role: 'model', parts: [{ text: '' }] });
      contents.push({ role: 'user', parts: toolResponseParts });

      // Turn 2 to get final formatted answer
      const secondResponse = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents,
        config: {
          systemInstruction,
        },
      });

      return secondResponse.text || 'No response generated.';
    }

    return response.text || 'No response generated.';
  } catch (err: any) {
    console.error('Error running AI agent:', err);
    return `Error processing request: ${err.message || String(err)}`;
  }
}

// --- API ENDPOINTS ---

// Health route
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'Healthy' });
});

// Info route
app.get('/api/info', (req: Request, res: Response) => {
  res.json({
    status: 'Running',
    application: 'Portfolio AI Agent',
    developer: 'Soham Gonbhare',
  });
});

// Direct knowledge endpoints for inspection
app.get('/api/knowledge/:topic', (req: Request, res: Response) => {
  const { topic } = req.params;
  const filename = `${topic}.txt`;
  const content = readKnowledgeFile(filename);
  res.json({ topic, content });
});

// Chat POST route (both /chat and /api/chat)
const handleChat = async (req: Request, res: Response) => {
  try {
    const { message } = req.body;
    if (!message || typeof message !== 'string') {
      res.status(400).json({ response: 'Error: Message field is required.' });
      return;
    }

    const answer = await runAgent(message);
    res.json({ response: answer });
  } catch (err: any) {
    res.status(500).json({ response: `Error : ${err.message}` });
  }
};

app.post('/chat', handleChat);
app.post('/api/chat', handleChat);

// Handle JSON GET on root for backward compatibility with API tools
app.get('/', (req: Request, res: Response, next) => {
  if (req.headers.accept?.includes('application/json')) {
    return res.json({
      status: 'Running',
      application: 'Portfolio AI Agent',
      developer: 'Soham Gonbhare',
    });
  }
  next();
});

// Vite middleware or static serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true, host: '0.0.0.0', port: 3000 },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
