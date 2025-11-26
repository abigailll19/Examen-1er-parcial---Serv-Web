import { IsString } from 'class-validator';

export class CreateUsuarioDto {
  @IsString()
  nombres_usuario: string;

  @IsString()
  correo_usuario: string;

  @IsString()
  direccion_usuario: string;

  @IsString()
  pais_usuario: string;

  @IsString()
  ciudad_usuario: string;
}
