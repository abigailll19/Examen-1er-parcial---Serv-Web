import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, OneToMany } from 'typeorm';
import { Usuario } from '../../usuario/entities/usuario.entity';
import { DetallePedido } from '../../detalle-pedido/entities/detalle-pedido.entity';

@Entity('pedido')
export class Pedido {
  @PrimaryGeneratedColumn({ name: 'id_pedido' })
  id_pedido: number;

  @ManyToOne(() => Usuario, usuario => usuario.pedidos, { nullable: false })
  usuario: Usuario;

  @Column({ name: 'fecha_pedido', type: 'datetime' })
  fecha_pedido: Date;

  @Column({ name: 'metodo_pago' })
  metodo_pago: string;

  @Column({ name: 'total_pedido', type: 'real' })
  total_pedido: number;

  @OneToMany(() => DetallePedido, detalle => detalle.pedido)
  detalles: DetallePedido[];
}
