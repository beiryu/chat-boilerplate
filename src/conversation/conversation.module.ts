import { Module } from '@nestjs/common';
import { ConversationService } from './services/conversation.service';
import { ConversationGateway } from './conversation.gateway';
import { SpeechToTextService } from './services/speech-to-text.service';
import { TextToSpeechService } from './services/text-to-speech.service';
import { RasaService } from './services/rasa.service';

@Module({
  providers: [
    ConversationGateway,
    ConversationService,
    SpeechToTextService,
    TextToSpeechService,
    RasaService,
  ],
  exports: [ConversationService],
})
export class ConversationModule {}
