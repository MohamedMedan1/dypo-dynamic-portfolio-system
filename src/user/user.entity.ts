import { BeforeInsert, Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import * as bcrypt from 'bcrypt';
import { Exclude } from "class-transformer";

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