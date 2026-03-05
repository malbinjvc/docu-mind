import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Collection, CollectionDocument } from './schemas/collection.schema';
import { CreateCollectionInput, UpdateCollectionInput } from './dto/collection.input';

@Injectable()
export class CollectionsService {
  constructor(
    @InjectModel(Collection.name) private collectionModel: Model<CollectionDocument>,
  ) {}

  async findAllByUser(userId: string): Promise<CollectionDocument[]> {
    return this.collectionModel.find({ userId }).sort({ updatedAt: -1 });
  }

  async findById(id: string): Promise<CollectionDocument> {
    const col = await this.collectionModel.findById(id);
    if (!col) throw new NotFoundException('Collection not found');
    return col;
  }

  async findByIdForUser(id: string, userId: string): Promise<CollectionDocument> {
    const col = await this.findById(id);
    if (col.userId.toString() !== userId) throw new ForbiddenException();
    return col;
  }

  async create(userId: string, input: CreateCollectionInput): Promise<CollectionDocument> {
    return this.collectionModel.create({ ...input, userId });
  }

  async update(id: string, userId: string, input: UpdateCollectionInput): Promise<CollectionDocument> {
    const col = await this.findByIdForUser(id, userId);
    Object.assign(col, input);
    return col.save();
  }

  async delete(id: string, userId: string): Promise<boolean> {
    await this.findByIdForUser(id, userId);
    await this.collectionModel.findByIdAndDelete(id);
    return true;
  }
}
