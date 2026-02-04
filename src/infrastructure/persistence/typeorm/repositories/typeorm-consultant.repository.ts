import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConsultantEntity } from '../entities/consultant.entity';
import { Consultant } from '../../../../domain/model/consultant.model';
import { ConsultantRepository } from '../../../../domain/ports/consultant.repository';

@Injectable()
export class TypeOrmConsultantRepository implements ConsultantRepository {
  constructor(
    @InjectRepository(ConsultantEntity)
    private readonly repo: Repository<ConsultantEntity>,
  ) {}

  async findAll(options?: { limit?: number; offset?: number }): Promise<Consultant[]> {
    const { limit = 100, offset = 0 } = options || {};
    const entities = await this.repo.find({
      skip: offset,
      take: limit,
    });
    return entities.map(e => new Consultant(e.id, e.name, e.role));
  }

  async findById(id: string): Promise<Consultant | null> {
    const entity = await this.repo.findOneBy({ id });
    if (!entity) return null;
    return new Consultant(entity.id, entity.name, entity.role);
  }

  async save(consultant: Consultant): Promise<Consultant> {
    const entity = new ConsultantEntity();
    if (consultant.id) {
      entity.id = consultant.id;
    }
    entity.name = consultant.name;
    entity.role = consultant.role;
    
    const saved = await this.repo.save(entity);
    return new Consultant(saved.id, saved.name, saved.role);
  }

  async update(id: string, consultant: Consultant): Promise<Consultant> {
    const existing = await this.repo.findOneBy({ id });
    if (!existing) throw new NotFoundException('Consultant not found');

    existing.name = consultant.name;
    existing.role = consultant.role;
    
    await this.repo.save(existing);
    return consultant;
  }

  async delete(id: string): Promise<void> {
    await this.repo.delete(id);
  }
}
