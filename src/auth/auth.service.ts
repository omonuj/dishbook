import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { AuthCredentialsDto } from './dto/auth-credentials.dto';
import { UsersRepository } from './users.repository';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UsersRepository)
    private readonly users: UsersRepository,
  ) {}

  register(credentials: AuthCredentialsDto): Promise<void> {
    return this.users.register(credentials);
  }
}
