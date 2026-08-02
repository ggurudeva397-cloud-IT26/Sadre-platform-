import React, { useState } from 'react';
import { UserRole, StudentProfile, CareerRecommendation } from './types';
import { initialStudentProfile, defaultRecommendations } from './data/mockData';
import { calculateCareerRecommendations } from './services/recommendationEngine';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { StudentDashboard } from './components/StudentDashboard';
import { ProfileBuilder } from './components/ProfileBuilder';
import { AssessmentSuite } from './components/AssessmentSuite';
import { RecommendationResults } from './components/RecommendationResults';
import { LearningRoadmap } from './components/LearningRoadmap';
import { PdfReportModal } from './components/PdfReportModal';
import { CounselorPortal } from './components/CounselorPortal';
import { PlacementAnalytics } from './components/PlacementAnalytics';
import { AdminConsole } from './components/AdminConsole';

export const App: React.FC = () => {
  const [currentRole, setCurrentRole] = useState<UserRole>('student');
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [profile, setProfile] = useState<StudentProfile>(initialStudentProfile);
  const [recommendations, setRecommendations] = useState<CareerRecommendation[]>(
    calculateCareerRecommendations(initialStudentProfile)
  );

  const handleRoleChange = (role: UserRole) => {
    setCurrentRole(role);
    if (role === 'student') setCurrentTab('dashboard');
    else if (role === 'counselor') setCurrentTab('counselor');
    else if (role === 'placement_officer') setCurrentTab('placement');
    else if (role === 'admin') setCurrentTab('admin');
  };

  const handleUpdateProfile = (updatedProfile: StudentProfile) => {
    setProfile(updatedProfile);
    // Recalculate AI recommendations dynamically!
    const newRecs = calculateCareerRecommendations(updatedProfile);
    setRecommendations(newRecs);
  };

  const handleSelectRoadmapForRec = (rec: CareerRecommendation) => {
    setCurrentTab('roadmap');
  };

  const handleSaveCounselorNote = (studentId: string, note: string, overrideRank?: number) => {
    const updatedRecs = recommendations.map((r, idx) => {
      if (idx === 0) {
        return { ...r, counselorNotes: note, counselorOverrideRank: overrideRank };
      }
      return r;
    });
    setRecommendations(updatedRecs);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col bg-grid-pattern selection:bg-indigo-500 selection:text-white">
      {/* Top Header */}
      <Header
        currentRole={currentRole}
        onRoleChange={handleRoleChange}
        studentName={profile.fullName}
        studentAvatar={profile.avatarUrl}
        cgpa={profile.academic.cgpa}
      />

      {/* Main Tab Navigation */}
      <Navigation
        currentTab={currentTab}
        onTabChange={setCurrentTab}
        currentRole={currentRole}
        assessmentComplete={profile.assessment.technicalCompleted}
      />

      {/* Core Body Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentRole === 'student' && (
          <>
            {currentTab === 'dashboard' && (
              <StudentDashboard
                profile={profile}
                recommendations={recommendations}
                onNavigate={setCurrentTab}
              />
            )}

            {currentTab === 'profile' && (
              <ProfileBuilder
                profile={profile}
                onUpdateProfile={handleUpdateProfile}
              />
            )}

            {currentTab === 'assessments' && (
              <AssessmentSuite
                profile={profile}
                onUpdateAssessment={handleUpdateProfile}
              />
            )}

            {currentTab === 'recommendations' && (
              <RecommendationResults
                recommendations={recommendations}
                onSelectRoadmap={handleSelectRoadmapForRec}
              />
            )}

            {currentTab === 'roadmap' && (
              <LearningRoadmap
                recommendation={recommendations[0]}
              />
            )}

            {currentTab === 'pdf_report' && (
              <PdfReportModal
                profile={profile}
                recommendations={recommendations}
              />
            )}
          </>
        )}

        {currentRole === 'counselor' && (
          <CounselorPortal
            students={[profile]}
            recommendations={recommendations}
            onSaveCounselorNote={handleSaveCounselorNote}
          />
        )}

        {currentRole === 'placement_officer' && (
          <PlacementAnalytics />
        )}

        {currentRole === 'admin' && (
          <AdminConsole />
        )}
      </main>

      {/* Global Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            <span className="font-bold text-slate-300">PathFinder AI Enterprise</span> • Final Year Project & Solution Architecture
          </div>
          <div className="flex items-center space-x-4 text-slate-400">
            <span>SRS Phase 1 Compliant</span>
            <span>•</span>
            <span>GDPR / FERPA Protected</span>
            <span>•</span>
            <span className="text-emerald-400 font-medium">System SLA: 99.9%</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
