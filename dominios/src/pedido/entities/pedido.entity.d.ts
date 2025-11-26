import { Usuario } from '../../usuario/entities/usuario.entity';
import { DetallePedido } from '../../detalle-pedido/entities/detalle-pedido.entity';
export declare class Pedido {
    id_pedido: number;
    usuario: Usuario;
    fecha_pedido: Date;
    metodo_pago: string;
    total_pedido: number;
    detalles: DetallePedido[];
}
