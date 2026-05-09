import { Orden } from "src/orden/entities/orden.entity";
import { Producto } from "src/producto/entities/producto.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
@Entity()
export class Incluye 
{
    @PrimaryGeneratedColumn()
    idOrdenProducto: number;

    @ManyToOne(() => Orden, (orden) => orden.ordenProductos)
    @JoinColumn({ name: 'idOrden' })
    orden: Orden;

    @ManyToOne(() => Producto, (producto) => producto.ordenProductos)
    @JoinColumn({ name: 'idProducto' })
    producto: Producto;


    @Column()
    cantidad: number;
    @Column({ type: 'decimal', precision: 10, scale: 2 })
    precio_unitario: number;
    @CreateDateColumn()
    creadoEn: Date;
    @UpdateDateColumn()
    ActualizadoEn: Date;
    @DeleteDateColumn()
    eliminadoEn: Date;

}
