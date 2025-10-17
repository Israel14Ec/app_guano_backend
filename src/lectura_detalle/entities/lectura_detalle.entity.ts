import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity("lectura-detalle")
export class LecturaDetalle {

    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column({type: 'decimal'})
    variacion_consumo: string;

    @Column({type: "int4"})
    tipo_lectura: number;

    @Column({type: "varchar", length: 250})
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
    rango_consuma: number

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
