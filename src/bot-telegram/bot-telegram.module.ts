import { Module } from '@nestjs/common';
import { TelegrafModule } from 'nestjs-telegraf';
import { BotTelegramService } from './bot-telegram.service';
import { ConfigService } from '@nestjs/config';
import { ComparisonModule } from 'src/comparison/comparison.module';

@Module({
  imports: [
    TelegrafModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        token: configService.getOrThrow<string>('TELEGRAM_BOT_TOKEN'),
      }),
    }),
    ComparisonModule,
  ],
  controllers: [],
  providers: [BotTelegramService],
})
export class BotTelegramModule {}
