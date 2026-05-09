import { Cliente } from "src/cliente/entities/cliente.entity";
import { Incluye } from "src/incluye/entities/incluye.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
@Entity()
export class Orden 
{
    @PrimaryGeneratedColumn()
    idOrden: number;
    @ManyToOne(() => Cliente, (cliente) => cliente.ordenes) 
    @JoinColumn({ name: 'cliente_id' })
    cliente: Cliente;

    @OneToMany(() => Incluye, (incluye) => incluye.orden)
    ordenProductos: Incluye[];

    @Column()
    estado: string;
    @Column({ type: 'decimal', precision: 10, scale: 2 })

    total: number;
    @CreateDateColumn()
    creadoEn: Date;
    @UpdateDateColumn()
    ActualizadoEn: Date;
    @DeleteDateColumn()
    eliminadoEn: Date;

}
