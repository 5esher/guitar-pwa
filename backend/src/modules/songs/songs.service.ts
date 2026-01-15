import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Song } from '../../entities/song.entity';
import { CreateSongDto } from '../../dto/create-song.dto';
import { ImportSongDto } from '../../dto/import-song.dto';

@Injectable()
export class SongsService {
  constructor(
    @InjectRepository(Song)
    private readonly songsRepository: Repository<Song>
  ) {}

  async findAll(): Promise<Song[]> {
    return this.songsRepository.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number): Promise<Song> {
    const song = await this.songsRepository.findOne({ where: { id } });
    if (!song) {
      throw new NotFoundException('Song not found');
    }
    return song;
  }

  async create(dto: CreateSongDto): Promise<Song> {
    const song = this.songsRepository.create({
      title: dto.title,
      author: dto.author,
      originalKey: dto.originalKey,
      bpm: dto.bpm,
      textWithChords: dto.textWithChords
    });
    return this.songsRepository.save(song);
  }

  async import(dto: ImportSongDto): Promise<Song> {
    return this.create(dto);
  }
}
