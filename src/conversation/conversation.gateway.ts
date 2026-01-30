import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  WebSocketServer,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { ConversationService } from './services/conversation.service';
import { WsJwtAuthGuard } from '../config/guard/ws-jwt-auth.guard';
import { wsAuthMiddleware } from '../config/middleware/ws-auth.middleware';
import { UserMessageDto } from './dto/user-message.dto';
import { PingMessageDto } from './dto/ping-message.dto';
import { TextResponse, PongMessage } from './interfaces/ws-message.interface';

@WebSocketGateway(8001, {
  namespace: '/conversation',
  cors: {
    origin: '*',
  },
})
@UseGuards(WsJwtAuthGuard)
export class ConversationGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  constructor(private readonly conversationService: ConversationService) {}

  @WebSocketServer()
  private server: any;
  private activeConnections = new Map<string, string>();

  @SubscribeMessage('message')
  @UsePipes(new ValidationPipe({ transform: true }))
  async handleMessage(
    @ConnectedSocket() client: any,
    @MessageBody() data: any,
  ) {
    try {
      const userId = String(client.handshake.user?._id || 'anonymous');

      switch (data.type) {
        case 'init':
          return await this.handleInit(client, userId);

        case 'user_message':
          return await this.handleUserMessage(
            client,
            userId,
            data as UserMessageDto,
          );

        case 'ping':
          return await this.handlePing(client, data as PingMessageDto);

        default:
          client.emit('error', {
            type: 'error',
            code: 'UNKNOWN_MESSAGE_TYPE',
            message: `Unknown message type: ${data.type}`,
            severity: 'warning',
          });
      }
    } catch (error) {
      client.emit('error', {
        type: 'error',
        code: 'MESSAGE_PROCESSING_ERROR',
        message: error.message,
        severity: 'error',
        details: error.stack,
      });
    }
  }

  private async handleInit(client: any, userId: string): Promise<void> {
    try {
      const initResponse =
        await this.conversationService.initializeSession(userId);

      this.activeConnections.set(client.id, initResponse.sessionId);

      client.emit('message', initResponse);

      console.log(
        `[Gateway] Init session ${initResponse.sessionId} for user ${userId}`,
      );
    } catch (error) {
      client.emit('error', {
        type: 'error',
        code: 'INIT_FAILED',
        message: error.message,
        severity: 'error',
        details: error.stack,
      });
    }
  }

  private async handleUserMessage(
    client: any,
    userId: string,
    dto: UserMessageDto,
  ): Promise<void> {
    const sessionId = this.activeConnections.get(client.id);

    if (!sessionId) {
      client.emit('error', {
        type: 'error',
        code: 'SESSION_NOT_FOUND',
        message: 'No active session. Please send init message first.',
        severity: 'error',
      });
      return;
    }

    try {
      const result = await this.conversationService.processUserMessage(
        sessionId,
        dto.text,
      );

      const response: TextResponse = {
        type: 'text_response',
        data: result.data,
      };

      client.emit('message', response);

      console.log(`[Gateway] Processed user message for session ${sessionId}`);
    } catch (error) {
      client.emit('error', {
        type: 'error',
        code: 'MESSAGE_PROCESSING_FAILED',
        message: error.message,
        severity: 'error',
        details: error.stack,
      });
    }
  }

  private async handlePing(client: any, dto: PingMessageDto): Promise<void> {
    const pongMessage: PongMessage = {
      type: 'pong',
      client_time: dto.client_time,
      server_time: Date.now(),
    };

    client.emit('message', pongMessage);
  }

  afterInit(client: any) {
    client.use((socket: any, next: any) => wsAuthMiddleware(socket, next));
    console.log('[Conversation Gateway] WebSocket Gateway initialized');
  }

  handleConnection(client: any) {
    const userId = client.handshake.user?._id;
    console.log(`[Gateway] Client connected: ${client.id}, User: ${userId}`);
  }

  handleDisconnect(client: any) {
    const sessionId = this.activeConnections.get(client.id);

    if (sessionId) {
      this.activeConnections.delete(client.id);
    }

    console.log(
      `[Gateway] Client disconnected: ${client.id}, Session: ${sessionId || 'none'}`,
    );
  }
}
