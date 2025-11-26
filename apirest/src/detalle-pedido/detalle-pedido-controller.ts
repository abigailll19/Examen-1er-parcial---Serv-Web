import { Controller, Post, Get, Get as GetById, Put, Delete, Body, Param } from '@nestjs/common';
import { DetallePedidoService } from './detalle-pedido-service';
import { CreateDetallePedidoDto } from './dtos/create-detalle-pedido.dto';
import { UpdateDetallePedidoDto } from './dtos/update-detalle-pedido.dto';

@Controller('detalle-pedido')
export class DetallePedidoController {
  constructor(private readonly detallePedidoService: DetallePedidoService) {}

  @Post()
  create(@Body() dto: CreateDetallePedidoDto) {
    return this.detallePedidoService.create(dto);
  }

  @Get()
  findAll() {
    return this.detallePedidoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.detallePedidoService.findOne(Number(id));
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() dto: UpdateDetallePedidoDto) {
    return this.detallePedidoService.update(Number(id), dto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.detallePedidoService.remove(Number(id));
  }
}
