import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../auth/user.entity';
import { DishStatus } from './dish-status.enum';
import { Dish } from './dish.entity';
import { DishesRepository } from './dishes.repository';
import { CreateDishDto } from './dto/create-dish.dto';
import { GetDishesFilterDto } from './dto/get-dishes-filter.dto';

@Injectable()
export class DishesService {
  constructor(
    @InjectRepository(DishesRepository)
    private readonly dishes: DishesRepository,
  ) {}

  listDishes(filterDto: GetDishesFilterDto, owner: User): Promise<Dish[]> {
    return this.dishes.findDishes(filterDto, owner);
  }

  async findOne(id: string, owner: User): Promise<Dish> {
    const dish = await this.dishes.findOne({ where: { id, owner } });

    if (!dish) {
      throw new NotFoundException(`Dish ${id} is not in your cookbook`);
    }

    return dish;
  }

  addDish(createDishDto: CreateDishDto, owner: User): Promise<Dish> {
    return this.dishes.addDish(createDishDto, owner);
  }

  async removeDish(id: string, owner: User): Promise<void> {
    const result = await this.dishes.delete({ id, owner });

    if (!result.affected) {
      throw new NotFoundException(`Dish ${id} is not in your cookbook`);
    }
  }

  async setStatus(
    id: string,
    status: DishStatus,
    owner: User,
  ): Promise<Dish> {
    const dish = await this.findOne(id, owner);
    dish.status = status;
    return this.dishes.save(dish);
  }
}
