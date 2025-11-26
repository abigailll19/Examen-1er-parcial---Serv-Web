import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { WebhookModule } from './webhook/webhook.module';
import { NotificationsGateway } from './notifications/notifications.gateway';
import { DetallePedidoModule } from './detalle-pedido/detalle-pedido.module';
import { PedidoModule } from './pedido/pedido.module';
import { ProductoModule } from './producto/producto.module';
import { UsuarioModule } from './usuario/usuario.module';

@Module({
  imports: [
    // Configuración de TypeORM
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'database.sqlite',
      entities: [__dirname + '/../**/*.entity{.ts,.js}'],
      synchronize: true, // solo en desarrollo
    }),
    WebhookModule, DetallePedidoModule, PedidoModule, ProductoModule, UsuarioModule
  ],
  controllers: [AppController],
  providers: [AppService, NotificationsGateway],

})
export class AppModule {}
