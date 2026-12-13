import { Router } from "express";
import authenticateUser from "../middlewares/authMiddleware.js";
import {
  createTaskSchema,
  updateTaskSchema,
} from "../validation/tasksValidators.js";
import validateRequest from "../middlewares/requestMiddleware.js";
import {
  getAllTasks,
  getSingleTask,
  createTasks,
  updateTasks,
  deleteTasks,
} from "../controllers/taskControllers.js";

const route = Router();

route.use(authenticateUser);

route.get("/", getAllTasks);
route.get("/:id", getSingleTask);
route.post("/", validateRequest(createTaskSchema), createTasks);
route.put("/:id", validateRequest(updateTaskSchema), updateTasks);
route.delete("/:id", deleteTasks);

export default route;
