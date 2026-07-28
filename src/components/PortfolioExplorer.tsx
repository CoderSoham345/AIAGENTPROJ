import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, CloudSun, Code, FileText, User, Sparkles, MessageSquare, ExternalLink, Award } from 'lucide-react';
import { PORTFOLIO_INFO, PROJECTS_DATA, SKILLS_CATEGORIES } from '../data/knowledge';

interface PortfolioExplorerProps {
  onAskAgent: (prompt: string) => void;
}

export const PortfolioExplorer: React.FC<PortfolioExplorerProps> = ({ onAskAgent }) => {
  const [activeSection, setActiveSection] = useState<'about' | 'projects' | 'skills' | 'resume'>('projects');

  const getIcon = (name: string) => {
    switch (name) {
      case 'ShieldAlert':
        return <ShieldAlert className="w-6 h-6 text-indigo-400" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-6 h-6 text-indigo-400" />;
      case 'CloudSun':
        return <CloudSun className="w-6 h-6 text-indigo-400" />;
      default:
        return <Code className="w-6 h-6 text-indigo-400" />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-8 space-y-8">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950/60 via-slate-900 to-slate-900 border border-slate-800 p-6 sm:p-10">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-3">
              <Sparkles className="w-3.5 h-3.5" /> Electronics & CS Engineering
            </span>
            <h2 className="text-2xl sm:text-4xl font-display font-bold text-white tracking-tight">
              {PORTFOLIO_INFO.name}
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
              {PORTFOLIO_INFO.tagline}
            </p>
          </div>

          <button
            onClick={() => onAskAgent(`Tell me about ${PORTFOLIO_INFO.name} and his background`)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-all shadow-lg shadow-indigo-600/20 shrink-0"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Ask AI Agent About Me</span>
          </button>
        </div>
      </div>

      {/* Sub-navigation */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3 overflow-x-auto">
        <button
          onClick={() => setActiveSection('projects')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
            activeSection === 'projects'
              ? 'bg-slate-800 text-indigo-400 border border-slate-700'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <Code className="w-4 h-4" />
          <span>Projects ({PROJECTS_DATA.length})</span>
        </button>

        <button
          onClick={() => setActiveSection('skills')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
            activeSection === 'skills'
              ? 'bg-slate-800 text-indigo-400 border border-slate-700'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Skills & Stack</span>
        </button>

        <button
          onClick={() => setActiveSection('about')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
            activeSection === 'about'
              ? 'bg-slate-800 text-indigo-400 border border-slate-700'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <User className="w-4 h-4" />
          <span>About Soham</span>
        </button>

        <button
          onClick={() => setActiveSection('resume')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
            activeSection === 'resume'
              ? 'bg-slate-800 text-indigo-400 border border-slate-700'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Resume</span>
        </button>
      </div>

      {/* Projects Section */}
      {activeSection === 'projects' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROJECTS_DATA.map((project) => (
            <div
              key={project.id}
              className="group bg-slate-900/90 border border-slate-800 hover:border-indigo-500/50 rounded-2xl p-6 transition-all flex flex-col justify-between hover:shadow-xl hover:shadow-indigo-500/5"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center mb-4 group-hover:bg-indigo-950/50 group-hover:border-indigo-500/30 transition-colors">
                  {getIcon(project.iconName)}
                </div>

                <h3 className="font-display text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                  {project.name}
                </h3>
                <p className="text-xs font-medium text-indigo-400 mt-1">{project.tagline}</p>

                <p className="text-slate-400 text-xs mt-3 leading-relaxed">
                  {project.description}
                </p>

                <div className="mt-4 space-y-1.5">
                  <p className="text-[11px] font-semibold text-slate-300">Key Features:</p>
                  <ul className="space-y-1">
                    {project.features.map((feat, idx) => (
                      <li key={idx} className="text-xs text-slate-400 flex items-start gap-1.5">
                        <span className="text-indigo-400 mt-0.5">•</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80">
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] bg-slate-800 text-slate-300 border border-slate-700/60 px-2 py-0.5 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => onAskAgent(`Explain ${project.name} in detail, including features and tech stack`)}
                  className="w-full flex items-center justify-center gap-2 text-xs font-medium text-indigo-400 hover:text-white bg-indigo-500/10 hover:bg-indigo-600 border border-indigo-500/20 py-2 rounded-xl transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Ask AI Agent About {project.name}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Skills Section */}
      {activeSection === 'skills' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {SKILLS_CATEGORIES.map((cat, idx) => (
            <div key={idx} className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6">
              <h3 className="font-display font-bold text-base text-white mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-indigo-400" />
                <span>{cat.category}</span>
              </h3>

              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, sIdx) => (
                  <button
                    key={sIdx}
                    onClick={() => onAskAgent(`How does Soham use ${skill} in his projects?`)}
                    className="text-xs bg-slate-800 hover:bg-indigo-950 hover:text-indigo-300 border border-slate-700 hover:border-indigo-500/40 text-slate-200 px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5"
                  >
                    <span>{skill}</span>
                    <ExternalLink className="w-3 h-3 text-slate-500" />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* About Section */}
      {activeSection === 'about' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold font-display">
              SG
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-white">{PORTFOLIO_INFO.name}</h3>
              <p className="text-xs text-indigo-400">{PORTFOLIO_INFO.role}</p>
            </div>
          </div>

          <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
            <p>
              Soham is an Electronics and Computer Science Engineering student with a deep passion for designing and building AI-first products.
            </p>
            <p>
              His core focus spans Artificial Intelligence, Machine Learning, Python, React, FastAPI, and the OpenAI / Gemini Agents SDK. He enjoys turning complex research into real-world software applications.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-800 flex justify-end">
            <button
              onClick={() => onAskAgent('Summarize Soham\'s background and key passions')}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs px-4 py-2 rounded-xl transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>Ask Agent for Background Summary</span>
            </button>
          </div>
        </div>
      )}

      {/* Resume Section */}
      {activeSection === 'resume' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h3 className="font-display text-xl font-bold text-white">Soham Gonbhare - Resume</h3>
              <p className="text-xs text-slate-400">Knowledge Base file: knowledge/resume.txt</p>
            </div>

            <button
              onClick={() => onAskAgent('Read Soham\'s complete resume')}
              className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-3 py-2 rounded-xl transition-all"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Ask Agent to Read Resume</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5">
              <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2">Education</h4>
              <p className="text-sm font-medium text-white">{PORTFOLIO_INFO.resume.education}</p>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5">
              <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2">Featured Projects</h4>
              <div className="flex flex-wrap gap-2">
                {PORTFOLIO_INFO.resume.projects.map((p, idx) => (
                  <span key={idx} className="text-xs bg-slate-800 text-slate-200 px-2.5 py-1 rounded-md">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
