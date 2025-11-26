import { Controller, Get } from '@nestjs/common';

@Controller('pedido')
export class PedidoController {
  @Get()
  getRoot(): string {
    return 'Pedido endpoint funcionando';
  }
}
