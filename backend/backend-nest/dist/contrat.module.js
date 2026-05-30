"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContratModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const contrat_entity_1 = require("./contrat.entity");
const contrat_service_1 = require("./contrat.service");
const contrat_controller_1 = require("./contrat.controller");
let ContratModule = class ContratModule {
};
exports.ContratModule = ContratModule;
exports.ContratModule = ContratModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([contrat_entity_1.Contrat])],
        providers: [contrat_service_1.ContratService],
        controllers: [contrat_controller_1.ContratController],
    })
], ContratModule);
//# sourceMappingURL=contrat.module.js.map