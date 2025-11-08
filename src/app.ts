/* eslint-disable @typescript-eslint/no-unused-vars */
import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import router from "./routes";
import { globalErrorHandler } from "./middlewares/globalErrorHandler";
import cookieParser from "cookie-parser";
import { envVars } from "./config/env";
const app = express();
app.use(cookieParser());
app.use(express.json());
app.use(
  cors({
    origin: [envVars.FRONTEND_URL],
    credentials: true,
  })
);

app.use("/api/v1", router);

app.get("/", (req: Request, res: Response, next: NextFunction) => {
  res.status(200).json({
    message: "Welcome to parcel delivery system backend",
  });
});

app.use(globalErrorHandler);

export default app;
