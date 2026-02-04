import { Consultant } from '../model/consultant.model';

export interface ConsultantRepository {
  findAll(options?: { limit?: number; offset?: number }): Promise<Consultant[]>;
  findById(id: string): Promise<Consultant | null>;
  save(consultant: Consultant): Promise<Consultant>;
  update(id: string, consultant: Consultant): Promise<Consultant>;
  delete(id: string): Promise<void>;
}
