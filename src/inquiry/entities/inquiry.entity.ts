import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType() // ✅ GraphQL obyekt turi
@Entity() // 📦 TypeORM entity (jadval)
export class Inquiry {
  @PrimaryGeneratedColumn()
  @Field(() => Int)
  id: number; // 🔑 ID (avtomatik yaratiladi)

  @Field()
  @Column()
  studentName: string; //  Talaba ismi

  @Field()
  @Column()
  phoneNumber: string; //  Telefon raqami

  @Field()
  @Column()
  note: string; // 📝 Izoh

  @Field()
  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date; // ⏰ Yaratilgan vaqt
}
