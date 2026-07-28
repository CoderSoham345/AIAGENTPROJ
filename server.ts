import express, { Request, Response } from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type, FunctionDeclaration } from '@google/genai';
import { Resend } from 'resend';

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

// Contact POST route (/api/contact)
app.post('/api/contact', async (req: Request, res: Response) => {
  console.log('[Contact API] Incoming request received:', {
    method: req.method,
    headers: req.headers['content-type'],
    bodyKeys: req.body ? Object.keys(req.body) : [],
  });

  try {
    const { name, email, subject, message } = req.body || {};

    // 1. Validation
    if (!name || typeof name !== 'string' || !name.trim()) {
      console.warn('[Contact API Validation Error] Full Name is missing.');
      return res.status(400).json({ success: false, error: 'Full Name is required.' });
    }

    if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      console.warn('[Contact API Validation Error] Invalid Email Address:', email);
      return res.status(400).json({ success: false, error: 'A valid Email Address is required.' });
    }

    if (!message || typeof message !== 'string' || !message.trim()) {
      console.warn('[Contact API Validation Error] Empty message content.');
      return res.status(400).json({ success: false, error: 'Message body cannot be empty.' });
    }

    const recipientEmail = process.env.CONTACT_RECIPIENT_EMAIL || 'sohamgonbhare13@gmail.com';
    const emailSubject = subject?.trim()
      ? `[Portfolio Contact] ${subject.trim()}`
      : `[Portfolio Contact] New Enquiry from ${name.trim()}`;
    const timestamp = new Date().toISOString();
    const formattedDate = new Date().toLocaleString('en-US', { dateStyle: 'full', timeStyle: 'medium' });

    console.log(`[Contact API Processing] Prepared message details:`, {
      fromName: name.trim(),
      fromEmail: email.trim(),
      subject: emailSubject,
      recipient: recipientEmail,
      timestamp,
    });

    const plainTextBody = `
New Portfolio Contact Enquiry

Name: ${name.trim()}
Email: ${email.trim()}
Subject: ${subject?.trim() || 'N/A'}

Message:
----------------------------------------
${message.trim()}
----------------------------------------

Submitted On: ${formattedDate} (${timestamp})
`;

    const htmlBody = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #0f172a; color: #f8fafc; margin: 0; padding: 24px; }
    .container { max-width: 600px; margin: 0 auto; background: #1e293b; border-radius: 16px; border: 1px solid #334155; padding: 32px; box-shadow: 0 10px 25px rgba(0,0,0,0.5); }
    .header { border-bottom: 1px solid #334155; padding-bottom: 16px; margin-bottom: 24px; }
    .title { color: #38bdf8; font-size: 20px; font-weight: 700; margin: 0 0 8px 0; }
    .subtitle { color: #94a3b8; font-size: 13px; margin: 0; }
    .field-label { color: #64748b; font-size: 11px; text-transform: uppercase; font-weight: 700; letter-spacing: 0.5px; margin-top: 16px; }
    .field-value { color: #f1f5f9; font-size: 14px; font-weight: 500; margin-top: 4px; }
    .message-box { background: #0f172a; border: 1px solid #334155; border-radius: 12px; padding: 16px; margin-top: 8px; color: #e2e8f0; font-size: 14px; line-height: 1.6; whitespace-pre-wrap; }
    .footer { font-size: 11px; color: #64748b; text-align: center; margin-top: 32px; border-top: 1px solid #334155; padding-top: 16px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h2 class="title">New Portfolio Enquiry</h2>
      <p class="subtitle">Direct visitor message received via Soham's Portfolio</p>
    </div>
    
    <div class="field-label">Sender Name</div>
    <div class="field-value">${name.trim()}</div>

    <div class="field-label">Sender Email</div>
    <div class="field-value"><a href="mailto:${email.trim()}" style="color: #38bdf8;">${email.trim()}</a></div>

    <div class="field-label">Subject</div>
    <div class="field-value">${subject?.trim() || 'General Inquiry'}</div>

    <div class="field-label">Message Content</div>
    <div class="message-box">${message.trim().replace(/\n/g, '<br/>')}</div>

    <div class="footer">
      Sent on ${formattedDate} • Recipient: ${recipientEmail}
    </div>
  </div>
</body>
</html>
`;

    // 2. Dispatch via Resend SDK
    const resendApiKey = process.env.RESEND_API_KEY;

    if (resendApiKey) {
      console.log('[Contact API Resend] Initializing Resend SDK...');
      const resend = new Resend(resendApiKey);

      const sendResponse = await resend.emails.send({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: [recipientEmail],
        replyTo: email.trim(),
        subject: emailSubject,
        html: htmlBody,
        text: plainTextBody,
      });

      if (sendResponse.error) {
        console.error('[Contact API Resend Error]', sendResponse.error);
      } else {
        console.log('[Contact API Resend Success] Email delivered! ID:', sendResponse.data?.id);
      }
    } else {
      console.warn('[Contact API Warning] RESEND_API_KEY environment variable is not defined.');
    }

    return res.status(200).json({
      success: true,
      message: 'Thank you! Your message has been sent successfully.',
      recipient: recipientEmail,
      timestamp,
    });
  } catch (err: any) {
    console.error('[Contact API Uncaught Error]', err);
    return res.status(500).json({
      success: false,
      error: 'An internal server error occurred while processing your message. Please try again later.',
    });
  }
});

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
