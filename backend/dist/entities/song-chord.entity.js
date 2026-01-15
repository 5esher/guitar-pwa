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
exports.SongChord = void 0;
const typeorm_1 = require("typeorm");
const song_entity_1 = require("./song.entity");
const chord_entity_1 = require("./chord.entity");
let SongChord = class SongChord {
};
exports.SongChord = SongChord;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], SongChord.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => song_entity_1.Song, (song) => song.songChords, { onDelete: 'CASCADE' }),
    __metadata("design:type", song_entity_1.Song)
], SongChord.prototype, "song", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => chord_entity_1.Chord, (chord) => chord.songChords, { onDelete: 'CASCADE' }),
    __metadata("design:type", chord_entity_1.Chord)
], SongChord.prototype, "chord", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], SongChord.prototype, "position", void 0);
exports.SongChord = SongChord = __decorate([
    (0, typeorm_1.Entity)('song_chords')
], SongChord);
//# sourceMappingURL=song-chord.entity.js.map