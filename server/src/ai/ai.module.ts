import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BullModule } from '@nestjs/bullmq';
import { ChatMessage, ChatMessageSchema } from './schemas/chat-message.schema';
import { AiService } from './ai.service';
import { AiResolver } from './ai.resolver';
import { AiProcessor } from './ai.processor';
import { DocumentsModule } from '../documents/documents.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: ChatMessage.name, schema: ChatMessageSchema }]),
    BullModule.registerQueue({ name: 'ai-tasks' }),
    DocumentsModule,
  ],
  providers: [AiService, AiResolver, AiProcessor],
  exports: [AiService],
})
export class AiModule {}
