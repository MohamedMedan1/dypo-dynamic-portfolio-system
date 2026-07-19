import { BeforeInsert, Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import * as bcrypt from 'bcrypt';
import { Exclude } from "class-transformer";
import { Profile } from "@/profile/profile.entity";

@Entity()
export class User{
  @PrimaryGeneratedColumn("uuid") 
  id: string;

  @Column()
  name: string;

  @Column({unique:true})
  email: string;

  @Column()
  @Exclude()
  password: string;

  @OneToOne(() => Profile)
  @JoinColumn()
  profile:Profile;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @DeleteDateColumn()
  deleted_at: Date;

  @BeforeInsert()
  async hashingPassword() {
    this.password = await bcrypt.hash(this.password, 10); 
  }
} 