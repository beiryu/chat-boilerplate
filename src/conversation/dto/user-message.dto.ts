import { IsString, IsNotEmpty } from 'class-validator';

export class UserMessageDto {
  @IsString()
  @IsNotEmpty()
  type: 'user_message';

  @IsString()
  @IsNotEmpty()
  text: string;
}
