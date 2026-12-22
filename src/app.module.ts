import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { DatabaseModule } from './database/database.module.js';
import { FriendsModule } from './modules/friends/friends.module.js';
import { GoalsModule } from './modules/goals/goals.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule,
    FriendsModule,
    GoalsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
