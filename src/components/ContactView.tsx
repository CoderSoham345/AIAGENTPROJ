import React, { useState } from 'react';
import { Mail, Github, Linkedin, MapPin, Send, CheckCircle2, MessageSquare, Sparkles } from 'lucide-react';
import { PORTFOLIO_INFO } from '../data/knowledge';

interface ContactViewProps {
  onNavigateToChat: (prompt: string) => void;
}

export const ContactView: React.FC<ContactViewProps> = ({ onNavigateToChat }) => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill in all required fields.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">Get in Touch</h1>
        <p className="text-slate-400 text-sm mt-1">
          Have a project inquiry, collaboration proposal, or technical question? Send a message directly to Soham.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Info Sidebar */}
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6">
            <h2 className="font-display font-bold text-lg text-white">Contact Information</h2>

            <a
              href={`mailto:${PORTFOLIO_INFO.contact.email}`}
              className="flex items-center gap-3.5 p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-blue-500/40 text-slate-200 transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-sky-400 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="truncate">
                <div className="text-[10px] text-slate-400 font-medium">Email Address</div>
                <div className="text-xs font-semibold text-white group-hover:text-sky-400 truncate">
                  {PORTFOLIO_INFO.contact.email}
                </div>
              </div>
            </a>

            <a
              href={PORTFOLIO_INFO.contact.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3.5 p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-blue-500/40 text-slate-200 transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-sky-400 flex items-center justify-center shrink-0">
                <Github className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] text-slate-400 font-medium">GitHub Repository</div>
                <div className="text-xs font-semibold text-white group-hover:text-sky-400">
                  CoderSoham345
                </div>
              </div>
            </a>

            <a
              href={PORTFOLIO_INFO.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3.5 p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-blue-500/40 text-slate-200 transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-sky-400 flex items-center justify-center shrink-0">
                <Linkedin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] text-slate-400 font-medium">LinkedIn Profile</div>
                <div className="text-xs font-semibold text-white group-hover:text-sky-400">
                  Soham Gonbhare
                </div>
              </div>
            </a>

            <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-slate-950 border border-slate-800 text-slate-200">
              <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-sky-400 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] text-slate-400 font-medium">Location</div>
                <div className="text-xs font-semibold text-white">{PORTFOLIO_INFO.contact.location}</div>
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigateToChat('How can I contact Soham or discuss a project?')}
            className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-blue-500/40 text-sky-400 py-3 rounded-2xl transition-all text-xs font-semibold"
          >
            <Sparkles className="w-4 h-4" />
            <span>Ask AI Assistant About Contact</span>
          </button>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8">
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="font-display font-bold text-2xl text-white">Message Sent Successfully!</h2>
              <p className="text-slate-400 text-xs sm:text-sm max-w-md mx-auto">
                Thank you for reaching out, {formData.name}. Soham will get back to you shortly at {formData.email}.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: '', email: '', subject: '', message: '' });
                }}
                className="mt-4 bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs px-5 py-2.5 rounded-xl transition-all"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="font-display font-bold text-xl text-white mb-2">Send a Direct Message</h2>

              {error && (
                <div className="bg-rose-950/40 border border-rose-800/60 text-rose-200 text-xs p-3 rounded-xl">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/60"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">Your Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/60"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Subject</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="AI Project Collaboration Inquiry"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/60"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Message *</label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Hi Soham, I saw your RailGuard AI project and would love to discuss..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/60"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs py-3 rounded-xl shadow-lg shadow-blue-600/20 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
