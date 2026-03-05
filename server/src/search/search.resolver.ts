import { Resolver, Query, Args, Int } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { SearchService } from './search.service';
import { DocumentEntity } from '../documents/schemas/document.schema';
import { GqlAuthGuard } from '../auth/guards/gql-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Resolver()
@UseGuards(GqlAuthGuard)
export class SearchResolver {
  constructor(private searchService: SearchService) {}

  @Query(() => [DocumentEntity])
  async search(
    @CurrentUser() user: { _id: string },
    @Args('query') query: string,
    @Args('limit', { type: () => Int, nullable: true, defaultValue: 20 }) limit: number,
  ): Promise<DocumentEntity[]> {
    return this.searchService.search(user._id, query, limit);
  }
}
