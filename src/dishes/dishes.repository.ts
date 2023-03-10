import { User } from '../auth/user.entity';
import { EntityRepository, Repository } from 'typeorm';
import { CreateDishDto } from './dto/create-dish.dto';
import { GetDishesFilterDto } from './dto/get-dishes-filter.dto';
import { DishStatus } from './dish-status.enum';
import { Dish } from './dish.entity';

@EntityRepository(Dish)
export class DishesRepository extends Repository<Dish> {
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

    return qb.getMany();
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
