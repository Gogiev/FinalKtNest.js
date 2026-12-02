import { Module } from '@nestjs/common';
import { ServiceHistoryService } from './service-history.service.js';
import { ServiceHistoryController } from './service-history.controller.js';

@Module({
  controllers: [ServiceHistoryController],
  providers: [ServiceHistoryService],
})
export class ServiceHistoryModule {}
