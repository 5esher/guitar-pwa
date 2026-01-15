import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Song } from './song.entity';
import { Chord } from './chord.entity';

@Entity('song_chords')
export class SongChord {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Song, (song) => song.songChords, { onDelete: 'CASCADE' })
  song!: Song;

  @ManyToOne(() => Chord, (chord) => chord.songChords, { onDelete: 'CASCADE' })
  chord!: Chord;

  @Column()
  position!: number;
}
