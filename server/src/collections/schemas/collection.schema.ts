import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
@Schema({ timestamps: true })
export class Collection {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true, type: Types.ObjectId, ref: 'User', index: true })
  userId: string;

  @Field()
  @Prop({ required: true, trim: true })
  name: string;

  @Field({ nullable: true })
  @Prop({ default: null })
  description?: string;

  @Field()
  @Prop({ default: '#6366f1' })
  color: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

export type CollectionDocument = Collection & Document;
export const CollectionSchema = SchemaFactory.createForClass(Collection);
