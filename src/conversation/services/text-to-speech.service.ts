import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class TextToSpeechService {
  private readonly apiUrl: string;
  private readonly apiKey: string;

  constructor(private configService: ConfigService) {
    this.apiUrl = this.configService.get<string>('TEXT_TO_SPEECH_URL');
    this.apiKey = this.configService.get<string>('TEXT_TO_SPEECH_API_KEY');
  }

  async convertToSpeech(text: string): Promise<string> {
    try {
      // Mock implementation for prototype
      console.log('[TextToSpeechService] Converting text to speech:', text);

      // Simulate API call
      await this.delay(700);

      // Return mock base64 audio data
      return 'data:audio/mp3;base64,MOCK_AUDIO_DATA_' + Date.now();
    } catch (error) {
      throw new HttpException(
        `Text-to-Speech conversion failed: ${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
