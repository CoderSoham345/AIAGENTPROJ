import React, { useState } from 'react';
import { Download, FileText, Sparkles, CheckCircle2, GraduationCap, Award, Check } from 'lucide-react';
import { PORTFOLIO_INFO } from '../data/knowledge';

interface ResumeViewProps {
  onNavigateToChat: (prompt: string) => void;
}

export const ResumeView: React.FC<ResumeViewProps> = ({ onNavigateToChat }) => {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadPdf = () => {
    setDownloaded(true);
    // Trigger synthetic file download or print window
    const element = document.createElement('a');
    const file = new Blob([
      `SOHAM GONBHARE - RESUME\n\nRole: ${PORTFOLIO_INFO.role}\n\nEducation: ${PORTFOLIO_INFO.resume.education}\n\nKey Skills:\n- ${PORTFOLIO_INFO.resume.skills.join('\n- ')}\n\nFeatured Projects:\n- RailGuard AI (Railway Safety Inspection)\n- BrandGuard AI (Compliance Validator)\n- Weather App (Weather Intelligence)\n\nEmail: ${PORTFOLIO_INFO.contact.email}\nGitHub: ${PORTFOLIO_INFO.contact.github}\nLinkedIn: ${PORTFOLIO_INFO.contact.linkedin}`
    ], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = 'Soham_Gonbhare_Resume.txt';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">Soham's Official Resume</h1>
          <p className="text-slate-400 text-sm mt-1">
            Knowledge base document parsed by the AI Agent (`knowledge/resume.txt`).
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleDownloadPdf}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-blue-600/20"
          >
            {downloaded ? <Check className="w-4 h-4 text-emerald-300" /> : <Download className="w-4 h-4" />}
            <span>{downloaded ? 'Resume Downloaded!' : 'Download Resume PDF'}</span>
          </button>

          <button
            onClick={() => onNavigateToChat('Read Soham\'s full resume and summarize key achievements')}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-sky-400 font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl border border-slate-700 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Ask AI Agent</span>
          </button>
        </div>
      </div>

      {/* Resume Document Card Mockup */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8">
        {/* Document Header */}
        <div className="border-b border-slate-800 pb-6 flex flex-col sm:flex-row justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">{PORTFOLIO_INFO.name}</h2>
            <p className="text-sm font-medium text-sky-400 mt-0.5">{PORTFOLIO_INFO.role}</p>
            <p className="text-xs text-slate-400 mt-2">{PORTFOLIO_INFO.contact.email} • {PORTFOLIO_INFO.contact.location}</p>
          </div>

          <div className="text-xs text-slate-400 space-y-1">
            <p><strong className="text-slate-200">GitHub:</strong> {PORTFOLIO_INFO.contact.github}</p>
            <p><strong className="text-slate-200">LinkedIn:</strong> {PORTFOLIO_INFO.contact.linkedin}</p>
          </div>
        </div>

        {/* Education Section */}
        <div className="space-y-3">
          <h3 className="font-display text-base font-bold text-sky-400 uppercase tracking-wider flex items-center gap-2">
            <GraduationCap className="w-5 h-5" /> Education
          </h3>
          <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl">
            <p className="text-sm font-bold text-white">{PORTFOLIO_INFO.resume.education}</p>
            <p className="text-xs text-slate-400 mt-1">Specialization in Artificial Intelligence, Embedded Systems, Computer Networks & Software Architecture</p>
          </div>
        </div>

        {/* Technical Skills Section */}
        <div className="space-y-3">
          <h3 className="font-display text-base font-bold text-sky-400 uppercase tracking-wider flex items-center gap-2">
            <Award className="w-5 h-5" /> Core Competencies
          </h3>
          <div className="flex flex-wrap gap-2">
            {PORTFOLIO_INFO.resume.skills.map((skill, idx) => (
              <span key={idx} className="text-xs font-semibold bg-slate-950 text-slate-200 border border-slate-800 px-3 py-1.5 rounded-xl">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Projects Section */}
        <div className="space-y-3">
          <h3 className="font-display text-base font-bold text-sky-400 uppercase tracking-wider flex items-center gap-2">
            <FileText className="w-5 h-5" /> Featured Software Projects
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl">
              <h4 className="text-xs font-bold text-white">RailGuard AI</h4>
              <p className="text-[11px] text-slate-400 mt-1">Railway safety inspection platform with automated hazard detection.</p>
            </div>

            <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl">
              <h4 className="text-xs font-bold text-white">BrandGuard AI</h4>
              <p className="text-[11px] text-slate-400 mt-1">Brand compliance validator evaluating imagery and guidelines.</p>
            </div>

            <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl">
              <h4 className="text-xs font-bold text-white">Weather App</h4>
              <p className="text-[11px] text-slate-400 mt-1">Weather forecasting intelligence with Google Maps integration.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
