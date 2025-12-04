import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Input from './Input';
import Button from './Button';

const ConversationSidebar = ({ isOpen = false, onToggle, activeConversationId, onConversationSelect, onNewChat }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [conversations, setConversations] = useState([]);

  useEffect(() => {
    const savedConversations = localStorage.getItem('rag_conversations');
    if (savedConversations) {
      setConversations(JSON.parse(savedConversations));
    } else {
      const defaultConversations = [
        {
          id: '1',
          title: 'Machine Learning Research',
          preview: 'Exploring neural network architectures...',
          timestamp: new Date('2025-12-03T14:30:00')?.toISOString(),
          messageCount: 12
        },
        {
          id: '2',
          title: 'Climate Change Analysis',
          preview: 'Analyzing recent climate data trends...',
          timestamp: new Date('2025-12-02T09:15:00')?.toISOString(),
          messageCount: 8
        },
        {
          id: '3',
          title: 'Quantum Computing Overview',
          preview: 'Understanding quantum algorithms...',
          timestamp: new Date('2025-12-01T16:45:00')?.toISOString(),
          messageCount: 15
        }
      ];
      setConversations(defaultConversations);
      localStorage.setItem('rag_conversations', JSON.stringify(defaultConversations));
    }
  }, []);

  const filteredConversations = conversations?.filter(conv =>
    conv?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    conv?.preview?.toLowerCase()?.includes(searchQuery?.toLowerCase())
  );

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return 'Yesterday';
    return date?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const handleNewChat = () => {
    const newConversation = {
      id: Date.now()?.toString(),
      title: 'New Conversation',
      preview: 'Start a new research session...',
      timestamp: new Date()?.toISOString(),
      messageCount: 0
    };
    const updatedConversations = [newConversation, ...conversations];
    setConversations(updatedConversations);
    localStorage.setItem('rag_conversations', JSON.stringify(updatedConversations));
    if (onNewChat) onNewChat(newConversation?.id);
    if (onConversationSelect) onConversationSelect(newConversation?.id);
  };

  return (
    <>
      {isOpen && (
        <div 
          className="sidebar-overlay animate-fade-in"
          onClick={onToggle}
          aria-hidden="true"
        />
      )}
      <aside 
        className={`conversation-sidebar ${!isOpen ? 'collapsed' : ''} animate-slide-in`}
        aria-label="Conversation history"
      >
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <Icon name="MessageSquare" size={24} color="var(--color-primary)" />
          </div>
          <span className="sidebar-logo-text">RAG Assistant</span>
          <Button
            variant="ghost"
            size="icon"
            className="ml-auto lg:hidden"
            onClick={onToggle}
            iconName="X"
            iconSize={20}
            aria-label="Close sidebar"
          />
        </div>

        <div className="sidebar-content">
          <div className="sidebar-search">
            <Input
              type="search"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
              className="w-full"
            />
            <Button
              variant="default"
              fullWidth
              className="mt-3"
              onClick={handleNewChat}
              iconName="Plus"
              iconPosition="left"
            >
              New Chat
            </Button>
          </div>

          <div className="sidebar-conversations custom-scrollbar">
            {filteredConversations?.length === 0 ? (
              <div className="p-4 text-center text-sm text-muted-foreground">
                {searchQuery ? 'No conversations found' : 'No conversations yet'}
              </div>
            ) : (
              filteredConversations?.map((conversation) => (
                <div
                  key={conversation?.id}
                  className={`conversation-item ${activeConversationId === conversation?.id ? 'active' : ''}`}
                  onClick={() => onConversationSelect && onConversationSelect(conversation?.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e?.key === 'Enter' || e?.key === ' ') {
                      onConversationSelect && onConversationSelect(conversation?.id);
                    }
                  }}
                  aria-label={`Open conversation: ${conversation?.title}`}
                  aria-current={activeConversationId === conversation?.id ? 'true' : 'false'}
                >
                  <div className="flex-shrink-0">
                    <Icon name="MessageCircle" size={20} color="var(--color-muted-foreground)" />
                  </div>
                  <div className="conversation-item-content">
                    <h3 className="conversation-item-title">{conversation?.title}</h3>
                    <p className="conversation-item-preview">{conversation?.preview}</p>
                    <div className="conversation-item-meta">
                      <span>{formatTimestamp(conversation?.timestamp)}</span>
                      <span>•</span>
                      <span>{conversation?.messageCount} messages</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </aside>
    </>
  );
};

export default ConversationSidebar;