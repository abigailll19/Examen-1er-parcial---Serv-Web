import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DetallePedido } from './entities/detalle-pedido.entity';
import { DetallePedidoService } from './detalle-pedido-service';

@Module({
  imports: [TypeOrmModule.forFeature([DetallePedido])],
  providers: [DetallePedidoService],
})
export class DetallePedidoModule {}