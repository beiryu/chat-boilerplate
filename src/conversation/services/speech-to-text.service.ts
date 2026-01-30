import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class SpeechToTextService {
  private readonly apiUrl: string;
  private readonly apiKey: string;

  constructor(private configService: ConfigService) {
    this.apiUrl = this.configService.get<string>('SPEECH_TO_TEXT_URL');
    this.apiKey = this.configService.get<string>('SPEECH_TO_TEXT_API_KEY');
  }

  async convertToText(audioData: string | Buffer): Promise<string> {
    try {
      console.log(
        '[SpeechToTextService] Converting audio to text...',
        audioData,
      );

      // Simulate API call
      await this.delay(500);

      return 'This is the text converted from audio';
    } catch (error) {
      throw new HttpException(
        `Speech-to-Text conversion failed: ${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
