import { Body, Controller, Delete, Get, Param, Patch, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { UsersService } from './users.service';
import { ApiBearerAuth } from '@nestjs/swagger';
import { BadRequestException } from '@nestjs/common';
import { ApiConsumes, ApiBody } from '@nestjs/swagger';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { OwnershipGuard } from '../auth/ownership.guard';
import { IsOwner } from '../auth/ownership.decorator';
import { CreateUserDto } from './dto/create-user.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UseGuards } from '@nestjs/common';
import { UpdateUserDto } from './dto/update-user.dto';
import { StatusDto, AvatarDto } from './dto/status-avatar.dto';
import { CreateAvatarDto } from './dto/create-avatar.dto';
import { LoginDto, Verify2FADto } from './dto/login.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { diskStorage } from 'multer';
import { Public } from '../auth/public.decorator';
import { resolve } from 'path';
import { ExpressAdapter, FileInterceptor } from '@nestjs/platform-express';

@ApiBearerAuth('access-token')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  // --- GET /users : trouver tous les utilisateurs ---
  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  // --- GET /avatars : lister les avatars
  @Get('/avatars')
  findAllAvatars() {
    return this.usersService.findAllAvatars();
  }

  // --- GET /avatars : lister les avatars
  @Get('/avatars/:id')
  findAvatarById(@Param('id') id: string) {
    return this.usersService.findAvatarById(id);
  }

// --- POST /avatars : créer un avatar 
  @Post('/avatars')
  createAvatar(@Body() body: CreateAvatarDto) {
    return this.usersService.createAvatar(body);
  }

  // --- GET /users/:id : trouver un utilisateur précis ---
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @Get('search/:username')
  searchUsers(@Param('username') username: string) {
    return this.usersService.searchUsers(username);
  }

  // --- POST /users : créer un utilisateur ---
  @Public()
  @Post()
  create(@Body() body: CreateUserDto) {
    return this.usersService.create(body);
  }

  // --- PATCH /users/:id : modifier un utilisateur ---
  @UseGuards(JwtAuthGuard, OwnershipGuard)
  @IsOwner('id')
  @Patch(':id')
  update(@Param('id') id: string, @Body() body: UpdateUserDto) {
    return this.usersService.update(id, body);
  }

  // --- PATCH /users/:id/password : modifier un mot de passe utilisateur ---
  @UseGuards(JwtAuthGuard, OwnershipGuard)
  @IsOwner('id')
  @Patch(':id/password')
  changePassword(@Param('id') id: string, @Body() body: ChangePasswordDto) {
    return this.usersService.changePassword(id, body.old_password, body.new_password);
  }

  // --- DELETE /users/:id : supprimer un utilisateur ---
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.usersService.delete(id);
  }

  // --- GET /users/:email : trouver un utilisateur par email
  @Get('by-email/:email')
  findByEmail(@Param('email') email: string) {
    return this.usersService.findByEmail(email);
  }

  // --- PATCH /users/:id : modifier le status d'un utilisateur ---
  @UseGuards(JwtAuthGuard, OwnershipGuard)
  @IsOwner('id')
  @Patch(':id/status')
  setStatus(@Param('id') id: string, @Body() body: StatusDto) {
    return this.usersService.setStatus(id, body.is_on_line);
  }

  // --- PATCH /users/:id/avatar : modifier l'avatar d'un utilisateur
  @UseGuards(JwtAuthGuard, OwnershipGuard)
  @IsOwner('id')
  @Patch(':id/avatar')
  setAvatar(@Param('id') id: string, @Body() body: AvatarDto) {
    return this.usersService.setAvatar(id, body.avatar_id);
  }

  // --- POST /login : connexion d'un utilisateur ---
  @Public()
  @Post('login')
  login(@Body() body: LoginDto) {
    return this.usersService.login(body.email, body.password);
  }

  @Public()
  @Post('verify-2fa')
  verify2FA(@Body() body: Verify2FADto) {
    return this.usersService.verify2FA(body.userId, body.code);
  }

  // --- POST /logout : déconnexion d'un utilisateur ---
  @UseGuards(JwtAuthGuard, OwnershipGuard)
  @IsOwner('id')
  @Post('logout/:id')
  logout(@Param('id') id: string) {
    return this.usersService.logout(id);
  }

  @Post('upload')
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @UseInterceptors(FileInterceptor('file', {
    storage: diskStorage({
      destination: './uploads',
      filename: (req, file, cb) => {
        const uniqueName = Date.now() + '-' + file.originalname;
        cb(null, uniqueName);
      }
    })
  }))
  uploadFile(@UploadedFile() file: any) {
    if (!file) throw new BadRequestException('No file provided');
    return { url: `/uploads/${file.filename}` };
  }

}

