import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { DocumentEntity, DocumentDoc } from './schemas/document.schema';
import { CreateDocumentInput, UpdateDocumentInput } from './dto/document.input';

@Injectable()
export class DocumentsService {
  constructor(
    @InjectModel(DocumentEntity.name) private docModel: Model<DocumentDoc>,
  ) {}

  async findAllByUser(userId: string, collectionId?: string): Promise<DocumentDoc[]> {
    const filter: Record<string, unknown> = { userId };
    if (collectionId) filter.collectionId = collectionId;
    return this.docModel.find(filter).sort({ updatedAt: -1 });
  }

  async findById(id: string): Promise<DocumentDoc> {
    const doc = await this.docModel.findById(id);
    if (!doc) throw new NotFoundException('Document not found');
    return doc;
  }

  async findByIdForUser(id: string, userId: string): Promise<DocumentDoc> {
    const doc = await this.findById(id);
    if (doc.userId.toString() !== userId) throw new ForbiddenException();
    return doc;
  }

  async create(userId: string, input: CreateDocumentInput): Promise<DocumentDoc> {
    return this.docModel.create({ ...input, userId });
  }

  async update(id: string, userId: string, input: UpdateDocumentInput): Promise<DocumentDoc> {
    const doc = await this.findByIdForUser(id, userId);
    Object.assign(doc, input);
    return doc.save();
  }

  async delete(id: string, userId: string): Promise<boolean> {
    await this.findByIdForUser(id, userId);
    await this.docModel.findByIdAndDelete(id);
    return true;
  }

  async updateSummary(id: string, summary: string): Promise<DocumentDoc> {
    const doc = await this.findById(id);
    doc.summary = summary;
    return doc.save();
  }

  async updateTags(id: string, tags: string[]): Promise<DocumentDoc> {
    const doc = await this.findById(id);
    doc.tags = tags;
    return doc.save();
  }

  async findByCollection(collectionId: string, userId: string): Promise<DocumentDoc[]> {
    return this.docModel.find({ collectionId, userId });
  }
}
