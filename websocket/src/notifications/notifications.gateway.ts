import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';

@WebSocketGateway({
  cors: {
    origin: '*',
    credentials: true,
  },
  transports: ['websocket', 'polling'], // ← Agrega esto
})
export class NotificationsGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server: Server;

  private logger: Logger = new Logger('NotificationsGateway');
  private connectedClients: Set<string> = new Set();

  handleConnection(client: Socket) {
    this.connectedClients.add(client.id);
    this.logger.log(`Cliente conectado: ${client.id}`);
    this.logger.log(`Total clientes conectados: ${this.connectedClients.size}`);
    
    client.emit('connection', {
      message: 'Conectado al sistema de notificaciones',
      clientId: client.id,
    });
  }

  handleDisconnect(client: Socket) {
    this.connectedClients.delete(client.id);
    this.logger.log(`Cliente desconectado: ${client.id}`);
    this.logger.log(`Total clientes conectados: ${this.connectedClients.size}`);
  }

  emitNotification(notification: any) {
    this.logger.log(`Emitiendo notificación: ${JSON.stringify(notification)}`);
    this.server.emit('notification', notification);
    return {
      emitted: true,
      clientsCount: this.connectedClients.size,
      notification,
    };
  }

  getConnectedClientsCount(): number {
    return this.connectedClients.size;
  }
}