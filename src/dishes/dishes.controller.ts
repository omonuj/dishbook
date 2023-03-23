import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { GetUser } from '../auth/get-user.decorator';
import { User } from '../auth/user.entity';
import { Dish } from './dish.entity';
import { DishesService } from './dishes.service';
import { CreateDishDto } from './dto/create-dish.dto';
import { GetDishesFilterDto } from './dto/get-dishes-filter.dto';

@Controller('dishes')
@UseGuards(AuthGuard())
export class DishesController {
  constructor(private readonly dishesService: DishesService) {}

  @Get()
  list(
    @Query() filterDto: GetDishesFilterDto,
    @GetUser() owner: User,
  ): Promise<Dish[]> {
    return this.dishesService.listDishes(filterDto, owner);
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

  @Delete('/:id')
  remove(@Param('id') id: string, @GetUser() owner: User): Promise<void> {
    return this.dishesService.removeDish(id, owner);
  }
}
