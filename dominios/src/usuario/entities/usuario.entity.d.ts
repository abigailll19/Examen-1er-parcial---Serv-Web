import { Pedido } from '../../pedido/entities/pedido.entity';
export declare class Usuario {
    id_usuario: number;
    nombres_usuario: string;
    correo_usuario: string;
    direccion_usuario: string;
    pais_usuario: string;
    ciudad_usuario: string;
    pedidos: Pedido[];
}
