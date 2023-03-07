import { IsEnum, IsOptional, IsString } from 'class-validator';
import { DishStatus } from '../dish-status.enum';

export class GetDishesFilterDto {
  @IsOptional()
  @IsEnum(DishStatus)
  status?: DishStatus;

  @IsOptional()
  @IsString()
  query?: string;
}
