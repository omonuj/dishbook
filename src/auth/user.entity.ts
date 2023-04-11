import { Dish } from '../dishes/dish.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true, length: 24 })
  username: string;

  @Column()
  password: string;

  @CreateDateColumn()
  joinedAt: Date;

  @OneToMany(() => Dish, (dish) => dish.owner)
  dishes: Dish[];
}
