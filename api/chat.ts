import type { Request, Response } from 'express';
import { GoogleGenAI } from '@google/genai';

export default async function handler(req: Request, res: Response) {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(200).json({ status: 'Healthy', service: 'Portfolio AI Agent API' });
  }

  try {
    const { message } = req.body || {};
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ response: 'Error: Message string is required in request body.' });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      const lower = message.toLowerCase();
      if (lower.includes('project') || lower.includes('railguard') || lower.includes('brandguard') || lower.includes('weather')) {
        return res.json({
          response: `Here are Soham's featured projects:\n\n1. RailGuard AI: Railway Safety Inspection Assistant\n2. BrandGuard AI: Brand Compliance Validator\n3. Weather App: Weather Forecasting with Google Maps API`,
        });
      }
      if (lower.includes('skill') || lower.includes('tech') || lower.includes('stack')) {
        return res.json({
          response: `Soham's Technical Skills:\n\n- Python, OpenAI Agents SDK, Machine Learning\n- FastAPI, Node.js, Express, Supabase\n- React 19, Next.js 15, Tailwind CSS, TypeScript`,
        });
      }
      if (lower.includes('resume') || lower.includes('cv') || lower.includes('education')) {
        return res.json({
          response: `Soham Gonbhare\nRole: AI Product Builder & Full Stack Developer\nEducation: B.E. Electronics & ECS Engineering\nProjects: RailGuard AI, BrandGuard AI, Weather App`,
        });
      }
      return res.json({
        response: `Hello! I am Soham's AI Portfolio Assistant. Soham is an Electronics & ECS Engineering student passionate about AI Agents, Python, FastAPI, React, and Machine Learning. Ask me about his projects, skills, or resume!`,
      });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: [{ role: 'user', parts: [{ text: message }] }],
      config: {
        systemInstruction: `You are Soham's AI Portfolio Assistant. Be helpful, concise, and professional. Highlight Soham's expertise in AI Agents, Python, React, FastAPI, and engineering.`,
      },
    });

    return res.json({ response: response.text || 'No response generated.' });
  } catch (err: any) {
    return res.status(500).json({ response: `Error: ${err.message || String(err)}` });
  }
}
