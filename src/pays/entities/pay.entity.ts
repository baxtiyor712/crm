import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType()
@Entity()
export class Pay {
  @PrimaryGeneratedColumn()
  @Field(() => Int)
  id: number;

  @Field()
  @Column()
  studentName: string;

  @Field()
  @Column()
  direction: string;

  @Field()
  @Column()
  phoneNumber: string;

  @Field()
  @Column()
  teacherName: string;

  @Field()
  @Column()
  paymentDate: Date;
}
