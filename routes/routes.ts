import { Router } from "express";
import { createUserController } from "../infra/controllers/CreateUserController";
import { db } from "../infra/datasource/datasource";
import { FindUserController } from "../infra/controllers/FindUserController";
import { LoginController } from "../infra/controllers/LoginController";

const authRoutes = Router();

authRoutes.get("/", (req, res) => {
  return res.send("welcome to face-auth-api");
});

authRoutes.post("/auth/sign-up", createUserController);
authRoutes.post("/auth/login",LoginController);

export { authRoutes };  