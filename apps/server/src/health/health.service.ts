import 'dotenv/config';
import {
  BadRequestException,
  Injectable,
  OnModuleDestroy,
} from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';
import type { CreateHealthInput } from './health.controller.js';

@Injectable()
export class HealthService implements OnModuleDestroy {
  private readonly prisma: PrismaClient;

  constructor() {
    const databaseUrl = process.env.DATABASE_URL;

    if (!databaseUrl) {
      throw new Error('DATABASE_URL is not configured');
    }

    const adapter = new PrismaPg(databaseUrl);
    this.prisma = new PrismaClient({ adapter });
  }

  async findAll() {
    try {
      return await this.prisma.healthCheck.findMany({
        orderBy: { checkedAt: 'desc' },
      });
    } catch (error) {
      throw new BadRequestException(
        error instanceof Error
          ? error.message
          : 'Failed to read health records',
      );
    }
  }

  async create(input: CreateHealthInput) {
    if (
      !input ||
      typeof input.status !== 'string' ||
      input.status.trim() === ''
    ) {
      throw new BadRequestException(
        'status is required and must be a non-empty string',
      );
    }

    let checkedAt: Date | undefined;
    if (input.checkedAt !== undefined) {
      checkedAt = new Date(input.checkedAt);
      if (Number.isNaN(checkedAt.getTime())) {
        throw new BadRequestException(
          'checkedAt must be a valid ISO date string',
        );
      }
    }

    try {
      return await this.prisma.healthCheck.create({
        data: {
          status: input.status.trim(),
          ...(checkedAt ? { checkedAt } : {}),
        },
      });
    } catch (error) {
      throw new BadRequestException(
        error instanceof Error
          ? error.message
          : 'Failed to create health record',
      );
    }
  }

  async onModuleDestroy() {
    await this.prisma.$disconnect();
  }
}
