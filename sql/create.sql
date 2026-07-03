-- =====================================================================
-- 1. SEGURIDAD Y PERSONAS
-- =====================================================================
CREATE TABLE Usuarios (
                          IdUsuario INT IDENTITY(1,1) PRIMARY KEY,
                          NombreUsuario VARCHAR(50) UNIQUE NOT NULL,
                          HashContrasena VARCHAR(255) NOT NULL,
                          Correo VARCHAR(100) UNIQUE NOT NULL,
                          Rol VARCHAR(20) NOT NULL CHECK (Rol IN ('ADMIN', 'CAJERO', 'CLIENTE')),

                          TipoDocumento VARCHAR(20),
                          NumeroDocumento VARCHAR(20),
                          Nombres VARCHAR(100),
                          Apellidos VARCHAR(100),
                          Telefono VARCHAR(20),

                          TipoCliente VARCHAR(30) DEFAULT 'REGULAR',
                          Cargo VARCHAR(50) NULL,
                          Activo BIT DEFAULT 1,
                          FechaCreacion DATETIME2 DEFAULT SYSUTCDATETIME()
);

-- Indice unico filtrado: NumeroDocumento es opcional (muchos usuarios se crean sin
-- documento), y un UNIQUE normal en SQL Server trata multiples NULL como duplicados.
CREATE UNIQUE INDEX UQ_Usuarios_NumeroDocumento
    ON Usuarios(NumeroDocumento)
    WHERE NumeroDocumento IS NOT NULL;

-- =====================================================================
-- 2. CATALOGO E INVENTARIO
-- =====================================================================
CREATE TABLE Categorias (
                            IdCategoria INT IDENTITY(1,1) PRIMARY KEY,
                            Nombre VARCHAR(50) NOT NULL,
                            Descripcion VARCHAR(150) NULL
);

CREATE TABLE Productos (
                           IdProducto INT IDENTITY(1,1) PRIMARY KEY,
                           IdCategoria INT NOT NULL,
                           SKU VARCHAR(50) UNIQUE NOT NULL,
                           Nombre VARCHAR(150) NOT NULL,
                           PrecioVenta DECIMAL(10,2) NOT NULL,
                           StockActual DECIMAL(10,2) DEFAULT 0,
                           StockMinimo DECIMAL(10,2) DEFAULT 0,
                           Activo BIT DEFAULT 1,

                           ValidoDesde DATETIME2 GENERATED ALWAYS AS ROW START HIDDEN NOT NULL,
                           ValidoHasta DATETIME2 GENERATED ALWAYS AS ROW END HIDDEN NOT NULL,
                           PERIOD FOR SYSTEM_TIME (ValidoDesde, ValidoHasta),
                           FOREIGN KEY (IdCategoria) REFERENCES Categorias(IdCategoria)
) WITH (SYSTEM_VERSIONING = ON (HISTORY_TABLE = dbo.Productos_Historial));

-- =====================================================================
-- 3. MOVIMIENTOS Y PROVEEDORES
-- =====================================================================
CREATE TABLE Proveedores (
                             IdProveedor INT IDENTITY(1,1) PRIMARY KEY,
                             RUC VARCHAR(20) UNIQUE NOT NULL,
                             RazonSocial VARCHAR(150) NOT NULL,
                             Contacto VARCHAR(100)
);

-- =====================================================================
-- 4. VENTAS (Con Direccion de Envío)
-- =====================================================================
CREATE TABLE Pedidos (
                         IdPedido INT IDENTITY(1,1) PRIMARY KEY,
                         IdCliente INT NOT NULL,
                         IdVendedor INT NULL,
                         CanalVenta VARCHAR(20) CHECK (CanalVenta IN ('WEB', 'PRESENCIAL')),
                         EstadoPago VARCHAR(20) DEFAULT 'PENDIENTE',
                         EstadoPedido VARCHAR(20) DEFAULT 'RECIBIDO',
                         MetodoPago VARCHAR(30),
                         DireccionEnvio VARCHAR(255) NULL, -- Nuevo: Vital para logística
                         MontoTotal DECIMAL(10,2) NOT NULL DEFAULT 0,
                         FechaPedido DATETIME2 DEFAULT SYSUTCDATETIME(),

                         ValidoDesde DATETIME2 GENERATED ALWAYS AS ROW START HIDDEN NOT NULL,
                         ValidoHasta DATETIME2 GENERATED ALWAYS AS ROW END HIDDEN NOT NULL,
                         PERIOD FOR SYSTEM_TIME (ValidoDesde, ValidoHasta),

                         FOREIGN KEY (IdCliente) REFERENCES Usuarios(IdUsuario),
                         FOREIGN KEY (IdVendedor) REFERENCES Usuarios(IdUsuario)
) WITH (SYSTEM_VERSIONING = ON (HISTORY_TABLE = dbo.Pedidos_Historial));

CREATE TABLE DetallesPedido (
                                IdDetalle INT IDENTITY(1,1) PRIMARY KEY,
                                IdPedido INT NOT NULL,
                                IdProducto INT NOT NULL,
                                Cantidad DECIMAL(10,2) NOT NULL,
                                PrecioUnitario DECIMAL(10,2) NOT NULL,
                                SubTotal AS (Cantidad * PrecioUnitario),
                                FOREIGN KEY (IdPedido) REFERENCES Pedidos(IdPedido),
                                FOREIGN KEY (IdProducto) REFERENCES Productos(IdProducto)
);

-- =====================================================================
-- 5. MOVIMIENTOS (Relacionado con Proveedores y Pedidos)
-- =====================================================================
CREATE TABLE MovimientosInventario (
                                       IdMovimiento INT IDENTITY(1,1) PRIMARY KEY,
                                       IdProducto INT NOT NULL,
                                       Tipo VARCHAR(20) CHECK (Tipo IN ('INGRESO', 'SALIDA', 'MERMA')),
                                       Cantidad DECIMAL(10,2) NOT NULL,
                                       Fecha DATETIME2 DEFAULT SYSUTCDATETIME(),
                                       IdUsuario INT NOT NULL,
                                       IdProveedor INT NULL, -- Relación con Proveedor (para INGRESOS)
                                       IdPedido INT NULL,    -- Relación con Pedido (para SALIDAS por venta)
                                       Observaciones VARCHAR(255),

                                       FOREIGN KEY (IdProducto) REFERENCES Productos(IdProducto),
                                       FOREIGN KEY (IdUsuario) REFERENCES Usuarios(IdUsuario),
                                       FOREIGN KEY (IdProveedor) REFERENCES Proveedores(IdProveedor),
                                       FOREIGN KEY (IdPedido) REFERENCES Pedidos(IdPedido)
);
GO

-- Nuevas tablas

--FIADOS---
CREATE TABLE CuentasPorCobrar (
                                  IdCuenta INT IDENTITY(1,1) PRIMARY KEY,
                                  IdPedido INT NOT NULL,
                                  IdCliente INT NOT NULL,
                                  MontoTotal DECIMAL(10,2) NOT NULL,
                                  SaldoPendiente DECIMAL(10,2) NOT NULL,
                                  Estado VARCHAR(20) DEFAULT 'ACTIVA', -- 'ACTIVA', 'CANCELADA', 'VENCIDA'
                                  FechaLimite DATETIME2,
                                  FOREIGN KEY (IdPedido) REFERENCES Pedidos(IdPedido),
                                  FOREIGN KEY (IdCliente) REFERENCES Usuarios(IdUsuario)
);

CREATE TABLE Abonos (
                        IdAbono INT IDENTITY(1,1) PRIMARY KEY,
                        IdCuenta INT NOT NULL,
                        MontoAbonado DECIMAL(10,2) NOT NULL,
                        FechaAbono DATETIME2 DEFAULT SYSUTCDATETIME(),
                        IdCajero INT NOT NULL, -- Quién recibió el dinero
                        MetodoPago VARCHAR(30),
                        FOREIGN KEY (IdCuenta) REFERENCES CuentasPorCobrar(IdCuenta),
                        FOREIGN KEY (IdCajero) REFERENCES Usuarios(IdUsuario)
);

--VENCIMIENTOS Y LOTES
CREATE TABLE Lotes (
                       IdLote INT IDENTITY(1,1) PRIMARY KEY,
                       IdProducto INT NOT NULL,
                       IdProveedor INT NOT NULL,
                       CodigoLote VARCHAR(50), -- Opcional: Proporcionado por el fabricante
                       FechaEntrada DATETIME2 DEFAULT SYSUTCDATETIME(),
                       FechaVencimiento DATETIME2 NOT NULL,
                       CantidadInicial DECIMAL(10,2) NOT NULL,
                       CantidadActual DECIMAL(10,2) NOT NULL,
                       PrecioCompra DECIMAL(10,2) NOT NULL, -- Para calcular margen real luego
                       FOREIGN KEY (IdProducto) REFERENCES Productos(IdProducto),
                       FOREIGN KEY (IdProveedor) REFERENCES Proveedores(IdProveedor)
);

--- CUADRE DE CAJA
CREATE TABLE SesionesCaja (
                              IdSesion INT IDENTITY(1,1) PRIMARY KEY,
                              IdUsuario INT NOT NULL, -- El cajero
                              FechaApertura DATETIME2 DEFAULT SYSUTCDATETIME(),
                              FechaCierre DATETIME2 NULL,
                              MontoApertura DECIMAL(10,2) NOT NULL,
                              MontoCierreEsperado DECIMAL(10,2) NULL, -- Calculado por el sistema
                              MontoCierreReal DECIMAL(10,2) NULL,     -- Ingresado por el usuario
                              Diferencia AS (MontoCierreReal - MontoCierreEsperado),
                              Estado VARCHAR(20) DEFAULT 'ABIERTA', -- 'ABIERTA', 'CERRADA'
                              FOREIGN KEY (IdUsuario) REFERENCES Usuarios(IdUsuario)
);

--COMPRAS
CREATE TABLE Compras (
                         IdCompra INT IDENTITY(1,1) PRIMARY KEY,
                         IdProveedor INT NOT NULL,
                         IdUsuario INT NOT NULL, -- Quién registró la compra
                         NumeroFactura VARCHAR(50),
                         MontoTotal DECIMAL(10,2) NOT NULL,
                         FechaCompra DATETIME2 DEFAULT SYSUTCDATETIME(),
                         FOREIGN KEY (IdProveedor) REFERENCES Proveedores(IdProveedor),
                         FOREIGN KEY (IdUsuario) REFERENCES Usuarios(IdUsuario)
);









