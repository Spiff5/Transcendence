import { Controller, Get, Param } from '@nestjs/common';
import { getRecommendations } from './recommendation.service';
import { userStatus } from 'src/database/repositories/user_repository';

@Controller('recommendations')
export class RecommendationController {
    @Get(':userId')
    async getRecs(@Param('userId') userId: string) {
        return await getRecommendations(userId);
    }
}