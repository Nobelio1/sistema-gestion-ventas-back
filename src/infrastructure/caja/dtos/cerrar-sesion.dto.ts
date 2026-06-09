import { IsNumber, IsOptional, Min } from 'class-validator';

export class CerrarSesionDto {
  @IsNumber()
  @Min(0)
  montoCierreReal: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  montoCierreEsperado: number;
}
