import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { Usuario } from '../../domain/usuario/usuario.entity';
import { USUARIO_REPOSITORY } from '../../domain/usuario/usuario.repository.interface';

import { AuthService } from './auth.service';
import { JwtStrategy } from './jwt.strategy';

import { AuthController } from '../../infrastructure/auth/controllers/auth.controller';
import { UsuarioTypeOrmRepository } from '../../infrastructure/auth/repositories/usuario-typeorm.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([Usuario]),
    PassportModule,
    ConfigModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET', 'fallback_secret'),
        signOptions: {
          expiresIn: configService.get<string>('JWT_EXPIRES_IN', '1d') as any,
        },
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    JwtStrategy,
    {
      provide: USUARIO_REPOSITORY,
      useClass: UsuarioTypeOrmRepository,
    },
  ],
  exports: [AuthService, JwtStrategy, PassportModule],
})
export class AuthModule {}
