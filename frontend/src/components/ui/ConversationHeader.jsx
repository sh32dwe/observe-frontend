import React, { useState } from 'react';

import Button from './Button';

const ConversationHeader = ({ 
  conversationTitle = 'New Conversation',
  conversationId,
  messageCount = 0,
  lastUpdated,
  onExport,
  onSettings,
  onToggleSidebar
}) => {
  const [isExporting, setIsExporting] = useState(false);

  const formatLastUpdated = (timestamp) => {
    if (!timestamp) return 'Just now';
    const date = new Date(timestamp);
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return date?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const handleExport = async () => {
    if (isExporting) return;
    setIsExporting(true);
    
    try {
      if (onExport) {
        await onExport(conversationId);
      }
    } finally {
      setTimeout(() => setIsExporting(false), 1000);
    }
  };

  return (
    <header className="conversation-header">
      <div className="conversation-header-content">
        <div className="conversation-header-info">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={onToggleSidebar}
            iconName="Menu"
            iconSize={20}
            aria-label="Open sidebar"
          />
          
          <div>
            <h1 className="conversation-header-title">{conversationTitle}</h1>
            <div className="conversation-header-meta">
              <span>{messageCount} messages</span>
              <span className="mx-2">•</span>
              <span>Updated {formatLastUpdated(lastUpdated)}</span>
            </div>
          </div>
        </div>

        <div className="conversation-header-actions">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleExport}
            loading={isExporting}
            iconName="Download"
            iconSize={18}
            aria-label="Export conversation"
          />
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onSettings}
            iconName="Settings"
            iconSize={18}
            aria-label="Conversation settings"
          />
        </div>
      </div>
    </header>
  );
};

export default ConversationHeader;