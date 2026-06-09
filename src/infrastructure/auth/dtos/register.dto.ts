import { IsString, IsEmail, IsNotEmpty, IsIn, IsOptional } from 'class-validator';

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  nombreUsuario: string;

  @IsString()
  @IsNotEmpty()
  contrasena: string;

  @IsEmail()
  correo: string;

  @IsString()
  @IsIn(['ADMIN', 'CAJERO', 'CLIENTE'])
  rol: string;

  @IsOptional()
  @IsString()
  nombres?: string;

  @IsOptional()
  @IsString()
  apellidos?: string;
}
