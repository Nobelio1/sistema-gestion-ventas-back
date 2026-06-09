import { IsString, IsOptional } from 'class-validator';

export class UpdateProveedorDto {
  @IsOptional()
  @IsString()
  ruc?: string;

  @IsOptional()
  @IsString()
  razonSocial?: string;

  @IsOptional()
  @IsString()
  contacto?: string;
}
