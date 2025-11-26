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
exports.Pedido = void 0;
const typeorm_1 = require("typeorm");
const usuario_entity_1 = require("../../usuario/entities/usuario.entity");
const detalle_pedido_entity_1 = require("../../detalle-pedido/entities/detalle-pedido.entity");
let Pedido = class Pedido {
    id_pedido;
    usuario;
    fecha_pedido;
    metodo_pago;
    total_pedido;
    detalles;
};
exports.Pedido = Pedido;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'id_pedido' }),
    __metadata("design:type", Number)
], Pedido.prototype, "id_pedido", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => usuario_entity_1.Usuario, usuario => usuario.pedidos, { nullable: false }),
    __metadata("design:type", usuario_entity_1.Usuario)
], Pedido.prototype, "usuario", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'fecha_pedido', type: 'timestamp' }),
    __metadata("design:type", Date)
], Pedido.prototype, "fecha_pedido", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'metodo_pago' }),
    __metadata("design:type", String)
], Pedido.prototype, "metodo_pago", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'total_pedido', type: 'decimal' }),
    __metadata("design:type", Number)
], Pedido.prototype, "total_pedido", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => detalle_pedido_entity_1.DetallePedido, detalle => detalle.pedido),
    __metadata("design:type", Array)
], Pedido.prototype, "detalles", void 0);
exports.Pedido = Pedido = __decorate([
    (0, typeorm_1.Entity)('pedido')
], Pedido);
//# sourceMappingURL=pedido.entity.js.map