import React from 'react';
import { Award, Code2, Cpu, Database, Server, Terminal, Sparkles, CheckCircle } from 'lucide-react';
import { SKILLS_CATEGORIES } from '../data/knowledge';

interface SkillsViewProps {
  onNavigateToChat: (prompt: string) => void;
}

export const SkillsView: React.FC<SkillsViewProps> = ({ onNavigateToChat }) => {
  const getCategoryIcon = (category: string) => {
    if (category.includes('AI')) return <Cpu className="w-5 h-5 text-sky-400" />;
    if (category.includes('Backend')) return <Server className="w-5 h-5 text-sky-400" />;
    if (category.includes('Frontend')) return <Code2 className="w-5 h-5 text-sky-400" />;
    return <Terminal className="w-5 h-5 text-sky-400" />;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-sky-400 border border-blue-500/20 text-xs font-semibold mb-3">
          <Award className="w-3.5 h-3.5" /> Technical Mastery & Core Competencies
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">Soham's Skill Matrix</h1>
        <p className="text-slate-400 text-sm mt-1 max-w-2xl">
          Comprehensive breakdown of technical stack spanning AI Agent architecture, Machine Learning, Python, FastAPI, and Modern React.
        </p>
      </div>

      {/* Top Quick Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center">
          <div className="text-3xl font-display font-extrabold text-sky-400">95%</div>
          <div className="text-xs font-medium text-slate-300 mt-1">Python & AI Agents</div>
          <div className="text-[10px] text-slate-500 mt-0.5">Primary Language</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center">
          <div className="text-3xl font-display font-extrabold text-blue-400">92%</div>
          <div className="text-xs font-medium text-slate-300 mt-1">React 19 & Next.js</div>
          <div className="text-[10px] text-slate-500 mt-0.5">Modern Web Applications</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center">
          <div className="text-3xl font-display font-extrabold text-indigo-400">90%</div>
          <div className="text-xs font-medium text-slate-300 mt-1">FastAPI & Express</div>
          <div className="text-[10px] text-slate-500 mt-0.5">REST APIs & Async Servers</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center">
          <div className="text-3xl font-display font-extrabold text-emerald-400">85%</div>
          <div className="text-xs font-medium text-slate-300 mt-1">Machine Learning</div>
          <div className="text-[10px] text-slate-500 mt-0.5">Vision & LLM Agents</div>
        </div>
      </div>

      {/* Categorized Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SKILLS_CATEGORIES.map((cat, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center">
                {getCategoryIcon(cat.category)}
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-white">{cat.category}</h3>
                <p className="text-xs text-slate-400">Proficiency & Practical Experience</p>
              </div>
            </div>

            <div className="space-y-5">
              {cat.skills.map((skill, sIdx) => (
                <div key={sIdx} className="space-y-2">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-200">{skill.name}</span>
                      <span className="text-[10px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full">
                        {skill.experience}
                      </span>
                    </div>
                    <span className="font-bold text-sky-400 font-mono">{skill.level}%</span>
                  </div>

                  {/* Animated Progress Bar */}
                  <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
                    <div
                      className="h-full bg-gradient-to-r from-blue-600 to-sky-400 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => onNavigateToChat(`How does Soham apply ${cat.category} in his portfolio projects?`)}
              className="w-full flex items-center justify-center gap-2 text-xs font-semibold text-sky-400 hover:text-white bg-slate-800 hover:bg-blue-600 border border-slate-700 py-2.5 rounded-xl transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ask AI Agent About {cat.category}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
