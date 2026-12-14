import { Router } from "express";
import registerSchema from "../validation/usersValidators.js";
import validateRequest from "../middlewares/requestMiddleware.js";
import { register, login, logout } from "../controllers/authControllers.js";

const route = Router();
route.post("/register", validateRequest(registerSchema), register);
route.post("/login", login);
route.post("/logout", logout);

export default route;
