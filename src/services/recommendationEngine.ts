import { StudentProfile, CareerRecommendation } from '../types';
import { defaultRecommendations } from '../data/mockData';

export function calculateCareerRecommendations(profile: StudentProfile): CareerRecommendation[] {
  const { technicalSkills, academic, assessment } = profile;
  
  // Calculate technical score multiplier based on verified skills count & level
  const skillNames = technicalSkills.map(s => s.name.toLowerCase());
  const hasPython = skillNames.includes('python');
  const hasReact = skillNames.includes('react') || skillNames.includes('react.js');
  const hasDB = skillNames.some(s => s.includes('sql') || s.includes('mongo') || s.includes('postgres'));
  
  return defaultRecommendations.map(rec => {
    let techScore = assessment.technicalScore;
    let aptScore = (assessment.aptitudeScores.logical + assessment.aptitudeScores.quantitative + assessment.aptitudeScores.verbal) / 3;
    let persScore = assessment.personalityScores.ocean.openness;
    let acadScore = (academic.cgpa / 10) * 100;
    
    // Dynamic recalculation based on profile changes
    if (rec.id === 'rec-1') { // Backend Systems
      if (hasPython && hasDB) techScore = Math.min(98, techScore + 5);
      aptScore = assessment.aptitudeScores.logical * 0.95 + 4;
    } else if (rec.id === 'rec-2') { // Full Stack
      if (hasReact && hasDB) techScore = Math.min(95, techScore + 4);
    } else if (rec.id === 'rec-3') { // ML Engineer
      if (hasPython) techScore = Math.min(94, techScore + 3);
      aptScore = (assessment.aptitudeScores.quantitative * 0.6 + assessment.aptitudeScores.logical * 0.4);
    }

    const compositeMatch = (techScore * 0.4) + (aptScore * 0.25) + (acadScore * 0.20) + (persScore * 0.15);
    const confidence = Math.min(0.98, Math.max(0.70, compositeMatch / 100));

    return {
      ...rec,
      matchPercentage: parseFloat(compositeMatch.toFixed(1)),
      confidenceScore: parseFloat(confidence.toFixed(2)),
      matchBreakdown: {
        technicalFit: Math.round(techScore),
        aptitudeFit: Math.round(aptScore),
        personalityFit: Math.round(persScore),
        academicFit: Math.round(acadScore),
      }
    };
  }).sort((a, b) => b.matchPercentage - a.matchPercentage);
}
