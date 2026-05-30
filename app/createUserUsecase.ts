import { CreateUserRepository } from "../domain/repositories/createUserRepository";

export class CreateUserUsecase {
    public createuserRepository: CreateUserRepository;
    constructor(createUserRepository: CreateUserRepository) {
        this.createuserRepository = createUserRepository;
    }

    async execute(name: string, email: string, descriptor: string) {
        try {
            const response = await this.createuserRepository.create(name, email, descriptor);
            return response;
        } catch (error:any) {
            throw new Error(error);
        }
    }
}