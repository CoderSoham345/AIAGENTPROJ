import React from 'react';
import { Bot, Github, Linkedin, Mail, Heart } from 'lucide-react';
import { PORTFOLIO_INFO } from '../data/knowledge';
import { PageView } from '../types';

interface FooterProps {
  setActiveTab: (tab: PageView) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-400 text-xs py-10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-blue-600/20 text-sky-400 flex items-center justify-center border border-blue-500/30">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <span className="font-display font-bold text-sm text-slate-100">Soham's AI Assistant</span>
              <p className="text-[11px] text-slate-500">AI Portfolio • Python & React</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-slate-300 font-medium">
            <button onClick={() => setActiveTab('home')} className="hover:text-blue-400 transition-colors">Home</button>
            <button onClick={() => setActiveTab('chat')} className="hover:text-blue-400 transition-colors">AI Chat</button>
            <button onClick={() => setActiveTab('projects')} className="hover:text-blue-400 transition-colors">Projects</button>
            <button onClick={() => setActiveTab('skills')} className="hover:text-blue-400 transition-colors">Skills</button>
            <button onClick={() => setActiveTab('experience')} className="hover:text-blue-400 transition-colors">Experience</button>
            <button onClick={() => setActiveTab('resume')} className="hover:text-blue-400 transition-colors">Resume</button>
            <button onClick={() => setActiveTab('contact')} className="hover:text-blue-400 transition-colors">Contact</button>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={PORTFOLIO_INFO.contact.github}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 hover:border-blue-500/40 text-slate-300 hover:text-white flex items-center justify-center transition-all"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_INFO.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 hover:border-blue-500/40 text-slate-300 hover:text-white flex items-center justify-center transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PORTFOLIO_INFO.contact.email}`}
              className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 hover:border-blue-500/40 text-slate-300 hover:text-white flex items-center justify-center transition-all"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-3">
          <p>© {new Date().getFullYear()} Soham Gonbhare. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with React 19, FastAPI, Tailwind CSS & OpenAI Agents SDK
          </p>
        </div>
      </div>
    </footer>
  );
};
