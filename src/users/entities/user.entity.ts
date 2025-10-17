import { RutaDesignada } from "src/ruta_designada/entities/ruta_designada.entity";
import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn} from "typeorm";

@Entity()
export class User {

   @PrimaryGeneratedColumn('uuid') 
    id: string;
    
    @Column({type: 'varchar', length: 250})
    name: string;

    @Column({type: 'varchar', length: 250})
    last_name: string;

    @Column({type: 'varchar', length: 250})
    email: string;

    @Column({type: 'varchar', length: 250})
    password: string;

    @Column({type: 'varchar', length: 250, nullable: true})
    reset_token: string;

    @CreateDateColumn()
    createdAt : Date;

    @UpdateDateColumn()
    updatedAt : Date;


    //Relación con ruta designada
    @OneToMany(() => RutaDesignada, (designada) => designada.user)
    rutasDesignadas: RutaDesignada[];
}
