import React from 'react';
import { UserRole } from '../types';
import { LayoutDashboard, UserCheck, Brain, Sparkles, Map, FileText, Users, Building2, ShieldAlert } from 'lucide-react';

interface NavigationProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  currentRole: UserRole;
  assessmentComplete: boolean;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentTab,
  onTabChange,
  currentRole,
  assessmentComplete,
}) => {
  return (
    <nav className="bg-slate-900/60 border-b border-slate-800/80 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex items-center space-x-1 overflow-x-auto py-2 scrollbar-none">
        
        {currentRole === 'student' && (
          <>
            <button
              onClick={() => onTabChange('dashboard')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                currentTab === 'dashboard'
                  ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 shadow-sm shadow-indigo-500/10'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Student Dashboard</span>
            </button>

            <button
              onClick={() => onTabChange('profile')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                currentTab === 'profile'
                  ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>Profile & Skills</span>
            </button>

            <button
              onClick={() => onTabChange('assessments')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                currentTab === 'assessments'
                  ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Brain className="w-4 h-4" />
              <span>Assessment Suite</span>
              {!assessmentComplete && (
                <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse"></span>
              )}
            </button>

            <button
              onClick={() => onTabChange('recommendations')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                currentTab === 'recommendations'
                  ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>AI Recommendations</span>
              <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-1.5 py-0.5 rounded-md border border-cyan-500/30">Top 5</span>
            </button>

            <button
              onClick={() => onTabChange('roadmap')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                currentTab === 'roadmap'
                  ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Map className="w-4 h-4 text-emerald-400" />
              <span>Learning Roadmap</span>
            </button>

            <button
              onClick={() => onTabChange('pdf_report')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                currentTab === 'pdf_report'
                  ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <FileText className="w-4 h-4 text-purple-400" />
              <span>Export PDF Report</span>
            </button>
          </>
        )}

        {currentRole === 'counselor' && (
          <button
            onClick={() => onTabChange('counselor')}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600/20 text-indigo-400 border border-indigo-500/30"
          >
            <Users className="w-4 h-4" />
            <span>Counselor Student Workspace</span>
          </button>
        )}

        {currentRole === 'placement_officer' && (
          <button
            onClick={() => onTabChange('placement')}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600/20 text-indigo-400 border border-indigo-500/30"
          >
            <Building2 className="w-4 h-4" />
            <span>Institutional Placement Analytics</span>
          </button>
        )}

        {currentRole === 'admin' && (
          <button
            onClick={() => onTabChange('admin')}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600/20 text-indigo-400 border border-indigo-500/30"
          >
            <ShieldAlert className="w-4 h-4" />
            <span>System & ML Model Governance</span>
          </button>
        )}

      </div>
    </nav>
  );
};
