import { IsInt, IsString, IsOptional, IsNumber, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateDetallePedidoDto {
  @IsInt()
  idProducto: number;

  @IsNumber()
  cantidad: number;

  @IsNumber()
  precioUnitario: number;
}

export class CreatePedidoDto {
  @IsOptional()
  @IsInt()
  idCliente?: number;

  @IsOptional()
  @IsInt()
  idVendedor?: number;

  @IsString()
  canalVenta: string;

  @IsOptional()
  @IsString()
  metodoPago?: string;

  @IsOptional()
  @IsString()
  direccionEnvio?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateDetallePedidoDto)
  detalles: CreateDetallePedidoDto[];
}
