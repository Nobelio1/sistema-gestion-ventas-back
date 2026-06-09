import { IsInt, IsNumber, IsOptional, IsDateString, Min } from 'class-validator';

export class CreateCuentaDto {
  @IsInt()
  idPedido: number;

  @IsInt()
  idCliente: number;

  @IsNumber()
  @Min(0.01)
  montoTotal: number;

  @IsOptional()
  @IsDateString()
  fechaLimite?: string;
}
