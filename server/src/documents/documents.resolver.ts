import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { DocumentsService } from './documents.service';
import { DocumentEntity } from './schemas/document.schema';
import { CreateDocumentInput, UpdateDocumentInput } from './dto/document.input';
import { GqlAuthGuard } from '../auth/guards/gql-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Resolver(() => DocumentEntity)
@UseGuards(GqlAuthGuard)
export class DocumentsResolver {
  constructor(private documentsService: DocumentsService) {}

  @Query(() => [DocumentEntity])
  async documents(
    @CurrentUser() user: { _id: string },
    @Args('collectionId', { type: () => ID, nullable: true }) collectionId?: string,
  ): Promise<DocumentEntity[]> {
    return this.documentsService.findAllByUser(user._id, collectionId);
  }

  @Query(() => DocumentEntity)
  async document(
    @CurrentUser() user: { _id: string },
    @Args('id', { type: () => ID }) id: string,
  ): Promise<DocumentEntity> {
    return this.documentsService.findByIdForUser(id, user._id);
  }

  @Mutation(() => DocumentEntity)
  async createDocument(
    @CurrentUser() user: { _id: string },
    @Args('input') input: CreateDocumentInput,
  ): Promise<DocumentEntity> {
    return this.documentsService.create(user._id, input);
  }

  @Mutation(() => DocumentEntity)
  async updateDocument(
    @CurrentUser() user: { _id: string },
    @Args('id', { type: () => ID }) id: string,
    @Args('input') input: UpdateDocumentInput,
  ): Promise<DocumentEntity> {
    return this.documentsService.update(id, user._id, input);
  }

  @Mutation(() => Boolean)
  async deleteDocument(
    @CurrentUser() user: { _id: string },
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.documentsService.delete(id, user._id);
  }
}
