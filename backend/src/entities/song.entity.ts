import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { SongChord } from './song-chord.entity';

@Entity('songs')
export class Song {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @Column()
  author!: string;

  @Column()
  originalKey!: string;

  @Column({ type: 'int', nullable: true })
  bpm?: number | null;

  @Column({ type: 'text' })
  textWithChords!: string;

  @OneToMany(() => SongChord, (songChord) => songChord.song)
  songChords!: SongChord[];
}
