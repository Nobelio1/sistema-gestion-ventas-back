import { IsInt, IsNumber, IsString, IsOptional, Min } from 'class-validator';

export class CreateAbonoDto {
  @IsInt()
  idCuenta: number;

  @IsNumber()
  @Min(0.01)
  montoAbonado: number;

  @IsInt()
  idCajero: number;

  @IsOptional()
  @IsString()
  metodoPago?: string;
}
