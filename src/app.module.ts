import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { DishesModule } from './dishes/dishes.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST ?? 'localhost',
      port: Number(process.env.DB_PORT ?? 5432),
      username: process.env.DB_USERNAME ?? 'dishbook',
      password: process.env.DB_PASSWORD ?? 'dishbook',
      database: process.env.DB_DATABASE ?? 'dishbook',
      autoLoadEntities: true,
      synchronize: true,
    }),
    AuthModule,
    DishesModule,
  ],
})
export class AppModule {}
