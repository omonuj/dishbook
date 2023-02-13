import { User } from '../auth/user.entity';
import { EntityRepository, Repository } from 'typeorm';
import { Dish } from './dish.entity';

@EntityRepository(Dish)
export class DishesRepository extends Repository<Dish> {
  async findDishes(owner: User): Promise<Dish[]> {
    return this.createQueryBuilder('dish')
      .where('dish.ownerId = :ownerId', { ownerId: owner.id })
      .getMany();
  }
}
