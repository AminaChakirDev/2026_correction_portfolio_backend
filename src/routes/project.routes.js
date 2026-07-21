import { Router } from "express";
import * as ProjectController from "../controllers/project.controller.js";
import * as ProjectValidator from "../validators/project.validator.js";
import validate from "../middlewares/validate.middleware.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/authorize.middleware.js";

const router = Router();

router.get("/", ProjectController.getAllProjects);
router.get(
  "/:id",
  ProjectValidator.validateProjectId,
  validate,
  ProjectController.getProjectById,
);
router.post(
  "/",
  authenticate,
  authorize("admin"),
  ProjectValidator.validateProjectBody,
  validate,
  ProjectController.createProject,
);
router.put(
  "/:id",
  authenticate,
  authorize("admin"),
  ProjectValidator.validateProjectBody,
  ProjectValidator.validateProjectId,
  validate,
  ProjectController.updateProject,
);
router.delete(
  "/:id",
  authenticate,
  authorize("admin"),
  ProjectValidator.validateProjectId,
  validate,
  ProjectController.deleteProject,
);

export default router;
