import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DocumentEntity, DocumentSchema } from '../documents/schemas/document.schema';
import { SearchService } from './search.service';
import { SearchResolver } from './search.resolver';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: DocumentEntity.name, schema: DocumentSchema }]),
  ],
  providers: [SearchService, SearchResolver],
})
export class SearchModule {}
