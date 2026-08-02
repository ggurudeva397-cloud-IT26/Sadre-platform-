import React, { useState } from 'react';
import { CareerRecommendation } from '../types';
import { Sparkles, Brain, CheckCircle2, AlertTriangle, ArrowRight, DollarSign, TrendingUp, HelpCircle, Layers, BookOpen } from 'lucide-react';

interface RecommendationResultsProps {
  recommendations: CareerRecommendation[];
  onSelectRoadmap: (rec: CareerRecommendation) => void;
}

export const RecommendationResults: React.FC<RecommendationResultsProps> = ({
  recommendations,
  onSelectRoadmap,
}) => {
  const [selectedRecId, setSelectedRecId] = useState<string>(recommendations[0]?.id || '');
  const activeRec = recommendations.find((r) => r.id === selectedRecId) || recommendations[0];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Engine Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-indigo-500/30 bg-gradient-to-r from-slate-900 via-indigo-950/30 to-slate-900 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[11px] font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Hybrid Candidate-Role Match Engine
          </div>
          <h2 className="text-xl font-bold text-white">Top AI Recommended Career Trajectories</h2>
          <p className="text-xs text-slate-300">
            Recommendations derived from vector distance embeddings, gradient boosted match scoring, and SHAP explainability models.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-slate-900/90 border border-slate-800 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300">
          <Brain className="w-4 h-4 text-indigo-400" />
          <span>Active Taxonomy: 45 Roles Evaluated</span>
        </div>
      </div>

      {/* Top 5 Career Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {recommendations.map((rec, index) => {
          const isSelected = rec.id === activeRec.id;
          return (
            <div
              key={rec.id}
              onClick={() => setSelectedRecId(rec.id)}
              className={`glass-card p-5 rounded-2xl cursor-pointer border transition-all relative overflow-hidden ${
                isSelected
                  ? 'border-indigo-500 bg-slate-900/90 shadow-xl shadow-indigo-500/10 ring-2 ring-indigo-500/20'
                  : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-full border border-indigo-500/20">
                  #{index + 1} Rank Match
                </span>
                <span className="text-xs font-extrabold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  {rec.matchPercentage}%
                </span>
              </div>

              <h3 className="text-base font-bold text-white mb-1">{rec.title}</h3>
              <p className="text-xs text-slate-400 mb-3">{rec.industry}</p>

              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <span className="text-slate-400">Confidence: <span className="font-semibold text-slate-200">{(rec.confidenceScore * 100).toFixed(0)}%</span></span>
                <span className="text-indigo-400 font-semibold flex items-center gap-1">
                  Inspect Path →
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Recommendation Breakdown Panel */}
      {activeRec && (
        <div className="glass-card p-6 sm:p-8 rounded-2xl border border-indigo-500/30 space-y-6">
          
          {/* Header & Match Gauge */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center border-b border-slate-800 pb-6">
            <div className="lg:col-span-2 space-y-2">
              <div className="flex items-center space-x-3">
                <h2 className="text-2xl font-bold text-white">{activeRec.title}</h2>
                <span className="text-xs font-semibold text-indigo-300 bg-indigo-500/10 px-3 py-1 rounded-lg border border-indigo-500/20">
                  {activeRec.industry}
                </span>
              </div>
              <p className="text-xs text-slate-400 flex items-center gap-4">
                <span className="flex items-center gap-1 text-emerald-400 font-medium">
                  <TrendingUp className="w-3.5 h-3.5" /> {activeRec.marketGrowth}
                </span>
                <span className="flex items-center gap-1 text-slate-300">
                  <DollarSign className="w-3.5 h-3.5 text-amber-400" /> Avg Base: ${activeRec.salaryRange.avg.toLocaleString()} / yr
                </span>
              </p>
            </div>

            {/* Match Breakdown Sub-scores */}
            <div className="glass-panel p-4 rounded-xl border border-slate-800 grid grid-cols-2 gap-2 text-center">
              <div>
                <span className="text-[10px] uppercase text-slate-400 font-bold block">Technical Fit</span>
                <span className="text-lg font-extrabold text-indigo-400">{activeRec.matchBreakdown.technicalFit}%</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-slate-400 font-bold block">Aptitude Fit</span>
                <span className="text-lg font-extrabold text-cyan-400">{activeRec.matchBreakdown.aptitudeFit}%</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-slate-400 font-bold block">Personality Fit</span>
                <span className="text-lg font-extrabold text-purple-400">{activeRec.matchBreakdown.personalityFit}%</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-slate-400 font-bold block">Academic Fit</span>
                <span className="text-lg font-extrabold text-emerald-400">{activeRec.matchBreakdown.academicFit}%</span>
              </div>
            </div>
          </div>

          {/* Explainable AI (XAI) Justification Card */}
          <div className="glass-panel p-5 rounded-xl border border-indigo-500/20 bg-indigo-950/20 space-y-2">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-indigo-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              Explainable AI Match Justification (XAI)
            </h4>
            <p className="text-xs text-slate-200 leading-relaxed font-sans">{activeRec.xaiExplanation}</p>
          </div>

          {/* Missing Skill Differential Analysis */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              Differential Skill Gap Analysis
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {activeRec.missingSkills.map((sk, idx) => (
                <div key={idx} className="glass-panel p-3.5 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{sk.name}</span>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded font-extrabold uppercase ${
                        sk.priority === 'Critical'
                          ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                          : sk.priority === 'Recommended'
                          ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {sk.priority}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 flex items-center justify-between">
                    <span>Category: {sk.category}</span>
                    <span>~{sk.estimatedHours} Hours Required</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Certifications */}
          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Industry Recommended Certifications</h4>
            <div className="flex flex-wrap gap-2">
              {activeRec.recommendedCertifications.map((cert, idx) => (
                <span key={idx} className="px-3 py-1.5 rounded-xl bg-slate-900 text-slate-200 text-xs font-semibold border border-slate-800 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />
                  {cert}
                </span>
              ))}
            </div>
          </div>

          {/* Action to Roadmap */}
          <div className="pt-4 border-t border-slate-800 flex justify-end">
            <button
              onClick={() => onSelectRoadmap(activeRec)}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 flex items-center space-x-2 transition-all"
            >
              <BookOpen className="w-4 h-4 text-emerald-300" />
              <span>Generate Step-by-Step Roadmap for {activeRec.title}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}

    </div>
  );
};
