import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DetallePedido } from './entities/detalle-pedido.entity';
import { CreateDetallePedidoDto } from './dtos/create-detalle-pedido.dto';
import { UpdateDetallePedidoDto } from './dtos/update-detalle-pedido.dto';

@Injectable()
export class DetallePedidoService {
  constructor(
    @InjectRepository(DetallePedido)
    private readonly detalleRepo: Repository<DetallePedido>,
  ) {}

  create(dto: CreateDetallePedidoDto): Promise<DetallePedido> {
    const detalle = this.detalleRepo.create(dto);
    return this.detalleRepo.save(detalle);
  }

  findAll(): Promise<DetallePedido[]> {
    return this.detalleRepo.find();
  }

  async findOne(id: number): Promise<DetallePedido> {
    const detalle = await this.detalleRepo.findOne({ where: { id_detalle: id } });
    if (!detalle) {
      throw new NotFoundException(`DetallePedido ${id} no encontrado`);
    }
    return detalle;
  }

  async update(id: number, dto: UpdateDetallePedidoDto): Promise<DetallePedido> {
    await this.findOne(id);
    await this.detalleRepo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.detalleRepo.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`DetallePedido ${id} no encontrado`);
    }
  }
}
