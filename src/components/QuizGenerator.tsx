import React, { useState } from 'react';
import { FileDown, Table, Brain, CheckCircle, XCircle } from 'lucide-react';
import { QuizQuestion } from '../types';

interface QuizGeneratorProps {
  questions: QuizQuestion[];
  isGenerating: boolean;
  onExport: (format: 'pdf' | 'csv') => void;
}

const QuizGenerator: React.FC<QuizGeneratorProps> = ({
  questions,
  isGenerating,
  onExport
}) => {
  // State to track user answers and whether answers have been revealed
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});
  const [quizMode, setQuizMode] = useState<'interactive' | 'study'>('interactive');

  const handleAnswerSelect = (questionId: string, answer: string) => {
    setUserAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const handleRevealAnswer = (questionId: string) => {
    setRevealedAnswers(prev => ({ ...prev, [questionId]: true }));
  };

  const handleSubmitAnswer = (questionId: string) => {
    if (userAnswers[questionId]) {
      handleRevealAnswer(questionId);
    }
  };

  const isAnswerCorrect = (question: QuizQuestion) => {
    const userAnswer = userAnswers[question.id];
    if (question.type === 'mcq') {
      return userAnswer === question.correctAnswer;
    } else {
      // For short answer, we'll do a simple case-insensitive comparison
      // In a real app, you might want more sophisticated matching
      return userAnswer?.toLowerCase().trim() === question.correctAnswer.toLowerCase().trim();
    }
  };

  const getScorePercentage = () => {
    const answeredQuestions = questions.filter(q => revealedAnswers[q.id]);
    if (answeredQuestions.length === 0) return 0;
    
    const correctAnswers = answeredQuestions.filter(q => isAnswerCorrect(q));
    return Math.round((correctAnswers.length / answeredQuestions.length) * 100);
  };

  const getTotalAnswered = () => {
    return Object.keys(revealedAnswers).filter(key => revealedAnswers[key]).length;
  };
  const exportToPDF = () => {
    onExport('pdf');
    const printContent = document.getElementById('quiz-content');
    if (!printContent) return;
    
    const newWindow = window.open('', '_blank');
    if (!newWindow) return;
    
    newWindow.document.write(`
      <html>
        <head>
          <title>PDF Librarian Quiz</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            .question { margin-bottom: 20px; page-break-inside: avoid; }
            .question-header { font-weight: bold; margin-bottom: 10px; }
            .options { margin-left: 20px; }
            .option { margin-bottom: 5px; }
            .source { font-style: italic; color: #666; margin-top: 10px; }
          </style>
        </head>
        <body>
          ${printContent.innerHTML}
        </body>
      </html>
    `);
    newWindow.document.close();
    newWindow.print();
  };

  const exportToCSV = () => {
    onExport('csv');
    const csvContent = [
      ['Question', 'Type', 'Options', 'Correct Answer', 'Explanation', 'Source Document', 'Page Number'].join(','),
      ...questions.map(q => [
        `"${q.question}"`,
        q.type,
        `"${q.options?.join('; ') || 'N/A'}"`,
        `"${q.correctAnswer}"`,
        `"${q.explanation}"`,
        `"${q.source.documentName}"`,
        q.source.pageNumber
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'quiz_questions.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (isGenerating) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
        <Brain className="w-12 h-12 text-blue-500 mx-auto mb-4 animate-pulse" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Generating Quiz Questions...</h3>
        <p className="text-gray-600">Our AI agents are analyzing your documents to create thoughtful quiz questions.</p>
        
        <div className="mt-6 max-w-md mx-auto">
          <div className="bg-gray-200 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full animate-pulse" style={{ width: '60%' }}></div>
          </div>
          <p className="text-sm text-gray-500 mt-2">This may take a few moments...</p>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
        <Brain className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">No Quiz Questions Generated</h3>
        <p className="text-gray-600">Upload documents and click "Generate Quiz" to create questions automatically.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Quiz Questions</h3>
            <p className="text-gray-600">{questions.length} questions generated from your documents</p>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={() => setQuizMode(quizMode === 'interactive' ? 'study' : 'interactive')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                quizMode === 'interactive' 
                  ? 'bg-blue-600 text-white hover:bg-blue-700' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {quizMode === 'interactive' ? 'Quiz Mode' : 'Study Mode'}
            </button>
            <button
              onClick={exportToPDF}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <FileDown className="w-4 h-4" />
              Export PDF
            </button>
            <button
              onClick={exportToCSV}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Table className="w-4 h-4" />
              Export CSV
            </button>
          </div>
        </div>

        {quizMode === 'interactive' && getTotalAnswered() > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-blue-900">Quiz Progress</p>
                <p className="text-blue-700">
                  {getTotalAnswered()} of {questions.length} questions answered
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-blue-900">{getScorePercentage()}%</p>
                <p className="text-blue-700 text-sm">Score</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quiz Content */}
      <div id="quiz-content" className="space-y-6">
        {questions.map((question, index) => {
          const userAnswer = userAnswers[question.id];
          const isRevealed = revealedAnswers[question.id] || quizMode === 'study';
          const isCorrect = isAnswerCorrect(question);

          return (
            <div key={question.id} className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold text-sm">
                  {index + 1}
                </div>
                
                <div className="flex-1">
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-semibold text-gray-900">Question {index + 1}</h4>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        question.type === 'mcq' 
                          ? 'bg-blue-100 text-blue-700' 
                          : 'bg-green-100 text-green-700'
                      }`}>
                        {question.type === 'mcq' ? 'Multiple Choice' : 'Short Answer'}
                      </span>
                      {isRevealed && quizMode === 'interactive' && (
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          isCorrect 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {isCorrect ? 'Correct' : 'Incorrect'}
                        </span>
                      )}
                    </div>
                    <p className="text-gray-900">{question.question}</p>
                  </div>

                  {question.type === 'mcq' && question.options && (
                    <div className="mb-4">
                      <div className="space-y-2">
                        {question.options.map((option, optionIndex) => {
                          const isSelected = userAnswer === option;
                          const isCorrectOption = option === question.correctAnswer;
                          
                          return (
                            <div 
                              key={optionIndex} 
                              className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                                isRevealed
                                  ? isCorrectOption
                                    ? 'bg-green-50 border-green-200'
                                    : isSelected && !isCorrectOption
                                    ? 'bg-red-50 border-red-200'
                                    : 'bg-gray-50 border-gray-200'
                                  : isSelected
                                  ? 'bg-blue-50 border-blue-200'
                                  : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                              }`}
                              onClick={() => !isRevealed && handleAnswerSelect(question.id, option)}
                            >
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-medium ${
                                isRevealed
                                  ? isCorrectOption
                                    ? 'bg-green-600 text-white'
                                    : isSelected && !isCorrectOption
                                    ? 'bg-red-600 text-white'
                                    : 'bg-gray-200 text-gray-600'
                                  : isSelected
                                  ? 'bg-blue-600 text-white'
                                  : 'bg-gray-200 text-gray-600'
                              }`}>
                                {String.fromCharCode(65 + optionIndex)}
                              </div>
                              <span className="text-gray-900 flex-1">{option}</span>
                              {isRevealed && isCorrectOption && (
                                <CheckCircle className="w-5 h-5 text-green-600" />
                              )}
                              {isRevealed && isSelected && !isCorrectOption && (
                                <XCircle className="w-5 h-5 text-red-600" />
                              )}
                            </div>
                          );
                        })}
                      </div>
                      
                      {quizMode === 'interactive' && !isRevealed && (
                        <div className="mt-4">
                          <button
                            onClick={() => handleSubmitAnswer(question.id)}
                            disabled={!userAnswer}
                            className={`px-4 py-2 rounded-lg transition-colors ${
                              userAnswer
                                ? 'bg-blue-600 text-white hover:bg-blue-700'
                                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            }`}
                          >
                            Submit Answer
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {question.type === 'short-answer' && (
                    <div className="mb-4">
                      {quizMode === 'interactive' && !isRevealed ? (
                        <div className="space-y-3">
                          <textarea
                            value={userAnswer || ''}
                            onChange={(e) => handleAnswerSelect(question.id, e.target.value)}
                            placeholder="Type your answer here..."
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            rows={3}
                          />
                          <button
                            onClick={() => handleSubmitAnswer(question.id)}
                            disabled={!userAnswer?.trim()}
                            className={`px-4 py-2 rounded-lg transition-colors ${
                              userAnswer?.trim()
                                ? 'bg-blue-600 text-white hover:bg-blue-700'
                                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            }`}
                          >
                            Submit Answer
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {isRevealed && quizMode === 'interactive' && userAnswer && (
                            <div className={`p-4 rounded-lg border ${
                              isCorrect 
                                ? 'bg-green-50 border-green-200' 
                                : 'bg-red-50 border-red-200'
                            }`}>
                              <div className="flex items-start gap-2">
                                {isCorrect ? (
                                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                                ) : (
                                  <XCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                                )}
                                <div>
                                  <p className={`font-medium mb-1 ${
                                    isCorrect ? 'text-green-900' : 'text-red-900'
                                  }`}>
                                    Your Answer:
                                  </p>
                                  <p className={isCorrect ? 'text-green-800' : 'text-red-800'}>
                                    {userAnswer}
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}
                          
                          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                            <div className="flex items-start gap-2">
                              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                              <div>
                                <p className="font-medium text-green-900 mb-1">Correct Answer:</p>
                                <p className="text-green-800">{question.correctAnswer}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {isRevealed && (
                    <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="font-medium text-blue-900 mb-1">Explanation:</p>
                      <p className="text-blue-800">{question.explanation}</p>
                    </div>
                  )}

                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <FileDown className="w-4 h-4" />
                      <span>Source: {question.source.documentName}</span>
                      <span>•</span>
                      <span>Page {question.source.pageNumber}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default QuizGenerator;