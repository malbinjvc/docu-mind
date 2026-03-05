import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { z } from 'zod';
import { AiService } from './ai.service';

const JobPayloadSchema = z.object({
  type: z.enum(['summarize', 'autoTag']),
  docId: z.string().min(1),
  userId: z.string().min(1),
});

@Processor('ai-tasks')
export class AiProcessor extends WorkerHost {
  private readonly logger = new Logger(AiProcessor.name);

  constructor(private aiService: AiService) {
    super();
  }

  async process(job: Job): Promise<void> {
    const result = JobPayloadSchema.safeParse(job.data);
    if (!result.success) {
      this.logger.error(`Invalid job payload: ${result.error.message}`);
      return;
    }

    const { type, docId, userId } = result.data;

    try {
      if (type === 'summarize') {
        await this.aiService.summarizeDocument(docId, userId);
        this.logger.log(`Summarized document ${docId}`);
      } else if (type === 'autoTag') {
        await this.aiService.autoTag(docId, userId);
        this.logger.log(`Auto-tagged document ${docId}`);
      }
    } catch (error) {
      this.logger.error(`Failed to process job ${job.id}: ${error}`);
      throw error;
    }
  }
}
