import * as AuthService from "../services/auth.service.js";

export const login = async (req, res, next) => {
  //const { email, password } = req.body;

  const token = await AuthService.loginUser(req.body);

  return res.json({ token });
};
