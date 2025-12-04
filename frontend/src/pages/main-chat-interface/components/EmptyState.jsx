import React from 'react';
import Icon from '../../../components/AppIcon';


const EmptyState = ({ onStartNewChat }) => {
  const suggestions = [
    {
      id: 1,
      icon: 'BookOpen',
      title: 'Research a Topic',
      description: 'Explore complex subjects with deep research capabilities',
      prompt: 'Explain the latest developments in quantum computing and their practical applications'
    },
    {
      id: 2,
      icon: 'TrendingUp',
      title: 'Analyze Data',
      description: 'Get insights from data analysis and trend identification',
      prompt: 'What are the current trends in artificial intelligence and machine learning?'
    },
    {
      id: 3,
      icon: 'Lightbulb',
      title: 'Generate Ideas',
      description: 'Brainstorm creative solutions and innovative concepts',
      prompt: 'Suggest innovative approaches to sustainable energy solutions'
    },
    {
      id: 4,
      icon: 'FileText',
      title: 'Summarize Content',
      description: 'Get concise summaries of complex documents or topics',
      prompt: 'Summarize the key findings from recent climate change research'
    }
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-280px)] p-8">
      <div className="max-w-3xl w-full text-center">
        <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10">
          <Icon name="MessageSquare" size={40} color="var(--color-primary)" />
        </div>
        
        <h1 className="text-3xl font-semibold text-foreground mb-3">
          Welcome to RAG Research Assistant
        </h1>
        
        <p className="text-lg text-muted-foreground mb-8">
          Your intelligent AI companion for deep research and conversational assistance. Ask anything or try one of these suggestions:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {suggestions?.map((suggestion) => (
            <button
              key={suggestion?.id}
              onClick={() => onStartNewChat && onStartNewChat(suggestion?.prompt)}
              className="p-4 text-left bg-card border border-border rounded-lg hover:border-primary/50 hover:shadow-md transition-all duration-200 group"
            >
              <div className="flex items-start gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-accent/10 group-hover:bg-accent/20 transition-colors duration-200">
                  <Icon name={suggestion?.icon} size={20} color="var(--color-accent)" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-foreground mb-1">
                    {suggestion?.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-2">
                    {suggestion?.description}
                  </p>
                  <p className="text-xs text-accent line-clamp-2">
                    "{suggestion?.prompt}"
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Icon name="Sparkles" size={16} color="var(--color-accent)" />
            <span>Deep Research Mode</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-2">
            <Icon name="MessageCircle" size={16} color="var(--color-accent)" />
            <span>Context-Aware Conversations</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-2">
            <Icon name="Database" size={16} color="var(--color-accent)" />
            <span>Multi-Agent RAG Pipeline</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmptyState;