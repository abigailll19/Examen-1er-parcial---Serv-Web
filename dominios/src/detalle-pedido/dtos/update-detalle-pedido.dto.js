"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateDetallePedidoDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_detalle_pedido_dto_1 = require("./create-detalle-pedido.dto");
class UpdateDetallePedidoDto extends (0, mapped_types_1.PartialType)(create_detalle_pedido_dto_1.CreateDetallePedidoDto) {
}
exports.UpdateDetallePedidoDto = UpdateDetallePedidoDto;
//# sourceMappingURL=update-detalle-pedido.dto.js.map