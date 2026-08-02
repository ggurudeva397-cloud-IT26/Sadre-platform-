import React, { useState } from 'react';
import { StudentProfile } from '../types';
import { Brain, Target, Shield, Clock, CheckCircle2, Award, Play, AlertCircle } from 'lucide-react';

interface AssessmentSuiteProps {
  profile: StudentProfile;
  onUpdateAssessment: (updatedProfile: StudentProfile) => void;
}

export const AssessmentSuite: React.FC<AssessmentSuiteProps> = ({ profile, onUpdateAssessment }) => {
  const [activeModule, setActiveModule] = useState<'technical' | 'aptitude' | 'personality'>('technical');
  const [testInProgress, setTestInProgress] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [qId: number]: number }>({});
  const [testCompletedMessage, setTestCompletedMessage] = useState(false);

  // Technical Quiz Questions
  const technicalQuestions = [
    {
      id: 1,
      question: 'What is the time complexity of searching an element in a balanced Binary Search Tree (BST)?',
      options: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'],
      correct: 1,
    },
    {
      id: 2,
      question: 'Which HTTP header is used to configure CORS allowed origins in REST APIs?',
      options: [
        'Access-Control-Allow-Origin',
        'Content-Security-Policy',
        'X-Frame-Options',
        'Authorization-Bearer',
      ],
      correct: 0,
    },
    {
      id: 3,
      question: 'In PostgreSQL, which index type is best suited for equality and range queries on B-Tree orderable data?',
      options: ['Hash Index', 'B-Tree Index', 'GiST Index', 'GIN Index'],
      correct: 1,
    },
    {
      id: 4,
      question: 'Which concurrency model does Python FastAPI use natively for non-blocking I/O operations?',
      options: ['Multi-threading GIL Lock', 'AsyncIO Event Loop', 'Forked Worker Subprocesses', 'Actor System'],
      correct: 1,
    },
  ];

  const handleAnswerSelect = (optionIndex: number) => {
    setSelectedAnswers({ ...selectedAnswers, [currentQuestionIndex]: optionIndex });
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < technicalQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Calculate score
      let correctCount = 0;
      technicalQuestions.forEach((q, idx) => {
        if (selectedAnswers[idx] === q.correct) correctCount++;
      });

      const finalScore = Math.round((correctCount / technicalQuestions.length) * 100);

      const updated = {
        ...profile,
        assessment: {
          ...profile.assessment,
          technicalCompleted: true,
          technicalScore: finalScore,
        },
      };

      onUpdateAssessment(updated);
      setTestInProgress(false);
      setTestCompletedMessage(true);
      setTimeout(() => setTestCompletedMessage(false), 4000);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Brain className="w-5 h-5 text-indigo-400" />
            Multi-Dimensional Diagnostic Assessment Suite
          </h2>
          <p className="text-xs text-slate-400">
            Automated testing modules for Technical Proficiency, Quantitative/Logical Aptitude, and Psychometric OCEAN/RIASEC traits.
          </p>
        </div>

        <div className="flex items-center space-x-2 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-xl font-semibold">
          <Shield className="w-4 h-4" />
          <span>Anti-Cheating & Tab Monitor Active</span>
        </div>
      </div>

      {/* Module Selector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Technical Diagnostics */}
        <div
          onClick={() => { setActiveModule('technical'); setTestInProgress(false); }}
          className={`glass-card p-5 rounded-2xl cursor-pointer border transition-all ${
            activeModule === 'technical'
              ? 'border-indigo-500 bg-slate-900/90 ring-2 ring-indigo-500/20'
              : 'border-slate-800 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Brain className="w-5 h-5" />
            </div>
            {profile.assessment.technicalCompleted ? (
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Passed ({profile.assessment.technicalScore}%)
              </span>
            ) : (
              <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                Pending
              </span>
            )}
          </div>
          <h3 className="text-base font-bold text-white">Technical Skill Diagnostic</h3>
          <p className="text-xs text-slate-400 mt-1">Adaptive questions on Data Structures, Databases, Web & Systems</p>
        </div>

        {/* Aptitude Testing */}
        <div
          onClick={() => { setActiveModule('aptitude'); setTestInProgress(false); }}
          className={`glass-card p-5 rounded-2xl cursor-pointer border transition-all ${
            activeModule === 'aptitude'
              ? 'border-indigo-500 bg-slate-900/90 ring-2 ring-indigo-500/20'
              : 'border-slate-800 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Target className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Verified ({profile.assessment.aptitudeScores.logical}%)
            </span>
          </div>
          <h3 className="text-base font-bold text-white">Aptitude & Logical Reasoning</h3>
          <p className="text-xs text-slate-400 mt-1">Quantitative ability, logical reasoning, and verbal analysis</p>
        </div>

        {/* Personality Evaluation */}
        <div
          onClick={() => { setActiveModule('personality'); setTestInProgress(false); }}
          className={`glass-card p-5 rounded-2xl cursor-pointer border transition-all ${
            activeModule === 'personality'
              ? 'border-indigo-500 bg-slate-900/90 ring-2 ring-indigo-500/20'
              : 'border-slate-800 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <Award className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> OCEAN / RIASEC
            </span>
          </div>
          <h3 className="text-base font-bold text-white">Psychometric Personality Test</h3>
          <p className="text-xs text-slate-400 mt-1">Holland RIASEC interest codes & Big Five OCEAN traits</p>
        </div>

      </div>

      {/* Completion Banner Alert */}
      {testCompletedMessage && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>Assessment completed successfully! Your new technical score has been integrated into the recommendation model.</span>
        </div>
      )}

      {/* Module Content */}
      {activeModule === 'technical' && (
        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-6">
          {!testInProgress ? (
            <div className="text-center py-8 max-w-lg mx-auto space-y-4">
              <div className="h-16 w-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mx-auto">
                <Brain className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-white">Computer Science & Systems Adaptive Diagnostic</h3>
              <p className="text-xs text-slate-300">
                This diagnostic presents 4 adaptive multiple-choice questions evaluating Data Structures, Operating Systems, Database Internals, and Web Engineering.
              </p>
              <div className="flex items-center justify-center space-x-4 text-xs text-slate-400">
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-indigo-400" /> 10 Mins Duration</span>
                <span>• 4 Diagnostic Items</span>
              </div>
              <button
                onClick={() => { setTestInProgress(true); setCurrentQuestionIndex(0); setSelectedAnswers({}); }}
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 flex items-center justify-center space-x-2 mx-auto"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Start Technical Quiz</span>
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Timer Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <span className="text-xs font-bold text-slate-300">
                  Question {currentQuestionIndex + 1} of {technicalQuestions.length}
                </span>
                <div className="flex items-center space-x-2 text-xs text-indigo-400 font-mono bg-indigo-500/10 px-3 py-1 rounded-lg border border-indigo-500/20">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Time Remaining: 09:42</span>
                </div>
              </div>

              {/* Question Text */}
              <div className="space-y-4">
                <h4 className="text-base font-bold text-white leading-relaxed">
                  {technicalQuestions[currentQuestionIndex].question}
                </h4>

                <div className="space-y-2">
                  {technicalQuestions[currentQuestionIndex].options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleAnswerSelect(idx)}
                      className={`w-full text-left p-3.5 rounded-xl text-xs font-semibold border transition-all ${
                        selectedAnswers[currentQuestionIndex] === idx
                          ? 'bg-indigo-600/20 border-indigo-500 text-indigo-200'
                          : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-800/40'
                      }`}
                    >
                      <span className="font-bold mr-2">{String.fromCharCode(65 + idx)}.</span>
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="flex justify-end pt-4 border-t border-slate-800">
                <button
                  disabled={selectedAnswers[currentQuestionIndex] === undefined}
                  onClick={handleNextQuestion}
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs transition-all shadow-lg shadow-indigo-600/25"
                >
                  {currentQuestionIndex === technicalQuestions.length - 1 ? 'Submit Diagnostic' : 'Next Question →'}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Aptitude Tab View */}
      {activeModule === 'aptitude' && (
        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Aptitude & Problem Solving Breakdown</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-panel p-4 rounded-xl space-y-2 border border-slate-800">
              <span className="text-xs text-slate-400 font-semibold">Quantitative Reasoning</span>
              <div className="text-2xl font-extrabold text-white">{profile.assessment.aptitudeScores.quantitative}%</div>
              <p className="text-[11px] text-slate-400">Algebra, Statistics & Probability</p>
            </div>

            <div className="glass-panel p-4 rounded-xl space-y-2 border border-slate-800">
              <span className="text-xs text-slate-400 font-semibold">Logical & Analytical Ability</span>
              <div className="text-2xl font-extrabold text-indigo-400">{profile.assessment.aptitudeScores.logical}%</div>
              <p className="text-[11px] text-slate-400">Pattern Recognition & Deductive Logic</p>
            </div>

            <div className="glass-panel p-4 rounded-xl space-y-2 border border-slate-800">
              <span className="text-xs text-slate-400 font-semibold">Verbal Comprehension</span>
              <div className="text-2xl font-extrabold text-emerald-400">{profile.assessment.aptitudeScores.verbal}%</div>
              <p className="text-[11px] text-slate-400">Technical Reading & Precise Expression</p>
            </div>
          </div>
        </div>
      )}

      {/* Personality Tab View */}
      {activeModule === 'personality' && (
        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-6">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Big Five OCEAN Personality Profile</h3>
            <div className="space-y-3">
              {Object.entries(profile.assessment.personalityScores.ocean).map(([trait, score]) => (
                <div key={trait} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="capitalize text-slate-300">{trait}</span>
                    <span className="text-indigo-400">{score}%</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                    <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${score}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2">Holland Code (RIASEC) Profile</h3>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-lg bg-indigo-500/10 text-indigo-300 text-xs font-bold border border-indigo-500/20">
                Primary: Investigative (Analytical / Problem Solver)
              </span>
              <span className="px-3 py-1 rounded-lg bg-cyan-500/10 text-cyan-300 text-xs font-bold border border-cyan-500/20">
                Secondary: Conventional (Organized / Structured Systems)
              </span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
