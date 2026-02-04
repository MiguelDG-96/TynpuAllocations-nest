import { Controller, Get, Post, Put, Delete, Body, Param, Inject, NotFoundException, Query } from '@nestjs/common';
import { Project } from '../../domain/model/project.model';
import type { ProjectRepository } from '../../domain/ports/project.repository';

@Controller('projects')
export class ProjectController {
  constructor(
    @Inject('ProjectRepository') private readonly repo: ProjectRepository,
  ) {}

  @Get()
  async findAll(@Query('limit') limit?: number, @Query('offset') offset?: number) {
    return this.repo.findAll({
      limit: limit ? Number(limit) : undefined,
      offset: offset ? Number(offset) : undefined,
    });
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const project = await this.repo.findById(id);
    if (!project) throw new NotFoundException('Project not found');
    return project;
  }

  @Post()
  async create(@Body() body: any) {
    const newProject = new Project(
      '',
      body.name,
      body.description
    );
    return this.repo.save(newProject);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() body: any) {
    const project = await this.repo.findById(id);
    if (!project) throw new NotFoundException('Project not found');

    const updated = new Project(
      id,
      body.name || project.name,
      body.description || project.description
    );
    return this.repo.update(id, updated);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    await this.repo.delete(id);
  }
}
