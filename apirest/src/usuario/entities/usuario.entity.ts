import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Pedido } from '../../pedido/entities/pedido.entity';

@Entity('usuario')
export class Usuario {
  @PrimaryGeneratedColumn({ name: 'id_usuario' })
  id_usuario: number;

  @Column({ name: 'nombres_usuario' })
  nombres_usuario: string;

  @Column({ name: 'correo_usuario' })
  correo_usuario: string;

  @Column({ name: 'direccion_usuario' })
  direccion_usuario: string;

  @Column({ name: 'pais_usuario' })
  pais_usuario: string;

  @Column({ name: 'ciudad_usuario' })
  ciudad_usuario: string;

  @OneToMany(() => Pedido, pedido => pedido.usuario)
  pedidos: Pedido[];
}
