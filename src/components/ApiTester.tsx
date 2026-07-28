import React, { useState } from 'react';
import { Terminal, Play, Copy, Check, Send, Activity, Info, FileCode } from 'lucide-react';

export const ApiTester: React.FC = () => {
  const [selectedEndpoint, setSelectedEndpoint] = useState<'info' | 'health' | 'chat'>('chat');
  const [requestPayload, setRequestPayload] = useState('{\n  "message": "Tell me about Soham\'s RailGuard AI project"\n}');
  const [responseOutput, setResponseOutput] = useState<string | null>(null);
  const [responseStatus, setResponseStatus] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const executeApiCall = async () => {
    setLoading(true);
    setResponseOutput(null);
    setResponseStatus(null);

    try {
      let url = '/chat';
      let method = 'POST';
      let body: any = undefined;

      if (selectedEndpoint === 'health') {
        url = '/health';
        method = 'GET';
      } else if (selectedEndpoint === 'info') {
        url = '/api/info';
        method = 'GET';
      } else if (selectedEndpoint === 'chat') {
        url = '/chat';
        method = 'POST';
        body = requestPayload;
      }

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body,
      });

      setResponseStatus(res.status);
      const data = await res.json();
      setResponseOutput(JSON.stringify(data, null, 2));
    } catch (err: any) {
      setResponseStatus(500);
      setResponseOutput(JSON.stringify({ error: err.message }, null, 2));
    } finally {
      setLoading(false);
    }
  };

  const copyResponse = () => {
    if (!responseOutput) return;
    navigator.clipboard.writeText(responseOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-8 space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
            <Terminal className="w-4 h-4" />
          </div>
          <h2 className="font-display font-bold text-xl text-white">Interactive API Tester</h2>
        </div>
        <p className="text-xs text-slate-400">
          Test the backend FastAPI / Express endpoints live in the browser.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Request Panel */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Select Endpoint</h3>

            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setSelectedEndpoint('chat')}
                className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                  selectedEndpoint === 'chat'
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-md shadow-indigo-600/20'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Send className="w-3.5 h-3.5" />
                <span>POST /chat</span>
              </button>

              <button
                onClick={() => setSelectedEndpoint('health')}
                className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                  selectedEndpoint === 'health'
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-md shadow-indigo-600/20'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Activity className="w-3.5 h-3.5" />
                <span>GET /health</span>
              </button>

              <button
                onClick={() => setSelectedEndpoint('info')}
                className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                  selectedEndpoint === 'info'
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-md shadow-indigo-600/20'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Info className="w-3.5 h-3.5" />
                <span>GET /api/info</span>
              </button>
            </div>

            {selectedEndpoint === 'chat' && (
              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
                  <FileCode className="w-3.5 h-3.5 text-indigo-400" /> Request JSON Payload
                </label>
                <textarea
                  value={requestPayload}
                  onChange={(e) => setRequestPayload(e.target.value)}
                  rows={6}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs font-mono text-emerald-300 focus:outline-none focus:border-indigo-500/60"
                />
              </div>
            )}
          </div>

          <button
            onClick={executeApiCall}
            disabled={loading}
            className="w-full mt-6 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs py-2.5 rounded-xl transition-all shadow-md shadow-indigo-600/20 disabled:opacity-50"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{loading ? 'Executing Request...' : 'Send API Request'}</span>
          </button>
        </div>

        {/* Response Output Panel */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Response Output</h3>
              {responseStatus !== null && (
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    responseStatus === 200
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                  }`}
                >
                  Status {responseStatus}
                </span>
              )}
            </div>

            {responseOutput && (
              <button
                onClick={copyResponse}
                className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1 bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            )}
          </div>

          <div className="flex-1 bg-slate-950 border border-slate-800 rounded-xl p-4 overflow-x-auto min-h-[220px]">
            {loading ? (
              <div className="h-full flex items-center justify-center text-xs text-slate-500 font-mono">
                Running API query...
              </div>
            ) : responseOutput ? (
              <pre className="text-xs font-mono text-slate-200 whitespace-pre-wrap">{responseOutput}</pre>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-slate-600 font-mono">
                Click "Send API Request" to see server response output
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
