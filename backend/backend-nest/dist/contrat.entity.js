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
exports.Contrat = void 0;
const typeorm_1 = require("typeorm");
const employe_entity_1 = require("./employe.entity");
let Contrat = class Contrat {
    id_contrat;
    date_db;
    date_finf;
    typecontrat;
    employe;
};
exports.Contrat = Contrat;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Contrat.prototype, "id_contrat", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Date)
], Contrat.prototype, "date_db", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Date)
], Contrat.prototype, "date_finf", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Contrat.prototype, "typecontrat", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => employe_entity_1.Employe, (employe) => Contrat),
    __metadata("design:type", employe_entity_1.Employe)
], Contrat.prototype, "employe", void 0);
exports.Contrat = Contrat = __decorate([
    (0, typeorm_1.Entity)('contrat')
], Contrat);
//# sourceMappingURL=contrat.entity.js.map