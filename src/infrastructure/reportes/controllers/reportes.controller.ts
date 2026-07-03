import { Controller, Get } from '@nestjs/common';
import { ReportesService } from '../../../application/reportes/reportes.service';
import { Roles } from '../../auth/decorators/roles.decorator';
import { RolUsuario } from '../../../domain/usuario/rol-usuario.enum';

@Roles(RolUsuario.ADMIN)
@Controller('reportes')
export class ReportesController {
  constructor(private readonly reportesService: ReportesService) {}

  @Get('dashboard')
  async getDashboardData() {
    return { data: await this.reportesService.obtenerDatosDashboard() };
  }

  @Get('ventas')
  async getHistorialVentas() {
    return { data: await this.reportesService.obtenerHistorialVentas() };
  }

  @Get('alertas-stock')
  async getAlertasStock() {
    return { data: await this.reportesService.obtenerAlertasStock() };
  }

  @Get('lotes-por-vencer')
  async getLotesPorVencer() {
    return { data: await this.reportesService.obtenerLotesProximosAVencer() };
  }
}
