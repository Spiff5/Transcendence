import { Module } from '@nestjs/common';
import { ChatsService } from './chats.service';
import { ChatsController } from './chats.controller';
import { FriendsModule } from '../friends/friends.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [FriendsModule, AuthModule],
  controllers: [ChatsController],
  providers: [ChatsService],
})
export class ChatsModule {}