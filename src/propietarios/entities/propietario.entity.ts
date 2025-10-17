import { RutaDesignada } from 'src/ruta_designada/entities/ruta_designada.entity';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';

@Entity()
export class Propietario {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 250 })
  propietario: string;

  @Column({ type: 'varchar', length: 10 })
  numero_identificacion: string;

  @Column({ type: 'varchar', length: 250 })
  clave_catastral: string;

  @Column({ type: 'varchar', length: 250 })
  direccion: string;

  @Column({ type: 'varchar', length: 10 })
  numero_medidor: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  //Relación con ruta designada
  @OneToMany(() => RutaDesignada, (designada) => designada.propietario)
  rutasDesignadas: RutaDesignada[];
}
