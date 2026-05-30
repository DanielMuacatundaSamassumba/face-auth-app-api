import { CreateUserUsecase } from "../../app/createUserUsecase";
import { CreateUserRepositoryImp } from "../repositories/CreateUserRepositoryImp";


const createRepository = new CreateUserRepositoryImp();
const CreateUserusecase = new CreateUserUsecase(createRepository);

export { CreateUserusecase }