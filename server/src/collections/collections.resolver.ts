import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { CollectionsService } from './collections.service';
import { Collection } from './schemas/collection.schema';
import { CreateCollectionInput, UpdateCollectionInput } from './dto/collection.input';
import { GqlAuthGuard } from '../auth/guards/gql-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Resolver(() => Collection)
@UseGuards(GqlAuthGuard)
export class CollectionsResolver {
  constructor(private collectionsService: CollectionsService) {}

  @Query(() => [Collection])
  async collections(@CurrentUser() user: { _id: string }): Promise<Collection[]> {
    return this.collectionsService.findAllByUser(user._id);
  }

  @Query(() => Collection)
  async collection(
    @CurrentUser() user: { _id: string },
    @Args('id', { type: () => ID }) id: string,
  ): Promise<Collection> {
    return this.collectionsService.findByIdForUser(id, user._id);
  }

  @Mutation(() => Collection)
  async createCollection(
    @CurrentUser() user: { _id: string },
    @Args('input') input: CreateCollectionInput,
  ): Promise<Collection> {
    return this.collectionsService.create(user._id, input);
  }

  @Mutation(() => Collection)
  async updateCollection(
    @CurrentUser() user: { _id: string },
    @Args('id', { type: () => ID }) id: string,
    @Args('input') input: UpdateCollectionInput,
  ): Promise<Collection> {
    return this.collectionsService.update(id, user._id, input);
  }

  @Mutation(() => Boolean)
  async deleteCollection(
    @CurrentUser() user: { _id: string },
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.collectionsService.delete(id, user._id);
  }
}
