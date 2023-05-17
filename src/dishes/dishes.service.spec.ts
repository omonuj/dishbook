import { NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { DishStatus } from './dish-status.enum';
import { DishesRepository } from './dishes.repository';
import { DishesService } from './dishes.service';

const buildDishesRepositoryMock = () => ({
  findDishes: jest.fn(),
  findOne: jest.fn(),
});

const sampleOwner = {
  username: 'ren',
  id: 'owner-1',
  password: 'hashed',
  dishes: [],
};

describe('DishesService', () => {
  let service: DishesService;
  let repo: ReturnType<typeof buildDishesRepositoryMock>;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        DishesService,
        { provide: DishesRepository, useFactory: buildDishesRepositoryMock },
      ],
    }).compile();

    service = moduleRef.get(DishesService);
    repo = moduleRef.get(DishesRepository);
  });

  describe('listDishes', () => {
    it('delegates to the repository and returns its result', async () => {
      const expected = [{ id: 'd1' }];
      repo.findDishes.mockResolvedValue(expected);

      await expect(service.listDishes(null, sampleOwner)).resolves.toBe(
        expected,
      );
    });
  });

  describe('findOne', () => {
    it('returns the dish when the repository finds it', async () => {
      const dish = {
        id: 'd1',
        name: 'Ramen',
        description: 'Broth, noodles',
        status: DishStatus.PLANNED,
      };
      repo.findOne.mockResolvedValue(dish);

      await expect(service.findOne('d1', sampleOwner)).resolves.toEqual(dish);
    });

    it('throws NotFoundException when the dish is missing', async () => {
      repo.findOne.mockResolvedValue(undefined);

      await expect(service.findOne('missing', sampleOwner)).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});
