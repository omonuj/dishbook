import {
  ConflictException,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { EntityRepository, Repository } from 'typeorm';
import { AuthCredentialsDto } from './dto/auth-credentials.dto';
import { User } from './user.entity';

const UNIQUE_VIOLATION_CODE = '23505';
const PASSWORD_WORK_FACTOR = 12;

@EntityRepository(User)
export class UsersRepository extends Repository<User> {
  private readonly logger = new Logger(UsersRepository.name);

  async register(authCredentialsDto: AuthCredentialsDto): Promise<void> {
    const { username, password } = authCredentialsDto;

    const hashedPassword = await bcrypt.hash(password, PASSWORD_WORK_FACTOR);
    const user = this.create({ username, password: hashedPassword });

    try {
      await this.save(user);
    } catch (error) {
      if (error.code === UNIQUE_VIOLATION_CODE) {
        throw new ConflictException('That username is taken');
      }
      this.logger.error('Could not register user', error.stack);
      throw new InternalServerErrorException();
    }
  }
}
