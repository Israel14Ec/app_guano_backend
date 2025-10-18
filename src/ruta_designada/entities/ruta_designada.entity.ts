import { Lectura } from 'src/lecturas/entities/lectura.entity';
import { Propietario } from 'src/propietarios/entities/propietario.entity';
import { Ruta } from 'src/ruta/entities/ruta.entity';
import { User } from 'src/users/entities/user.entity';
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

export enum EstadoRuta {
  COMPLETO = 'completo',
  PENDIENTE = 'pendiente',
}

@Entity('ruta_designada')
export class RutaDesignada {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'int4' })
  orden: number;

  @Column({ type: 'varchar', length: 250 })
  cuenta: string;

  @Column({ type: 'decimal' })
  lectura: number;

  @Column({ type: 'date' })
  fecha: string;

  @Column({ type: 'enum', enum: EstadoRuta, default: EstadoRuta.PENDIENTE })
  estado: EstadoRuta;

  //Relación con user
  @ManyToOne(() => User, (user) => user.rutasDesignadas)
  @JoinColumn({ name: 'id_user' })
  user: User;

  //Relación con propietario
  @ManyToOne(() => Propietario, (propietario) => propietario.rutasDesignadas)
  @JoinColumn({ name: 'id_propietario' })
  propietario: Propietario;

  //Relación con ruta
  @ManyToOne(() => Ruta, (ruta) => ruta.rutasDesignadas)
  @JoinColumn({ name: 'id_ruta' })
  ruta: Ruta;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  //Relación inversa como lectura
  @OneToMany(() => Lectura, (lectura) => lectura.rutaDesignada)
  lecturaEntity: Lectura[];
}
