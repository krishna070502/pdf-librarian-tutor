export interface Document {
  id: string;
  name: string;
  content: string;
  chunks: DocumentChunk[];
  metadata: {
    pageCount: number;
    fileSize: number;
    uploadDate: Date;
    type: string;
  };
}

export interface DocumentChunk {
  id: string;
  content: string;
  pageNumber: number;
  startIndex: number;
  endIndex: number;
  embedding?: number[];
}

export interface ChatMessage {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  citations?: Citation[];
  timestamp: Date;
}

export interface Citation {
  documentId: string;
  documentName: string;
  pageNumber: number;
  snippet: string;
  confidence: number;
}

export interface QuizQuestion {
  id: string;
  type: 'mcq' | 'short-answer';
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  source: Citation;
}

export interface AgentActivity {
  id: string;
  agent: 'planner' | 'retriever' | 'writer' | 'critic';
  action: string;
  status: 'active' | 'completed' | 'error';
  details?: string;
  timestamp: Date;
}

export interface AgentResponse {
  answer: string;
  citations: Citation[];
  confidence: number;
}