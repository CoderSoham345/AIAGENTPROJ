import React, { useState } from 'react';
import { Mail, Github, Linkedin, MapPin, Send, CheckCircle2, Sparkles, User, Tag, MessageSquare, Loader2, AlertCircle, Clock, ShieldCheck } from 'lucide-react';
import { PORTFOLIO_INFO } from '../data/knowledge';

interface ContactViewProps {
  onNavigateToChat: (prompt: string) => void;
}

export const ContactView: React.FC<ContactViewProps> = ({ onNavigateToChat }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedTime, setSubmittedTime] = useState('');

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const getFieldError = (field: keyof typeof formData) => {
    if (!touched[field]) return '';
    const val = formData[field].trim();
    if (field === 'name' && !val) return 'Full Name is required.';
    if (field === 'email') {
      if (!val) return 'Email Address is required.';
      if (!validateEmail(val)) return 'Please enter a valid email address.';
    }
    if (field === 'message' && !val) return 'Message cannot be empty.';
    return '';
  };

  const isFormValid =
    formData.name.trim().length > 0 &&
    validateEmail(formData.email) &&
    formData.message.trim().length > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });

    if (!isFormValid) {
      setErrorMessage('Please fix the errors in the form before submitting.');
      return;
    }

    setLoading(true);
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to send message. Please try again.');
      }

      setSubmitted(true);
      setSubmittedTime(data.timestamp ? new Date(data.timestamp).toLocaleString() : new Date().toLocaleString());
    } catch (err: any) {
      console.error('Contact Form Submit Error:', err);
      setErrorMessage(err.message || 'Network error occurred. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTouched({});
    setSubmitted(false);
    setErrorMessage('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Page Title & Intro */}
      <div className="border-b border-slate-800 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-sky-400 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Direct Messaging & Collaboration</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Contact Me
          </h1>
          <p className="text-slate-400 text-sm mt-1 max-w-2xl">
            Have a project inquiry, collaboration proposal, or technical question? Fill out the form below or reach out directly to Soham Gonbhare. Every message is delivered straight to <span className="text-sky-400 font-medium">sohamgonbhare13@gmail.com</span>.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-900/80 border border-slate-800 rounded-xl px-3 py-2 shrink-0">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Encrypted & Spam Protected</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Contact Cards & Info */}
        <div className="space-y-6">
          <div className="bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-3xl p-6 space-y-5 shadow-xl">
            <h2 className="font-display font-bold text-lg text-white flex items-center gap-2">
              <Mail className="w-5 h-5 text-sky-400" />
              <span>Contact Information</span>
            </h2>

            <p className="text-xs text-slate-400 leading-relaxed">
              Feel free to connect via email, GitHub, or LinkedIn. I am always open to discussing new AI projects, software development roles, or technical challenges.
            </p>

            <div className="space-y-3 pt-2">
              <a
                href={`mailto:${PORTFOLIO_INFO.contact.email}`}
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800/80 hover:border-blue-500/50 hover:bg-slate-950/90 text-slate-200 transition-all group shadow-inner"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-sky-400 flex items-center justify-center shrink-0 border border-blue-500/20 group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="truncate">
                  <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Email Address</div>
                  <div className="text-xs font-semibold text-white group-hover:text-sky-400 truncate">
                    {PORTFOLIO_INFO.contact.email}
                  </div>
                </div>
              </a>

              <a
                href={PORTFOLIO_INFO.contact.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800/80 hover:border-blue-500/50 hover:bg-slate-950/90 text-slate-200 transition-all group shadow-inner"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-sky-400 flex items-center justify-center shrink-0 border border-blue-500/20 group-hover:scale-105 transition-transform">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">GitHub Profile</div>
                  <div className="text-xs font-semibold text-white group-hover:text-sky-400">
                    CoderSoham345
                  </div>
                </div>
              </a>

              <a
                href={PORTFOLIO_INFO.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800/80 hover:border-blue-500/50 hover:bg-slate-950/90 text-slate-200 transition-all group shadow-inner"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-sky-400 flex items-center justify-center shrink-0 border border-blue-500/20 group-hover:scale-105 transition-transform">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">LinkedIn</div>
                  <div className="text-xs font-semibold text-white group-hover:text-sky-400">
                    Soham Gonbhare
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800/80 text-slate-200 shadow-inner">
                <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-sky-400 flex items-center justify-center shrink-0 border border-blue-500/20">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Location</div>
                  <div className="text-xs font-semibold text-white">{PORTFOLIO_INFO.contact.location}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-950/40 via-slate-900/80 to-slate-900 border border-blue-500/20 rounded-3xl p-6 space-y-3 shadow-lg">
            <h3 className="font-display font-bold text-sm text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-sky-400" />
              <span>Ask AI Agent About Soham</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Want to ask Soham's AI Assistant about his availability, contact preferences, or project workflow?
            </p>
            <button
              onClick={() => onNavigateToChat('How can I contact Soham or discuss a project?')}
              className="w-full flex items-center justify-center gap-2 bg-slate-950 hover:bg-slate-900 border border-blue-500/30 hover:border-blue-500/60 text-sky-400 py-2.5 rounded-xl transition-all text-xs font-semibold shadow"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ask AI Assistant</span>
            </button>
          </div>
        </div>

        {/* Right Column: Glassmorphism Form / Success State */}
        <div className="lg:col-span-2 bg-slate-900/80 backdrop-blur-md border border-slate-800/90 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          {/* Subtle Ambient Glow */}
          <div className="absolute -top-24 -right-24 w-60 h-60 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

          {submitted ? (
            <div className="text-center py-10 space-y-6 relative z-10 animate-fade-in">
              <div className="w-20 h-20 rounded-3xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/10">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h2 className="font-display font-bold text-2xl text-white">Message Sent Successfully!</h2>
                <p className="text-slate-300 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="text-sky-400 font-semibold">{formData.name}</span>! Your enquiry has been received and forwarded to <span className="text-white font-medium">sohamgonbhare13@gmail.com</span>.
                </p>
              </div>

              {/* Summary Box */}
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-left max-w-lg mx-auto space-y-2 text-xs">
                <div className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="w-3 h-3 text-sky-400" />
                  <span>Submission Summary • {submittedTime}</span>
                </div>
                <div className="text-slate-300">
                  <span className="text-slate-500 font-medium">From:</span> {formData.name} ({formData.email})
                </div>
                {formData.subject && (
                  <div className="text-slate-300">
                    <span className="text-slate-500 font-medium">Subject:</span> {formData.subject}
                  </div>
                )}
                <div className="text-slate-400 pt-1 border-t border-slate-800/80 whitespace-pre-wrap italic bg-slate-900/50 p-2.5 rounded-xl mt-1">
                  "{formData.message}"
                </div>
              </div>

              <button
                onClick={handleReset}
                className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs px-6 py-3 rounded-xl transition-all shadow-md hover:shadow-lg"
              >
                <Send className="w-4 h-4 text-sky-400" />
                <span>Send Another Message</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 relative z-10" noValidate>
              <div className="border-b border-slate-800/80 pb-4">
                <h2 className="font-display font-bold text-xl text-white">Send a Direct Message</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Complete the fields below. Every inquiry is delivered directly to Soham's inbox.
                </p>
              </div>

              {errorMessage && (
                <div className="bg-rose-950/50 border border-rose-800/80 text-rose-200 text-xs p-3.5 rounded-xl flex items-start gap-2.5 shadow">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="font-semibold text-rose-300">Submission Error</div>
                    <div className="text-[11px] text-rose-200/90">{errorMessage}</div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-sky-400" />
                      Full Name <span className="text-rose-400">*</span>
                    </span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    onBlur={() => handleBlur('name')}
                    placeholder="e.g. John Doe"
                    className={`w-full bg-slate-950/90 border ${
                      getFieldError('name') ? 'border-rose-500/80 focus:border-rose-500' : 'border-slate-800 focus:border-blue-500/70'
                    } rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-all`}
                  />
                  {getFieldError('name') && (
                    <p className="text-[11px] text-rose-400 font-medium">{getFieldError('name')}</p>
                  )}
                </div>

                {/* Email Address */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-sky-400" />
                      Email Address <span className="text-rose-400">*</span>
                    </span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    onBlur={() => handleBlur('email')}
                    placeholder="e.g. john@example.com"
                    className={`w-full bg-slate-950/90 border ${
                      getFieldError('email') ? 'border-rose-500/80 focus:border-rose-500' : 'border-slate-800 focus:border-blue-500/70'
                    } rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-all`}
                  />
                  {getFieldError('email') && (
                    <p className="text-[11px] text-rose-400 font-medium">{getFieldError('email')}</p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-sky-400" />
                  Subject
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. AI Project Collaboration Inquiry"
                  className="w-full bg-slate-950/90 border border-slate-800 focus:border-blue-500/70 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-all"
                />
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-sky-400" />
                    Message <span className="text-rose-400">*</span>
                  </span>
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  onBlur={() => handleBlur('message')}
                  placeholder="Hi Soham, I saw your RailGuard AI project and would love to discuss a potential software engineering role or project..."
                  className={`w-full bg-slate-950/90 border ${
                    getFieldError('message') ? 'border-rose-500/80 focus:border-rose-500' : 'border-slate-800 focus:border-blue-500/70'
                  } rounded-xl p-3.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-all`}
                />
                {getFieldError('message') && (
                  <p className="text-[11px] text-rose-400 font-medium">{getFieldError('message')}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold text-xs py-3.5 rounded-xl shadow-lg shadow-blue-600/20 transition-all active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Sending Enquiry...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
