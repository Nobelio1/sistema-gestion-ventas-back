import { IsInt, IsNumber, IsString, IsOptional, Min } from 'class-validator';

export class CreateCompraDto {
  @IsInt()
  idProveedor: number;

  @IsInt()
  idUsuario: number;

  @IsOptional()
  @IsString()
  numeroFactura?: string;

  @IsNumber()
  @Min(0)
  montoTotal: number;
}
