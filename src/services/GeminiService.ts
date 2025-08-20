import { GoogleGenerativeAI } from '@google/generative-ai';

export class GeminiService {
  private genAI: GoogleGenerativeAI;
  private model: any;

  constructor() {
    const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;
    if (!apiKey) {
      throw new Error('Google API key not found in environment variables');
    }
    
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });
  }

  async generateResponse(prompt: string): Promise<string> {
    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Gemini API error:', error);
      throw new Error('Failed to generate response from Gemini API');
    }
  }

  async analyzeDocumentQuery(query: string, documentChunks: string[]): Promise<{
    answer: string;
    relevantChunks: number[];
  }> {
    const context = documentChunks.map((chunk, index) => 
      `[Chunk ${index + 1}]\n${chunk}\n`
    ).join('\n');

    const prompt = `You are an expert document analyst. Based on the following document content, answer the user's question with proper citations.

Document Content:
${context}

User Question: ${query}

Instructions:
1. Provide a comprehensive answer based on the document content
2. Include specific citations in the format [Chunk X] where relevant
3. If the information isn't in the documents, clearly state that
4. Be precise and factual
5. Structure your response clearly

Answer:`;

    const response = await this.generateResponse(prompt);
    
    // Extract chunk references from the response
    const chunkMatches = response.match(/\[Chunk (\d+)\]/g) || [];
    const relevantChunks = chunkMatches
      .map(match => parseInt(match.match(/\d+/)?.[0] || '0') - 1)
      .filter(index => index >= 0 && index < documentChunks.length);

    return {
      answer: response,
      relevantChunks: [...new Set(relevantChunks)]
    };
  }

  async generateQuizQuestions(documentChunks: string[], numQuestions: number = 5): Promise<{
    mcqQuestions: Array<{
      question: string;
      options: string[];
      correctAnswer: string;
      explanation: string;
      sourceChunk: number;
    }>;
    shortAnswerQuestions: Array<{
      question: string;
      sampleAnswer: string;
      explanation: string;
      sourceChunk: number;
    }>;
  }> {
    const context = documentChunks.map((chunk, index) => 
      `[Chunk ${index + 1}]\n${chunk}\n`
    ).join('\n');

    const prompt = `You are an expert educator creating quiz questions from document content. Generate ${Math.ceil(numQuestions / 2)} multiple choice questions and ${Math.floor(numQuestions / 2)} short answer questions.

Document Content:
${context}

Instructions:
1. Create questions that test understanding of key concepts
2. For MCQ: Provide 4 options (A, B, C, D) with one correct answer
3. For Short Answer: Provide sample answers and explanations
4. Include the source chunk number for each question
5. Make questions challenging but fair
6. Cover different aspects of the content

Format your response as JSON:
{
  "mcqQuestions": [
    {
      "question": "Question text here?",
      "options": ["A) Option 1", "B) Option 2", "C) Option 3", "D) Option 4"],
      "correctAnswer": "A) Option 1",
      "explanation": "Explanation of why this is correct",
      "sourceChunk": 1
    }
  ],
  "shortAnswerQuestions": [
    {
      "question": "Question text here?",
      "sampleAnswer": "Sample answer here",
      "explanation": "What makes a good answer",
      "sourceChunk": 2
    }
  ]
}

Generate the quiz:`;

    const response = await this.generateResponse(prompt);
    
    try {
      // Extract JSON from response
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('No valid JSON found in response');
      }
      
      const parsed = JSON.parse(jsonMatch[0]);
      return {
        mcqQuestions: parsed.mcqQuestions || [],
        shortAnswerQuestions: parsed.shortAnswerQuestions || []
      };
    } catch (error) {
      console.error('Failed to parse quiz response:', error);
      // Fallback to empty arrays
      return {
        mcqQuestions: [],
        shortAnswerQuestions: []
      };
    }
  }

  async extractKeyTopics(documentChunks: string[]): Promise<string[]> {
    const context = documentChunks.slice(0, 5).join('\n\n'); // Use first 5 chunks for topic extraction

    const prompt = `Analyze the following document content and extract the main topics and themes. Return a simple list of key topics (3-8 topics).

Document Content:
${context}

Instructions:
1. Identify the main themes and topics
2. Keep topics concise (1-4 words each)
3. Focus on the most important concepts
4. Return as a simple comma-separated list

Topics:`;

    const response = await this.generateResponse(prompt);
    
    // Parse the response to extract topics
    const topics = response
      .split(/[,\n]/)
      .map(topic => topic.trim())
      .filter(topic => topic.length > 0 && topic.length < 50)
      .slice(0, 8);

    return topics;
  }

  async summarizeDocument(documentChunks: string[]): Promise<string> {
    const context = documentChunks.join('\n\n');

    const prompt = `Provide a comprehensive summary of the following document content. Focus on the main arguments, key findings, and important conclusions.

Document Content:
${context}

Instructions:
1. Create a well-structured summary
2. Highlight the main points and key findings
3. Keep it concise but comprehensive
4. Use clear, professional language
5. Organize information logically

Summary:`;

    return await this.generateResponse(prompt);
  }
}