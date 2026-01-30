import { IsString, IsNotEmpty, IsNumber } from 'class-validator';

export class PingMessageDto {
  @IsString()
  @IsNotEmpty()
  type: 'ping';

  @IsNumber()
  @IsNotEmpty()
  client_time: number;
}
