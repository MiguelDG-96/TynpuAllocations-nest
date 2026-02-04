import { Project } from '../model/project.model';

export interface ProjectRepository {
  findAll(options?: { limit?: number; offset?: number }): Promise<Project[]>;
  findById(id: string): Promise<Project | null>;
  save(project: Project): Promise<Project>;
  update(id: string, project: Project): Promise<Project>;
  delete(id: string): Promise<void>;
}
