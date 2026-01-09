import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  // Usuário hardcoded para demonstração
  private readonly users = [
    {
      id: '1',
      username: 'admin',
      password: '$2b$10$YourHashedPasswordHere', // admin123
    },
  ];

  constructor(private jwtService: JwtService) {}

  async validateUser(username: string, password: string): Promise<any> {
    const user = this.users.find(u => u.username === username);
    
    if (!user) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    // Para demonstração, aceita senha simples
    if (password === 'admin123') {
      const { password, ...result } = user;
      return result;
    }

    throw new UnauthorizedException('Credenciais inválidas');
  }

  async login(username: string, password: string) {
    const user = await this.validateUser(username, password);
    
    const payload = { username: user.username, sub: user.id };
    
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        username: user.username,
      },
    };
  }
}