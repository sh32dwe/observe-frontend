import React, { useState, useEffect, useRef } from 'react';
import { useSidebar } from '../../contexts/SidebarContext';
import ConversationSidebar from '../../components/ui/ConversationSidebar';
import ConversationHeader from '../../components/ui/ConversationHeader';
import ChatInputPanel from '../../components/ui/ChatInputPanel';
import MessageBubble from './components/MessageBubble';
import ResearchProgress from './components/ResearchProgress';
import EmptyState from './components/EmptyState';
import Icon from '../../components/AppIcon';

const MainChatInterface = () => {
  const { isOpen, toggleSidebar, closeSidebar, activeConversationId, setActiveConversationId } = useSidebar();
  const [messages, setMessages] = useState([]);
  const [isResearchMode, setIsResearchMode] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [researchProgress, setResearchProgress] = useState({ stage: 'query', progress: 0 });
  const [conversationTitle, setConversationTitle] = useState('New Conversation');
  const [messageCount, setMessageCount] = useState(0);
  const [lastUpdated, setLastUpdated] = useState(null);
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);

  const mockMessages = [
    {
      id: '1',
      role: 'user',
      content: 'Can you explain the latest developments in quantum computing?',
      timestamp: new Date('2025-12-04T09:30:00')?.toISOString(),
      isResearchMode: true
    },
    {
      id: '2',
      role: 'assistant',
      content: `Quantum computing has seen remarkable progress in recent years. Here are the key developments:\n\n1. **Quantum Supremacy Achievement**: Google's Sycamore processor demonstrated quantum supremacy by performing calculations that would take classical computers thousands of years.\n\n2. **Error Correction Advances**: Researchers have made significant strides in quantum error correction, which is crucial for building practical quantum computers.\n\n3. **Increased Qubit Counts**: IBM and other companies have developed quantum processors with over 100 qubits, bringing us closer to practical quantum advantage.\n\n4. **Quantum Cloud Services**: Major tech companies now offer cloud-based quantum computing platforms, making the technology more accessible to researchers and developers.\n\n5. **Real-World Applications**: Progress in quantum algorithms for drug discovery, financial modeling, and cryptography shows promising practical applications.`,
      timestamp: new Date('2025-12-04T09:30:45')?.toISOString(),
      isResearchMode: true,
      sources: [
        { title: 'Nature: Quantum Computing Breakthrough 2024', url: 'https://nature.com/quantum-2024' },
        { title: 'IBM Quantum Computing Roadmap', url: 'https://ibm.com/quantum-roadmap' },
        { title: 'Google AI Quantum Research', url: 'https://ai.google/quantum' }
      ]
    }
  ];

  useEffect(() => {
    if (activeConversationId) {
      const savedMessages = localStorage.getItem(`conversation_${activeConversationId}`);
      if (savedMessages) {
        const parsed = JSON.parse(savedMessages);
        setMessages(parsed?.messages || []);
        setConversationTitle(parsed?.title || 'New Conversation');
        setMessageCount(parsed?.messages?.length || 0);
        setLastUpdated(parsed?.lastUpdated);
      } else {
        setMessages(mockMessages);
        setConversationTitle('Quantum Computing Research');
        setMessageCount(mockMessages?.length);
        setLastUpdated(new Date('2025-12-04T09:30:45')?.toISOString());
      }
    } else {
      setMessages([]);
      setConversationTitle('New Conversation');
      setMessageCount(0);
      setLastUpdated(null);
    }
  }, [activeConversationId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isProcessing]);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (content, researchMode) => {
    if (!content?.trim()) return;

    const newUserMessage = {
      id: Date.now()?.toString(),
      role: 'user',
      content: content?.trim(),
      timestamp: new Date()?.toISOString(),
      isResearchMode: researchMode
    };

    setMessages(prev => [...prev, newUserMessage]);
    setIsProcessing(true);

    if (researchMode) {
      const stages = ['query', 'retrieval', 'processing', 'generation'];
      for (let i = 0; i < stages?.length; i++) {
        setResearchProgress({ stage: stages?.[i], progress: 0 });
        
        for (let progress = 0; progress <= 100; progress += 20) {
          await new Promise(resolve => setTimeout(resolve, 200));
          setResearchProgress({ stage: stages?.[i], progress });
        }
      }
    } else {
      await new Promise(resolve => setTimeout(resolve, 1500));
    }

    const aiResponse = {
      id: (Date.now() + 1)?.toString(),
      role: 'assistant',
      content: researchMode 
        ? `Based on comprehensive research, here's what I found:\n\nYour query about "${content}" involves multiple aspects that I've analyzed using our multi-agent RAG pipeline. The research indicates several key findings that are supported by recent academic publications and industry reports.\n\nThe information has been cross-referenced across multiple authoritative sources to ensure accuracy and relevance. Would you like me to dive deeper into any specific aspect?`
        : `Thank you for your question about "${content}". I can provide you with information on this topic. For more comprehensive insights, consider enabling Deep Research mode for enhanced analysis with source attribution.`,
      timestamp: new Date()?.toISOString(),
      isResearchMode: researchMode,
      sources: researchMode ? [
        { title: 'Academic Research Database - Recent Publications', url: 'https://academic-db.com/research' },
        { title: 'Industry Analysis Report 2024', url: 'https://industry-reports.com/2024' },
        { title: 'Expert Opinion and Analysis', url: 'https://expert-analysis.com/insights' }
      ] : undefined
    };

    setMessages(prev => [...prev, aiResponse]);
    setIsProcessing(false);
    setMessageCount(prev => prev + 2);
    setLastUpdated(new Date()?.toISOString());

    if (!activeConversationId) {
      const newConvId = Date.now()?.toString();
      setActiveConversationId(newConvId);
      setConversationTitle(content?.slice(0, 50) + (content?.length > 50 ? '...' : ''));
    }

    const conversationData = {
      messages: [...messages, newUserMessage, aiResponse],
      title: conversationTitle,
      lastUpdated: new Date()?.toISOString()
    };
    localStorage.setItem(`conversation_${activeConversationId || Date.now()}`, JSON.stringify(conversationData));
  };

  const handleCopyMessage = (content) => {
    navigator.clipboard?.writeText(content);
  };

  const handleRegenerateResponse = (messageId) => {
    const messageIndex = messages?.findIndex(m => m?.id === messageId);
    if (messageIndex > 0) {
      const previousUserMessage = messages?.[messageIndex - 1];
      if (previousUserMessage?.role === 'user') {
        setMessages(prev => prev?.slice(0, messageIndex));
        handleSendMessage(previousUserMessage?.content, previousUserMessage?.isResearchMode);
      }
    }
  };

  const handleExportConversation = async (convId) => {
    const conversationData = localStorage.getItem(`conversation_${convId || activeConversationId}`);
    if (conversationData) {
      const parsed = JSON.parse(conversationData);
      const exportText = parsed?.messages?.map(m => 
        `[${new Date(m.timestamp)?.toLocaleString()}] ${m?.role?.toUpperCase()}: ${m?.content}`
      )?.join('\n\n');
      
      const blob = new Blob([exportText], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `conversation_${parsed?.title?.replace(/[^a-z0-9]/gi, '_')}.txt`;
      a?.click();
      URL.revokeObjectURL(url);
    }
  };

  const handleConversationSelect = (convId) => {
    setActiveConversationId(convId);
    closeSidebar();
  };

  const handleNewChat = (prompt) => {
    setActiveConversationId(null);
    setMessages([]);
    setConversationTitle('New Conversation');
    setMessageCount(0);
    setLastUpdated(null);
    
    if (prompt) {
      setTimeout(() => {
        handleSendMessage(prompt, false);
      }, 100);
    }
  };

  const handleStartNewChat = (prompt) => {
    handleNewChat(prompt);
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <ConversationSidebar
        isOpen={isOpen}
        onToggle={toggleSidebar}
        activeConversationId={activeConversationId}
        onConversationSelect={handleConversationSelect}
        onNewChat={handleNewChat}
      />
      <div className={`flex-1 flex flex-col transition-all duration-300 ${isOpen ? 'main-content with-sidebar' : 'main-content'}`}>
        <ConversationHeader
          conversationTitle={conversationTitle}
          conversationId={activeConversationId}
          messageCount={messageCount}
          lastUpdated={lastUpdated}
          onExport={handleExportConversation}
          onSettings={() => {}}
          onToggleSidebar={toggleSidebar}
        />

        <div 
          ref={messagesContainerRef}
          className="flex-1 overflow-y-auto custom-scrollbar pb-4"
        >
          {messages?.length === 0 ? (
            <EmptyState onStartNewChat={handleStartNewChat} />
          ) : (
            <div className="max-w-4xl mx-auto px-4">
              {messages?.map((message) => (
                <MessageBubble
                  key={message?.id}
                  message={message}
                  onCopy={handleCopyMessage}
                  onRegenerate={handleRegenerateResponse}
                />
              ))}
              
              {isProcessing && isResearchMode && (
                <div className="py-4">
                  <ResearchProgress 
                    stage={researchProgress?.stage} 
                    progress={researchProgress?.progress} 
                  />
                </div>
              )}
              
              {isProcessing && !isResearchMode && (
                <div className="message-container assistant">
                  <div className="message-avatar assistant">
                    <Icon name="Bot" size={18} color="currentColor" />
                  </div>
                  <div className="message-content">
                    <div className="typing-indicator">
                      <span className="typing-dot"></span>
                      <span className="typing-dot"></span>
                      <span className="typing-dot"></span>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        <ChatInputPanel
          onSendMessage={handleSendMessage}
          isResearchMode={isResearchMode}
          onToggleResearchMode={setIsResearchMode}
          disabled={isProcessing}
        />
      </div>
    </div>
  );
};

export default MainChatInterface;