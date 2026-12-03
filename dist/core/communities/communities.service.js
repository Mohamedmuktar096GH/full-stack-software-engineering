"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommunitiesService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
let CommunitiesService = class CommunitiesService {
    communities = [];
    findAll(search) {
        if (!search) {
            return this.communities;
        }
        const term = search.toLowerCase();
        return this.communities.filter((community) => community.name.toLowerCase().includes(term));
    }
    findOne(id) {
        const community = this.communities.find((c) => c.id === id);
        if (!community) {
            throw new common_1.NotFoundException(`Community with ID "${id}" not found`);
        }
        return community;
    }
    create(data) {
        const newCommunity = {
            id: (0, crypto_1.randomUUID)(),
            name: data.name,
            description: data.description,
            type: data.type,
            createdAt: new Date(),
        };
        this.communities.push(newCommunity);
        return newCommunity;
    }
};
exports.CommunitiesService = CommunitiesService;
exports.CommunitiesService = CommunitiesService = __decorate([
    (0, common_1.Injectable)()
], CommunitiesService);
//# sourceMappingURL=communities.service.js.map