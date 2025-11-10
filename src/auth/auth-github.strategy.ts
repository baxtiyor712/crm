import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy } from "passport-github2";
import { VerifyCallback } from "passport-jwt";

@Injectable() // 🏷️ Injectable service
export class GithubStrategy extends PassportStrategy(Strategy, 'github') {
  constructor(configService: ConfigService) {
    super({
      clientID: configService.get<string>('GITHUB_CLIENT_ID')!, // 🔑 GitHub Client ID
      clientSecret: configService.get<string>('GITHUB_CLIENT_SECRET')!, // 🔐 GitHub Client Secret
      callbackURL: 'http://localhost:4001/auth/github/callback', // 🌐 Callback URL
      scope: ['user:email'], // 📧 Foydalanuvchi email olish
    });
  }

  async validate(
    accessToken: string,
    refreshToken: string,
    profile: any,
    done: Function,
  ): Promise<any> {
    const { emails, displayName, photos, username } = profile;
    const user = {
      email: emails[0].value, // 📧 Email
      name: displayName || username, // 👤 Foydalanuvchi nomi
      picture: photos ? photos[0].value : null, // 🖼️ Profil rasmi
      accessToken, // 🔑 Access token
    };
    done(null, user); // ✅ Foydalanuvchini tasdiqlash
  }
}
