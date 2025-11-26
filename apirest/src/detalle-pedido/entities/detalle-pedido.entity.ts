import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Pedido } from '../../pedido/entities/pedido.entity';
import { Producto } from '../../producto/entities/producto.entity';

@Entity('detalle_pedido')
export class DetallePedido {
  @PrimaryGeneratedColumn({ name: 'id_detalle' })
  id_detalle: number;

  @ManyToOne(() => Pedido, pedido => pedido.detalles, { nullable: false })
  pedido: Pedido;

  @ManyToOne(() => Producto, producto => producto.detalles, { nullable: false })
  producto: Producto;

  @Column({ name: 'cantidad' })
  cantidad: number;

  @Column({ name: 'precio_unitario', type: 'decimal' })
  precio_unitario: number;
}
