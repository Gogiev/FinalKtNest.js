import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ServiceHistoryDocument = HydratedDocument<ServiceHistory>;

@Schema()
export class ServiceHistory {
  @Prop({ required: true })
  vehicleId: number;

  @Prop({ required: true })
  description: string;

  @Prop()
  photoUrl: string;

  @Prop({ default: 'completed' })
  status: string;

  @Prop({ required: true })
  serviceName: string;

  @Prop({ required: true })
  price: number;
}

export const ServiceHistorySchema = SchemaFactory.createForClass(ServiceHistory);