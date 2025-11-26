import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, OneToMany, CreateDateColumn } from 'typeorm';
import { Usuario } from '../../usuario/entities/usuario.entity';
import { DetallePedido } from '../../detalle-pedido/entities/detalle-pedido.entity';

@Entity('pedido')
export class Pedido {
  @PrimaryGeneratedColumn({ name: 'id_pedido' })
  id_pedido: number;

  @ManyToOne(() => Usuario, usuario => usuario.pedidos, { nullable: false })
  usuario: Usuario;

  // ⭐ CAMBIO 1: timestamp → CreateDateColumn (recomendado)
  @CreateDateColumn({ name: 'fecha_pedido' })
  fecha_pedido: Date;

  // O si prefieres hacerlo manual:
  // @Column({ name: 'fecha_pedido', type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  // fecha_pedido: Date;

  @Column({ name: 'metodo_pago' })
  metodo_pago: string;

  // ⭐ CAMBIO 2: decimal sin especificar precisión → especificar precisión
  @Column({ name: 'total_pedido', type: 'decimal', precision: 10, scale: 2 })
  total_pedido: number;

  @OneToMany(() => DetallePedido, detalle => detalle.pedido)
  detalles: DetallePedido[];
}