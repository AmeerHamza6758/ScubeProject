import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
@Entity()
export class Subscription {
  @PrimaryGeneratedColumn()
 id : number;
 
@Column()
UserEmails: string;
}
