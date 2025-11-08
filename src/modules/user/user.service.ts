import bcryptjs from "bcryptjs";
import { IUser } from "./user.interface";
import { User } from "./user.model";
import { envVars } from "../../config/env";

const createUser = async (user: IUser) => {
  const hashedPassword = await bcryptjs.hash(
    user.password,
    Number(envVars.BCRYPT_SALT_ROUND)
  );
  const result = await User.create({ ...user, password: hashedPassword });
  return result;
};

export const UserService = {
  createUser,
};
