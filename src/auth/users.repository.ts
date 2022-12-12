import {
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { EntityRepository, Repository } from 'typeorm';
import { AuthCredentialsDto } from './dto/auth-credentials.dto';
import { User } from './user.entity';

const UNIQUE_VIOLATION_CODE = '23505';

@EntityRepository(User)
export class UsersRepository extends Repository<User> {
  async register(authCredentialsDto: AuthCredentialsDto): Promise<void> {
    const { username, password } = authCredentialsDto;

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = this.create({ username, password: hashedPassword });

    try {
      await this.save(user);
    } catch (error) {
      if (error.code === UNIQUE_VIOLATION_CODE) {
        throw new ConflictException('That username is taken');
      }
      throw new InternalServerErrorException();
    }
  }
}
