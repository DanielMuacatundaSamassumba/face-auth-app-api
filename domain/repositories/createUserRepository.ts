
import { UsersEntity } from "./../entities/users";
export interface CreateUserRepository  {
      create(name:string, email:string, descriptor:string): Promise<UsersEntity>;
}