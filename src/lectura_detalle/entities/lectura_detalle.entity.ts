import { Lectura } from "src/lecturas/entities/lectura.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity("lectura-detalle")
export class LecturaDetalle {

    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column({type: 'decimal'})
    variacion_consumo: number;

    @Column({type: "int4", default: 1})
    tipo_lectura: number;

    @Column({type: "varchar", length: 512})
    observacion: string;
    
    @Column({type: "varchar", length: 512})
    direccion: string;

    @Column({type: "varchar", length: 16})
    clave_catastral: string;
    
    @Column({type: "int4"})
    ruta: number;
    
    @Column({type: "date"})
    fecha_lectura: string;

    @Column({type: "decimal"})
    rango_consumo: number

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    //Relación con lectura
    @ManyToOne(() => Lectura, (lectura) => lectura.lecturaDetalle )
    @JoinColumn({name: "lectura_detalle"})
    lectura: Lectura
}
