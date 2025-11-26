import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DetallePedido } from './entities/detalle-pedido.entity';
import { DetallePedidoService } from './detalle-pedido-service';
import { DetallePedidoController } from './detalle-pedido-controller';

@Module({
  imports: [TypeOrmModule.forFeature([DetallePedido])],
  providers: [DetallePedidoService],
  controllers: [DetallePedidoController],
})
export class DetallePedidoModule {}
