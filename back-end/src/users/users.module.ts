import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { DbProviderService } from 'src/db-provider/db-provider.service';
import { DbProviderModule } from 'src/db-provider/db-provider.module';

@Module({
  controllers: [UsersController],
  providers: [UsersService, DbProviderService],
  imports: [DbProviderModule]
})
export class UsersModule {}
