import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { DetallePedido } from '../../detalle-pedido/entities/detalle-pedido.entity';

@Entity('producto')
export class Producto {
  @PrimaryGeneratedColumn({ name: 'id_producto' })
  id_producto: number;

  @Column({ name: 'nombre_producto' })
  nombre_producto: string;

  @Column({ name: 'categoria_producto' })
  categoria_producto: string;

  @Column({ name: 'descripcion_producto' })
  descripcion_producto: string;

  @Column({ name: 'precio_producto', type: 'decimal' })
  precio_producto: number;

  @OneToMany(() => DetallePedido, detalle => detalle.producto)
  detalles: DetallePedido[];
}
