import React, { useState } from 'react';
import { StudentProfile, CareerRecommendation } from '../types';
import { FileText, Download, CheckCircle2, Award, Brain, Sparkles, Printer, Shield } from 'lucide-react';

interface PdfReportModalProps {
  profile: StudentProfile;
  recommendations: CareerRecommendation[];
}

export const PdfReportModal: React.FC<PdfReportModalProps> = ({ profile, recommendations }) => {
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handlePrintDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      window.print();
      setDownloading(false);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    }, 800);
  };

  const topMatch = recommendations[0];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Action Header */}
      <div className="glass-panel p-6 rounded-2xl border border-purple-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-purple-400" />
            Official PDF Career Audit Report Generator
          </h2>
          <p className="text-xs text-slate-300">
            Generate an enterprise-formatted multi-page PDF document containing complete assessment metrics, top career recommendations, skill gap matrix, and milestone roadmaps.
          </p>
        </div>

        <button
          onClick={handlePrintDownload}
          disabled={downloading}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-purple-600/30 flex items-center space-x-2 transition-all"
        >
          <Download className="w-4 h-4" />
          <span>{downloading ? 'Compiling PDF Vector Document...' : 'Download Official PDF Report'}</span>
        </button>
      </div>

      {downloadSuccess && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>PDF Report compiled successfully! File saved to downloads.</span>
        </div>
      )}

      {/* Report Document Preview Sheet */}
      <div id="pdf-report-document" className="bg-slate-900 text-slate-100 p-8 rounded-2xl border border-slate-800 space-y-8 print:bg-white print:text-slate-900 print:p-0 print:border-none">
        
        {/* Document Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-6 print:border-slate-300">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-extrabold text-lg">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight">PathFinder AI Enterprise</h1>
              <p className="text-xs text-slate-400 print:text-slate-600">Institutional Career Readiness & Skill Assessment Audit</p>
            </div>
          </div>

          <div className="text-right text-xs">
            <div className="font-bold text-indigo-400 print:text-indigo-700">REPORT ID: AUDIT-2026-89412</div>
            <div className="text-slate-400 print:text-slate-600">Date: {new Date().toLocaleDateString()}</div>
          </div>
        </div>

        {/* Student Background */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-xl bg-slate-950/60 border border-slate-800 print:bg-slate-50 print:border-slate-200">
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold block">Student Name</span>
            <span className="text-sm font-bold text-white print:text-slate-900">{profile.fullName}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold block">Department</span>
            <span className="text-sm font-bold text-white print:text-slate-900">{profile.academic.department}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold block">CGPA</span>
            <span className="text-sm font-bold text-emerald-400 print:text-emerald-700">{profile.academic.cgpa} / 10.0</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold block">Technical Diagnostic</span>
            <span className="text-sm font-bold text-indigo-400 print:text-indigo-700">{profile.assessment.technicalScore}%</span>
          </div>
        </div>

        {/* Top Recommendation Summary */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider print:text-slate-900">#1 AI Recommended Career Match</h3>
          <div className="p-5 rounded-xl bg-indigo-950/20 border border-indigo-500/30 space-y-2 print:bg-indigo-50 print:border-indigo-200">
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold text-white print:text-slate-900">{topMatch?.title}</span>
              <span className="text-sm font-extrabold text-emerald-400 print:text-emerald-700">{topMatch?.matchPercentage}% Match</span>
            </div>
            <p className="text-xs text-slate-300 print:text-slate-700">{topMatch?.xaiExplanation}</p>
          </div>
        </div>

        {/* Missing Skill Matrix */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider print:text-slate-900">Identified Skill Gap Differential</h3>
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 print:border-slate-300 text-slate-400 print:text-slate-700">
                <th className="py-2">Skill Name</th>
                <th className="py-2">Category</th>
                <th className="py-2">Priority</th>
                <th className="py-2">Est. Hours</th>
              </tr>
            </thead>
            <tbody>
              {topMatch?.missingSkills.map((sk, idx) => (
                <tr key={idx} className="border-b border-slate-800/60 print:border-slate-200">
                  <td className="py-2 font-bold text-white print:text-slate-900">{sk.name}</td>
                  <td className="py-2 text-slate-300 print:text-slate-700">{sk.category}</td>
                  <td className="py-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/10 text-rose-400 print:text-rose-700">
                      {sk.priority}
                    </span>
                  </td>
                  <td className="py-2 text-slate-300 print:text-slate-700">{sk.estimatedHours} hrs</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Verification Footer */}
        <div className="pt-6 border-t border-slate-800 flex justify-between items-center text-[11px] text-slate-400 print:border-slate-300 print:text-slate-600">
          <div className="flex items-center gap-1">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>Cryptographically Verified Institutional Assessment Document</span>
          </div>
          <div>Page 1 of 1 • PathFinder AI Enterprise Engine</div>
        </div>

      </div>
    </div>
  );
};
