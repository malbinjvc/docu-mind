import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
@Schema({ timestamps: true })
export class ChatMessage {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true, type: Types.ObjectId, ref: 'User', index: true })
  userId: string;

  @Field()
  @Prop({ required: true, type: Types.ObjectId, ref: 'Collection', index: true })
  collectionId: string;

  @Field()
  @Prop({ required: true, enum: ['user', 'assistant'] })
  role: string;

  @Field()
  @Prop({ required: true })
  content: string;

  @Field()
  createdAt: Date;
}

export type ChatMessageDocument = ChatMessage & Document;
export const ChatMessageSchema = SchemaFactory.createForClass(ChatMessage);
