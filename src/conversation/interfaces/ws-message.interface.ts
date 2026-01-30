export interface InitResponse {
  type: 'init_response';
  sessionId: string;
}

export interface TextResponse {
  type: 'text_response';
  data: string;
}

export interface PongMessage {
  type: 'pong';
  client_time: number;
  server_time: number;
}

export interface ErrorMessage {
  type: 'error';
  code: string;
  message: string;
  correlationId: string;
  severity: 'info' | 'warning' | 'error' | 'critical';
  details?: string;
}

export type ServerMessage =
  | InitResponse
  | TextResponse
  | PongMessage
  | ErrorMessage;
