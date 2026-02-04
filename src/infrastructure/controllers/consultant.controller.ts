import { Controller, Get, Post, Put, Delete, Body, Param, Inject, NotFoundException, Query } from '@nestjs/common';
import { Consultant } from '../../domain/model/consultant.model';
import type { ConsultantRepository } from '../../domain/ports/consultant.repository';

@Controller('consultants')
export class ConsultantController {
  constructor(
    @Inject('ConsultantRepository') private readonly repo: ConsultantRepository,
  ) {}

  @Get()
  async findAll(@Query('limit') limit?: number, @Query('offset') offset?: number) {
    return this.repo.findAll({
      limit: limit ? Number(limit) : undefined,
      offset: offset ? Number(offset) : undefined,
    });
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const consultant = await this.repo.findById(id);
    if (!consultant) throw new NotFoundException('Consultant not found');
    return consultant;
  }

  @Post()
  async create(@Body() body: any) {
    const newConsultant = new Consultant(
      '',
      body.name,
      body.role
    );
    return this.repo.save(newConsultant);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() body: any) {
    const consultant = await this.repo.findById(id);
    if (!consultant) throw new NotFoundException('Consultant not found');

    const updated = new Consultant(
      id,
      body.name || consultant.name,
      body.role || consultant.role
    );
    return this.repo.update(id, updated);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    await this.repo.delete(id);
  }
}
