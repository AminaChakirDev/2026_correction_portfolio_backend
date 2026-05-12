import { Router } from "express";
import { validateAuth } from "../validators/auth.validator.js";
import * as AuthController from "../controllers/auth.controller.js";
import validate from "../middlewares/validate.middleware.js";

const router = Router();

router.post("/login", validateAuth, validate, AuthController.login);

export default router;
