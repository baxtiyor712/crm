import { Controller, Get, Request, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';

@Controller('auth') // 🛡️ Auth controller
export class AuthController {
    constructor(private authService: AuthService) { }

    @Get('google')
    @UseGuards(AuthGuard('google')) // 🔑 Google auth guard
    async googleAuth(@Request() req) {
        // 🌐 Google login endpoint
    }

    @Get('google/callback')
    @UseGuards(AuthGuard('google')) // 🔄 Google callback
    async googleAuthRedirect(@Request() req) {
        return this.authService.login(req.user); // ✅ Foydalanuvchini login qilish
    }

    @Get('github')
    @UseGuards(AuthGuard('github')) // 🔑 GitHub auth guard
    async githubAuth(@Request() req) {
        // 🌐 GitHub login endpoint
    }

    @Get('github/callback')
    @UseGuards(AuthGuard('github')) // 🔄 GitHub callback
    async githubAuthRedirect(@Request() req) {
        return this.authService.login(req.user); // ✅ Foydalanuvchini login qilish
    }
}
