import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcryptjs';
import { User } from '../users/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(username: string, pass: string): Promise<any> {
    const user = await this.usersService.findByUsername(username);
    if (user && await bcrypt.compare(pass, user.password)) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async login(user: any) {
    const payload = { username: user.username, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  async register(username: string, password: string) {
    const hashedPassword = await bcrypt.hash(password, 10);
    return this.usersService.createUser(username, hashedPassword);
  }

  async getUserInfo(user: any) {
    // user: { userId, username } from JWT
    return { id: user.userId, username: user.username };
  }

  async changePassword(user: any, oldPassword: string, newPassword: string) {
    const dbUser = await this.usersService.findById(user.userId);
    if (!dbUser) throw new UnauthorizedException('User not found');
    const valid = await bcrypt.compare(oldPassword, dbUser.password);
    if (!valid) throw new UnauthorizedException('Old password is incorrect');
    dbUser.password = await bcrypt.hash(newPassword, 10);
    await this.usersService.save(dbUser);
    return { message: 'Password changed successfully' };
  }
}
