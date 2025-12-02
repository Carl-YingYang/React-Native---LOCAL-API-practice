// services/n8nService.tsx

const N8N_WEBHOOK_URL = 'https://n8n-1-8kdq.onrender.com/webhook/569a2020-c39e-4419-9f83-76c0be5c5ae3';

// Generate a unique session ID for this app instance
// This will persist across messages but reset when app restarts
const SESSION_ID = `session-${Date.now()}`;

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface N8nResponse {
  output?: string;
  response?: string;
  message?: string;
  error?: string;
  code?: number;
  [key: string]: any;
}

export class N8nService {
  // Use consistent session ID for conversation continuity
  private static sessionId: string = SESSION_ID;

  /**
   * Reset session (clears memory in next request)
   */
  static resetSession(): void {
    this.sessionId = `session-${Date.now()}`;
  }

  /**
   * Get current session ID
   */
  static getSessionId(): string {
    return this.sessionId;
  }

  static async sendMessage(message: string): Promise<string> {
    try {
      console.log('🚀 Sending message to n8n:', message);
      console.log('🔑 Session ID:', this.sessionId);
      
      const requestBody = {
        message: message,
        sessionId: this.sessionId, // Use consistent session ID
      };
      
      console.log('📦 Request body:', JSON.stringify(requestBody, null, 2));
      
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      console.log('📊 Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ Error response:', errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: N8nResponse = await response.json();
      console.log('✅ n8n response data:', JSON.stringify(data, null, 2));
      
      // Handle n8n workflow errors
      if (data.code === 0 && data.message) {
        throw new Error(`n8n workflow error: ${data.message}`);
      }
      
      // Extract response
      if (data.output) {
        return data.output;
      } else if (data.response) {
        return data.response;
      } else if (data.message && !data.code) {
        return data.message;
      } else if (typeof data === 'string') {
        return data;
      } else {
        console.log('⚠️ Unexpected response format:', data);
        return JSON.stringify(data);
      }
      
    } catch (error) {
      console.error('❌ Error calling n8n workflow:', error);
      
      if (error instanceof Error) {
        if (error.message.includes('session')) {
          throw new Error('Session error: Please check n8n configuration');
        } else if (error.message.includes('fetch')) {
          throw new Error('Network error: Cannot connect to n8n');
        } else {
          throw new Error(`n8n Error: ${error.message}`);
        }
      } else {
        throw new Error('Unknown error occurred');
      }
    }
  }
}