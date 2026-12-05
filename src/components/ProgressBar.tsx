import { CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAssessment } from '@/context/AssessmentContext';
import { sections } from '@/data/questions';

export const ProgressBar = () => {
  const navigate = useNavigate();
  const { state, getCompletionPercentage } = useAssessment();
  const percentage = getCompletionPercentage();
  const answeredCount = Object.keys(state.answers).length;

  // Check if a section is accessible (started or completed, or previous sections are complete)
  const isSectionAccessible = (sectionId: number): boolean => {
    // Section 1 is always accessible if profile is complete
    if (sectionId === 1) return !!state.companyProfile;
    
    // Section is accessible if it's complete, current, or all previous sections are complete
    if (state.completedSections.includes(sectionId)) return true;
    if (state.currentSection === sectionId) return true;
    
    // Check if all previous sections are complete
    for (let i = 1; i < sectionId; i++) {
      if (!state.completedSections.includes(i)) return false;
    }
    return true;
  };

  const handleProfileClick = () => {
    navigate('/assessment/profile');
  };

  const handleSectionClick = (sectionId: number) => {
    if (isSectionAccessible(sectionId)) {
      navigate(`/assessment/section/${sectionId}`);
    }
  };

  return (
    <div className="sticky top-0 z-50 bg-background border-b shadow-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[15px] font-semibold text-foreground">
            {answeredCount} of 25 questions complete | {percentage}%
          </span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
          <div 
            className="h-full bg-accent transition-all duration-500 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>

        {/* Section Indicators */}
        <div className="flex items-center gap-2 mt-4 flex-wrap">
          <button
            onClick={handleProfileClick}
            className="rounded-sm px-1 py-1 text-[13px] font-medium text-accent underline underline-offset-4 hover:text-accent-hover transition-colors cursor-pointer mr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Profile
          </button>
          {state.companyProfile && (
            <CheckCircle2 className="w-4 h-4 text-maturity-managed-accessible" aria-hidden="true" />
          )}
          
          {sections.map((section) => {
            const isComplete = state.completedSections.includes(section.id);
            const isCurrent = state.currentSection === section.id;
            const isAccessible = isSectionAccessible(section.id);
            
            return (
              <div key={section.id} className="flex items-center gap-2">
                <span className="text-muted-foreground text-[13px]">|</span>
                <button
                  onClick={() => handleSectionClick(section.id)}
                  disabled={!isAccessible}
                  className={`rounded-sm px-1 py-1 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                    isCurrent ? 'text-accent font-semibold underline underline-offset-4 cursor-pointer' :
                    isComplete ? 'text-foreground hover:text-accent hover:underline cursor-pointer' :
                    isAccessible ? 'text-foreground hover:text-accent hover:underline cursor-pointer' :
                    'rounded-full bg-muted px-2 text-muted-foreground opacity-20 cursor-not-allowed'
                  }`}
                >
                  Section {section.id}
                </button>
                {isComplete && (
                  <CheckCircle2 className="w-4 h-4 text-maturity-managed-accessible" aria-hidden="true" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};