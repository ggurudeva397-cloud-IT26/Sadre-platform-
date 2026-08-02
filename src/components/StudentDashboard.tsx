import React from 'react';
import { StudentProfile, CareerRecommendation } from '../types';
import { Sparkles, Brain, Target, Award, ArrowRight, CheckCircle2, AlertTriangle, BookOpen, Layers } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

interface StudentDashboardProps {
  profile: StudentProfile;
  recommendations: CareerRecommendation[];
  onNavigate: (tab: string) => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  profile,
  recommendations,
  onNavigate,
}) => {
  const topMatch = recommendations[0];
  const overallReadiness = Math.round(
    (profile.assessment.technicalScore * 0.35) +
    (profile.academic.cgpa * 10 * 0.25) +
    (profile.assessment.aptitudeScores.logical * 0.25) +
    (profile.technicalSkills.length * 2.5)
  );

  const radarData = [
    { subject: 'Technical Skills', A: profile.assessment.technicalScore, fullMark: 100 },
    { subject: 'Logical Aptitude', A: profile.assessment.aptitudeScores.logical, fullMark: 100 },
    { subject: 'Quant Reasoning', A: profile.assessment.aptitudeScores.quantitative, fullMark: 100 },
    { subject: 'Verbal Comm', A: profile.assessment.aptitudeScores.verbal, fullMark: 100 },
    { subject: 'Academic CGPA', A: profile.academic.cgpa * 10, fullMark: 100 },
    { subject: 'Psych Openness', A: profile.assessment.personalityScores.ocean.openness, fullMark: 100 },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Welcome Banner & Readiness Index */}
      <div className="relative overflow-hidden rounded-2xl glass-panel p-6 sm:p-8 border border-indigo-500/20 bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          <div className="lg:col-span-2 space-y-3">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>AI Placement Readiness Analysis</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Welcome back, <span className="gradient-text">{profile.fullName}</span>!
            </h1>
            <p className="text-slate-300 text-sm leading-relaxed max-w-2xl">
              Your profile has been analyzed against <span className="text-indigo-400 font-semibold">45+ industry career roles</span>. 
              You are currently <span className="text-emerald-400 font-semibold">{overallReadiness}% industry-ready</span> for senior backend engineering roles.
            </p>
            
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onNavigate('recommendations')}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold text-xs shadow-lg shadow-indigo-500/25 flex items-center space-x-2 transition-all"
              >
                <span>View Top 5 AI Recommendations</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('roadmap')}
                className="px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 border border-slate-700 font-semibold text-xs flex items-center space-x-2 transition-all"
              >
                <BookOpen className="w-4 h-4 text-emerald-400" />
                <span>Explore Learning Roadmap</span>
              </button>
            </div>
          </div>

          {/* Readiness Gauge Card */}
          <div className="glass-card p-5 rounded-2xl text-center border border-indigo-500/30 bg-slate-900/80 shadow-xl">
            <div className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-2">Overall Employability Score</div>
            <div className="relative inline-flex items-center justify-center my-2">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle cx="64" cy="64" r="52" stroke="currentColor" strokeWidth="8" className="text-slate-800" fill="transparent" />
                <circle
                  cx="64"
                  cy="64"
                  r="52"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-indigo-500 transition-all duration-1000 ease-out"
                  strokeDasharray={`${(overallReadiness / 100) * 326} 326`}
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>
              <div className="absolute text-center">
                <span className="text-3xl font-extrabold text-white">{overallReadiness}%</span>
                <span className="block text-[10px] text-emerald-400 font-semibold uppercase">High Match</span>
              </div>
            </div>
            <div className="text-xs text-slate-400 mt-1">
              Top Target: <span className="text-indigo-300 font-semibold">{topMatch?.title}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold">
            <span>Academic CGPA</span>
            <Award className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-2xl font-extrabold text-white">{profile.academic.cgpa} <span className="text-xs font-normal text-slate-400">/ 10.0</span></div>
          <div className="text-xs text-slate-400 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 inline" /> Semester {profile.academic.currentSemester} ({profile.academic.department})
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold">
            <span>Technical Assessment</span>
            <Brain className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-extrabold text-white">{profile.assessment.technicalScore}%</div>
          <div className="text-xs text-slate-400 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 inline" /> Verified via Adaptive Quiz
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold">
            <span>Logical Aptitude</span>
            <Target className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-extrabold text-white">{profile.assessment.aptitudeScores.logical}%</div>
          <div className="text-xs text-slate-400 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 inline" /> Quantitative: {profile.assessment.aptitudeScores.quantitative}%
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold">
            <span>Verified Projects</span>
            <Layers className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-extrabold text-white">{profile.projects.length} <span className="text-xs font-normal text-slate-400">Repositories</span></div>
          <div className="text-xs text-slate-400 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 inline" /> Docker & Microservices
          </div>
        </div>
      </div>

      {/* Radar Chart & Top Match Teaser */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Radar Chart */}
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Brain className="w-5 h-5 text-indigo-400" />
                Multi-Dimensional Skill Evaluation Radar
              </h3>
              <p className="text-xs text-slate-400">Holistic balance across Technical, Aptitude, Academics, and Psychometric traits</p>
            </div>
            <span className="text-xs bg-indigo-500/10 text-indigo-300 px-2.5 py-1 rounded-lg border border-indigo-500/20 font-semibold">
              Live Evaluation
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" stroke="#94a3b8" tick={{ fill: '#cbd5e1', fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" />
                <Radar name="Alex Johnson" dataKey="A" stroke="#6366f1" fill="#6366f1" fillOpacity={0.45} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Recommendation Summary Card */}
        <div className="glass-card p-6 rounded-2xl border border-indigo-500/30 flex flex-col justify-between space-y-4 bg-gradient-to-b from-slate-900 to-indigo-950/20">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-full border border-indigo-500/20">
                #1 Recommended Path
              </span>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
                {topMatch?.matchPercentage}% Match
              </span>
            </div>

            <h3 className="text-xl font-bold text-white">{topMatch?.title}</h3>
            <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">{topMatch?.xaiExplanation}</p>

            <div className="pt-2 border-t border-slate-800 space-y-2">
              <div className="text-xs font-semibold text-slate-400">Critical Missing Skills:</div>
              <div className="flex flex-wrap gap-1.5">
                {topMatch?.missingSkills.map((sk, idx) => (
                  <span key={idx} className="text-[11px] px-2 py-0.5 rounded bg-rose-500/10 text-rose-300 border border-rose-500/20">
                    {sk.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigate('recommendations')}
            className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center justify-center space-x-2 transition-all shadow-lg shadow-indigo-600/25"
          >
            <span>Explore Full Recommendation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
};
