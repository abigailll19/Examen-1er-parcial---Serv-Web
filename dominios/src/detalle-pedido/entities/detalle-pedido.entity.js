"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DetallePedido = void 0;
const typeorm_1 = require("typeorm");
const pedido_entity_1 = require("../../pedido/entities/pedido.entity");
const producto_entity_1 = require("../../producto/entities/producto.entity");
let DetallePedido = class DetallePedido {
    id_detalle;
    pedido;
    producto;
    cantidad;
    precio_unitario;
};
exports.DetallePedido = DetallePedido;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'id_detalle' }),
    __metadata("design:type", Number)
], DetallePedido.prototype, "id_detalle", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => pedido_entity_1.Pedido, pedido => pedido.detalles, { nullable: false }),
    __metadata("design:type", pedido_entity_1.Pedido)
], DetallePedido.prototype, "pedido", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => producto_entity_1.Producto, producto => producto.detalles, { nullable: false }),
    __metadata("design:type", producto_entity_1.Producto)
], DetallePedido.prototype, "producto", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'cantidad' }),
    __metadata("design:type", Number)
], DetallePedido.prototype, "cantidad", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'precio_unitario', type: 'decimal' }),
    __metadata("design:type", Number)
], DetallePedido.prototype, "precio_unitario", void 0);
exports.DetallePedido = DetallePedido = __decorate([
    (0, typeorm_1.Entity)('detalle_pedido')
], DetallePedido);
//# sourceMappingURL=detalle-pedido.entity.js.map