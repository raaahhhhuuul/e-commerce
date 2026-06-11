import axios from 'axios';

interface GeminiMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}

interface GeminiResponse {
  candidates: {
    content: {
      parts: { text: string }[];
    };
  }[];
}

class GeminiService {
  private apiKey: string;
  private baseUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async generateResponse(message: string, context?: string): Promise<string> {
    try {
      const systemPrompt = `You are a helpful AI assistant for a Big Data Analytics Dashboard. You help users understand:
      
      1. Dashboard Metrics: Revenue, orders, customers, analytics
      2. Hadoop Big Data: MapReduce jobs, data processing
      3. Sales Reports: Filtering, exporting, analysis
      4. Product Analysis: Inventory, performance metrics
      5. Regional Data: Geographic performance analysis
      6. Advanced Analytics: Predictive analytics, customer segmentation
      
      Provide clear, concise, and helpful responses about the analytics platform. ${context ? `Context: ${context}` : ''}`;

      const messages: GeminiMessage[] = [
        {
          role: 'user',
          parts: [{ text: systemPrompt }]
        },
        {
          role: 'user',
          parts: [{ text: message }]
        }
      ];

      const response = await axios.post(
        `${this.baseUrl}?key=${this.apiKey}`,
        {
          contents: messages,
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          },
          safetySettings: [
            {
              category: 'HARM_CATEGORY_HARASSMENT',
              threshold: 'BLOCK_MEDIUM_AND_ABOVE'
            },
            {
              category: 'HARM_CATEGORY_HATE_SPEECH',
              threshold: 'BLOCK_MEDIUM_AND_ABOVE'
            },
            {
              category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
              threshold: 'BLOCK_MEDIUM_AND_ABOVE'
            },
            {
              category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
              threshold: 'BLOCK_MEDIUM_AND_ABOVE'
            }
          ]
        },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      const geminiResponse: GeminiResponse = response.data;
      
      if (geminiResponse.candidates && geminiResponse.candidates.length > 0) {
        return geminiResponse.candidates[0].content.parts[0].text;
      } else {
        throw new Error('No response generated');
      }
    } catch (error) {
      console.error('Gemini API Error:', error);
      
      // Fallback response
      return this.getFallbackResponse(message);
    }
  }

  private getFallbackResponse(message: string): string {
    const input = message.toLowerCase();
    
    if (input.includes('dashboard') || input.includes('overview')) {
      return 'The Analytics Dashboard provides a comprehensive overview of your business metrics including total revenue, orders, customers, and average order value. You can view revenue trends, sales by category, and daily orders through interactive charts.';
    }
    
    if (input.includes('hadoop') || input.includes('big data')) {
      return 'The Hadoop Big Data Jobs section allows you to process large datasets using MapReduce algorithms. You can run sales data processing, customer analytics, and inventory optimization jobs. Monitor job progress and view results in real-time.';
    }
    
    if (input.includes('sales') || input.includes('report')) {
      return 'Sales Reports provide detailed analysis of your sales performance. Use filters to view data by date range, category, and region. Export reports and analyze monthly performance trends and top-selling products.';
    }
    
    if (input.includes('analytics') || input.includes('advanced')) {
      return 'Advanced Analytics offers predictive analytics, behavioral analysis, and big data insights. View customer segmentation, conversion funnel analysis, and retention cohort data to make data-driven decisions.';
    }
    
    if (input.includes('product') || input.includes('inventory')) {
      return 'Product Analysis shows performance metrics for your products including total products, best sellers, average ratings, and low stock alerts. View top product performance, inventory status, and category trends.';
    }
    
    if (input.includes('regional') || input.includes('region')) {
      return 'Regional Data Analysis provides insights into performance across different geographical regions. Compare revenue, orders, customers, and growth rates across North America, Europe, Asia Pacific, and other regions.';
    }
    
    return 'I can help you with various aspects of the Big Data Analytics platform including dashboard navigation, understanding charts and metrics, Hadoop job processing, sales reporting, and regional analysis. What specific topic would you like to learn more about?';
  }
}

export default GeminiService;
