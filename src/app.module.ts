import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module.js';
import { FriendsModule } from './modules/friends/friends.module.js';
import { GoalsModule } from './modules/goals/goals.module.js';
import { UsersModule } from './modules/users/users.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule,
    FriendsModule,
    GoalsModule,
    UsersModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
