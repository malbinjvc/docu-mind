import { InputType, Field } from '@nestjs/graphql';
import { IsString, IsOptional, MinLength, IsMongoId } from 'class-validator';

@InputType()
export class CreateDocumentInput {
  @Field()
  @IsString()
  @MinLength(1)
  title: string;

  @Field()
  @IsString()
  @MinLength(1)
  content: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsMongoId()
  collectionId?: string;
}

@InputType()
export class UpdateDocumentInput {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MinLength(1)
  title?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  content?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsMongoId()
  collectionId?: string;
}
