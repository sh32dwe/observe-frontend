import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MessageBubble = ({ message, onCopy, onRegenerate }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    if (onCopy) {
      onCopy(message?.content);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date?.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className={`message-container ${message?.role}`}>
      <div className={`message-avatar ${message?.role}`}>
        {message?.role === 'user' ? (
          <Icon name="User" size={18} color="currentColor" />
        ) : (
          <Icon name="Bot" size={18} color="currentColor" />
        )}
      </div>
      <div className="message-content">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-medium text-foreground">
            {message?.role === 'user' ? 'You' : 'AI Assistant'}
          </span>
          <span className="text-xs text-muted-foreground">
            {formatTimestamp(message?.timestamp)}
          </span>
          {message?.isResearchMode && (
            <span className="flex items-center gap-1 text-xs text-accent">
              <Icon name="Sparkles" size={12} color="var(--color-accent)" />
              Deep Research
            </span>
          )}
        </div>
        
        <div className="message-text">
          {message?.content}
        </div>

        {message?.sources && message?.sources?.length > 0 && (
          <div className="mt-3 p-3 bg-muted/50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Icon name="FileText" size={14} color="var(--color-muted-foreground)" />
              <span className="text-xs font-medium text-muted-foreground">
                Research Sources ({message?.sources?.length})
              </span>
            </div>
            <div className="space-y-2">
              {message?.sources?.map((source, index) => (
                <div key={index} className="text-xs text-muted-foreground">
                  <span className="font-medium">{index + 1}.</span> {source?.title}
                  {source?.url && (
                    <a 
                      href={source?.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="ml-2 text-accent hover:underline"
                    >
                      <Icon name="ExternalLink" size={10} color="var(--color-accent)" className="inline" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {message?.role === 'assistant' && (
          <div className="message-actions">
            <Button
              variant="ghost"
              size="xs"
              onClick={handleCopy}
              iconName={isCopied ? "Check" : "Copy"}
              iconSize={14}
              aria-label="Copy message"
            >
              {isCopied ? 'Copied' : 'Copy'}
            </Button>
            <Button
              variant="ghost"
              size="xs"
              onClick={() => onRegenerate && onRegenerate(message?.id)}
              iconName="RefreshCw"
              iconSize={14}
              aria-label="Regenerate response"
            >
              Regenerate
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;