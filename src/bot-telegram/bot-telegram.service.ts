import { Injectable } from '@nestjs/common';
import { Command, InjectBot, Start, Update } from 'nestjs-telegraf';
import { ComparisonService } from 'src/comparison/comparison.service';
import { Context, Telegraf } from 'telegraf';

@Update()
@Injectable()
export class BotTelegramService {
  constructor(
    @InjectBot() private bot: Telegraf<Context>,
    private comparisonService: ComparisonService,
  ) {}

  @Start()
  async startCommand(ctx: Context) {
    await ctx.reply(
      'Bienvenido al bot de VETasa! 🐾\n\nUsa el menú para navegar por las opciones disponibles.',
    );
  }

  @Command('bcv')
  async getBCV(ctx: Context) {
    try {
      const bcv = await this.comparisonService.getBCV();
      await ctx.reply(`El valor oficial del dólar según el BCV es: ${bcv} VES`);
    } catch (error) {
      await ctx.reply('Error al obtener el valor del BCV.');
      console.error('Error in /bcv command:', error);
    }
  }

  @Command('binance')
  async getBinance(ctx: Context) {
    try {
      const binance = await this.comparisonService.getBinance();
      await ctx.reply(`El valor del dólar según Binance es: ${binance} VES`);
    } catch (error) {
      await ctx.reply('Error al obtener el valor de Binance.');
      console.error('Error in /binance command:', error);
    }
  }

  @Command('tasa')
  async getTasa(ctx: Context) {
    try {
      const tasa = await this.comparisonService.breachBinanceAndBcv();
      await ctx.reply(
        `Resultados:\nBCV: ${tasa.bcv} VES\nBinance: ${tasa.binance} VES\nPorcentaje de brecha: ${tasa.spread.toFixed(2)}% VES\nBrecha en VES: ${(tasa.binance - tasa.bcv).toFixed(2)} VES`,
      );
    } catch (error) {
      await ctx.reply('Error al obtener la tasa.');
      console.error('Error in /tasa command:', error);
    }
  }
}
