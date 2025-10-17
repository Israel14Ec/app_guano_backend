import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Post,
  Req
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginAuthDto } from './dto/login-auth.dto';

@Controller('api/v1/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("login")
  create(@Body() createAuthDto: LoginAuthDto) {
    return this.authService.login(createAuthDto);
  }

  @Get("get-profile")
  async getProfile(@Req() req : Request) {

    const tokenHeader = req.headers['authorization']

    if(!tokenHeader) {
      throw new BadRequestException("Token no válido");
    }

    const [_, token] = tokenHeader.split(' ');
    return this.authService.getByToken(token);
  }
}
