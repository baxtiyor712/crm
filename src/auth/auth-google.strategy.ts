import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, VerifyCallback } from 'passport-google-oauth20';
import { ConfigService } from '@nestjs/config';

@Injectable() // 🏷️ Injectable service
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
    constructor(configService: ConfigService) {
        super({
            clientID: configService.get<string>('GOOGLE_CLIENT_ID')!, // 🔑 Google Client ID
            clientSecret: configService.get<string>('GOOGLE_CLIENT_SECRET')!, // 🔐 Google Client Secret
            callbackURL: 'http://localhost:4001/auth/google/callback', // 🌐 Callback URL
            scope: ['email', 'profile'], // 📧 Email va profil ma’lumotlari
        });
    }

    async validate(
        accessToken: string,
        refreshToken: string,
        profile: any,   
        done: VerifyCallback,
    ): Promise<any> {
        const { name, emails, photos } = profile;
        const user = {
            email: emails[0].value, // 📧 Email
            firstName: name.givenName, // 👤 Ism
            lastName: name.familyName, // 👤 Familiya
            picture: photos[0].value, // 🖼️ Profil rasmi
            accessToken, // 🔑 Access token
        };
        done(null, user); // ✅ Foydalanuvchini tasdiqlash
    }
}
