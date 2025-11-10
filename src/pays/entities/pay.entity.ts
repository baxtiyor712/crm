import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType() // ✅ GraphQL obyekt turi
@Entity() // 📦 TypeORM entity (jadval)
export class Pay {
  @PrimaryGeneratedColumn()
  @Field(() => Int)
  id: number; // 🔑 To‘lov ID raqami

  @Field()
  @Column()
  studentName: string; // 👤 Talaba ismi

  @Field()
  @Column()
  direction: string; // 🎯 Yo‘nalish (kurs nomi)

  @Field()
  @Column()
  phoneNumber: string; // ☎️ Telefon raqami

  @Field()
  @Column()
  teacherName: string; // 👨‍🏫 O‘qituvchi ismi

  @Field()
  @Column()
  paymentDate: Date; // 💰 To‘lov sanasi
}
