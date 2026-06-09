import { IsString, IsIn, IsOptional } from 'class-validator';

export class UpdatePedidoDto {
  @IsString()
  @IsIn(['RECIBIDO', 'EN_PROCESO', 'DESPACHADO', 'ENTREGADO', 'CANCELADO'])
  estadoPedido: string;

  @IsOptional()
  @IsString()
  @IsIn(['PENDIENTE', 'PAGADO', 'FIADO'])
  estadoPago?: string;
}
