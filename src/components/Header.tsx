import React from 'react';
import { UserRole } from '../types';
import { Sparkles, Shield, User, Award, BarChart3, Settings, Bell, CheckCircle2 } from 'lucide-react';

interface HeaderProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  studentName: string;
  studentAvatar: string;
  cgpa: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentRole,
  onRoleChange,
  studentName,
  studentAvatar,
  cgpa,
}) => {
  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand & Logo */}
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 p-0.5 shadow-lg shadow-indigo-500/20">
            <div className="h-full w-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-indigo-400 animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-lg tracking-tight gradient-text">PathFinder AI</span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-full">
                Enterprise v2.4
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">AI Career Recommendation & Skill Guidance Engine</p>
          </div>
        </div>

        {/* System Status & Role Switcher */}
        <div className="flex items-center space-x-4">
          
          {/* System Health */}
          <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>AI Model Engine: Online</span>
          </div>

          {/* Role Switcher (RBAC Selector) */}
          <div className="flex items-center bg-slate-900/90 border border-slate-800 p-1 rounded-xl">
            <span className="text-xs font-semibold text-slate-400 px-2.5 hidden sm:inline flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-indigo-400" /> Role:
            </span>
            <select
              value={currentRole}
              onChange={(e) => onRoleChange(e.target.value as UserRole)}
              className="bg-slate-950 text-xs font-semibold text-indigo-300 border border-indigo-500/30 rounded-lg px-2.5 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              <option value="student">🎓 Student View</option>
              <option value="counselor">🩺 Counselor View</option>
              <option value="placement_officer">🏢 Placement Officer</option>
              <option value="admin">⚙️ System Admin</option>
            </select>
          </div>

          {/* User Profile Badge */}
          <div className="flex items-center space-x-3 border-l border-slate-800 pl-4">
            <img
              src={studentAvatar}
              alt={studentName}
              className="h-9 w-9 rounded-full object-cover ring-2 ring-indigo-500/30"
            />
            <div className="hidden lg:block text-left">
              <div className="text-xs font-bold text-slate-200 flex items-center gap-1">
                {studentName}
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 inline" />
              </div>
              <div className="text-[11px] text-slate-400">CGPA: <span className="font-semibold text-emerald-400">{cgpa}</span> / 10.0</div>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};
