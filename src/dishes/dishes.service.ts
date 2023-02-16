import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../auth/user.entity';
import { Dish } from './dish.entity';
import { DishesRepository } from './dishes.repository';

@Injectable()
export class DishesService {
  constructor(
    @InjectRepository(DishesRepository)
    private readonly dishes: DishesRepository,
  ) {}

  listDishes(owner: User): Promise<Dish[]> {
    return this.dishes.findDishes(owner);
  }
}
