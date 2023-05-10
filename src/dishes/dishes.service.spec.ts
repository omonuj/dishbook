import { Test } from '@nestjs/testing';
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
});
