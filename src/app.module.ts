import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';

import { BotTelegramModule } from './bot-telegram/bot-telegram.module';
import { ComparisonModule } from './comparison/comparison.module';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ScheduleModule.forRoot(),
    HttpModule,
    BotTelegramModule,
    ComparisonModule,
  ],
  controllers: [],
  providers: [],
  exports: [HttpModule, ComparisonModule, BotTelegramModule],
})
export class AppModule {}
