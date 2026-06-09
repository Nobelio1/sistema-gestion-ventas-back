-- =====================================================================
-- INSERTS - BODEGA PERUANA
-- =====================================================================

-- =====================================================================
-- 1. CATEGORIAS
-- =====================================================================
INSERT INTO Categorias (Nombre, Descripcion) VALUES
                                                 ('Abarrotes',          'Productos secos de consumo masivo: arroz, azúcar, aceite, fideos, etc.'),
                                                 ('Bebidas',            'Gaseosas, aguas, jugos, energizantes y bebidas alcohólicas'),
                                                 ('Lácteos y Frescos',  'Leches, yogures, mantequilla, huevos y quesos'),
                                                 ('Snacks y Galletas',  'Chifles, papitas, galletas dulces y saladas'),
                                                 ('Limpieza del Hogar', 'Detergentes, lejía, suavizantes, escobas y trapeadores'),
                                                 ('Higiene Personal',   'Jabones, shampoo, pasta dental, desodorantes y papel higiénico'),
                                                 ('Panadería y Dulces', 'Panes envasados, kekes, caramelos, chocolates y chicles'),
                                                 ('Enlatados y Conservas', 'Atún, sardinas, leche evaporada, conservas de frutas y verduras'),
                                                 ('Condimentos y Salsas', 'Sal, pimienta, ají en pasta, sillao, vinagre, mostaza y kétchup'),
                                                 ('Bebidas Calientes',  'Café, té, manzanilla, emoliente en polvo, quinua instantánea');

-- =====================================================================
-- 2. PROVEEDORES
-- =====================================================================
INSERT INTO Proveedores (RUC, RazonSocial, Contacto) VALUES
                                                         ('20100077601', 'Alicorp S.A.A.',                    'ventas@alicorp.com.pe / (01) 315-0800'),
                                                         ('20101194023', 'Aje Group (Ajeper S.A.)',            'distribución@ajegroup.com / (01) 614-6000'),
                                                         ('20100113610', 'Industrias San Miguel (ISM)',         'ism@grupoaje.com / (01) 614-5000'),
                                                         ('20122226187', 'Backus y Johnston S.A.A.',           'contacto@backus.pe / (01) 315-0000'),
                                                         ('20452431411', 'Gloria S.A.',                        'atencionalcliente@gloria.com.pe / (01) 211-9100'),
                                                         ('20100070970', 'Laive S.A.',                         'ventas@laive.com.pe / (01) 213-0200'),
                                                         ('20100022644', 'Nestlé Perú S.A.',                   'nestle.peru@pe.nestle.com / (01) 319-1000'),
                                                         ('20331501830', 'P&G del Perú S.R.L.',                'contacto@pg.com / (01) 215-6000'),
                                                         ('20512932610', 'Unilever Andina Perú S.A.',          'unilever.peru@unilever.com / (01) 215-3000'),
                                                         ('20100017491', 'Distribuidora La Positiva E.I.R.L.', 'lapositiva.dist@gmail.com / 941 234 567');

-- =====================================================================
-- 3. PRODUCTOS
-- Formato: IdCategoria, SKU, Nombre, PrecioVenta, StockActual, StockMinimo
-- =====================================================================

-- ABARROTES (IdCategoria = 1)
INSERT INTO Productos (IdCategoria, SKU, Nombre, PrecioVenta, StockActual, StockMinimo) VALUES
                                                                                            (1, 'ABR-001', 'Arroz Costeño Extra 1 kg',                     3.50,  120, 30),
                                                                                            (1, 'ABR-002', 'Arroz Costeño Extra 5 kg',                    15.50,   60, 15),
                                                                                            (1, 'ABR-003', 'Arroz Costeño Corriente 1 kg',                 2.80,   80, 20),
                                                                                            (1, 'ABR-004', 'Azúcar Rubia Cartavio 1 kg',                   3.20,  100, 25),
                                                                                            (1, 'ABR-005', 'Azúcar Blanca Casagrande 1 kg',                3.30,   90, 25),
                                                                                            (1, 'ABR-006', 'Aceite Cocinero x 1 L',                        8.50,   75, 20),
                                                                                            (1, 'ABR-007', 'Aceite Crisol x 900 ml',                       7.90,   60, 15),
                                                                                            (1, 'ABR-008', 'Fideo Don Vittorio Cabello Ángel 500 g',        2.50,  110, 30),
                                                                                            (1, 'ABR-009', 'Fideo Don Vittorio Espagueti 500 g',            2.50,  100, 30),
                                                                                            (1, 'ABR-010', 'Fideo Molitalia Coditos 500 g',                 2.30,   85, 20),
                                                                                            (1, 'ABR-011', 'Fideo Alianza Macarrón 500 g',                  2.20,   80, 20),
                                                                                            (1, 'ABR-012', 'Harina Blanca Flor 1 kg',                       4.20,   55, 15),
                                                                                            (1, 'ABR-013', 'Harina Marca Nicolini 1 kg',                    4.50,   45, 12),
                                                                                            (1, 'ABR-014', 'Avena 3 Ositos Tradicional 170 g',              2.80,   90, 25),
                                                                                            (1, 'ABR-015', 'Avena 3 Ositos Canela 170 g',                   2.90,   75, 20),
                                                                                            (1, 'ABR-016', 'Quinua Incasur 500 g',                          7.50,   40, 10),
                                                                                            (1, 'ABR-017', 'Kiwicha La Moradita 500 g',                     6.80,   30,  8),
                                                                                            (1, 'ABR-018', 'Menestras Lentejas San Martín 500 g',           4.20,   60, 15),
                                                                                            (1, 'ABR-019', 'Menestras Pallares Secos 500 g',                5.50,   40, 10),
                                                                                            (1, 'ABR-020', 'Sal Marina Emsal 1 kg',                         1.20,  150, 40);

-- BEBIDAS (IdCategoria = 2)
INSERT INTO Productos (IdCategoria, SKU, Nombre, PrecioVenta, StockActual, StockMinimo) VALUES
                                                                                            (2, 'BEB-001', 'Inca Kola 500 ml (botella PET)',                1.50,  200, 50),
                                                                                            (2, 'BEB-002', 'Inca Kola 1.5 L',                              4.50,  120, 30),
                                                                                            (2, 'BEB-003', 'Inca Kola 3 L',                                 8.50,   60, 15),
                                                                                            (2, 'BEB-004', 'Coca-Cola 500 ml',                              1.50,  180, 50),
                                                                                            (2, 'BEB-005', 'Coca-Cola 1.5 L',                               4.50,  100, 25),
                                                                                            (2, 'BEB-006', 'Sprite 500 ml',                                 1.50,  120, 30),
                                                                                            (2, 'BEB-007', 'Fanta Naranja 500 ml',                          1.50,  100, 25),
                                                                                            (2, 'BEB-008', 'Agua San Luis 625 ml sin gas',                  1.00,  250, 60),
                                                                                            (2, 'BEB-009', 'Agua San Luis 1 L sin gas',                     1.50,  180, 45),
                                                                                            (2, 'BEB-010', 'Agua San Luis 2.5 L sin gas',                   3.00,   90, 20),
                                                                                            (2, 'BEB-011', 'Agua Cielo 625 ml sin gas',                     0.80,  220, 60),
                                                                                            (2, 'BEB-012', 'Sporade Tropical 500 ml',                       2.00,  100, 25),
                                                                                            (2, 'BEB-013', 'Powerade Mandarina 500 ml',                     2.50,   80, 20),
                                                                                            (2, 'BEB-014', 'Pulp Maracuyá 300 ml',                          1.50,  120, 30),
                                                                                            (2, 'BEB-015', 'Frugos Del Valle Durazno 235 ml',               1.50,  150, 40),
                                                                                            (2, 'BEB-016', 'Frugos Del Valle Mango 1 L',                    4.00,   70, 18),
                                                                                            (2, 'BEB-017', 'Volt Energizante 473 ml',                       3.50,   90, 20),
                                                                                            (2, 'BEB-018', 'Monster Energy 473 ml',                         7.50,   50, 12),
                                                                                            (2, 'BEB-019', 'Cusqueña Rubia 620 ml',                         5.50,   80, 20),
                                                                                            (2, 'BEB-020', 'Cristal Lata 355 ml',                           4.50,  100, 25),
                                                                                            (2, 'BEB-021', 'Pilsen Callao 620 ml',                          5.00,   80, 20),
                                                                                            (2, 'BEB-022', 'Arequipeña 620 ml',                             5.00,   60, 15),
                                                                                            (2, 'BEB-023', 'Vino Santiago Queirolo Borgoña 1 L',           12.00,   30,  8);

-- LÁCTEOS Y FRESCOS (IdCategoria = 3)
INSERT INTO Productos (IdCategoria, SKU, Nombre, PrecioVenta, StockActual, StockMinimo) VALUES
                                                                                            (3, 'LAC-001', 'Leche Gloria Entera UHT 1 L',                   4.50,  120, 30),
                                                                                            (3, 'LAC-002', 'Leche Gloria Entera UHT 200 ml (bolsa)',         1.50,  200, 50),
                                                                                            (3, 'LAC-003', 'Leche Laive Semidescremada UHT 1 L',            4.80,   80, 20),
                                                                                            (3, 'LAC-004', 'Leche Nestlé Ideal Crema 400 ml (lata)',         5.50,   70, 18),
                                                                                            (3, 'LAC-005', 'Yogurt Gloria Fresa 1 kg',                       7.50,   60, 15),
                                                                                            (3, 'LAC-006', 'Yogurt Laive Natural 1 kg',                      8.00,   45, 12),
                                                                                            (3, 'LAC-007', 'Yogurt Gloria Pequeñín 80 g',                    1.20,  150, 40),
                                                                                            (3, 'LAC-008', 'Mantequilla Laive 100 g',                        5.50,   55, 15),
                                                                                            (3, 'LAC-009', 'Margarina Manty 500 g',                          6.80,   50, 12),
                                                                                            (3, 'LAC-010', 'Queso Fresco Laive 200 g',                       8.50,   35, 10),
                                                                                            (3, 'LAC-011', 'Huevos Blancos Redondos x 12 und',              10.00,   80, 20),
                                                                                            (3, 'LAC-012', 'Huevo Rosado Seleccionado x 6 und',              5.50,   90, 25),
                                                                                            (3, 'LAC-013', 'Crema de Leche Gloria 250 ml',                   7.00,   40, 10);

-- SNACKS Y GALLETAS (IdCategoria = 4)
INSERT INTO Productos (IdCategoria, SKU, Nombre, PrecioVenta, StockActual, StockMinimo) VALUES
                                                                                            (4, 'SNK-001', 'Chifles de Sal Karinto 80 g',                   1.50,  120, 30),
                                                                                            (4, 'SNK-002', 'Chifles Dulces Karinto 80 g',                   1.50,   90, 25),
                                                                                            (4, 'SNK-003', 'Papas Lays Clásica 43 g',                       2.50,  100, 25),
                                                                                            (4, 'SNK-004', 'Papas Lays Queso 43 g',                         2.50,   90, 25),
                                                                                            (4, 'SNK-005', 'Doritos Queso 43 g',                            2.50,   80, 20),
                                                                                            (4, 'SNK-006', 'Chicharrón de Cerdo Crujiente 50 g',            2.00,   70, 18),
                                                                                            (4, 'SNK-007', 'Galleta Oreo Original 36 g (pack)',             1.50,  150, 40),
                                                                                            (4, 'SNK-008', 'Galleta Soda V 6 pack',                         1.50,  130, 35),
                                                                                            (4, 'SNK-009', 'Galleta Morocha 210 g',                         4.50,   75, 20),
                                                                                            (4, 'SNK-010', 'Galleta Club Social Original 156 g',            4.00,   80, 20),
                                                                                            (4, 'SNK-011', 'Galleta Vainilla Ritz 52 g',                    2.00,   90, 25),
                                                                                            (4, 'SNK-012', 'Nachos Estilo Mexicano 100 g',                  3.50,   60, 15),
                                                                                            (4, 'SNK-013', 'Maní con Sal Glacitas 100 g',                   2.50,   80, 20),
                                                                                            (4, 'SNK-014', 'Habas Fritas Surtidas 100 g',                   2.50,   70, 18),
                                                                                            (4, 'SNK-015', 'Cancha Serrana Salada 150 g',                   2.00,   85, 20);

-- LIMPIEZA DEL HOGAR (IdCategoria = 5)
INSERT INTO Productos (IdCategoria, SKU, Nombre, PrecioVenta, StockActual, StockMinimo) VALUES
                                                                                            (5, 'LIM-001', 'Detergente Ariel 360 g',                        6.50,   90, 20),
                                                                                            (5, 'LIM-002', 'Detergente Ariel 2 kg',                        22.00,   40, 10),
                                                                                            (5, 'LIM-003', 'Detergente Ace Limón 360 g',                    5.00,   80, 20),
                                                                                            (5, 'LIM-004', 'Detergente Bolívar Floral 360 g',               4.50,   85, 20),
                                                                                            (5, 'LIM-005', 'Detergente Líquido Downy Bebé 900 ml',         14.00,   35,  8),
                                                                                            (5, 'LIM-006', 'Lejía Clorox 1 L',                              4.00,  100, 25),
                                                                                            (5, 'LIM-007', 'Lejía Clorox Lavanda 900 ml',                   4.50,   70, 18),
                                                                                            (5, 'LIM-008', 'Suavizante Downy 850 ml',                       9.50,   50, 12),
                                                                                            (5, 'LIM-009', 'Limpiador Sapolio Lavanda 500 ml',              5.00,   60, 15),
                                                                                            (5, 'LIM-010', 'Quitagrasa Sapolio Fuerza Total 500 ml',        5.50,   50, 12),
                                                                                            (5, 'LIM-011', 'Jabón Bolívar de Barra 360 g x3',              5.50,   65, 15),
                                                                                            (5, 'LIM-012', 'Escoba Plana Klinol N.° 1',                    12.00,   20,  5),
                                                                                            (5, 'LIM-013', 'Trapeador Algodón 360 g',                      14.00,   15,  4),
                                                                                            (5, 'LIM-014', 'Esponja Scotch-Brite Doble Uso x2',             3.50,   75, 20),
                                                                                            (5, 'LIM-015', 'Papel Toalla Elite x2 rollos',                  6.00,   60, 15);

-- HIGIENE PERSONAL (IdCategoria = 6)
INSERT INTO Productos (IdCategoria, SKU, Nombre, PrecioVenta, StockActual, StockMinimo) VALUES
                                                                                            (6, 'HIG-001', 'Jabón Palmolive Suavidad 100 g',                1.50,  120, 30),
                                                                                            (6, 'HIG-002', 'Jabón Dove Hidratación 90 g',                   2.50,  100, 25),
                                                                                            (6, 'HIG-003', 'Jabón Lux Floral 100 g',                        1.80,   90, 22),
                                                                                            (6, 'HIG-004', 'Shampoo Pantene Liso 400 ml',                  14.00,   50, 12),
                                                                                            (6, 'HIG-005', 'Shampoo Head & Shoulders Anti-Caspa 375 ml',   14.50,   45, 12),
                                                                                            (6, 'HIG-006', 'Shampoo Savital Sábila 530 ml',                 9.50,   55, 15),
                                                                                            (6, 'HIG-007', 'Pasta Dental Colgate Triple Acción 90 ml',      5.50,  100, 25),
                                                                                            (6, 'HIG-008', 'Pasta Dental Oral-B Complete 66 ml',            5.00,   85, 22),
                                                                                            (6, 'HIG-009', 'Cepillo Dental Colgate Slim Suave',             5.00,   80, 20),
                                                                                            (6, 'HIG-010', 'Desodorante Rexona Men Aerosol 150 ml',         9.50,   70, 18),
                                                                                            (6, 'HIG-011', 'Desodorante Lady Speed Stick 45 g',             8.00,   65, 15),
                                                                                            (6, 'HIG-012', 'Papel Higiénico Suave x4 rollos (doble hoja)', 9.50,   80, 20),
                                                                                            (6, 'HIG-013', 'Papel Higiénico Elite x6 rollos',              12.00,   65, 15),
                                                                                            (6, 'HIG-014', 'Toallas Húmedas Babysec 50 und',                9.00,   40, 10),
                                                                                            (6, 'HIG-015', 'Pañales Huggies Talla M x10 und',              22.00,   30,  8),
                                                                                            (6, 'HIG-016', 'Pañales Pampers Talla M x10 und',              24.00,   28,  8),
                                                                                            (6, 'HIG-017', 'Crema Nivea Original 150 ml (lata)',            8.50,   55, 14),
                                                                                            (6, 'HIG-018', 'Algodón Johnson 50 g',                          4.50,   60, 15),
                                                                                            (6, 'HIG-019', 'Protector Diario Nosotras x30 und',             6.50,   50, 12),
                                                                                            (6, 'HIG-020', 'Toalla Sanitaria Kotex Nocturna x8 und',        9.00,   45, 12);

-- PANADERÍA Y DULCES (IdCategoria = 7)
INSERT INTO Productos (IdCategoria, SKU, Nombre, PrecioVenta, StockActual, StockMinimo) VALUES
                                                                                            (7, 'PAN-001', 'Keke Bimbo Vainilla 300 g',                     5.00,   55, 14),
                                                                                            (7, 'PAN-002', 'Pan de Molde Bimbo Classic 500 g',              7.50,   60, 15),
                                                                                            (7, 'PAN-003', 'Pan de Molde Integral Bimbo 500 g',             8.50,   40, 10),
                                                                                            (7, 'PAN-004', 'Donuts Bimbo x6 und',                           5.50,   45, 12),
                                                                                            (7, 'PAN-005', 'Alfajor Princesa x1 und',                       1.50,  200, 50),
                                                                                            (7, 'PAN-006', 'Chocolate Sublime x1 und',                      1.50,  180, 50),
                                                                                            (7, 'PAN-007', 'Chocolate Princesa Menta x1 und',               1.50,  160, 45),
                                                                                            (7, 'PAN-008', 'Chocolate Triángulo x1 und',                    1.50,  150, 40),
                                                                                            (7, 'PAN-009', 'Chupetín Blow Pop Fresa x1 und',                0.50,  300, 80),
                                                                                            (7, 'PAN-010', 'Caramelo Halls Mentol Menta x1 und',            0.30,  500,120),
                                                                                            (7, 'PAN-011', 'Chicle Adams Menta x1 und',                     0.50,  400,100),
                                                                                            (7, 'PAN-012', 'Caramelo Globos x1 und',                        0.20,  600,150),
                                                                                            (7, 'PAN-013', 'Toffee Ambrosoli Surtidos bolsa 100 g',         3.50,   80, 20),
                                                                                            (7, 'PAN-014', 'Galleta Vainilla Oreo Doble Crema x3 und',      1.00,  180, 50);

-- ENLATADOS Y CONSERVAS (IdCategoria = 8)
INSERT INTO Productos (IdCategoria, SKU, Nombre, PrecioVenta, StockActual, StockMinimo) VALUES
                                                                                            (8, 'ENL-001', 'Atún Florida en Agua 170 g',                    5.50,  110, 28),
                                                                                            (8, 'ENL-002', 'Atún A-1 en Aceite 170 g',                      5.00,  100, 25),
                                                                                            (8, 'ENL-003', 'Atún Campomar Light 170 g',                      5.20,   90, 22),
                                                                                            (8, 'ENL-004', 'Sardina Morocha en Salsa de Tomate 425 g',       5.00,   70, 18),
                                                                                            (8, 'ENL-005', 'Leche Evaporada Gloria Entera 400 ml',           4.50,  150, 40),
                                                                                            (8, 'ENL-006', 'Leche Evaporada Ideal Cremosita 400 ml',         4.80,  120, 30),
                                                                                            (8, 'ENL-007', 'Leche Condensada Nestlé 397 g',                  6.50,   70, 18),
                                                                                            (8, 'ENL-008', 'Duraznos en Almíbar Fanny 820 g',                9.50,   50, 12),
                                                                                            (8, 'ENL-009', 'Maíz Tierno Green Giant 340 g',                  7.00,   45, 10),
                                                                                            (8, 'ENL-010', 'Arveja Tendergreen 400 g',                        5.50,   50, 12),
                                                                                            (8, 'ENL-011', 'Frijol Cocido La Preferida 400 g',               4.00,   60, 15),
                                                                                            (8, 'ENL-012', 'Aceitunas La Iberica Botija 200 g',             11.00,   35,  8);

-- CONDIMENTOS Y SALSAS (IdCategoria = 9)
INSERT INTO Productos (IdCategoria, SKU, Nombre, PrecioVenta, StockActual, StockMinimo) VALUES
                                                                                            (9, 'CON-001', 'Ají Panca Sibarita 50 g (sobre)',                1.50,  150, 40),
                                                                                            (9, 'CON-002', 'Ají Mirasol Sibarita 50 g (sobre)',              1.50,  130, 35),
                                                                                            (9, 'CON-003', 'Sillao Tari 180 ml',                             4.00,   90, 22),
                                                                                            (9, 'CON-004', 'Sillao Kikko 150 ml',                            3.80,   85, 20),
                                                                                            (9, 'CON-005', 'Vinagre Blanco Hoja Redonda 500 ml',             3.50,   75, 18),
                                                                                            (9, 'CON-006', 'Vinagre de Manzana Heinz 473 ml',                7.50,   40, 10),
                                                                                            (9, 'CON-007', 'Kétchup Heinz 397 g',                            7.00,   65, 16),
                                                                                            (9, 'CON-008', 'Mostaza Heinz 227 g',                            6.50,   60, 15),
                                                                                            (9, 'CON-009', 'Mayonesa Alacena 100 g (doy-pack)',               2.50,  180, 50),
                                                                                            (9, 'CON-010', 'Mayonesa Alacena 500 g',                         9.50,   70, 18),
                                                                                            (9, 'CON-011', 'Sal Emsal Yodada 1 kg',                          1.20,  160, 40),
                                                                                            (9, 'CON-012', 'Pimienta Negra Sibarita Molida 25 g',            2.50,  100, 25),
                                                                                            (9, 'CON-013', 'Cúrcuma Sibarita 20 g',                          2.50,   80, 20),
                                                                                            (9, 'CON-014', 'Orégano Sibarita Molido 10 g',                   1.50,  120, 30),
                                                                                            (9, 'CON-015', 'Palillo Sibarita 10 g',                          1.50,  130, 35),
                                                                                            (9, 'CON-016', 'Ají Amarillo en Pasta Sibarita 55 g',            2.50,  110, 28),
                                                                                            (9, 'CON-017', 'Huacatay en Pasta Sibarita 55 g',                2.50,   80, 20),
                                                                                            (9, 'CON-018', 'Sazonador Ajinomoto Umami 100 g',                3.00,  120, 30),
                                                                                            (9, 'CON-019', 'Caldo de Pollo Knorr 8 cubitos',                 2.50,  150, 40),
                                                                                            (9, 'CON-020', 'Caldo de Res Knorr 8 cubitos',                   2.50,  130, 35);

-- BEBIDAS CALIENTES (IdCategoria = 10)
INSERT INTO Productos (IdCategoria, SKU, Nombre, PrecioVenta, StockActual, StockMinimo) VALUES
                                                                                            (10, 'CAL-001', 'Café Altomayo Clásico 200 g',                  14.50,  45, 12),
                                                                                            (10, 'CAL-002', 'Café Nescafé Clásico 50 g',                     8.50,  65, 16),
                                                                                            (10, 'CAL-003', 'Café Nescafé Tradición 170 g',                  22.00,  30,  8),
                                                                                            (10, 'CAL-004', 'Café Kirma Molido 250 g',                       13.00,  35, 10),
                                                                                            (10, 'CAL-005', 'Milo Nestle Sobre 200 g',                        9.00,  55, 14),
                                                                                            (10, 'CAL-006', 'Milo Nestle Lata 400 g',                        16.00,  30,  8),
                                                                                            (10, 'CAL-007', 'Chocolate en Taza Winter 100 g',                 5.50,  60, 15),
                                                                                            (10, 'CAL-008', 'Té Filtrante Herbi Manzanilla x25 sobres',       4.00,  80, 20),
                                                                                            (10, 'CAL-009', 'Té Filtrante Herbi Anís x25 sobres',             4.00,  70, 18),
                                                                                            (10, 'CAL-010', 'Té Filtrante McCollins Verde x25 sobres',        5.50,  60, 15),
                                                                                            (10, 'CAL-011', 'Emoliente en Polvo Hoja Redonda 20 g (sobre)',   1.50, 120, 30),
                                                                                            (10, 'CAL-012', 'Quinua Instantánea Incasur 170 g',               5.50,  50, 12),
                                                                                            (10, 'CAL-013', 'Cebada Instantánea Cereales Andinos 170 g',      4.50,  45, 12),
                                                                                            (10, 'CAL-014', 'Maizena Maíz Blanca 200 g',                      4.00,  65, 16);

-- =====================================================================
-- 4. MOVIMIENTOS DE INGRESO INICIALES
-- (IdUsuario = 1 asumido como ADMIN, ajusta según tu data de usuarios)
-- =====================================================================

-- Ingresos Alicorp (Proveedor 1): Abarrotes
INSERT INTO MovimientosInventario (IdProducto, Tipo, Cantidad, IdUsuario, IdProveedor, Observaciones)
SELECT IdProducto, 'INGRESO', StockActual, 3, 1,
       'Stock inicial - Alicorp'
FROM Productos
WHERE SKU IN ('ABR-001','ABR-002','ABR-003','ABR-004','ABR-005',
              'ABR-006','ABR-007','ABR-008','ABR-009','ABR-010',
              'ABR-011','ABR-012','ABR-013','ABR-016','ABR-017',
              'ABR-018','ABR-019','ABR-020','CON-001','CON-002',
              'CON-009','CON-010','CON-011','CON-012','CON-013',
              'CON-014','CON-015','CON-016','CON-017','CON-018',
              'CON-019','CON-020');

-- Ingresos Aje Group (Proveedor 2): Bebidas propias
INSERT INTO MovimientosInventario (IdProducto, Tipo, Cantidad, IdUsuario, IdProveedor, Observaciones)
SELECT IdProducto, 'INGRESO', StockActual, 3, 2,
       'Stock inicial - Aje Group'
FROM Productos
WHERE SKU IN ('BEB-011','BEB-012','BEB-017');

-- Ingresos ISM (Proveedor 3): San Luis
INSERT INTO MovimientosInventario (IdProducto, Tipo, Cantidad, IdUsuario, IdProveedor, Observaciones)
SELECT IdProducto, 'INGRESO', StockActual, 3, 3,
       'Stock inicial - ISM'
FROM Productos
WHERE SKU IN ('BEB-008','BEB-009','BEB-010');

-- Ingresos Backus (Proveedor 4): Cervezas
INSERT INTO MovimientosInventario (IdProducto, Tipo, Cantidad, IdUsuario, IdProveedor, Observaciones)
SELECT IdProducto, 'INGRESO', StockActual, 3, 4,
       'Stock inicial - Backus'
FROM Productos
WHERE SKU IN ('BEB-019','BEB-020','BEB-021','BEB-022');

-- Ingresos Gloria (Proveedor 5): Lácteos y enlatados
INSERT INTO MovimientosInventario (IdProducto, Tipo, Cantidad, IdUsuario, IdProveedor, Observaciones)
SELECT IdProducto, 'INGRESO', StockActual, 3, 5,
       'Stock inicial - Gloria'
FROM Productos
WHERE SKU IN ('LAC-001','LAC-002','LAC-005','LAC-007',
              'ENL-005','ENL-006');

-- Ingresos Laive (Proveedor 6)
INSERT INTO MovimientosInventario (IdProducto, Tipo, Cantidad, IdUsuario, IdProveedor, Observaciones)
SELECT IdProducto, 'INGRESO', StockActual, 3, 6,
       'Stock inicial - Laive'
FROM Productos
WHERE SKU IN ('LAC-003','LAC-006','LAC-008','LAC-010');

-- Ingresos Nestlé (Proveedor 7)
INSERT INTO MovimientosInventario (IdProducto, Tipo, Cantidad, IdUsuario, IdProveedor, Observaciones)
SELECT IdProducto, 'INGRESO', StockActual, 3, 7,
       'Stock inicial - Nestlé'
FROM Productos
WHERE SKU IN ('LAC-004','ENL-007','CAL-002','CAL-003',
              'CAL-005','CAL-006','CON-019','CON-020');

-- Ingresos P&G (Proveedor 8): Cuidado del hogar
INSERT INTO MovimientosInventario (IdProducto, Tipo, Cantidad, IdUsuario, IdProveedor, Observaciones)
SELECT IdProducto, 'INGRESO', StockActual, 3, 8,
       'Stock inicial - P&G'
FROM Productos
WHERE SKU IN ('LIM-001','LIM-002','LIM-005','LIM-008',
              'HIG-004','HIG-005');

-- Ingresos Unilever (Proveedor 9)
INSERT INTO MovimientosInventario (IdProducto, Tipo, Cantidad, IdUsuario, IdProveedor, Observaciones)
SELECT IdProducto, 'INGRESO', StockActual, 3, 9,
       'Stock inicial - Unilever'
FROM Productos
WHERE SKU IN ('HIG-001','HIG-002','HIG-011','LIM-009','LIM-010');

-- Ingresos Distribuidora La Positiva (Proveedor 10): todo lo restante
INSERT INTO MovimientosInventario (IdProducto, Tipo, Cantidad, IdUsuario, IdProveedor, Observaciones)
SELECT p.IdProducto, 'INGRESO', p.StockActual, 3, 10,
       'Stock inicial - Dist. La Positiva'
FROM Productos p
WHERE p.IdProducto NOT IN (
    SELECT DISTINCT mi.IdProducto FROM MovimientosInventario mi
);