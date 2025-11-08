import { NextFunction, Request, Response } from "express";
import AppError from "../errorHelper/AppError";

import { JwtPayload } from "jsonwebtoken";
import { envVars } from "../config/env";
import { User } from "../modules/user/user.model";
import httpStatus from "http-status-codes";

import { verifyToken } from "../utils/jwt";
export const auth =
  () =>
  async (req: Request & { user?: any }, res: Response, next: NextFunction) => {
    const accessToken = req.cookies.accessToken;
    try {
      if (!accessToken) {
        throw new AppError(403, "jwt expired");
      }

      const verifiedToken = verifyToken(
        accessToken,
        envVars.JWT_ACCESS_SECRET
      ) as JwtPayload;

      const isUserExists = await User.findOne({
        email: verifiedToken.email,
      });

      if (!isUserExists) {
        throw new AppError(httpStatus.BAD_REQUEST, "User does not exist");
      }
      req.user = verifiedToken;

      next();
    } catch (error) {
      next(error);
    }
  };
