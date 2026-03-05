import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document as MongoDocument, Types } from 'mongoose';
import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
@Schema({ timestamps: true })
export class DocumentEntity {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true, type: Types.ObjectId, ref: 'User', index: true })
  userId: string;

  @Field({ nullable: true })
  @Prop({ type: Types.ObjectId, ref: 'Collection', default: null })
  collectionId?: string;

  @Field()
  @Prop({ required: true, trim: true })
  title: string;

  @Field()
  @Prop({ required: true })
  content: string;

  @Field({ nullable: true })
  @Prop({ default: null })
  summary?: string;

  @Field(() => [String])
  @Prop({ type: [String], default: [] })
  tags: string[];

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

export type DocumentDoc = DocumentEntity & MongoDocument;
export const DocumentSchema = SchemaFactory.createForClass(DocumentEntity);

DocumentSchema.index({ title: 'text', content: 'text' });
