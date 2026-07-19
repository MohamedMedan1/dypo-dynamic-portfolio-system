import {
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Column,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export interface ISocialLink {
  platform: string;
  url: string;
}

@Entity()
export class Profile {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: true })
  job_title: string;

  @Column({ nullable: true })
  bio: string;

  @Column({unique:true,nullable:true})
  phone: string;

  @Column({ nullable: true })
  image: string;

  @Column("jsonb",{ nullable: true, default: [] })
  social_links: ISocialLink[];

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @DeleteDateColumn()
  deleted_at: Date;
}
