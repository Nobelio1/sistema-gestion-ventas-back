import { Injectable } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { EntityManager } from 'typeorm';

@Injectable()
export class ReportesService {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {}

  async obtenerDatosDashboard() {
    const [totalVentasResult] = await this.entityManager.query(`
      SELECT ISNULL(SUM(MontoTotal), 0) as total
      FROM Pedidos
      WHERE EstadoPedido != 'CANCELADO'
    `);

    const [cantidadPedidosResult] = await this.entityManager.query(`
      SELECT COUNT(IdPedido) as cantidad
      FROM Pedidos
    `);

    const [productosBajoStockResult] = await this.entityManager.query(`
      SELECT COUNT(IdProducto) as cantidad
      FROM Productos
      WHERE StockActual <= StockMinimo AND Activo = 1
    `);

    const topProductos = await this.entityManager.query(`
      SELECT TOP 5 p.Nombre, SUM(dp.Cantidad) as cantidadVendida, SUM(dp.SubTotal) as ingresosGenerados
      FROM DetallesPedido dp
      JOIN Productos p ON dp.IdProducto = p.IdProducto
      JOIN Pedidos ped ON dp.IdPedido = ped.IdPedido
      WHERE ped.EstadoPedido != 'CANCELADO'
      GROUP BY p.IdProducto, p.Nombre
      ORDER BY cantidadVendida DESC
    `);

    const cuentasPorCobrar = await this.entityManager.query(`
      SELECT COUNT(IdCuenta) as cantidad, ISNULL(SUM(SaldoPendiente), 0) as totalPendiente
      FROM CuentasPorCobrar
      WHERE Estado = 'ACTIVA'
    `);

    return {
      kpis: {
        ingresosTotales: Number(totalVentasResult.total),
        pedidosTotales: Number(cantidadPedidosResult.cantidad),
        productosAlertaStock: Number(productosBajoStockResult.cantidad),
        cuentasPorCobrarActivas: Number(cuentasPorCobrar[0].cantidad),
        totalPendienteCobro: Number(cuentasPorCobrar[0].totalPendiente),
      },
      topProductos,
    };
  }

  async obtenerHistorialVentas() {
    return await this.entityManager.query(`
      SELECT TOP 10
        p.IdPedido as idPedido,
        p.FechaPedido as fechaPedido,
        p.MontoTotal as montoTotal,
        p.CanalVenta as canalVenta,
        p.MetodoPago as metodoPago,
        p.EstadoPedido as estadoPedido,
        p.EstadoPago as estadoPago,
        u.NombreUsuario as cliente
      FROM Pedidos p
      LEFT JOIN Usuarios u ON p.IdCliente = u.IdUsuario
      ORDER BY p.FechaPedido DESC
    `);
  }

  async obtenerAlertasStock() {
    return await this.entityManager.query(`
      SELECT p.IdProducto, p.SKU, p.Nombre, p.StockActual, p.StockMinimo,
             c.Nombre as Categoria
      FROM Productos p
      JOIN Categorias c ON p.IdCategoria = c.IdCategoria
      WHERE p.StockActual <= p.StockMinimo AND p.Activo = 1
      ORDER BY p.StockActual ASC
    `);
  }

  async obtenerLotesProximosAVencer() {
    return await this.entityManager.query(`
      SELECT l.IdLote, l.CodigoLote, l.FechaVencimiento, l.CantidadActual,
             p.Nombre as Producto, prov.RazonSocial as Proveedor
      FROM Lotes l
      JOIN Productos p ON l.IdProducto = p.IdProducto
      JOIN Proveedores prov ON l.IdProveedor = prov.IdProveedor
      WHERE l.FechaVencimiento <= DATEADD(DAY, 30, SYSUTCDATETIME())
        AND l.CantidadActual > 0
      ORDER BY l.FechaVencimiento ASC
    `);
  }
}
