import { IsInt, IsPositive, IsNumber } from 'class-validator';

export class CreateDetallePedidoDto {
  @IsInt()
  @IsPositive()
  pedido_id: number;

  @IsInt()
  @IsPositive()
  producto_id: number;

  @IsInt()
  @IsPositive()
  cantidad: number;

  @IsNumber()
  @IsPositive()
  precio_unitario: number;
}
