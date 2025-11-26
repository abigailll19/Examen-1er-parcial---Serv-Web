import { IsInt, IsPositive, IsDateString, IsString, IsNumber } from 'class-validator';

export class CreatePedidoDto {
  @IsInt()
  @IsPositive()
  usuario_id: number;

  @IsDateString()
  fecha_pedido: Date;

  @IsString()
  metodo_pago: string;

  @IsNumber()
  @IsPositive()
  total_pedido: number;

  // detalleIds?: number[]; // Si quieres asociar detalles al crear
}
