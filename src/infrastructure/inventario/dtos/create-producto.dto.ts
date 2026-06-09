import { IsString, IsNumber, IsOptional, IsInt, Min } from 'class-validator';

export class CreateProductoDto {
  @IsInt()
  idCategoria: number;

  @IsString()
  sku: string;

  @IsString()
  nombre: string;

  @IsNumber()
  @Min(0)
  precioVenta: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  stockActual?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  stockMinimo?: number;
}
