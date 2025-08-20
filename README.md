# PDF Librarian & Tutor 📚🤖

A sophisticated multi-agent document analysis system that transforms PDF documents into interactive learning experiences. Built with React, TypeScript, and AI-powered agents for document processing, Q&A chat, and intelligent quiz generation.

## ✨ Features

### 🔄 Multi-Agent Architecture
- **Planner Agent**: Orchestrates the document analysis workflow
- **Retriever Agent**: Searches and retrieves relevant document chunks
- **Writer Agent**: Generates human-like responses and quiz questions
- **Critic Agent**: Reviews and validates generated content for accuracy

### 📄 Document Processing
- **PDF Upload & Analysis**: Drag-and-drop PDF upload with automatic text extraction
- **Intelligent Chunking**: Smart document segmentation for optimal retrieval
- **Metadata Extraction**: Page count, file size, and document metadata tracking
- **Real-time Processing**: Live agent activity monitoring during document analysis

### 💬 Interactive Q&A Chat
- **Context-Aware Responses**: AI-powered answers based on uploaded documents
- **Source Citations**: Every response includes document references with page numbers
- **Conversation History**: Persistent chat history with timestamps
- **Multi-Document Support**: Query across multiple uploaded documents simultaneously

### 🎯 Interactive Quiz System
- **Dual Mode Operation**:
  - **Quiz Mode**: Interactive learning with answer revelation after user input
  - **Study Mode**: Immediate answer visibility for review purposes
- **Question Types**:
  - Multiple Choice Questions (MCQ) with clickable options
  - Short Answer Questions with text input
- **Smart Feedback**: 
  - Visual indicators for correct/incorrect answers
  - Detailed explanations for each question
  - Real-time score calculation and progress tracking
- **Export Functionality**: Export quizzes to PDF or CSV formats

### 📊 Advanced Features
- **Real-time Agent Monitoring**: Watch AI agents work in real-time
- **Document Viewer**: In-app PDF preview with page navigation
- **Progress Tracking**: Quiz completion statistics and performance metrics
- **Responsive Design**: Fully responsive interface for all device sizes

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager
- Modern web browser

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/krishna070502/pdf-librarian-tutor.git
   cd pdf-librarian-tutor
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Add your API keys and configuration
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173` to access the application

## 🏗️ Project Structure

```
src/
├── components/           # React components
│   ├── AgentStatus.tsx   # Real-time agent activity monitor
│   ├── ChatInterface.tsx # Q&A chat interface
│   ├── DocumentUpload.tsx # File upload and management
│   ├── DocumentViewer.tsx # PDF document viewer
│   └── QuizGenerator.tsx  # Interactive quiz system
├── services/             # Core business logic
│   ├── DocumentProcessor.ts    # PDF processing and chunking
│   ├── GeminiService.ts       # AI service integration
│   └── MultiAgentPipeline.ts  # Multi-agent orchestration
├── types/               # TypeScript type definitions
│   └── index.ts         # Shared interfaces and types
└── App.tsx             # Main application component
```

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Build Tool**: Vite
- **AI Integration**: Google Gemini API
- **PDF Processing**: Custom document chunking algorithms
- **State Management**: React Hooks (useState, useRef)
- **Icons**: Lucide React
- **Styling**: Tailwind CSS with custom components

## 🎯 Usage Guide

### 1. Upload Documents
- Drag and drop PDF files or click to browse
- Watch real-time agent processing
- View document metadata and processing status

### 2. Ask Questions
- Navigate to the Q&A Chat tab
- Type questions about your uploaded documents
- Receive AI-generated answers with source citations

### 3. Generate Quizzes
- Click "Generate Quiz" to create questions automatically
- Choose between Interactive Quiz Mode or Study Mode
- Answer questions and receive immediate feedback
- Export your quiz for external use

## 🎨 Key Features in Detail

### Interactive Quiz Experience
The quiz system has been specifically designed to enhance learning:

- **Progressive Revelation**: Answers are hidden until users submit their responses
- **Visual Feedback**: Clear indicators show correct/incorrect answers
- **Score Tracking**: Real-time progress and performance metrics
- **Two Learning Modes**: Switch between testing and studying modes

### Multi-Agent Intelligence
The system employs multiple specialized AI agents:

- **Intelligent Planning**: Strategic approach to document analysis
- **Accurate Retrieval**: Context-aware document search
- **Quality Writing**: Human-like response generation
- **Content Validation**: Automated quality assurance

## 🤝 Contributing

We welcome contributions! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with modern React and TypeScript best practices
- Powered by Google Gemini AI for intelligent document analysis
- Designed with accessibility and user experience in mind

## 📞 Support

If you encounter any issues or have questions, please open an issue on GitHub or contact the development team.

---

**Made with ❤️ for better learning experiences**