import React from 'react';
import Icon from '../../../components/AppIcon';

const ResearchProgress = ({ stage, progress }) => {
  const stages = [
    { id: 'query', label: 'Analyzing Query', icon: 'Search' },
    { id: 'retrieval', label: 'Retrieving Information', icon: 'Database' },
    { id: 'processing', label: 'Processing Data', icon: 'Cpu' },
    { id: 'generation', label: 'Generating Response', icon: 'Sparkles' }
  ];

  const currentStageIndex = stages?.findIndex(s => s?.id === stage);

  return (
    <div className="p-4 bg-card rounded-lg border border-border">
      <div className="flex items-center gap-2 mb-4">
        <Icon name="Loader" size={16} color="var(--color-accent)" className="animate-spin" />
        <span className="text-sm font-medium text-foreground">Deep Research in Progress</span>
      </div>
      <div className="space-y-3">
        {stages?.map((stageItem, index) => {
          const isActive = index === currentStageIndex;
          const isCompleted = index < currentStageIndex;
          
          return (
            <div key={stageItem?.id} className="flex items-center gap-3">
              <div className={`flex items-center justify-center w-8 h-8 rounded-full transition-all duration-200 ${
                isActive ? 'bg-accent text-accent-foreground' :
                isCompleted ? 'bg-success text-success-foreground': 'bg-muted text-muted-foreground'
              }`}>
                {isCompleted ? (
                  <Icon name="Check" size={16} color="currentColor" />
                ) : (
                  <Icon name={stageItem?.icon} size={16} color="currentColor" />
                )}
              </div>
              <div className="flex-1">
                <div className={`text-sm font-medium transition-colors duration-200 ${
                  isActive ? 'text-foreground' :
                  isCompleted ? 'text-success': 'text-muted-foreground'
                }`}>
                  {stageItem?.label}
                </div>
                
                {isActive && (
                  <div className="mt-1 w-full bg-muted rounded-full h-1.5 overflow-hidden">
                    <div 
                      className="h-full bg-accent transition-all duration-300 ease-out"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-4 text-xs text-muted-foreground text-center">
        This may take a few moments as we gather comprehensive information
      </div>
    </div>
  );
};

export default ResearchProgress;