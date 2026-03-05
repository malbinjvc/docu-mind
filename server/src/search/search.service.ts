import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { DocumentEntity, DocumentDoc } from '../documents/schemas/document.schema';

@Injectable()
export class SearchService {
  constructor(
    @InjectModel(DocumentEntity.name) private docModel: Model<DocumentDoc>,
  ) {}

  async search(userId: string, query: string, limit = 20): Promise<DocumentDoc[]> {
    const sanitized = query.replace(/[${}]/g, '').slice(0, 200);
    return this.docModel
      .find(
        { userId, $text: { $search: sanitized } },
        { score: { $meta: 'textScore' } },
      )
      .sort({ score: { $meta: 'textScore' } })
      .limit(Math.min(limit, 50));
  }
}
