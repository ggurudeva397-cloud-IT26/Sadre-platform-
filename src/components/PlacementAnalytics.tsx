import React from 'react';
import { cohortAnalyticsData } from '../data/mockData';
import { Building2, TrendingUp, AlertTriangle, Users, Award, BarChart3 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export const PlacementAnalytics: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl border border-indigo-500/30 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Building2 className="w-5 h-5 text-indigo-400" />
            Institutional Placement & Cohort Analytics Engine
          </h2>
          <p className="text-xs text-slate-400">
            Aggregate insights across engineering departments, skill deficit distributions, and campus readiness indices.
          </p>
        </div>

        <span className="text-xs bg-emerald-500/10 text-emerald-300 font-bold px-3 py-1.5 rounded-xl border border-emerald-500/30">
          Cohort Size: 820 Students
        </span>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl space-y-1">
          <span className="text-xs text-slate-400 font-semibold">Total Registered Students</span>
          <div className="text-2xl font-extrabold text-white">820</div>
          <span className="text-[11px] text-emerald-400 font-semibold">100% Profile Completion</span>
        </div>

        <div className="glass-card p-5 rounded-2xl space-y-1">
          <span className="text-xs text-slate-400 font-semibold">Average Readiness Index</span>
          <div className="text-2xl font-extrabold text-indigo-400">81.5%</div>
          <span className="text-[11px] text-indigo-300 font-semibold">+4.2% YoY Improvement</span>
        </div>

        <div className="glass-card p-5 rounded-2xl space-y-1">
          <span className="text-xs text-slate-400 font-semibold">Campus Placement Target</span>
          <div className="text-2xl font-extrabold text-cyan-400">85%</div>
          <span className="text-[11px] text-cyan-300 font-semibold">Current Projected: 82%</span>
        </div>

        <div className="glass-card p-5 rounded-2xl space-y-1">
          <span className="text-xs text-slate-400 font-semibold">Primary Skill Deficit</span>
          <div className="text-xl font-extrabold text-rose-400">Docker & K8s</div>
          <span className="text-[11px] text-rose-300 font-semibold">68% Cohort Gap</span>
        </div>
      </div>

      {/* Department Breakdown Table */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider">Departmental Readiness Heatmap</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">Total Students</th>
                <th className="py-3 px-4">Avg CGPA</th>
                <th className="py-3 px-4">Readiness Index</th>
                <th className="py-3 px-4">Placement Rate</th>
              </tr>
            </thead>
            <tbody>
              {cohortAnalyticsData.departmentStats.map((dept, idx) => (
                <tr key={idx} className="border-b border-slate-800/60 hover:bg-slate-900/40">
                  <td className="py-3 px-4 font-bold text-white">{dept.department}</td>
                  <td className="py-3 px-4 text-slate-300">{dept.totalStudents}</td>
                  <td className="py-3 px-4 text-emerald-400 font-semibold">{dept.avgCgpa}</td>
                  <td className="py-3 px-4">
                    <span className="px-2.5 py-1 rounded bg-indigo-500/10 text-indigo-300 font-bold border border-indigo-500/20">
                      {dept.readinessIndex}%
                    </span>
                  </td>
                  <td className="py-3 px-4 text-cyan-400 font-semibold">{dept.placedRate}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Skill Strengths vs Deficits Bar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Award className="w-4 h-4 text-emerald-400" />
            Top Institutional Skill Strengths
          </h3>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cohortAnalyticsData.topSkillStrengths}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="skill" stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <YAxis stroke="#94a3b8" domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                <Bar dataKey="percentage" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            Widespread Cohort Skill Deficits
          </h3>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cohortAnalyticsData.widespreadDeficits}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="skill" stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <YAxis stroke="#94a3b8" domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                <Bar dataKey="deficitPercentage" fill="#f43f5e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

    </div>
  );
};
