import { IsInt, IsNumber, IsString, IsOptional, IsDateString, Min } from 'class-validator';

export class CreateLoteDto {
  @IsInt()
  idProducto: number;

  @IsInt()
  idProveedor: number;

  @IsOptional()
  @IsString()
  codigoLote?: string;

  @IsDateString()
  fechaVencimiento: string;

  @IsNumber()
  @Min(0.01)
  cantidadInicial: number;

  @IsNumber()
  @Min(0)
  cantidadActual: number;

  @IsNumber()
  @Min(0)
  precioCompra: number;
}
