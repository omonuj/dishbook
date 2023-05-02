import { User } from '../auth/user.entity';
import { EntityRepository, Repository } from 'typeorm';
import { CreateDishDto } from './dto/create-dish.dto';
import { GetDishesFilterDto } from './dto/get-dishes-filter.dto';
import { DishStatus } from './dish-status.enum';
import { Dish } from './dish.entity';
import { InternalServerErrorException, Logger } from '@nestjs/common';

@EntityRepository(Dish)
export class DishesRepository extends Repository<Dish> {
  private readonly logger = new Logger(DishesRepository.name);

  async findDishes(
    filterDto: GetDishesFilterDto,
    owner: User,
  ): Promise<Dish[]> {
    const { status, query: searchTerm } = filterDto;

    const qb = this.createQueryBuilder('dish').where('dish.ownerId = :ownerId', {
      ownerId: owner.id,
    });

    if (status) {
      qb.andWhere('dish.status = :status', { status });
    }

    if (searchTerm) {
      qb.andWhere(
        '(dish.name ILIKE :needle OR dish.description ILIKE :needle)',
        { needle: `%${searchTerm}%` },
      );
    }

    try {
      return await qb.getMany();
    } catch (error) {
      this.logger.error(
        `Failed to list dishes for ${owner.username} (filters=${JSON.stringify(
          filterDto,
        )})`,
        error.stack,
      );
      throw new InternalServerErrorException();
    }
  }

  async addDish(createDishDto: CreateDishDto, owner: User): Promise<Dish> {
    const dish = this.create({
      ...createDishDto,
      status: DishStatus.PLANNED,
      owner,
    });

    await this.save(dish);
    return dish;
  }
}
