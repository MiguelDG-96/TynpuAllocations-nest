import { Allocation } from '../model/allocation.model';

export interface AllocationRepository {
  save(allocation: Allocation): Promise<Allocation>;
  findByConsultantId(consultantId: string): Promise<Allocation[]>;
  findAll(): Promise<Allocation[]>;
  findById(id: string): Promise<Allocation | null>;
  update(id: string, allocation: Allocation): Promise<Allocation>;
  delete(id: string): Promise<void>;
}