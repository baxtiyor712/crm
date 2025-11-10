import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
// import { UsersService } from "src/users/users.service";

@Injectable() // 🏷️ Injectable service
export class AuthService{
    constructor(
        private jwtService: JwtService, // 🔑 JWT service
        // private usersService: UsersService // 👥 Users service (ixtiyoriy)
    ) {}

    async login (user: any) {
        const userData = {
            email: user.email, // 📧 Email
            firstName: user.firstName || "", // 👤 Ism
            lastName: user.lastName || "", // 👤 Familiya
            name: user.name || "", // 👤 To‘liq ism
            picture: user.picture || "", // 🖼️ Profil rasmi
            accessToken: user.accessToken, // 🔑 Access token
        };

        // ✅ Shu yerda login yoki token yaratish mumkin
    }
}
