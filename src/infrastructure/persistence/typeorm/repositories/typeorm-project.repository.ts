import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProjectEntity } from '../entities/project.entity';
import { Project } from '../../../../domain/model/project.model';
import { ProjectRepository } from '../../../../domain/ports/project.repository';

@Injectable()
export class TypeOrmProjectRepository implements ProjectRepository {
  constructor(
    @InjectRepository(ProjectEntity)
    private readonly repo: Repository<ProjectEntity>,
  ) {}

  async findAll(options?: { limit?: number; offset?: number }): Promise<Project[]> {
    const { limit = 100, offset = 0 } = options || {};
    const entities = await this.repo.find({
      skip: offset,
      take: limit,
    });
    return entities.map(e => new Project(e.id, e.name, e.description));
  }

  async findById(id: string): Promise<Project | null> {
    const entity = await this.repo.findOneBy({ id });
    if (!entity) return null;
    return new Project(entity.id, entity.name, entity.description);
  }

  async save(project: Project): Promise<Project> {
    const entity = new ProjectEntity();
    if (project.id) {
      entity.id = project.id;
    }
    entity.name = project.name;
    entity.description = project.description;

    const saved = await this.repo.save(entity);
    return new Project(saved.id, saved.name, saved.description);
  }

  async update(id: string, project: Project): Promise<Project> {
    const existing = await this.repo.findOneBy({ id });
    if (!existing) throw new NotFoundException('Project not found');
    
    existing.name = project.name;
    existing.description = project.description;

    await this.repo.save(existing);
    return project;
  }

  async delete(id: string): Promise<void> {
    await this.repo.delete(id);
  }
}
