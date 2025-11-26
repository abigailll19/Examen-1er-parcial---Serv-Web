export class CreateProductoDto {
  nombre_producto: string;
  categoria_producto: string;
  descripcion_producto: string;
  precio_producto: number;
  pedidosIds?: number[]; // Si quieres asociar pedidos al crear
  usuariosIds?: number[]; // Si quieres asociar usuarios al crear
}
