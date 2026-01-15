import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { SongsService } from './songs.service';
import { CreateSongDto } from '../../dto/create-song.dto';
import { ImportSongDto } from '../../dto/import-song.dto';

@Controller('songs')
export class SongsController {
  constructor(private readonly songsService: SongsService) {}

  @Get()
  findAll() {
    return this.songsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.songsService.findOne(Number(id));
  }

  @Post()
  create(@Body() dto: CreateSongDto) {
    return this.songsService.create(dto);
  }

  @Post('import')
  import(@Body() dto: ImportSongDto) {
    return this.songsService.import(dto);
  }
}
