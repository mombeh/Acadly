import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { z } from 'zod';
import { AcademicYearsService } from './academic-years.service.js';
import { createAcademicYearSchema } from './dto/create-academic-year.dto.js';
import type { CreateAcademicYearDto } from './dto/create-academic-year.dto.js';
import { updateAcademicYearSchema } from './dto/update-academic-year.dto.js';
import type { UpdateAcademicYearDto } from './dto/update-academic-year.dto.js';
import { listAcademicYearsQuerySchema } from './dto/list-academic-years.dto.js';
import type { ListAcademicYearsQueryDto } from './dto/list-academic-years.dto.js';

const idSchema = z.uuid('Academic year ID must be a valid UUID');

@Controller('academic-years')
export class AcademicYearsController {
  constructor(private readonly academicYearsService: AcademicYearsService) {}

  @Post()
  create(
    @Body({ schema: createAcademicYearSchema }) dto: CreateAcademicYearDto,
  ) {
    return this.academicYearsService.create(dto);
  }

  @Get()
  findAll(
    @Query({ schema: listAcademicYearsQuerySchema })
    query: ListAcademicYearsQueryDto,
  ) {
    return this.academicYearsService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id', { schema: idSchema }) id: string) {
    return this.academicYearsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', { schema: idSchema }) id: string,
    @Body({ schema: updateAcademicYearSchema }) dto: UpdateAcademicYearDto,
  ) {
    return this.academicYearsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', { schema: idSchema }) id: string) {
    return this.academicYearsService.remove(id);
  }

  @Patch(':id/activate')
  activate(@Param('id', { schema: idSchema }) id: string) {
    return this.academicYearsService.activate(id);
  }
}
