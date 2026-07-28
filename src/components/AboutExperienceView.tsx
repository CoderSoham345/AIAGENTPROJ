import React from 'react';
import { Briefcase, GraduationCap, Award, Sparkles, CheckCircle2, User, BookOpen } from 'lucide-react';
import { PORTFOLIO_INFO, EXPERIENCE_TIMELINE } from '../data/knowledge';

interface AboutExperienceViewProps {
  onNavigateToChat: (prompt: string) => void;
}

export const AboutExperienceView: React.FC<AboutExperienceViewProps> = ({ onNavigateToChat }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Overview Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-800 pb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-sky-400 p-0.5 shadow-xl shadow-blue-600/20">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center font-display font-extrabold text-xl text-sky-400">
                SG
              </div>
            </div>
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">{PORTFOLIO_INFO.name}</h1>
              <p className="text-xs sm:text-sm text-sky-400 font-medium">{PORTFOLIO_INFO.role}</p>
            </div>
          </div>

          <button
            onClick={() => onNavigateToChat('Summarize Soham\'s background and key experience')}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-blue-600/20 shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            <span>Ask AI Agent About Me</span>
          </button>
        </div>

        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          {PORTFOLIO_INFO.about}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl flex items-center gap-3">
            <GraduationCap className="w-6 h-6 text-sky-400 shrink-0" />
            <div>
              <div className="text-xs font-bold text-white">Degree</div>
              <div className="text-xs text-slate-400">B.E. Electronics & ECS</div>
            </div>
          </div>

          <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl flex items-center gap-3">
            <Briefcase className="w-6 h-6 text-blue-400 shrink-0" />
            <div>
              <div className="text-xs font-bold text-white">Specialization</div>
              <div className="text-xs text-slate-400">AI Agents & FastAPI</div>
            </div>
          </div>

          <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl flex items-center gap-3">
            <Award className="w-6 h-6 text-indigo-400 shrink-0" />
            <div>
              <div className="text-xs font-bold text-white">Key Projects</div>
              <div className="text-xs text-slate-400">RailGuard AI, BrandGuard AI</div>
            </div>
          </div>
        </div>
      </div>

      {/* Experience & Education Timeline */}
      <div className="space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <BookOpen className="w-6 h-6 text-sky-400" />
          <h2 className="font-display text-2xl font-bold text-white">Experience & Milestone Timeline</h2>
        </div>

        <div className="relative border-l-2 border-slate-800 ml-4 space-y-8 pl-6 sm:pl-8">
          {EXPERIENCE_TIMELINE.map((exp) => (
            <div key={exp.id} className="relative group">
              {/* Dot indicator */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-blue-600 border-4 border-slate-950 shadow-md shadow-blue-600/30" />

              <div className="bg-slate-900 border border-slate-800 hover:border-blue-500/40 rounded-2xl p-6 transition-all shadow-lg space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="font-display text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
                    {exp.title}
                  </h3>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-500/10 text-sky-400 border border-blue-500/20 w-max">
                    {exp.period}
                  </span>
                </div>

                <p className="text-xs font-bold text-indigo-400">{exp.organization}</p>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">{exp.description}</p>

                <div className="pt-2">
                  <ul className="space-y-1">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx} className="text-xs text-slate-400 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
