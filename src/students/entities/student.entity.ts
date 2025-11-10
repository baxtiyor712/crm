import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType() // ✅ GraphQL obyekt turi
@Entity('students') // 📦 TypeORM entity (jadval nomi: students)
export class Student {
  @PrimaryGeneratedColumn()
  @Field(() => Int)
  id: number; // 🔑 Talaba ID

  @Field()
  @Column()
  fullName: string; // 👤 To‘liq ism

  @Field()
  @Column()
  phone: string; // ☎️ Telefon raqami

  @Field()
  @Column()
  direction: string; // 🎯 Yo‘nalish / kurs

  @Field()
  @Column()
  parentName: string; // 👨‍👩‍👧‍👦 Ota-ona ismi

  @Field()
  @Column()
  parentPhone: string; // 📞 Ota-ona telefon raqami

  @Field({ nullable: true })
  @Column({ nullable: true })
  photo?: string; // 🖼️ Rasm (ixtiyoriy)

  @Field()
  @CreateDateColumn({ type: 'timestamp' })
  joinedAt: Date; // ⏰ Qo‘shilgan sana

  @Field({ nullable: true })
  @Column({ type: 'timestamp', nullable: true })
  leftAt?: Date; // 🏁 Chiqgan sana (ixtiyoriy)
}
