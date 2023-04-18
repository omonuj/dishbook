import { Exclude } from 'class-transformer';
import { User } from '../auth/user.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { DishStatus } from './dish-status.enum';

@Entity({ name: 'dishes' })
export class Dish {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column('text')
  description: string;

  @Column({ type: 'enum', enum: DishStatus, default: DishStatus.PLANNED })
  status: DishStatus;

  @ManyToOne(() => User, (user) => user.dishes, { eager: false })
  @Exclude()
  owner: User;
}
