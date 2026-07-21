import { body, param } from "express-validator";

export const validateProjectBody = [
  body("title")
    .notEmpty()
    .withMessage("Le champ titre est requis")
    .isLength({ min: 2, max: 150 })
    .withMessage(
      "Le titre doit contenir 2 caractères au minimum et 150 caractères au maximum",
    ),
  body("description")
    .isLength({ max: 2000 })
    .withMessage("La description doit 2000 caractères au maximum"),
  body("tech_stack")
    .isLength({ max: 255 })
    .withMessage("La description doit 255 caractères au maximum"),
  ,
  body("github_url")
    .isURL()
    .withMessage("Le lien github n'est pas au bon format"),
  body("demo_url")
    .isURL()
    .withMessage("Le lien de la demo n'est pas au bon format"),
  body("image_url")
    .optional({ values: "falsy" })
    .isURL()
    .withMessage("Le lien de l'image n'est pas au bon format"),
];

export const validateProjectId = [
  param("id")
    .isInt({ min: 1 })
    .withMessage("L'id n'est pas un nombre entier positif"),
];
