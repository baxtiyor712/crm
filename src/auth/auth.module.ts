import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtStrategy } from './jwt.strategy';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigService } from '@nestjs/config';
// import { UsersModule } from '../users/users.module';
import { AuthController } from './auth.controller';
import { GoogleStrategy } from './auth-google.strategy';
import { GithubStrategy } from './auth-github.strategy';

@Module({ 
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }), // 🛡️ Passport module bilan JWT default
    JwtModule.registerAsync({
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'), // 🔑 JWT secret
        signOptions: { expiresIn: '1h' }, // ⏱️ Token muddati 1 soat
      }),
      inject: [ConfigService],
    }),
    // UsersModule, // 👥 Foydalanuvchilar moduli (ixtiyoriy)
  ],
  controllers: [AuthController], // 🎛️ Auth controller
  providers: [AuthService, JwtStrategy, GoogleStrategy, GithubStrategy], // 🔑 Providerlar
})
export class AuthModule {} // 📦 Auth module
