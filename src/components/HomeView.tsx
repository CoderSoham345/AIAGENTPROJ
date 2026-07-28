import React from 'react';
import { Bot, Sparkles, ArrowRight, FileText, Code2, ShieldAlert, CheckCircle2, CloudSun, Terminal, Cpu, Zap, MessageSquare } from 'lucide-react';
import { PageView } from '../types';
import { PORTFOLIO_INFO, QUICK_PROMPTS } from '../data/knowledge';

interface HomeViewProps {
  onNavigate: (tab: PageView, prompt?: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  return (
    <div className="relative overflow-hidden bg-slate-950 text-slate-100">
      {/* Background Floating Gradient Blobs & Animated Grid */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none z-0">
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute top-32 right-1/4 w-96 h-96 bg-sky-500/15 rounded-full blur-[120px] animate-pulse delay-1000" />
        <div className="absolute top-64 left-1/3 w-80 h-80 bg-indigo-600/15 rounded-full blur-[100px]" />
        
        {/* Subtle grid pattern overlay */}
        <div 
          className="w-full h-full opacity-20" 
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
            backgroundSize: '32px 32px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 space-y-20">
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto space-y-6 pt-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-blue-500/30 text-sky-400 text-xs sm:text-sm font-semibold shadow-lg shadow-blue-500/10">
            <Sparkles className="w-4 h-4 text-sky-400" />
            <span>OpenAI Agents SDK & Gemini Powered Assistant</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold text-white tracking-tight leading-[1.1]">
            Meet Soham's <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-blue-500 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
              AI Portfolio Assistant
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {PORTFOLIO_INFO.tagline}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              id="hero-btn-ai-chat"
              onClick={() => onNavigate('chat')}
              className="group flex items-center gap-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3.5 rounded-2xl shadow-xl shadow-blue-600/30 transition-all transform hover:-translate-y-0.5"
            >
              <Bot className="w-5 h-5" />
              <span>Try AI Assistant</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              id="hero-btn-resume"
              onClick={() => onNavigate('resume')}
              className="flex items-center gap-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 font-semibold px-6 py-3.5 rounded-2xl transition-all hover:border-slate-700"
            >
              <FileText className="w-5 h-5 text-sky-400" />
              <span>View Resume</span>
            </button>

            <button
              id="hero-btn-projects"
              onClick={() => onNavigate('projects')}
              className="flex items-center gap-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 font-semibold px-6 py-3.5 rounded-2xl transition-all hover:border-slate-700"
            >
              <Code2 className="w-5 h-5 text-indigo-400" />
              <span>View Projects</span>
            </button>
          </div>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900/80 border border-slate-800 hover:border-blue-500/40 rounded-3xl p-6 shadow-xl transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-blue-600/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mb-5 group-hover:bg-blue-600 group-hover:text-white transition-all">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="font-display text-xl font-bold text-white mb-2">Autonomous AI Tools</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Equipped with file reading tools for reading knowledge bases (`about.txt`, `projects.txt`, `skills.txt`, `resume.txt`) and a math calculator tool.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 hover:border-blue-500/40 rounded-3xl p-6 shadow-xl transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center mb-5 group-hover:bg-sky-500 group-hover:text-white transition-all">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="font-display text-xl font-bold text-white mb-2">FastAPI Backend</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Connected directly to a Python FastAPI backend supporting `/chat` endpoint requests, structured response schemas, and strict tool execution.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 hover:border-blue-500/40 rounded-3xl p-6 shadow-xl transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-5 group-hover:bg-indigo-600 group-hover:text-white transition-all">
              <Terminal className="w-6 h-6" />
            </div>
            <h3 className="font-display text-xl font-bold text-white mb-2">SaaS Portfolio UI</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Clean startup-grade interface with interactive API tester, skill proficiency charts, project filters, and instant response streaming.
            </p>
          </div>
        </div>

        {/* Quick Prompts Carousel / Grid */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-white flex items-center gap-2">
                <MessageSquare className="w-6 h-6 text-sky-400" />
                <span>Ask the AI Assistant Anything</span>
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                Click any quick question below to open the ChatGPT-style interface with immediate context.
              </p>
            </div>

            <button
              onClick={() => onNavigate('chat')}
              className="text-xs font-semibold text-sky-400 hover:text-sky-300 flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-xl transition-all"
            >
              <span>Open Full Chat</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {QUICK_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => onNavigate('chat', prompt)}
                className="group bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-sky-500/50 p-4 rounded-2xl text-left transition-all flex items-center justify-between"
              >
                <span className="text-xs sm:text-sm font-medium text-slate-200 group-hover:text-sky-300">
                  "{prompt}"
                </span>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-sky-400 group-hover:translate-x-1 transition-all shrink-0 ml-2" />
              </button>
            ))}
          </div>
        </div>

        {/* Featured Projects Preview */}
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">Featured AI & Web Projects</h2>
              <p className="text-slate-400 text-sm mt-1">Soham's flagship software projects built with Python, AI, React & FastAPI.</p>
            </div>
            <button
              onClick={() => onNavigate('projects')}
              className="text-sm font-semibold text-sky-400 hover:text-sky-300 flex items-center gap-1.5"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between hover:border-blue-500/50 transition-all">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-4">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-white">RailGuard AI</h3>
                <p className="text-xs text-sky-400 font-medium mb-3">Railway Safety Inspection Assistant</p>
                <p className="text-slate-400 text-xs leading-relaxed mb-4">
                  Autonomous safety inspection platform using vision algorithms for railway hazard detection and risk reporting.
                </p>
              </div>
              <button
                onClick={() => onNavigate('chat', 'Tell me about RailGuard AI')}
                className="w-full text-xs font-semibold bg-slate-800 hover:bg-blue-600 text-slate-200 hover:text-white py-2.5 rounded-xl transition-all"
              >
                Ask Assistant About RailGuard
              </button>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between hover:border-blue-500/50 transition-all">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 mb-4">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-white">BrandGuard AI</h3>
                <p className="text-xs text-sky-400 font-medium mb-3">Brand Compliance Validator</p>
                <p className="text-slate-400 text-xs leading-relaxed mb-4">
                  Evaluates marketing images and PDF guidelines against brand standards to compute adherence scores.
                </p>
              </div>
              <button
                onClick={() => onNavigate('chat', 'Tell me about BrandGuard AI')}
                className="w-full text-xs font-semibold bg-slate-800 hover:bg-blue-600 text-slate-200 hover:text-white py-2.5 rounded-xl transition-all"
              >
                Ask Assistant About BrandGuard
              </button>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between hover:border-blue-500/50 transition-all">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4">
                  <CloudSun className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-white">Weather App</h3>
                <p className="text-xs text-sky-400 font-medium mb-3">Weather & Maps Intelligence</p>
                <p className="text-slate-400 text-xs leading-relaxed mb-4">
                  Feature-rich weather intelligence application with Google Maps API integration, AQI tracking, and 7-day forecasts.
                </p>
              </div>
              <button
                onClick={() => onNavigate('chat', 'Tell me about Weather App')}
                className="w-full text-xs font-semibold bg-slate-800 hover:bg-blue-600 text-slate-200 hover:text-white py-2.5 rounded-xl transition-all"
              >
                Ask Assistant About Weather App
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
