import { Injectable, Inject, BadRequestException } from '@nestjs/common';
import { Allocation } from '../domain/model/allocation.model';
import type { AllocationRepository } from '../domain/ports/allocation.repository';

@Injectable()
export class CreateAllocationService {
  constructor(
    @Inject('AllocationRepository') private readonly allocationRepo: AllocationRepository,
  ) {}

  async execute(consultantId: string, projectId: string, start: Date, end: Date): Promise<Allocation> {
    // 1. Obtener asignaciones existentes del consultor
    const existingAllocations = await this.allocationRepo.findByConsultantId(consultantId);

    // 2. Validar solapamiento (Overlap)
    const hasOverlap = existingAllocations.some(alloc => {
      return (start < alloc.endDate && end > alloc.startDate);
    });

    if (hasOverlap) {
      throw new BadRequestException('El consultor ya está asignado en ese rango de fechas.');
    }

    // 3. Crear y guardar
    let newAllocation: Allocation;
    try {
      newAllocation = new Allocation(
        '', // ID será generado por la DB
        consultantId,
        projectId,
        start,
        end
      );
    } catch (error) {
      if (error instanceof Error && error.message === 'La fecha de inicio debe ser anterior a la de fin') {
        throw new BadRequestException(error.message);
      }
      throw error;
    }

    return this.allocationRepo.save(newAllocation);
  }
}