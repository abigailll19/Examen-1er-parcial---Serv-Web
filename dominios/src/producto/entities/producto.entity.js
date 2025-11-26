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
exports.Producto = void 0;
const typeorm_1 = require("typeorm");
const detalle_pedido_entity_1 = require("../../detalle-pedido/entities/detalle-pedido.entity");
let Producto = class Producto {
    id_producto;
    nombre_producto;
    categoria_producto;
    descripcion_producto;
    precio_producto;
    detalles;
};
exports.Producto = Producto;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'id_producto' }),
    __metadata("design:type", Number)
], Producto.prototype, "id_producto", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'nombre_producto' }),
    __metadata("design:type", String)
], Producto.prototype, "nombre_producto", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'categoria_producto' }),
    __metadata("design:type", String)
], Producto.prototype, "categoria_producto", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'descripcion_producto' }),
    __metadata("design:type", String)
], Producto.prototype, "descripcion_producto", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'precio_producto', type: 'decimal' }),
    __metadata("design:type", Number)
], Producto.prototype, "precio_producto", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => detalle_pedido_entity_1.DetallePedido, detalle => detalle.producto),
    __metadata("design:type", Array)
], Producto.prototype, "detalles", void 0);
exports.Producto = Producto = __decorate([
    (0, typeorm_1.Entity)('producto')
], Producto);
//# sourceMappingURL=producto.entity.js.map