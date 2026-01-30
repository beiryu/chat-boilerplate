import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export interface RasaResponse {
  text: string;
  intent?: {
    name: string;
    confidence: number;
  };
  entities?: any[];
  buttons?: any[];
}

@Injectable()
export class RasaService {
  private readonly rasaUrl: string;

  constructor(private configService: ConfigService) {
    this.rasaUrl = this.configService.get<string>('RASA_URL');
  }

  /**
   * Send message to Rasa and get response
   * @param message - User message
   * @param senderId - Unique identifier for the conversation
   * @returns Rasa response
   */
  async sendMessage(
    message: string,
    senderId: string,
  ): Promise<RasaResponse[]> {
    try {
      // Mock implementation cho prototype
      console.log(
        `[RasaService] Sending to Rasa - Sender: ${senderId}, Message: ${message}`,
      );

      // Simulate API call
      await this.delay(800);

      // Mock Rasa response
      return [
        {
          text: this.generateMockResponse(message),
          intent: {
            name: 'chitchat',
            confidence: 0.95,
          },
          entities: [],
        },
      ];
    } catch (error) {
      throw new HttpException(
        `Rasa communication failed: ${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  private generateMockResponse(message: string): string {
    const responses = [
      'I understand you are talking about: ' + message,
      'That is a good question! About ' + message + ', I can explain more.',
      'Thank you for asking about ' + message + '. Here is my answer.',
      'That is interesting! Related to ' + message + ', I think...',
    ];

    return responses[Math.floor(Math.random() * responses.length)];
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
