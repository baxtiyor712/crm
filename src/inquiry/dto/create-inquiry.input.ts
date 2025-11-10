import { InputType, Int, Field } from '@nestjs/graphql';

@InputType() // 🧩 GraphQL uchun input turi (ma’lumot kiritish)
export class CreateInquiryInput {
  @Field()
  studentName: string; // 👤 Talaba ismi

  @Field()
  phoneNumber: string; // ☎️ Telefon raqami

  @Field()
  note: string; // 📝 Izoh
}
