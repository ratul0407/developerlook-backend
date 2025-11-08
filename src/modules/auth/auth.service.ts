import { IUser } from "../user/user.interface";
import bcryptjs from "bcryptjs";
import { User } from "../user/user.model";
import { createUserTokens } from "../../utils/userTokens";
const login = async (user: Partial<IUser>) => {
  const userExists = await User.findOne({ email: user.email });
  if (!userExists) {
    throw new Error("User not found");
  }
  const matchedPassword = await bcryptjs.compare(
    user.password as string,
    userExists.password
  );
  if (!matchedPassword) {
    throw new Error("Invalid password");
  }
  const { accessToken, refreshToken } = createUserTokens(userExists);
  return {
    accessToken,
    refreshToken,
  };
};

export const AuthService = {
  login,
};
