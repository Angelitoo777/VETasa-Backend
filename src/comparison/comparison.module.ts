import { Module } from '@nestjs/common';
import { ComparisonService } from './comparison.service';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [HttpModule],
  controllers: [],
  providers: [ComparisonService],
  exports: [ComparisonService, ComparisonModule],
})
export class ComparisonModule {}
