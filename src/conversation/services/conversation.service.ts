import { Injectable } from '@nestjs/common';
import { SpeechToTextService } from './speech-to-text.service';
import { TextToSpeechService } from './text-to-speech.service';
import { RasaService } from './rasa.service';
import { v4 as uuidv4 } from 'uuid';
import { InitResponse } from '../interfaces/ws-message.interface';

@Injectable()
export class ConversationService {
  constructor(
    private speechToTextService: SpeechToTextService,
    private textToSpeechService: TextToSpeechService,
    private rasaService: RasaService,
  ) {}

  async initializeSession(userId: string): Promise<InitResponse> {
    const sessionId = uuidv4();

    console.log(
      `[ConversationService] Initialized session ${sessionId} for user ${userId}`,
    );

    return {
      type: 'init_response',
      sessionId,
    };
  }

  async processUserMessage(
    sessionId: string,
    text: string,
  ): Promise<{ data: string }> {
    console.log(
      `[ConversationService] Processing message for session ${sessionId}`,
    );

    const rasaResponses = await this.rasaService.sendMessage(text, sessionId);

    const responseText =
      rasaResponses.length > 0
        ? rasaResponses[0].text
        : 'Sorry, I did not understand.';

    return {
      data: responseText,
    };
  }
}
