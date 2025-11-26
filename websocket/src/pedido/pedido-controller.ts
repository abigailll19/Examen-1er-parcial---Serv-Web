import { Controller, Post, Get, Put, Delete, Body, Param } from '@nestjs/common';
import { PedidoService } from './pedido-service';
import { CreatePedidoDto } from './dtos/create-pedido.dto';
import { UpdatePedidoDto } from './dtos/update-pedido.dto';

@Controller('pedido')
export class PedidoController {
  constructor(private readonly pedidoService: PedidoService) {}

  @Post()
  create(@Body() dto: CreatePedidoDto) {
    return this.pedidoService.create(dto);
  }

  @Get()
  findAll() {
    return this.pedidoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.pedidoService.findOne(Number(id));
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() dto: UpdatePedidoDto) {
    return this.pedidoService.update(Number(id), dto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.pedidoService.remove(Number(id));
  }
}
