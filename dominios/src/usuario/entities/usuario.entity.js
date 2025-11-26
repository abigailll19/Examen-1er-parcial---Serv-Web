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
exports.Usuario = void 0;
const typeorm_1 = require("typeorm");
const pedido_entity_1 = require("../../pedido/entities/pedido.entity");
let Usuario = class Usuario {
    id_usuario;
    nombres_usuario;
    correo_usuario;
    direccion_usuario;
    pais_usuario;
    ciudad_usuario;
    pedidos;
};
exports.Usuario = Usuario;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'id_usuario' }),
    __metadata("design:type", Number)
], Usuario.prototype, "id_usuario", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'nombres_usuario' }),
    __metadata("design:type", String)
], Usuario.prototype, "nombres_usuario", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'correo_usuario' }),
    __metadata("design:type", String)
], Usuario.prototype, "correo_usuario", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'direccion_usuario' }),
    __metadata("design:type", String)
], Usuario.prototype, "direccion_usuario", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'pais_usuario' }),
    __metadata("design:type", String)
], Usuario.prototype, "pais_usuario", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ciudad_usuario' }),
    __metadata("design:type", String)
], Usuario.prototype, "ciudad_usuario", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => pedido_entity_1.Pedido, pedido => pedido.usuario),
    __metadata("design:type", Array)
], Usuario.prototype, "pedidos", void 0);
exports.Usuario = Usuario = __decorate([
    (0, typeorm_1.Entity)('usuario')
], Usuario);
//# sourceMappingURL=usuario.entity.js.map