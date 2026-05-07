import { Module } from '@nestjs/common';
import { UserBookController } from './user_book.controller';
import { UserBookService } from './user_book.service';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [AuthModule],
  controllers: [UserBookController],
  providers: [UserBookService],
  exports: [UserBookService],
})
export class UserBookModule {}
