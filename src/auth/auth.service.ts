import { Injectable } from '@nestjs/common';
import {JwtService} from "@nestjs/jwt";

@Injectable()
export class AuthService {
    constructor(private readonly jwtService: JwtService) {}

    login(userId: string, role: string[]) {
        const payload = {sub: userId, role};
        return this.jwtService.sign(payload, {expiresIn: '1h'});
    }

    verifyToken(token: string) {
        return this.jwtService.verify(token);
    }
}
