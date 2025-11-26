import { IsString, IsNumber, IsOptional, IsArray } from 'class-validator';

export class CreateProductoDto {
  @IsString()
  nombre_producto: string;

  @IsString()
  categoria_producto: string;

  @IsString()
  descripcion_producto: string;

  @IsNumber()
  precio_producto: number;

  @IsOptional()
  @IsArray()
  pedidosIds?: number[]; // Si quieres asociar pedidos al crear

  @IsOptional()
  @IsArray()
  usuariosIds?: number[]; // Si quieres asociar usuarios al crear
}
