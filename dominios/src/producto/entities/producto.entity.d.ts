import { DetallePedido } from '../../detalle-pedido/entities/detalle-pedido.entity';
export declare class Producto {
    id_producto: number;
    nombre_producto: string;
    categoria_producto: string;
    descripcion_producto: string;
    precio_producto: number;
    detalles: DetallePedido[];
}
