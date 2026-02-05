import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { BCVDTO } from './dto/bcv.dto';
import { BinanceDTO } from './dto/binance.dto';
import { TasaResult } from './dto/tasaResult.dto';

@Injectable()
export class ComparisonService {
  constructor(private readonly httpService: HttpService) {}
  private readonly BCV_API_URL = 'https://ve.dolarapi.com/v1/dolares/oficial';
  private readonly BINANCE_API_URL =
    'https://p2p.binance.com/bapi/c2c/v2/friendly/c2c/adv/search';

  private BINANCE_PRICE = 0;

  private BCV_PRICE = 0;

  async getBCV(): Promise<number> {
    try {
      const { data }: { data: BCVDTO } = await firstValueFrom(
        this.httpService.get(this.BCV_API_URL),
      );
      this.BCV_PRICE = data.promedio;
      return this.BCV_PRICE;
    } catch (error) {
      console.error('Error fetching BCV data:', error);
      throw new Error('Could not fetch BCV data');
    }
  }

  async getBinance(): Promise<number> {
    try {
      const { data }: { data: BinanceDTO } = await firstValueFrom(
        this.httpService.post(this.BINANCE_API_URL, {
          asset: 'USDT',
          fiat: 'VES',
          tradeType: 'BUY',
          publisherType: 'merchant',
          page: 1,
          rows: 1,
          payTypes: [],
        }),
      );

      this.BINANCE_PRICE = parseFloat(data.data[0].adv.price);

      return this.BINANCE_PRICE;
    } catch (error) {
      console.error('Error fetching Binance data:', error);
      throw new Error('Could not fetch Binance data');
    }
  }

  async breachBinanceAndBcv(): Promise<TasaResult> {
    const [bcv, binance] = await Promise.all([
      this.getBCV(),
      this.getBinance(),
    ]);

    const spread = ((binance - bcv) / bcv) * 100;

    return {
      bcv,
      binance,
      spread: parseFloat(spread.toFixed(2)),
    };
  }
}
