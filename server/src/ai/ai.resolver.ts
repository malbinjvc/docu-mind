import { Resolver, Mutation, Query, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { AiService } from './ai.service';
import { ChatMessage } from './schemas/chat-message.schema';
import { GqlAuthGuard } from '../auth/guards/gql-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Resolver()
@UseGuards(GqlAuthGuard)
export class AiResolver {
  constructor(
    private aiService: AiService,
    @InjectQueue('ai-tasks') private aiQueue: Queue,
  ) {}

  @Mutation(() => String)
  async summarizeDocument(
    @CurrentUser() user: { _id: string },
    @Args('id', { type: () => ID }) id: string,
  ): Promise<string> {
    return this.aiService.summarizeDocument(id, user._id);
  }

  @Mutation(() => [String])
  async autoTag(
    @CurrentUser() user: { _id: string },
    @Args('id', { type: () => ID }) id: string,
  ): Promise<string[]> {
    return this.aiService.autoTag(id, user._id);
  }

  @Mutation(() => String)
  async askQuestion(
    @CurrentUser() user: { _id: string },
    @Args('collectionId', { type: () => ID }) collectionId: string,
    @Args('question') question: string,
  ): Promise<string> {
    return this.aiService.askQuestion(user._id, collectionId, question);
  }

  @Query(() => [ChatMessage])
  async chatHistory(
    @CurrentUser() user: { _id: string },
    @Args('collectionId', { type: () => ID }) collectionId: string,
  ): Promise<ChatMessage[]> {
    return this.aiService.getChatHistory(user._id, collectionId);
  }
}
