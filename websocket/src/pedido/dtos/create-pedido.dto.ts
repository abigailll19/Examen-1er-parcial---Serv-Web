export class CreatePedidoDto {
  usuario_id: number;
  fecha_pedido: Date;
  metodo_pago: string;
  total_pedido: number;
  // detalleIds?: number[]; // Si quieres asociar detalles al crear
}
