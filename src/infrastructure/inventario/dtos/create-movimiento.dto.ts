import { IsInt, IsNumber, IsString, IsIn, IsOptional, Min } from 'class-validator';

export class CreateMovimientoDto {
  @IsInt()
  idProducto: number;

  @IsString()
  @IsIn(['INGRESO', 'SALIDA', 'MERMA'])
  tipo: string;

  @IsNumber()
  @Min(0.01)
  cantidad: number;

  @IsInt()
  idUsuario: number;

  @IsOptional()
  @IsInt()
  idProveedor?: number;

  @IsOptional()
  @IsInt()
  idPedido?: number;

  @IsOptional()
  @IsString()
  observaciones?: string;
}
