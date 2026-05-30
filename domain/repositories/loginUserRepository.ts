import { UsersEntity } from "../entities/users";

export interface loginUserRepository {
   login(email: string, password: string): Promise<UsersEntity> 
}