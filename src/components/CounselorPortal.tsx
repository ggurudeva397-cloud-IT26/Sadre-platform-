import React, { useState } from 'react';
import { StudentProfile, CareerRecommendation } from '../types';
import { Users, CheckCircle2, AlertCircle, Edit, Save, Shield, Search } from 'lucide-react';

interface CounselorPortalProps {
  students: StudentProfile[];
  recommendations: CareerRecommendation[];
  onSaveCounselorNote: (studentId: string, note: string, overrideRank?: number) => void;
}

export const CounselorPortal: React.FC<CounselorPortalProps> = ({
  students,
  recommendations,
  onSaveCounselorNote,
}) => {
  const [selectedStudent, setSelectedStudent] = useState<StudentProfile>(students[0]);
  const [counselorNote, setCounselorNote] = useState<string>(
    'Student exhibits strong algorithmic intuition. Recommended to prioritize Redis and gRPC before upcoming campus drive.'
  );
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveNote = () => {
    onSaveCounselorNote(selectedStudent.id, counselorNote);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl border border-indigo-500/30 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-400" />
            Career Counselor Advisory Workspace
          </h2>
          <p className="text-xs text-slate-400">
            Inspect AI candidate recommendations, validate skill gap analyses, and record human clinical advisory overrides.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold px-3 py-1.5 rounded-xl">
          <Shield className="w-4 h-4" />
          <span>Role: Certified Career Counselor</span>
        </div>
      </div>

      {/* Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Student Selector List */}
        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Assigned Student Roster</h3>
          
          <div className="space-y-2">
            {students.map((st) => (
              <div
                key={st.id}
                onClick={() => setSelectedStudent(st)}
                className={`p-3.5 rounded-xl cursor-pointer border transition-all flex items-center space-x-3 ${
                  st.id === selectedStudent.id
                    ? 'bg-indigo-600/20 border-indigo-500 text-white'
                    : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-800/50'
                }`}
              >
                <img src={st.avatarUrl} alt={st.fullName} className="w-10 h-10 rounded-full object-cover" />
                <div className="flex-1">
                  <div className="text-xs font-bold text-white">{st.fullName}</div>
                  <div className="text-[11px] text-slate-400">{st.academic.department}</div>
                  <div className="text-[10px] text-emerald-400 font-semibold">CGPA: {st.academic.cgpa}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Advisory Workspace */}
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl border border-slate-800 space-y-6">
          <div className="flex justify-between items-center border-b border-slate-800 pb-4">
            <div>
              <h3 className="text-base font-bold text-white">{selectedStudent.fullName}</h3>
              <p className="text-xs text-slate-400">{selectedStudent.email} • ID: {selectedStudent.id}</p>
            </div>
            <span className="text-xs font-bold bg-indigo-500/10 text-indigo-300 px-3 py-1 rounded-lg border border-indigo-500/20">
              AI Readiness: 94%
            </span>
          </div>

          {/* AI vs Counselor Side-by-side */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Current AI Recommendations</h4>
            <div className="space-y-2">
              {recommendations.map((rec, idx) => (
                <div key={rec.id} className="glass-panel p-3.5 rounded-xl border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="h-6 w-6 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-bold flex items-center justify-center">
                      #{idx + 1}
                    </span>
                    <div>
                      <div className="text-xs font-bold text-white">{rec.title}</div>
                      <div className="text-[10px] text-slate-400">{rec.industry}</div>
                    </div>
                  </div>

                  <span className="text-xs font-bold text-emerald-400">{rec.matchPercentage}% Match</span>
                </div>
              ))}
            </div>
          </div>

          {/* Counselor Advisory Notes Form */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Edit className="w-4 h-4 text-indigo-400" />
              1-on-1 Counselor Advisory Record
            </h4>

            <textarea
              rows={4}
              value={counselorNote}
              onChange={(e) => setCounselorNote(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter advisory notes, soft-skill observations, or target recommendations..."
            />

            <div className="flex items-center justify-between">
              {savedSuccess && (
                <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Counselor Note Saved & Audited!
                </span>
              )}
              <button
                onClick={handleSaveNote}
                className="ml-auto px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/25 flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Counselor Record</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
