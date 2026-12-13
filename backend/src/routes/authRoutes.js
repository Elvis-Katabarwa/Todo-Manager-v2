import { Router } from "express";
import registerSchema from "../validation/usersValidators.js";
import validateRequest from "../middlewares/requestMiddleware.js";
import { register } from "../controllers/authControllers.js";

const route = Router();
route.post("/register", validateRequest(registerSchema), register);
// route.post("/login", loginController);
// route.post("/logout", logoutController);
//

export default route;
