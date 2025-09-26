import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DbProviderService } from './db-provider/db-provider.service';
import { UsersModule } from './users/users.module';
import { DbProviderModule } from './db-provider/db-provider.module';
import { RolesModule } from './roles/roles.module';

@Module({
  imports: [UsersModule, DbProviderModule, RolesModule],
  controllers: [AppController],
  providers: [AppService, DbProviderService],
})
export class AppModule {}
