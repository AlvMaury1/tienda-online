import { Categoria } from "src/categoria/entities/categoria.entity";
import { Incluye } from "src/incluye/entities/incluye.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
@Entity()
export class Producto 
{
    @PrimaryGeneratedColumn()
    idProducto: number;
    @ManyToOne(() => Categoria, (categoria) => categoria.productos) 
    @JoinColumn({ name: 'categoria_id' })
    categoria: Categoria;

    @OneToMany(() => Incluye, (incluye) => incluye.producto)
    ordenProductos: Incluye[];

    @Column()
    nombre: string;

    @Column()
    descripcion: string;

    @Column({ type: 'decimal', precision: 10, scale: 2 })

    precio: number;

    @Column()
    stock: number;

    @CreateDateColumn()
    creadoEn: Date;
    @UpdateDateColumn()
    ActualizadoEn: Date;
    @DeleteDateColumn()
    eliminadoEn: Date;

}
