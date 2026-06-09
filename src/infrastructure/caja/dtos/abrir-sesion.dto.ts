import { IsInt, IsNumber, Min } from 'class-validator';

export class AbrirSesionDto {
  @IsInt()
  idUsuario: number;

  @IsNumber()
  @Min(0)
  montoApertura: number;
}
