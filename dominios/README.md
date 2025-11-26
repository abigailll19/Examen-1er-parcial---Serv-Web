<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

 # Sistema de Gestión de Pedidos

 Este proyecto es una API RESTful construida con NestJS y TypeORM, usando SQLite como base de datos. Permite la gestión de usuarios, productos, pedidos y detalles de pedido, modelando relaciones reales de un sistema de ventas.

 ## Entidades principales

 ### Usuario
 - `id_usuario` (PK)
 - `nombres_usuario`
 - `correo_usuario`
 - `direccion_usuario`
 - `pais_usuario`
 - `ciudad_usuario`
 - Relación: 1:N con Pedido

 ### Producto
 - `id_producto` (PK)
 - `nombre_producto`
 - `categoria_producto`
 - `descripcion_producto`
 - `precio_producto`
 - Relación: 1:N con DetallePedido

 ### Pedido
 - `id_pedido` (PK)
 - `usuario_id` (FK a Usuario)
 - `fecha_pedido`
 - `metodo_pago`
 - `total_pedido`
 - Relación: 1:N con DetallePedido

 ### DetallePedido
 - `id_detalle` (PK)
 - `pedido_id` (FK a Pedido)
 - `producto_id` (FK a Producto)
 - `cantidad`
 - `precio_unitario`

 ## Relaciones
 - **Usuario ↔ Pedido**: Un usuario puede tener muchos pedidos.
 - **Producto ↔ DetallePedido**: Un producto puede estar en muchos detalles de pedido.
 - **Pedido ↔ DetallePedido**: Un pedido puede tener muchos detalles de pedido.

 ## Estructura de carpetas

 ```
 src/
   pedido/
     entities/
     dtos/
     pedido-controller.ts
     pedido-service.ts
     pedido.module.ts
   detalle-pedido/
     entities/
     dtos/
     detalle-pedido-controller.ts
     detalle-pedido-service.ts
     detalle-pedido.module.ts
   producto/
     entities/
     dtos/
     producto-controller.ts
     producto-service.ts
     producto.module.ts
   usuario/
     entities/
     dtos/
     usuario-controller.ts
     usuario-service.ts
     usuario.module.ts
 ```

 ## DTOs de ejemplo

 ```typescript
 // CreateUsuarioDto
 export class CreateUsuarioDto {
   nombres_usuario: string;
   correo_usuario: string;
   direccion_usuario: string;
   pais_usuario: string;
   ciudad_usuario: string;
 }

 // UpdateUsuarioDto
 import { PartialType } from '@nestjs/mapped-types';
 import { CreateUsuarioDto } from './create-usuario.dto';
 export class UpdateUsuarioDto extends PartialType(CreateUsuarioDto) {}
 ```

 ## Instalación y uso

 1. Instala dependencias:
    ```bash
    npm install
    ```
 2. Levanta el servidor en desarrollo:
    ```bash
    npm run start:dev
    ```
 3. La API estará disponible en `http://localhost:3000/`

 ## Notas
 - Usa TypeORM con SQLite (archivo `database.sqlite`).
 - Los módulos están correctamente configurados con `TypeOrmModule.forFeature`.
 - Los servicios implementan lógica CRUD mínima.
 - Puedes extender los controladores para exponer endpoints según tus necesidades.

 ---

 **Desarrollado por: [Tu Nombre]**
