import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

const STATIC_USER = {
  id: 2,
  email: 'jeff@example.com',
  password: 'password123',
};

@Injectable()
export class AuthService {
  constructor(private jwt: JwtService) {}

  async login(email: string, password: string) {
    if (email !== STATIC_USER.email || password !== STATIC_USER.password) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { sub: STATIC_USER.id, email: STATIC_USER.email };
    const token = this.jwt.sign(payload);

    return { access_token: token };
  }
}
