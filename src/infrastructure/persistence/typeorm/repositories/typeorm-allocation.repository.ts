import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AllocationEntity } from '../entities/allocation.entity';
import { Allocation } from '../../../../domain/model/allocation.model';
import { AllocationRepository } from '../../../../domain/ports/allocation.repository';

@Injectable()
export class TypeOrmAllocationRepository implements AllocationRepository {
  constructor(
    @InjectRepository(AllocationEntity)
    private readonly repo: Repository<AllocationEntity>,
  ) {}

  async findAll(): Promise<Allocation[]> {
    const entities = await this.repo.find();
    return entities.map(e => new Allocation(
      e.id, e.consultantId, e.projectId, e.startDate, e.endDate
    ));
  }
  
  async findByConsultantId(consultantId: string): Promise<Allocation[]> {
    const entities = await this.repo.find({ where: { consultantId } });
    return entities.map(e => new Allocation(
      e.id, e.consultantId, e.projectId, e.startDate, e.endDate
    ));
  }

  async findById(id: string): Promise<Allocation | null> {
    const entity = await this.repo.findOneBy({ id });
    if (!entity) return null;
    return new Allocation(entity.id, entity.consultantId, entity.projectId, entity.startDate, entity.endDate);
  }

  async save(allocation: Allocation): Promise<Allocation> {
    const entity = new AllocationEntity();
    if (allocation.id) {
      entity.id = allocation.id;
    }
    entity.consultantId = allocation.consultantId;
    entity.projectId = allocation.projectId;
    entity.startDate = allocation.startDate;
    entity.endDate = allocation.endDate;

    const saved = await this.repo.save(entity);
    return new Allocation(saved.id, saved.consultantId, saved.projectId, saved.startDate, saved.endDate);
  }

  async update(id: string, allocation: Allocation): Promise<Allocation> {
    const existing = await this.repo.findOneBy({ id });
    if (!existing) throw new NotFoundException('Allocation not found');

    existing.consultantId = allocation.consultantId;
    existing.projectId = allocation.projectId;
    existing.startDate = allocation.startDate;
    existing.endDate = allocation.endDate;

    await this.repo.save(existing);
    return allocation;
  }

  async delete(id: string): Promise<void> {
    await this.repo.delete(id);
  }
}
