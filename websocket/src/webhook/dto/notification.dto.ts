import { IsString, IsIn, IsObject, IsOptional } from 'class-validator';

export class NotificationDto {
  @IsString()
  @IsIn(['alumnos', 'cursos', 'profesores'])
  entity: string;

  @IsString()
  @IsIn(['CREATE', 'UPDATE', 'DELETE'])
  operation: string;

  @IsObject()
  data: any;

  @IsOptional()
  @IsString()
  userId?: string;
}
