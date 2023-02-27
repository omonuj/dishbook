import { User } from '../auth/user.entity';
import { EntityRepository, Repository } from 'typeorm';
import { CreateDishDto } from './dto/create-dish.dto';
import { DishStatus } from './dish-status.enum';
import { Dish } from './dish.entity';

@EntityRepository(Dish)
export class DishesRepository extends Repository<Dish> {
  async findDishes(owner: User): Promise<Dish[]> {
    return this.createQueryBuilder('dish')
      .where('dish.ownerId = :ownerId', { ownerId: owner.id })
      .getMany();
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
