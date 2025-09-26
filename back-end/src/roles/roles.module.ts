import { Module } from '@nestjs/common';
import { RolesService } from './roles.service';
import { RolesController } from './roles.controller';
import { DbProviderModule } from 'src/db-provider/db-provider.module';
import { DbProviderService } from 'src/db-provider/db-provider.service';

@Module({
  controllers: [RolesController],
  providers: [RolesService, DbProviderService],
  imports: [DbProviderModule]
})
export class RolesModule {}
