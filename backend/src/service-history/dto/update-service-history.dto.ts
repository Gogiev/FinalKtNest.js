import { PartialType } from '@nestjs/swagger';
import { CreateServiceHistoryDto } from './create-service-history.dto.js';

export class UpdateServiceHistoryDto extends PartialType(CreateServiceHistoryDto) {}
