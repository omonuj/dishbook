import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { AuthCredentialsDto } from './dto/auth-credentials.dto';
import { JwtPayload } from './jwt-payload.interface';
import { UsersRepository } from './users.repository';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UsersRepository)
    private readonly users: UsersRepository,
    private readonly jwt: JwtService,
  ) {}

  register(credentials: AuthCredentialsDto): Promise<void> {
    return this.users.register(credentials);
  }

  async login(
    credentials: AuthCredentialsDto,
  ): Promise<{ accessToken: string }> {
    const { username, password } = credentials;
    const user = await this.users.findOne({ username });

    const passwordOk =
      user !== undefined && (await bcrypt.compare(password, user.password));

    if (!passwordOk) {
      throw new UnauthorizedException('Invalid username or password');
    }

    const payload: JwtPayload = { sub: user.id, username: user.username };
    const accessToken = await this.jwt.signAsync(payload);
    return { accessToken };
  }
}
