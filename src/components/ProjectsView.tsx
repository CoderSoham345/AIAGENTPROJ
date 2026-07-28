import React, { useState } from 'react';
import { Search, ShieldAlert, CheckCircle2, CloudSun, Code, ExternalLink, Github, Sparkles, Filter } from 'lucide-react';
import { PROJECTS_DATA } from '../data/knowledge';
import { Project, PageView } from '../types';

interface ProjectsViewProps {
  onNavigateToChat: (prompt: string) => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({ onNavigateToChat }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'AI', 'Web', 'Python', 'React', 'FastAPI'];

  const getIcon = (name: string) => {
    switch (name) {
      case 'ShieldAlert':
        return <ShieldAlert className="w-6 h-6 text-sky-400" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-6 h-6 text-sky-400" />;
      case 'CloudSun':
        return <CloudSun className="w-6 h-6 text-sky-400" />;
      default:
        return <Code className="w-6 h-6 text-sky-400" />;
    }
  };

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    const matchesCategory =
      selectedCategory === 'All' ||
      project.category === selectedCategory ||
      project.tags.includes(selectedCategory);

    const matchesSearch =
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">Soham's AI & Web Projects</h1>
          <p className="text-slate-400 text-sm mt-1">
            Production-grade applications built with Python, OpenAI Agents SDK, FastAPI, and React.
          </p>
        </div>

        {/* Search bar */}
        <div className="relative min-w-[260px]">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects or stack..."
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500/50"
          />
        </div>
      </div>

      {/* Categories Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <Filter className="w-4 h-4 text-slate-500 shrink-0 mr-1" />
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              selectedCategory === cat
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredProjects.map((project: Project) => (
          <div
            key={project.id}
            className="group bg-slate-900 border border-slate-800 hover:border-blue-500/50 rounded-3xl p-6 transition-all flex flex-col justify-between shadow-xl hover:shadow-blue-500/10"
          >
            <div>
              {/* Header icon badge */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center group-hover:bg-blue-950/60 group-hover:border-blue-500/30 transition-colors">
                  {getIcon(project.iconName)}
                </div>

                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-blue-500/10 text-sky-400 border border-blue-500/20">
                  {project.category}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-white group-hover:text-sky-300 transition-colors">
                {project.name}
              </h3>
              <p className="text-xs font-medium text-sky-400 mt-1">{project.tagline}</p>
              <p className="text-slate-400 text-xs mt-3 leading-relaxed">{project.description}</p>

              {/* Key Features */}
              <div className="mt-5 space-y-2">
                <p className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">Key Highlights:</p>
                <ul className="space-y-1.5">
                  {project.features.map((feat, idx) => (
                    <li key={idx} className="text-xs text-slate-400 flex items-start gap-2">
                      <span className="text-sky-400 mt-0.5">•</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer tags and links */}
            <div className="mt-6 pt-5 border-t border-slate-800">
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-medium bg-slate-950 text-slate-300 border border-slate-800 px-2.5 py-1 rounded-lg"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2 mb-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 py-2 rounded-xl transition-all"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Code</span>
                  </a>
                )}
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white py-2 rounded-xl transition-all shadow-md shadow-blue-600/20"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Demo</span>
                  </a>
                )}
              </div>

              <button
                onClick={() => onNavigateToChat(`Explain ${project.name} in detail, including features and tech stack`)}
                className="w-full flex items-center justify-center gap-2 text-xs font-medium text-sky-400 hover:text-white bg-sky-500/10 hover:bg-sky-600 border border-sky-500/20 py-2 rounded-xl transition-all"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ask AI Assistant About This Project</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-16 bg-slate-900 border border-slate-800 rounded-3xl">
          <p className="text-slate-400 text-sm">No projects found matching your query.</p>
        </div>
      )}
    </div>
  );
};
