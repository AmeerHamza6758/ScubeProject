import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class ContactForm{
    @PrimaryGeneratedColumn()
    id:number

    @Column({nullable:false})
    full_name:string
    
    @Column()
    email:string

    @Column({nullable:false})
    phone_no:number

    @Column({nullable:false})
    subject:string

    @Column()
    description:string
}