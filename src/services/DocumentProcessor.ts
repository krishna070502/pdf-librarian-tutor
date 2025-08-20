import { Document, DocumentChunk, AgentActivity } from '../types';

export class DocumentProcessor {
  async processDocuments(
    files: FileList,
    onActivity: (activity: AgentActivity) => void
  ): Promise<Document[]> {
    const documents: Document[] = [];
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      
      onActivity({
        id: `process-${Date.now()}-${i}`,
        agent: 'planner',
        action: `Processing document: ${file.name}`,
        status: 'active',
        timestamp: new Date()
      });
      
      try {
        const document = await this.processFile(file, onActivity);
        documents.push(document);
        
        onActivity({
          id: `complete-${Date.now()}-${i}`,
          agent: 'planner',
          action: `Successfully processed ${file.name}`,
          status: 'completed',
          details: `Generated ${document.chunks.length} text chunks`,
          timestamp: new Date()
        });
      } catch (error) {
        onActivity({
          id: `error-${Date.now()}-${i}`,
          agent: 'planner',
          action: `Failed to process ${file.name}`,
          status: 'error',
          details: error instanceof Error ? error.message : 'Unknown error',
          timestamp: new Date()
        });
      }
    }
    
    return documents;
  }

  private async processFile(
    file: File,
    onActivity: (activity: AgentActivity) => void
  ): Promise<Document> {
    // Simulate PDF text extraction
    onActivity({
      id: `extract-${Date.now()}`,
      agent: 'retriever',
      action: 'Extracting text from PDF',
      status: 'active',
      timestamp: new Date()
    });
    
    await this.delay(1000);
    
    // Mock PDF content extraction
    const content = this.generateMockContent(file.name);
    const chunks = this.chunkContent(content);
    
    onActivity({
      id: `chunk-${Date.now()}`,
      agent: 'retriever',
      action: 'Chunking document content',
      status: 'completed',
      details: `Created ${chunks.length} chunks`,
      timestamp: new Date()
    });
    
    // Mock embedding generation
    onActivity({
      id: `embed-${Date.now()}`,
      agent: 'retriever',
      action: 'Generating embeddings',
      status: 'active',
      timestamp: new Date()
    });
    
    await this.delay(1500);
    
    const chunksWithEmbeddings = chunks.map(chunk => ({
      ...chunk,
      embedding: this.generateMockEmbedding()
    }));
    
    onActivity({
      id: `embed-complete-${Date.now()}`,
      agent: 'retriever',
      action: 'Embeddings generated successfully',
      status: 'completed',
      timestamp: new Date()
    });
    
    return {
      id: `doc-${Date.now()}`,
      name: file.name,
      content,
      chunks: chunksWithEmbeddings,
      metadata: {
        pageCount: Math.ceil(content.length / 2000),
        fileSize: file.size,
        uploadDate: new Date(),
        type: 'pdf'
      }
    };
  }

  private generateMockContent(filename: string): string {
    const contents = [
      `# Research Paper: Advanced Machine Learning Techniques

## Abstract
This research paper explores the latest developments in machine learning algorithms and their applications in real-world scenarios. We examine deep learning architectures, reinforcement learning strategies, and their impact on various industries.

## Introduction
Machine learning has revolutionized how we approach complex problems across multiple domains. From healthcare to finance, these technologies are driving innovation and efficiency improvements.

## Methodology
Our research methodology involved comprehensive literature review, experimental design, and empirical analysis. We collected data from multiple sources and applied various statistical techniques to validate our findings.

## Key Findings
1. Deep learning models show 23% improvement over traditional approaches
2. Reinforcement learning excels in dynamic environments
3. Transfer learning reduces training time by 40%

## Limitations
While our results are promising, there are several limitations to consider:
- Dataset size constraints
- Computational resource requirements
- Generalization challenges across different domains

## Conclusion
The field of machine learning continues to evolve rapidly, with significant implications for future technological advancement.`,

      `# Business Strategy Report

## Executive Summary
This comprehensive analysis examines market trends, competitive landscape, and strategic recommendations for sustainable growth in the digital economy.

## Market Analysis
The current market environment presents both opportunities and challenges. Digital transformation has accelerated, creating new revenue streams while disrupting traditional business models.

## Competitive Landscape
Key competitors have adopted various strategies:
- Technology integration
- Customer experience enhancement
- Supply chain optimization
- Sustainability initiatives

## Strategic Recommendations
1. Invest in digital infrastructure
2. Develop customer-centric solutions
3. Build strategic partnerships
4. Focus on sustainability

## Implementation Timeline
Phase 1: Infrastructure development (Months 1-6)
Phase 2: Product enhancement (Months 7-12)
Phase 3: Market expansion (Months 13-18)

## Risk Assessment
Potential risks include market volatility, regulatory changes, and technological disruption. Mitigation strategies are outlined for each risk category.

## Financial Projections
Based on our analysis, we project 15% revenue growth over the next three years, with improving profit margins due to operational efficiency gains.`
    ];
    
    return contents[Math.floor(Math.random() * contents.length)];
  }

  private chunkContent(content: string): DocumentChunk[] {
    const chunks: DocumentChunk[] = [];
    const chunkSize = 500;
    const overlap = 50;
    
    let startIndex = 0;
    let chunkId = 1;
    
    while (startIndex < content.length) {
      const endIndex = Math.min(startIndex + chunkSize, content.length);
      const chunkContent = content.slice(startIndex, endIndex);
      
      chunks.push({
        id: `chunk-${chunkId}`,
        content: chunkContent,
        pageNumber: Math.ceil(startIndex / 2000) + 1,
        startIndex,
        endIndex
      });
      
      startIndex += chunkSize - overlap;
      chunkId++;
    }
    
    return chunks;
  }

  private generateMockEmbedding(): number[] {
    return Array.from({ length: 384 }, () => Math.random() * 2 - 1);
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}