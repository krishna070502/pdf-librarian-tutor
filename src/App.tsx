import React, { useState, useRef } from 'react';
import { Upload, FileText, MessageSquare, Brain, Download, Search, BookOpen, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import DocumentUpload from './components/DocumentUpload';
import ChatInterface from './components/ChatInterface';
import QuizGenerator from './components/QuizGenerator';
import AgentStatus from './components/AgentStatus';
import DocumentViewer from './components/DocumentViewer';
import { DocumentProcessor } from './services/DocumentProcessor';
import { MultiAgentPipeline } from './services/MultiAgentPipeline';
import { Document, ChatMessage, QuizQuestion, AgentActivity } from './types';

function App() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [activeTab, setActiveTab] = useState<'upload' | 'chat' | 'quiz'>('upload');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [agentActivity, setAgentActivity] = useState<AgentActivity[]>([]);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  
  const documentProcessor = useRef(new DocumentProcessor());
  const agentPipeline = useRef(new MultiAgentPipeline());

  const handleDocumentUpload = async (files: FileList) => {
    setIsProcessing(true);
    setAgentActivity([]);
    
    try {
      const newDocuments = await documentProcessor.current.processDocuments(files, (activity) => {
        setAgentActivity(prev => [...prev, activity]);
      });
      
      setDocuments(prev => [...prev, ...newDocuments]);
      
      if (newDocuments.length > 0) {
        setActiveTab('chat');
      }
    } catch (error) {
      console.error('Document processing failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleChatMessage = async (message: string) => {
    if (documents.length === 0) return;
    
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: message,
      timestamp: new Date()
    };
    
    setChatMessages(prev => [...prev, userMessage]);
    setIsProcessing(true);
    setAgentActivity([]);

    try {
      const response = await agentPipeline.current.processQuery(
        message,
        documents,
        (activity) => setAgentActivity(prev => [...prev, activity])
      );
      
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: response.answer,
        citations: response.citations,
        timestamp: new Date()
      };
      
      setChatMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Query processing failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleGenerateQuiz = async () => {
    if (documents.length === 0) return;
    
    setIsProcessing(true);
    setAgentActivity([]);
    setActiveTab('quiz');

    try {
      const questions = await agentPipeline.current.generateQuiz(
        documents,
        (activity) => setAgentActivity(prev => [...prev, activity])
      );
      
      setQuizQuestions(questions);
    } catch (error) {
      console.error('Quiz generation failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const TabButton = ({ tab, icon: Icon, label, isActive, onClick }: {
    tab: string;
    icon: any;
    label: string;
    isActive: boolean;
    onClick: () => void;
  }) => (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
        isActive
          ? 'bg-blue-600 text-white shadow-lg'
          : 'bg-white text-gray-600 hover:bg-gray-50 hover:text-gray-800 border border-gray-200'
      }`}
    >
      <Icon className="w-4 h-4" />
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-600 rounded-lg">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">PDF Librarian & Tutor</h1>
                <p className="text-sm text-gray-500">Multi-Agent Document Analysis System</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="text-sm text-gray-500">
                {documents.length} document{documents.length !== 1 ? 's' : ''} loaded
              </div>
              {documents.length > 0 && (
                <button
                  onClick={handleGenerateQuiz}
                  disabled={isProcessing}
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Brain className="w-4 h-4" />
                  Generate Quiz
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-6">
          <TabButton
            tab="upload"
            icon={Upload}
            label="Upload Documents"
            isActive={activeTab === 'upload'}
            onClick={() => setActiveTab('upload')}
          />
          <TabButton
            tab="chat"
            icon={MessageSquare}
            label={`Q&A Chat ${chatMessages.length > 0 ? `(${chatMessages.length})` : ''}`}
            isActive={activeTab === 'chat'}
            onClick={() => setActiveTab('chat')}
          />
          <TabButton
            tab="quiz"
            icon={Brain}
            label={`Quiz ${quizQuestions.length > 0 ? `(${quizQuestions.length})` : ''}`}
            isActive={activeTab === 'quiz'}
            onClick={() => setActiveTab('quiz')}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === 'upload' && (
              <DocumentUpload
                documents={documents}
                onUpload={handleDocumentUpload}
                onDocumentSelect={setSelectedDocument}
                isProcessing={isProcessing}
              />
            )}
            
            {activeTab === 'chat' && (
              <ChatInterface
                messages={chatMessages}
                onSendMessage={handleChatMessage}
                isProcessing={isProcessing}
                documents={documents}
              />
            )}
            
            {activeTab === 'quiz' && (
              <QuizGenerator
                questions={quizQuestions}
                isGenerating={isProcessing}
                onExport={(format) => console.log(`Exporting quiz as ${format}`)}
              />
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            {/* Agent Activity */}
            <AgentStatus
              activities={agentActivity}
              isProcessing={isProcessing}
            />
            
            {/* Document Viewer */}
            {selectedDocument && (
              <DocumentViewer
                document={selectedDocument}
                onClose={() => setSelectedDocument(null)}
              />
            )}
            
            {/* Quick Stats */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Quick Stats</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Documents:</span>
                  <span className="font-medium">{documents.length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Chat Messages:</span>
                  <span className="font-medium">{chatMessages.length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Quiz Questions:</span>
                  <span className="font-medium">{quizQuestions.length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Total Pages:</span>
                  <span className="font-medium">
                    {documents.reduce((sum, doc) => sum + (doc.metadata.pageCount || 0), 0)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;