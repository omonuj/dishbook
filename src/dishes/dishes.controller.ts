import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { GetUser } from '../auth/get-user.decorator';
import { User } from '../auth/user.entity';
import { Dish } from './dish.entity';
import { DishesService } from './dishes.service';
import { CreateDishDto } from './dto/create-dish.dto';

@Controller('dishes')
export class DishesController {
  constructor(private readonly dishesService: DishesService) {}

  @Get()
  list(@GetUser() owner: User): Promise<Dish[]> {
    return this.dishesService.listDishes(owner);
  }

  @Get('/:id')
  findOne(@Param('id') id: string, @GetUser() owner: User): Promise<Dish> {
    return this.dishesService.findOne(id, owner);
  }

  @Post()
  create(
    @Body() createDishDto: CreateDishDto,
    @GetUser() owner: User,
  ): Promise<Dish> {
    return this.dishesService.addDish(createDishDto, owner);
  }
}
