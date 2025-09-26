import { Injectable } from '@nestjs/common';

import { DbProviderService } from 'src/db-provider/db-provider.service';

@Injectable()
export class UsersService {
  constructor(private readonly db: DbProviderService) {}

  findAll() {
    return this.db.user.findMany({include: {roles: true}});
  }

  getRolesById(id: number) {
    return this.db.user
      .findMany({
        where: {
          id,
        },
        include: {
          roles: true,
        },
      })
      .then((results) => results.map((el) => el.roles));
  }

  async setRolesById(id: number, rolesIds: number[]) {
    await this.db.user.update({
      where: { id },
      data: {
        roles: {
          set: rolesIds.map((el) => ({ id: el })),
        },
      },
      include: {
        roles: true,
      },
    });
  }
}
