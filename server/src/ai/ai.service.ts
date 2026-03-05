import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import Anthropic from '@anthropic-ai/sdk';
import { z } from 'zod';
import { ChatMessage, ChatMessageDocument } from './schemas/chat-message.schema';
import { DocumentsService } from '../documents/documents.service';

const SummarySchema = z.object({
  summary: z.string().min(1).max(2000),
});

const TagsSchema = z.object({
  tags: z.array(z.string().min(1).max(50)).min(1).max(10),
});

@Injectable()
export class AiService {
  private client: Anthropic;
  private readonly logger = new Logger(AiService.name);

  constructor(
    private config: ConfigService,
    private documentsService: DocumentsService,
    @InjectModel(ChatMessage.name) private chatModel: Model<ChatMessageDocument>,
  ) {
    const apiKey = this.config.get<string>('ANTHROPIC_API_KEY');
    if (!apiKey) throw new Error('ANTHROPIC_API_KEY is required');
    this.client = new Anthropic({ apiKey });
  }

  async summarizeDocument(docId: string, userId: string): Promise<string> {
    const doc = await this.documentsService.findByIdForUser(docId, userId);
    const sanitizedContent = doc.content.slice(0, 10000);

    const response = await this.client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: `Summarize the following document in 2-3 concise paragraphs. Return JSON with a "summary" field.\n\nTitle: ${doc.title}\n\nContent:\n${sanitizedContent}`,
        },
      ],
    });

    const text = response.content[0].type === 'text' ? response.content[0].text : '';
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('Invalid AI response format');

    const parsed = SummarySchema.parse(JSON.parse(jsonMatch[0]));
    await this.documentsService.updateSummary(docId, parsed.summary);
    return parsed.summary;
  }

  async autoTag(docId: string, userId: string): Promise<string[]> {
    const doc = await this.documentsService.findByIdForUser(docId, userId);
    const sanitizedContent = doc.content.slice(0, 10000);

    const response = await this.client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 256,
      messages: [
        {
          role: 'user',
          content: `Analyze the following document and suggest 3-7 relevant tags. Return JSON with a "tags" array of short tag strings.\n\nTitle: ${doc.title}\n\nContent:\n${sanitizedContent}`,
        },
      ],
    });

    const text = response.content[0].type === 'text' ? response.content[0].text : '';
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('Invalid AI response format');

    const parsed = TagsSchema.parse(JSON.parse(jsonMatch[0]));
    await this.documentsService.updateTags(docId, parsed.tags);
    return parsed.tags;
  }

  async askQuestion(
    userId: string,
    collectionId: string,
    question: string,
  ): Promise<string> {
    const docs = await this.documentsService.findByCollection(collectionId, userId);
    if (docs.length === 0) {
      return 'No documents found in this collection to answer your question.';
    }

    const context = docs
      .map((d) => `## ${d.title}\n${d.content.slice(0, 3000)}`)
      .join('\n\n---\n\n')
      .slice(0, 15000);

    const sanitizedQuestion = question.slice(0, 500);

    const history = await this.chatModel
      .find({ userId, collectionId })
      .sort({ createdAt: -1 })
      .limit(10)
      .lean();

    const priorMessages = history.reverse().map((m) => ({
      role: m.role as 'user' | 'assistant',
      content: m.content,
    }));

    await this.chatModel.create({ userId, collectionId, role: 'user', content: sanitizedQuestion });

    const response = await this.client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2048,
      system: `You are a helpful document assistant. Answer questions based on the provided documents. If the answer isn't in the documents, say so.\n\nDocuments:\n${context}`,
      messages: [
        ...priorMessages,
        { role: 'user', content: sanitizedQuestion },
      ],
    });

    const answer = response.content[0].type === 'text' ? response.content[0].text : '';
    await this.chatModel.create({ userId, collectionId, role: 'assistant', content: answer });
    return answer;
  }

  async getChatHistory(userId: string, collectionId: string): Promise<ChatMessageDocument[]> {
    return this.chatModel
      .find({ userId, collectionId })
      .sort({ createdAt: 1 })
      .limit(50);
  }
}
