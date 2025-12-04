import React, { useState, useRef, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const ChatInputPanel = ({ onSendMessage, isResearchMode = false, onToggleResearchMode, disabled = false }) => {
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (textareaRef?.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef?.current?.scrollHeight, 128)}px`;
    }
  }, [message]);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (message?.trim() && !disabled && !isTyping) {
      onSendMessage && onSendMessage(message?.trim(), isResearchMode);
      setMessage('');
      if (textareaRef?.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSubmit(e);
    }
  };

  const handleToggleResearchMode = () => {
    onToggleResearchMode && onToggleResearchMode(!isResearchMode);
  };

  return (
    <div className="chat-input-panel">
      <div className="chat-input-container">
        <form onSubmit={handleSubmit}>
          <div className="chat-input-wrapper">
            <textarea
              ref={textareaRef}
              className="chat-textarea"
              placeholder="Ask a research question..."
              value={message}
              onChange={(e) => setMessage(e?.target?.value)}
              onKeyDown={handleKeyDown}
              disabled={disabled || isTyping}
              rows={1}
              aria-label="Message input"
            />
            
            <div className="chat-input-actions">
              <button
                type="button"
                className={`research-mode-toggle ${isResearchMode ? 'active' : 'inactive'}`}
                onClick={handleToggleResearchMode}
                disabled={disabled}
                aria-label={`Research mode ${isResearchMode ? 'enabled' : 'disabled'}`}
                aria-pressed={isResearchMode}
              >
                <Icon 
                  name="Search" 
                  size={16} 
                  color={isResearchMode ? 'var(--color-accent)' : 'var(--color-muted-foreground)'} 
                />
                <span>Deep Research</span>
              </button>
              
              <Button
                type="submit"
                variant="default"
                size="icon"
                disabled={!message?.trim() || disabled || isTyping}
                iconName="Send"
                iconSize={18}
                aria-label="Send message"
              />
            </div>
          </div>
        </form>
        
        {isTyping && (
          <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
            <div className="typing-indicator">
              <span className="typing-dot"></span>
              <span className="typing-dot"></span>
              <span className="typing-dot"></span>
            </div>
            <span>AI is thinking...</span>
          </div>
        )}
        
        <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
          <span>Press Enter to send, Shift + Enter for new line</span>
          {isResearchMode && (
            <span className="flex items-center gap-1">
              <Icon name="Sparkles" size={12} color="var(--color-accent)" />
              Deep research mode active
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatInputPanel;