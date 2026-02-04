import { Entity, PrimaryColumn, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('allocations')
export class AllocationEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  consultantId: string;

  @Column()
  projectId: string;

  @Column({ type: 'timestamp' })
  startDate: Date;

  @Column({ type: 'timestamp' })
  endDate: Date;
}
