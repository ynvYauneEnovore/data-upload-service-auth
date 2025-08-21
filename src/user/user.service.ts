import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async findOne(identifier: string): Promise<User> {
    try {
      const user = await this.userRepository.findOne({
        where: [{ frist_name: identifier }, { email: identifier }],
      });

      if (!user) {
        throw new NotFoundException(
          `User with username or email "${identifier}" not found`,
        );
      }

      return user;
    } catch (error) {
      this.logger.error(
        `Error fetching user by "${identifier}": ${error.message}`,
        error.stack,
      );
      throw error;
    }
  }
}
