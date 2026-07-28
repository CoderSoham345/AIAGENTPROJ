import { useState } from 'react';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { ChatView } from './components/ChatView';
import { ProjectsView } from './components/ProjectsView';
import { SkillsView } from './components/SkillsView';
import { AboutExperienceView } from './components/AboutExperienceView';
import { ResumeView } from './components/ResumeView';
import { ContactView } from './components/ContactView';
import { Footer } from './components/Footer';
import { PageView } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<PageView>('home');
  const [initialPrompt, setInitialPrompt] = useState<string | undefined>(undefined);

  const handleNavigateWithPrompt = (tab: PageView, prompt?: string) => {
    if (prompt) {
      setInitialPrompt(prompt);
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans antialiased selection:bg-blue-600 selection:text-white">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeView onNavigate={(tab, prompt) => handleNavigateWithPrompt(tab, prompt)} />
        )}
        {activeTab === 'chat' && <ChatView initialPrompt={initialPrompt} />}
        {activeTab === 'projects' && (
          <ProjectsView onNavigateToChat={(prompt) => handleNavigateWithPrompt('chat', prompt)} />
        )}
        {activeTab === 'skills' && (
          <SkillsView onNavigateToChat={(prompt) => handleNavigateWithPrompt('chat', prompt)} />
        )}
        {activeTab === 'experience' && (
          <AboutExperienceView onNavigateToChat={(prompt) => handleNavigateWithPrompt('chat', prompt)} />
        )}
        {activeTab === 'resume' && (
          <ResumeView onNavigateToChat={(prompt) => handleNavigateWithPrompt('chat', prompt)} />
        )}
        {activeTab === 'contact' && (
          <ContactView onNavigateToChat={(prompt) => handleNavigateWithPrompt('chat', prompt)} />
        )}
      </main>

      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}

