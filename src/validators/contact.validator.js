import { body } from "express-validator";

export const validateContact = [
  body("email")
    .notEmpty()
    .withMessage("Email absent")
    .isEmail()
    .withMessage("Email invalide"),
  body("name").notEmpty().withMessage("Nom requis"),
  body("message").notEmpty().withMessage("Message requis"),
];
