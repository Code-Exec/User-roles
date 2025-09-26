import { Module } from '@nestjs/common';
import { DbProviderService } from './db-provider.service';

@Module({
  providers: [DbProviderService],
  exports: [DbProviderService],
})
export class DbProviderModule {}
