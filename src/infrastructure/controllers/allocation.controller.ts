import { Controller, Post, Body, Get, Put, Delete, Param, Inject, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateAllocationService } from '../../application/create-allocation.service';
import { Allocation } from '../../domain/model/allocation.model';
import type { AllocationRepository } from '../../domain/ports/allocation.repository';

@Controller('allocations')
export class AllocationController {
  constructor(
    private readonly createService: CreateAllocationService,
    @Inject('AllocationRepository') private readonly allocationRepo: AllocationRepository,
  ) {}

  @Post()
  async create(@Body() body: any) {
    // Convertimos strings a fechas
    const start = new Date(body.startDate);
    const end = new Date(body.endDate);
    
    return this.createService.execute(
      body.consultantId,
      body.projectId,
      start,
      end
    );
  }

  @Get()
  async findAll() {
    return this.allocationRepo.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const allocation = await this.allocationRepo.findById(id);
    if (!allocation) throw new NotFoundException('Allocation not found');
    return allocation;
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() body: any) {
    const allocation = await this.allocationRepo.findById(id);
    if (!allocation) throw new NotFoundException('Allocation not found');

    let updated: Allocation;
    try {
      updated = new Allocation(
        id,
        body.consultantId || allocation.consultantId,
        body.projectId || allocation.projectId,
        body.startDate ? new Date(body.startDate) : allocation.startDate,
        body.endDate ? new Date(body.endDate) : allocation.endDate
      );
    } catch (error) {
      if (error instanceof Error && error.message === 'La fecha de inicio debe ser anterior a la de fin') {
        throw new BadRequestException(error.message);
      }
      throw error;
    }
    return this.allocationRepo.update(id, updated);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.allocationRepo.delete(id);
  }
}
