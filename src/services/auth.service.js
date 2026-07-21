import * as UserModel from "../models/user.model.js";
import AppError from "../errors/AppError.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const loginUser = async ({ email, password }) => {
  const user = await UserModel.findByEmail(email);

  if (!user) {
    throw new AppError("Email ou mot de passe incorrect", 401);
  }

  const isValid = await bcrypt.compare(password, user.password);

  if (!isValid) {
    throw new AppError("Email ou mot de passe incorrect", 401);
  }

  const token = jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "24h",
    },
  );

  return token;
};
