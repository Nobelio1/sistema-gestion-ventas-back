import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Categoria } from '../categoria/categoria.entity';

@Entity('Productos')
export class Producto {
  @PrimaryGeneratedColumn({ name: 'IdProducto' })
  idProducto: number;

  @Column({ name: 'IdCategoria' })
  idCategoria: number;

  @Column({ name: 'SKU', length: 50, unique: true })
  sku: string;

  @Column({ name: 'Nombre', length: 150 })
  nombre: string;

  @Column({ name: 'PrecioVenta', type: 'decimal', precision: 10, scale: 2 })
  precioVenta: number;

  @Column({ name: 'StockActual', type: 'decimal', precision: 10, scale: 2, default: 0 })
  stockActual: number;

  @Column({ name: 'StockMinimo', type: 'decimal', precision: 10, scale: 2, default: 0 })
  stockMinimo: number;

  @Column({ name: 'Activo', type: 'bit', default: 1 })
  activo: boolean;

  @ManyToOne(() => Categoria, (categoria) => categoria.productos)
  @JoinColumn({ name: 'IdCategoria' })
  categoria: Categoria;
}
