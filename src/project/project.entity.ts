import { Skill } from '@/skill/skill.entity';
import { User } from '@/user/user.entity';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class Project {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column()
  description: string;

  @Column({ nullable: true })
  image?: string;

  @Column({ nullable: true })
  live_url?: string;

  @Column({ nullable: true })
  github_url?: string;

  @Column({ nullable: true })
  category: string;

  @ManyToOne(() => User)
  user: User;

  @ManyToMany(() => Skill)
  @JoinTable({ name: 'project_skills' })
  skills: Skill[];

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @DeleteDateColumn()
  deleted_at: Date;
}
