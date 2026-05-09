import { Producto } from "src/producto/entities/producto.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
@Entity()
export class Categoria 
{
    @PrimaryGeneratedColumn()
    idCategoria: number;
    @Column()
    nombre: string;
    @Column()
    descripcion:string;

    @OneToMany(() => Producto, (producto) => producto.categoria)  
    productos: Producto[];

    @CreateDateColumn()
    creadoEn: Date;
    @UpdateDateColumn()
    ActualizadoEn: Date;
    @DeleteDateColumn()
    eliminadoEn: Date;

}
