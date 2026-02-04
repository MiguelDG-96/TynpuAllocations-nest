import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AllocationController } from './infrastructure/controllers/allocation.controller';
import { ConsultantController } from './infrastructure/controllers/consultant.controller';
import { ProjectController } from './infrastructure/controllers/project.controller';

import { CreateAllocationService } from './application/create-allocation.service';

import { ConsultantEntity } from './infrastructure/persistence/typeorm/entities/consultant.entity';
import { ProjectEntity } from './infrastructure/persistence/typeorm/entities/project.entity';
import { AllocationEntity } from './infrastructure/persistence/typeorm/entities/allocation.entity';

import { TypeOrmConsultantRepository } from './infrastructure/persistence/typeorm/repositories/typeorm-consultant.repository';
import { TypeOrmProjectRepository } from './infrastructure/persistence/typeorm/repositories/typeorm-project.repository';
import { TypeOrmAllocationRepository } from './infrastructure/persistence/typeorm/repositories/typeorm-allocation.repository';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres', 
      password: '1996', 
      database: 'tynpudb', 
      entities: [ConsultantEntity, ProjectEntity, AllocationEntity],
      synchronize: true, 
    }),
    TypeOrmModule.forFeature([ConsultantEntity, ProjectEntity, AllocationEntity]),
  ],
  controllers: [
    AllocationController,
    ConsultantController,
    ProjectController,
  ],
  providers: [
    CreateAllocationService,
    { provide: 'AllocationRepository', useClass: TypeOrmAllocationRepository },
    { provide: 'ConsultantRepository', useClass: TypeOrmConsultantRepository },
    { provide: 'ProjectRepository', useClass: TypeOrmProjectRepository },
  ],
})
export class AppModule {}