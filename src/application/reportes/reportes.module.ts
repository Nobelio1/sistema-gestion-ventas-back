import { Module } from '@nestjs/common';

import { ReportesService } from './reportes.service';
import { ReportesController } from '../../infrastructure/reportes/controllers/reportes.controller';

@Module({
  controllers: [ReportesController],
  providers: [ReportesService],
  exports: [ReportesService],
})
export class ReportesModule {}
