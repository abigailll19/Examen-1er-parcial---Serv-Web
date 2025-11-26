
import { Injectable, Logger, BadRequestException } from '@nestjs/common';
import { NotificationsGateway } from '../notifications/notifications.gateway';
import { NotificationDto } from '../webhook/dto/notification.dto';
// Importar servicios y DTOs del dominio

@Injectable()

export class WebhookService {
  private readonly logger = new Logger(WebhookService.name);

  constructor(
    private readonly notificationsGateway: NotificationsGateway,
    // Inyectar servicios de dominio si se usan para lógica avanzada
    // private readonly alumnosService: AlumnosService,
    // private readonly cursosService: CursosService,
    // private readonly profesoresService: ProfesoresService,
  ) {}

  async processNotification(notificationDto: NotificationDto) {
    this.logger.log(
      `Procesando notificación: ${notificationDto.operation} en ${notificationDto.entity}`,
    );

    // Validar la estructura del payload según la entidad
    this.validatePayload(notificationDto.entity, notificationDto.data, notificationDto.operation);

    // Aplicar lógica adicional si corresponde
    const enrichedNotification = {
      ...notificationDto,
      timestamp: new Date(),
      message: this.buildMessage(notificationDto),
      entityType: this.getEntityType(notificationDto.entity),
    };

    // Emitir notificación a través del WebSocketGateway
    const result =
      this.notificationsGateway.emitNotification(enrichedNotification);

    this.logger.log(
      `Notificación emitida a ${result.clientsCount} clientes conectados`,
    );

    return {
      success: true,
      notification: enrichedNotification,
      clientsNotified: result.clientsCount,
    };
  }

  private validatePayload(entity: string, data: any, operation: string): void {
    if (!data) {
      throw new BadRequestException('El payload de datos es requerido');
    }

    // Validaciones específicas por entidad de dominio
    switch (entity) {
      case 'alumnos':
        this.validateAlumnoPayload(data, operation);
        break;
      case 'cursos':
        this.validateCursoPayload(data, operation);
        break;
      case 'profesores':
        this.validateProfesorPayload(data, operation);
        break;
      default:
        this.logger.warn(`Entidad desconocida: ${entity}`);
    }
  }

  private validateAlumnoPayload(data: any, operation: string): void {
    if (operation === 'DELETE') {
      if (!data.id) throw new BadRequestException('El ID del alumno es requerido para DELETE');
      return;
    }
    if (!data.nombre) {
      throw new BadRequestException('El nombre del alumno es requerido');
    }
    // cursoIds es opcional
    this.logger.log(`Payload de alumno validado correctamente`);
  }

  private validateCursoPayload(data: any, operation: string): void {
    if (operation === 'DELETE') {
      if (!data.id) throw new BadRequestException('El ID del curso es requerido para DELETE');
      return;
    }
    if (!data.nombre) {
      throw new BadRequestException('El nombre del curso es requerido');
    }
    // profesorId y estudiantes opcionales
    this.logger.log(`Payload de curso validado correctamente`);
  }

  private validateProfesorPayload(data: any, operation: string): void {
    if (operation === 'DELETE') {
      if (!data.id) throw new BadRequestException('El ID del profesor es requerido para DELETE');
      return;
    }
    if (!data.nombre) {
      throw new BadRequestException('El nombre del profesor es requerido');
    }
    // cursos es opcional
    this.logger.log(`Payload de profesor validado correctamente`);
  }


  private getEntityType(entity: string): string {
    const entityTypes = {
      'alumnos': 'Alumno',
      'cursos': 'Curso',
      'profesores': 'Profesor',
    };
    return entityTypes[entity] || entity;
  }

  private buildMessage(notification: NotificationDto): string {
    const entityType = this.getEntityType(notification.entity);
    const operationMessages = {
      CREATE: `Nuevo ${entityType} creado`,
      UPDATE: `${entityType} actualizado`,
      DELETE: `${entityType} eliminado`,
    };
    return operationMessages[notification.operation] || 'Operación realizada';
  }
}
