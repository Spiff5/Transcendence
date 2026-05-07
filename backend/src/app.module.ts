import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { JwtAuthGuard } from './auth/jwt-auth.guard';
import { ThrottlerModule, ThrottlerGuard, ThrottlerStorage } from '@nestjs/throttler';
import { UsersModule } from './users/users.module';
import { BooksModule } from './books/books.module';
import { UserBookModule } from './user_book/user_book.module';
import { ChatsModule } from './chats/chats.module';
import { InteractionsModule } from './interactions/interactions.module';
import { FriendsModule } from './friends/friends.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { HealthService } from './health/health.service';
import { HealthController } from './health/health.controller';
import { DatabaseModule } from './database/database.module';
import { Injectable, ExecutionContext, HttpException, HttpStatus, Inject } from '@nestjs/common';
import { RecommendationModule } from './recommendation/recommendation.module';

const LIMIT = 200;
const TTL = 60000;

@Injectable()
export class CustomThrottlerGuard extends ThrottlerGuard {

  @Inject(ThrottlerStorage)
  declare protected readonly storageService: ThrottlerStorage;

  protected async getTracker(req: Record<string, any>): Promise<string> {
    const apiKey = req.headers['api-key'];
    return apiKey ? `api-key:${apiKey}` : `ip:${req.ip}`;
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest();
    const tracker = await this.getTracker(req);
    const record = await this.storageService.increment(tracker, TTL);
    if (record.totalHits > LIMIT) {
      throw new HttpException('Too Many Requests', HttpStatus.TOO_MANY_REQUESTS);
    }

    return true;
  }
}

@Module({
  imports: [
    ConfigModule.forRoot({
        isGlobal: true,
    }),
    DatabaseModule,
    RecommendationModule,
    AuthModule,

    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60,
          limit: LIMIT,
        },
      ],
    }),

    UsersModule,
    BooksModule,
    UserBookModule,
    ChatsModule,
    InteractionsModule,
    FriendsModule,
  ],

  controllers: [AppController, HealthController],

  providers: [
    AppService,
    HealthService,

    {
      provide: APP_GUARD,
      useClass: CustomThrottlerGuard,
    },
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class AppModule {}