import React, { useState } from 'react';
import { ShieldAlert, RefreshCw, Cpu, Database, CheckCircle2, Sliders, Activity } from 'lucide-react';

export const AdminConsole: React.FC = () => {
  const [retraining, setRetraining] = useState(false);
  const [retrainSuccess, setRetrainSuccess] = useState(false);

  const handleTriggerRetrain = () => {
    setRetraining(true);
    setTimeout(() => {
      setRetraining(false);
      setRetrainSuccess(true);
      setTimeout(() => setRetrainSuccess(false), 4000);
    }, 2500);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl border border-rose-500/30 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-rose-400" />
            System Administration & ML Governance Console
          </h2>
          <p className="text-xs text-slate-400">
            Monitor model drift metrics, trigger asynchronous model retraining, manage career taxonomy weights, and inspect security audit logs.
          </p>
        </div>

        <button
          onClick={handleTriggerRetrain}
          disabled={retraining}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-indigo-600 hover:from-rose-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-rose-600/25 flex items-center space-x-2 transition-all"
        >
          <RefreshCw className={`w-4 h-4 ${retraining ? 'animate-spin' : ''}`} />
          <span>{retraining ? 'Retraining Model Vectors...' : 'Trigger Model Retraining'}</span>
        </button>
      </div>

      {retrainSuccess && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>Model retrained successfully! Version upgraded to v2.4.2 (Validation Loss: 0.042).</span>
        </div>
      )}

      {/* Model Health Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card p-5 rounded-2xl space-y-2 border border-slate-800">
          <div className="flex justify-between items-center text-slate-400 text-xs font-bold">
            <span>Active Model Version</span>
            <Cpu className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-xl font-extrabold text-white">XGB-Hybrid-v2.4</div>
          <span className="text-[11px] text-emerald-400 font-semibold">Inference Latency: 1.12s</span>
        </div>

        <div className="glass-card p-5 rounded-2xl space-y-2 border border-slate-800">
          <div className="flex justify-between items-center text-slate-400 text-xs font-bold">
            <span>Vector Index Size</span>
            <Database className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-xl font-extrabold text-white">45 Roles / 1,240 Skills</div>
          <span className="text-[11px] text-cyan-300 font-semibold">FAISS Index Health: 100%</span>
        </div>

        <div className="glass-card p-5 rounded-2xl space-y-2 border border-slate-800">
          <div className="flex justify-between items-center text-slate-400 text-xs font-bold">
            <span>Model Drift Threshold</span>
            <Activity className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-xl font-extrabold text-emerald-400">0.038 (Optimal)</div>
          <span className="text-[11px] text-slate-400">Drift Check: Daily @ 00:00 UTC</span>
        </div>
      </div>

      {/* Weight Tuning & Audit Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Model Weight Parameters */}
        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Sliders className="w-4 h-4 text-indigo-400" />
            Recommendation Component Weights
          </h3>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-slate-300">Technical Skill Weight</span>
                <span className="text-indigo-400">40%</span>
              </div>
              <input type="range" min="10" max="60" value="40" readOnly className="w-full accent-indigo-500" />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-slate-300">Aptitude & Logical Weight</span>
                <span className="text-indigo-400">25%</span>
              </div>
              <input type="range" min="10" max="60" value="25" readOnly className="w-full accent-indigo-500" />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-slate-300">Academic CGPA Weight</span>
                <span className="text-indigo-400">20%</span>
              </div>
              <input type="range" min="10" max="60" value="20" readOnly className="w-full accent-indigo-500" />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-slate-300">Psychometric Personality Weight</span>
                <span className="text-indigo-400">15%</span>
              </div>
              <input type="range" min="10" max="60" value="15" readOnly className="w-full accent-indigo-500" />
            </div>
          </div>
        </div>

        {/* Audit Log Stream */}
        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">System Security & Audit Stream</h3>

          <div className="space-y-2 font-mono text-[11px]">
            <div className="p-2.5 rounded bg-slate-950 border border-slate-800 text-slate-300 flex justify-between">
              <span>[2026-08-01 17:02:14] AUTH: User STU-89412 logged in (OAuth2)</span>
              <span className="text-emerald-400">OK</span>
            </div>
            <div className="p-2.5 rounded bg-slate-950 border border-slate-800 text-slate-300 flex justify-between">
              <span>[2026-08-01 17:03:01] INFERENCE: Rec model executed for STU-89412</span>
              <span className="text-indigo-400">1.12s</span>
            </div>
            <div className="p-2.5 rounded bg-slate-950 border border-slate-800 text-slate-300 flex justify-between">
              <span>[2026-08-01 17:03:45] COUNSELOR: Advisory note recorded by ID-502</span>
              <span className="text-cyan-400">SAVED</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
