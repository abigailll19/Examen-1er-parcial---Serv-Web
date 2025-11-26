import { Pedido } from '../../pedido/entities/pedido.entity';
import { Producto } from '../../producto/entities/producto.entity';
export declare class DetallePedido {
    id_detalle: number;
    pedido: Pedido;
    producto: Producto;
    cantidad: number;
    precio_unitario: number;
}
