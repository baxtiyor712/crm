import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";

@Injectable() // 🏷️ Injectable service
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(configService: ConfigService) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), // 🔑 JWT tokenni header’dan olish
            ignoreExpiration: false, // ⏱️ Tokenning amal qilish muddatini tekshirish
            secretOrKey: configService.get<string>('JWT_SECRET')!, // 🔐 JWT secret
        });
    }

    async validate(payload: any) {
        return { email: payload.email, sub: payload.sub }; // ✅ Token validatsiya qilingan foydalanuvchi ma’lumotlari
    }
}
