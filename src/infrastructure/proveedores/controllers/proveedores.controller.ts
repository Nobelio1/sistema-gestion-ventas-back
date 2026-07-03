import { Controller, Post, Body, Get, Param, ParseIntPipe, Put } from '@nestjs/common';
import { ProveedoresService } from '../../../application/proveedores/proveedores.service';
import { CreateProveedorDto } from '../dtos/create-proveedor.dto';
import { UpdateProveedorDto } from '../dtos/update-proveedor.dto';
import { Roles } from '../../auth/decorators/roles.decorator';
import { RolUsuario } from '../../../domain/usuario/rol-usuario.enum';

@Roles(RolUsuario.ADMIN)
@Controller('proveedores')
export class ProveedoresController {
  constructor(private readonly proveedoresService: ProveedoresService) {}

  @Post()
  async crearProveedor(@Body() dto: CreateProveedorDto) {
    const proveedor = await this.proveedoresService.crearProveedor(dto);
    return { mensaje: 'Proveedor creado exitosamente', data: proveedor };
  }

  @Get()
  async listarProveedores() {
    return { data: await this.proveedoresService.listarProveedores() };
  }

  @Get(':id')
  async obtenerProveedor(@Param('id', ParseIntPipe) id: number) {
    return { data: await this.proveedoresService.obtenerProveedor(id) };
  }

  @Put(':id')
  async actualizarProveedor(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateProveedorDto) {
    const proveedor = await this.proveedoresService.actualizarProveedor(id, dto);
    return { mensaje: 'Proveedor actualizado exitosamente', data: proveedor };
  }
}
