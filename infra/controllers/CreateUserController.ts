import { CreateUserusecase } from "../facturies/conetions";
import { FindUserController } from "./FindUserController";

export async function createUserController(
  req: any,
  res: any
) {
  try {
    const { name, email, descriptor } = req.body;

    if (!name || !email || !descriptor) {
      return res.status(400).json({
        message: "Missing required fields"
      });
    }

    const userExists = await FindUserController(email);

    if (userExists) {
      return res.status(409).json({
        message: "User already exists"
      });
    }

    const user = await CreateUserusecase.execute(
      name,
      email,
      descriptor
    );

    return res.status(201).json({
      message: "User created successfully",
      data: user
    });

  } catch (error: any) {
    console.error(error);

    return res.status(500).json({
      message: "Error creating user",
      error: error.message
    });
  }
}