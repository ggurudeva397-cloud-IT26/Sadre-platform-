import React from 'react';
import { CareerRecommendation } from '../types';
import { Map, BookOpen, ExternalLink, CheckCircle2, Clock, Code, Award } from 'lucide-react';

interface LearningRoadmapProps {
  recommendation: CareerRecommendation;
}

export const LearningRoadmap: React.FC<LearningRoadmapProps> = ({ recommendation }) => {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl border border-indigo-500/30 bg-gradient-to-r from-slate-900 via-indigo-950/20 to-slate-900 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold uppercase tracking-wider mb-2">
            <Map className="w-3.5 h-3.5 text-emerald-400" /> Actionable Learning Path
          </div>
          <h2 className="text-xl font-bold text-white">
            Milestone Learning Roadmap for <span className="gradient-text">{recommendation.title}</span>
          </h2>
          <p className="text-xs text-slate-300">
            A structured 3-month milestone roadmap designed to eliminate identified skill gaps and build resume-ready projects.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-slate-900/90 border border-slate-800 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300">
          <Clock className="w-4 h-4 text-indigo-400" />
          <span>Duration: 12 Weeks (3 Phases)</span>
        </div>
      </div>

      {/* Timeline Phases */}
      <div className="space-y-6">
        {recommendation.roadmap.map((milestone) => (
          <div key={milestone.phase} className="glass-card p-6 rounded-2xl border border-slate-800 relative overflow-hidden space-y-4">
            <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-indigo-500"></div>

            {/* Milestone Title */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pl-2">
              <div className="flex items-center space-x-3">
                <span className="h-8 w-8 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 font-extrabold text-sm flex items-center justify-center">
                  M{milestone.phase}
                </span>
                <div>
                  <h3 className="text-base font-bold text-white">{milestone.title}</h3>
                  <span className="text-xs text-slate-400">{milestone.duration}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {milestone.targetSkills.map((sk) => (
                  <span key={sk} className="text-[11px] px-2.5 py-0.5 rounded-lg bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-semibold">
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pl-2 pt-2 border-t border-slate-800/80">
              
              {/* Curated Courses */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5 text-indigo-400" /> Recommended Learning Resources
                </h4>
                
                <div className="space-y-2">
                  {milestone.courses.map((course, idx) => (
                    <div key={idx} className="glass-panel p-3 rounded-xl border border-slate-800 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-semibold text-white">{course.name}</div>
                        <span className="text-[10px] text-slate-400">{course.platform}</span>
                      </div>
                      <a
                        href={course.url}
                        target="_blank"
                        rel="noreferrer"
                        className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-indigo-300 text-[11px] font-semibold flex items-center gap-1 transition-all"
                      >
                        <span>Access</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Project Blueprint */}
              <div className="glass-panel p-4 rounded-xl border border-indigo-500/20 bg-indigo-950/10 space-y-3">
                <h4 className="text-xs font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-2">
                  <Code className="w-3.5 h-3.5 text-cyan-400" /> Recommended Portfolio Project Blueprint
                </h4>
                
                <div className="space-y-2">
                  <div className="text-xs font-bold text-white">{milestone.projectBlueprint.title}</div>
                  <p className="text-xs text-slate-300">{milestone.projectBlueprint.description}</p>
                </div>

                <div className="space-y-1 pt-1">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Key Portfolio Deliverables:</span>
                  {milestone.projectBlueprint.deliverables.map((del, idx) => (
                    <div key={idx} className="text-xs text-slate-200 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
