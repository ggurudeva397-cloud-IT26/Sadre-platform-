import React, { useState } from 'react';
import { StudentProfile, SkillProficiency } from '../types';
import { UserCheck, Plus, Trash2, Github, Award, BookOpen, Save, CheckCircle } from 'lucide-react';

interface ProfileBuilderProps {
  profile: StudentProfile;
  onUpdateProfile: (updatedProfile: StudentProfile) => void;
}

export const ProfileBuilder: React.FC<ProfileBuilderProps> = ({ profile, onUpdateProfile }) => {
  const [activeTab, setActiveTab] = useState<'academic' | 'skills' | 'projects' | 'certifications'>('skills');
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Skill Add Form State
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState('Backend');
  const [newSkillProficiency, setNewSkillProficiency] = useState<SkillProficiency>('Intermediate');
  const [newSkillYears, setNewSkillYears] = useState(1);

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;

    const newSkill = {
      id: Date.now().toString(),
      name: newSkillName.trim(),
      category: newSkillCategory,
      proficiency: newSkillProficiency,
      yearsExperience: Number(newSkillYears),
    };

    const updated = {
      ...profile,
      technicalSkills: [...profile.technicalSkills, newSkill],
    };

    onUpdateProfile(updated);
    setNewSkillName('');
    triggerSuccessBanner();
  };

  const handleDeleteSkill = (id: string) => {
    const updated = {
      ...profile,
      technicalSkills: profile.technicalSkills.filter((s) => s.id !== id),
    };
    onUpdateProfile(updated);
    triggerSuccessBanner();
  };

  const triggerSuccessBanner = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header & Tabs */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-indigo-400" />
            Student Profile & Verified Skill Matrix
          </h2>
          <p className="text-xs text-slate-400">
            Keep your technical competencies, academic transcripts, and portfolio projects updated for high-precision AI matching.
          </p>
        </div>

        {savedSuccess && (
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold animate-pulse">
            <CheckCircle className="w-4 h-4" />
            <span>Profile Updated & AI Vectors Re-indexed!</span>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('skills')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'skills'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          Technical Skill Taxonomy ({profile.technicalSkills.length})
        </button>
        <button
          onClick={() => setActiveTab('academic')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'academic'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          Academic Performance (CGPA & Course Grades)
        </button>
        <button
          onClick={() => setActiveTab('projects')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'projects'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          Project Portfolio ({profile.projects.length})
        </button>
        <button
          onClick={() => setActiveTab('certifications')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'certifications'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          Certifications ({profile.certifications.length})
        </button>
      </div>

      {/* Skills Tab */}
      {activeTab === 'skills' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Skill List */}
          <div className="lg:col-span-2 space-y-4">
            <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Current Verified Skill Inventory</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {profile.technicalSkills.map((skill) => (
                  <div key={skill.id} className="glass-panel p-3.5 rounded-xl border border-slate-800/80 flex items-center justify-between group hover:border-indigo-500/40 transition-all">
                    <div>
                      <div className="text-sm font-bold text-white">{skill.name}</div>
                      <div className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
                        <span className="bg-indigo-500/10 text-indigo-300 text-[10px] px-2 py-0.5 rounded border border-indigo-500/20 font-medium">
                          {skill.category}
                        </span>
                        <span>{skill.proficiency}</span>
                        <span>• {skill.yearsExperience} yrs</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteSkill(skill.id)}
                      className="text-slate-500 hover:text-rose-400 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Remove Skill"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Add Skill Form */}
          <div className="glass-card p-6 rounded-2xl border border-indigo-500/30 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-indigo-400" />
              Add Technical Skill
            </h3>

            <form onSubmit={handleAddSkill} className="space-y-3">
              <div>
                <label className="text-xs text-slate-300 font-semibold block mb-1">Skill Name</label>
                <input
                  type="text"
                  placeholder="e.g. Kubernetes, PyTorch, Go"
                  value={newSkillName}
                  onChange={(e) => setNewSkillName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="text-xs text-slate-300 font-semibold block mb-1">Category</label>
                <select
                  value={newSkillCategory}
                  onChange={(e) => setNewSkillCategory(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="Programming">Programming Languages</option>
                  <option value="Backend">Backend Frameworks</option>
                  <option value="Frontend">Frontend Web</option>
                  <option value="Database">Databases & Storage</option>
                  <option value="DevOps">DevOps & Cloud</option>
                  <option value="Machine Learning">AI / Machine Learning</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs text-slate-300 font-semibold block mb-1">Proficiency</label>
                  <select
                    value={newSkillProficiency}
                    onChange={(e) => setNewSkillProficiency(e.target.value as SkillProficiency)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Expert">Expert</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-slate-300 font-semibold block mb-1">Years Exp</label>
                  <input
                    type="number"
                    step="0.5"
                    min="0.5"
                    max="10"
                    value={newSkillYears}
                    onChange={(e) => setNewSkillYears(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Save Skill to Profile</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Academic Tab */}
      {activeTab === 'academic' && (
        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-panel p-4 rounded-xl space-y-1">
              <span className="text-xs text-slate-400">Department</span>
              <div className="text-base font-bold text-white">{profile.academic.department}</div>
            </div>
            <div className="glass-panel p-4 rounded-xl space-y-1">
              <span className="text-xs text-slate-400">Current Semester</span>
              <div className="text-base font-bold text-indigo-400">Semester {profile.academic.currentSemester}</div>
            </div>
            <div className="glass-panel p-4 rounded-xl space-y-1">
              <span className="text-xs text-slate-400">Cumulative Grade Point Average</span>
              <div className="text-base font-bold text-emerald-400">{profile.academic.cgpa} / 10.0</div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Core Course Grade Transcript</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {Object.entries(profile.academic.courseGrades).map(([course, grade]) => (
                <div key={course} className="glass-panel p-3.5 rounded-xl flex items-center justify-between border border-slate-800">
                  <span className="text-xs font-semibold text-slate-200">{course}</span>
                  <span className="text-xs font-extrabold text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-md border border-indigo-500/20">
                    {grade}% Grade
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Projects Tab */}
      {activeTab === 'projects' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {profile.projects.map((p) => (
              <div key={p.id} className="glass-card p-5 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-start justify-between">
                  <h4 className="text-base font-bold text-white flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-indigo-400" />
                    {p.title}
                  </h4>
                  <span className="text-[10px] uppercase tracking-wider font-extrabold bg-purple-500/10 text-purple-300 border border-purple-500/20 px-2 py-0.5 rounded">
                    {p.complexity}
                  </span>
                </div>

                <p className="text-xs text-slate-300">{p.description}</p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {p.techStack.map((tech) => (
                    <span key={tech} className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                  <a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-semibold"
                  >
                    <Github className="w-3.5 h-3.5" />
                    View Repository
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications Tab */}
      {activeTab === 'certifications' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {profile.certifications.map((c) => (
            <div key={c.id} className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2 flex items-center space-x-4">
              <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">{c.title}</h4>
                <p className="text-xs text-slate-400">{c.issuer} • Issued {c.year}</p>
                {c.credentialUrl && (
                  <a href={c.credentialUrl} target="_blank" rel="noreferrer" className="text-[11px] text-cyan-400 hover:underline">
                    Verified Credential URL →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
