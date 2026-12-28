import { Body, Controller, Get, Post } from '@nestjs/common';
import { HealthService } from './health.service.js';

export interface CreateHealthInput {
  status: string;
  checkedAt?: string;
}

@Controller('api/health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  findAll() {
    return this.healthService.findAll();
  }

  @Post()
  create(@Body() input: CreateHealthInput) {
    return this.healthService.create(input);
  }
}
