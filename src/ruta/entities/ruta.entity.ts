import { RutaDesignada } from "src/ruta_designada/entities/ruta_designada.entity";
import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Ruta {

    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({type: 'int', unique: true})
    numero_ruta: number;

    @Column({type: 'varchar', length: 250})
    sector: string;

    @Column({type: 'varchar', length: 250})
    nombre: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    //Relación con Ruta Designada
    @OneToMany(() => RutaDesignada, (ruta) => ruta.ruta)
    rutasDesignadas: RutaDesignada[];
}
