import { IsEnum } from 'class-validator';
import { DishStatus } from '../dish-status.enum';

export class UpdateDishStatusDto {
  @IsEnum(DishStatus)
  status: DishStatus;
}
