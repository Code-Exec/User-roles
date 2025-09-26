import { Injectable } from '@nestjs/common';
import { DbProviderService } from 'src/db-provider/db-provider.service';

@Injectable()
export class RolesService {
  constructor(private readonly db: DbProviderService) {}

  findAll() {
    return this.db.role.findMany();
  }
}
