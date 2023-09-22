import {
  Body,
  Controller,
  Delete,
  Get,
  Logger,
  Param,
  ParseUUIDPipe,
  Patch,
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
import { UpdateDishStatusDto } from './dto/update-dish-status.dto';

@Controller('dishes')
@UseGuards(AuthGuard())
export class DishesController {
  private readonly logger = new Logger(DishesController.name);

  constructor(private readonly dishesService: DishesService) {}

  @Get()
  list(
    @Query() filterDto: GetDishesFilterDto,
    @GetUser() owner: User,
  ): Promise<Dish[]> {
    this.logger.debug(
      `List dishes for ${owner.username} with ${JSON.stringify(filterDto)}`,
    );
    return this.dishesService.listDishes(filterDto, owner);
  }

  @Get('/:id')
  findOne(
    @Param('id', ParseUUIDPipe) id: string,
    @GetUser() owner: User,
  ): Promise<Dish> {
    return this.dishesService.findOne(id, owner);
  }

  @Post()
  create(
    @Body() createDishDto: CreateDishDto,
    @GetUser() owner: User,
  ): Promise<Dish> {
    this.logger.debug(
      `${owner.username} added dish ${JSON.stringify(createDishDto)}`,
    );
    return this.dishesService.addDish(createDishDto, owner);
  }

  @Delete('/:id')
  remove(
    @Param('id', ParseUUIDPipe) id: string,
    @GetUser() owner: User,
  ): Promise<void> {
    return this.dishesService.removeDish(id, owner);
  }

  @Patch('/:id/status')
  setStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: UpdateDishStatusDto,
    @GetUser() owner: User,
  ): Promise<Dish> {
    return this.dishesService.setStatus(id, body.status, owner);
  }
}
