import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { WorkOrdersService } from './work-orders.service';
import { CreateWorkOrderDto } from './dto/create-work-order.dto';
import { UpdateWorkOrderDto } from './dto/update-work-order.dto';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@ApiTags('Work Orders')
@Controller('work-orders')
export class WorkOrdersController {
  constructor(private readonly workOrdersService: WorkOrdersService) {}

  @ApiBearerAuth() // Показывает замочек в Swagger
  @ApiOperation({ summary: 'Создать заказ-наряд (только admin и mechanic)' })
  @UseGuards(AuthGuard('jwt'), RolesGuard) // Проверяет токен и роль
  @Roles(UserRole.ADMIN, UserRole.MECHANIC) // Разрешает только админу и механику
  @Post()
  create(@Body() createWorkOrderDto: CreateWorkOrderDto) {
    return this.workOrdersService.create(createWorkOrderDto);
  }

  @ApiOperation({ summary: 'Получить все заказы' })
  @Get()
  findAll() {
    return this.workOrdersService.findAll();
  }

  @ApiOperation({ summary: 'Получить заказ по ID' })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.workOrdersService.findOne(+id);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Обновить заказ' })
  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateWorkOrderDto: UpdateWorkOrderDto) {
    return this.workOrdersService.update(+id, updateWorkOrderDto);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Удалить заказ (только admin)' })
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.ADMIN)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.workOrdersService.remove(+id);
  }
}