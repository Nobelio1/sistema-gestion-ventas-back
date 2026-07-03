import { IsString, IsEmail, IsNotEmpty, IsIn, IsOptional } from 'class-validator';
import { RolUsuario } from '../../../domain/usuario/rol-usuario.enum';

export class CreateUsuarioDto {
  @IsString()
  @IsNotEmpty()
  nombreUsuario: string;

  @IsString()
  @IsNotEmpty()
  contrasena: string;

  @IsEmail()
  correo: string;

  @IsIn([RolUsuario.ADMIN, RolUsuario.CAJERO, RolUsuario.CLIENTE])
  rol: RolUsuario;

  @IsOptional()
  @IsString()
  nombres?: string;

  @IsOptional()
  @IsString()
  apellidos?: string;
}
