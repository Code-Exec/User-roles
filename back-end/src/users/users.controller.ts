import {
  Controller,
  Get,
  Body,
  Patch,
  Param,
} from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id/roles')
  getRolesById(@Param('id') id: string) {
    return this.usersService.getRolesById(+id);
  }

  @Patch(':id/roles')
  setRolesById(@Param('id') id: string, @Body('rolesIds') rolesIds: number[]) {
    return this.usersService.setRolesById(+id, rolesIds);
  }
}
