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
exports.Chord = void 0;
const typeorm_1 = require("typeorm");
const song_chord_entity_1 = require("./song-chord.entity");
let Chord = class Chord {
};
exports.Chord = Chord;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Chord.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Chord.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], Chord.prototype, "fingering", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => song_chord_entity_1.SongChord, (songChord) => songChord.chord),
    __metadata("design:type", Array)
], Chord.prototype, "songChords", void 0);
exports.Chord = Chord = __decorate([
    (0, typeorm_1.Entity)('chords')
], Chord);
//# sourceMappingURL=chord.entity.js.map