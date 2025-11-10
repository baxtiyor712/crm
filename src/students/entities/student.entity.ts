import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType()
@Entity('students')
export class Student {
  @PrimaryGeneratedColumn()
  @Field(() => Int)
  id: number;

  @Field()
  @Column()
  fullName: string;

  @Field()
  @Column()
  phone: string;

  @Field()
  @Column()
  direction: string;

  @Field()
  @Column()
  parentName: string;

  @Field()
  @Column()
  parentPhone: string;

  @Field({ nullable: true })
  @Column({ nullable: true })
  photo?: string;

  @Field()
  @CreateDateColumn({ type: 'timestamp' })
  joinedAt: Date;

  @Field({ nullable: true })
  @Column({ type: 'timestamp', nullable: true })
  leftAt?: Date;
}
