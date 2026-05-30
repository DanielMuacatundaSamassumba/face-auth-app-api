import { UsersEntity } from "../../domain/entities/users";
import { CreateUserRepository } from "../../domain/repositories/createUserRepository";
import { db } from "../datasource/datasource";

 

 export class CreateUserRepositoryImp  implements CreateUserRepository{
    async create(name: string, email: string, descriptor: string): Promise<UsersEntity> {
           const response  = await db.users.create({
            data:{
                name:name,
                email:email,
                descriptor:descriptor   
            } 
           })

         return new UsersEntity(response.name, response.email, response.descriptor);
     }
 
 }