import { UsersEntity } from "../entities/users";

export interface findUserRepository {
    findUser(email: string): Promise<UsersEntity>
}