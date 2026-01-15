import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { SongChord } from './song-chord.entity';

@Entity('chords')
export class Chord {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ type: 'jsonb', nullable: true })
  fingering?: Record<string, unknown> | null;

  @OneToMany(() => SongChord, (songChord) => songChord.chord)
  songChords!: SongChord[];
}
