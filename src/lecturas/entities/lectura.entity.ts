import { LecturaDetalle } from 'src/lectura_detalle/entities/lectura_detalle.entity';
import { RutaDesignada } from 'src/ruta_designada/entities/ruta_designada.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class Lectura {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'decimal' })
  lectura_inicial: number;

  @Column({ type: 'decimal' })
  lectura_actual: number;

  @Column({ type: 'decimal' })
  consumo: number;

  @Column({ type: 'decimal' })
  promedio_consumo: number;

  @Column({ type: 'int' })
  orden_lectura: number;

  @Column({ type: 'varchar', length: 20 })
  numero_cuenta: string;

  @Column({ type: 'varchar', length: 16 })
  clave_catastral: string;

  @Column({ type: 'varchar', length: 250 })
  propietario: string;

  @Column({ type: 'varchar', length: 10 })
  identificacion: string;

  @Column({ type: 'varchar', length: 10 })
  numero_medidor: string;

  //Relación
  @ManyToOne(() => RutaDesignada, (ruta) => ruta.lecturaEntity)
  @JoinColumn({ name: 'id_ruta_designada' })
  rutaDesignada: RutaDesignada;

  //Relación con lectura_detalle
  @OneToMany(() => LecturaDetalle, (detalle) => detalle.lectura)
  lecturaDetalle: LecturaDetalle[]

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
