import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { DishesController } from './dishes.controller';
import { DishesRepository } from './dishes.repository';
import { DishesService } from './dishes.service';

@Module({
  imports: [TypeOrmModule.forFeature([DishesRepository]), AuthModule],
  controllers: [DishesController],
  providers: [DishesService],
})
export class DishesModule {}
