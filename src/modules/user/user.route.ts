import { NextFunction, Request, Response, Router } from "express";
import { UserController } from "./user.controller";
import { User } from "./user.model";

const router = Router();
router.post("/", UserController.createUser);
router.get("/:id", async (req: Request, res: Response, next: NextFunction) => {
  const user = await User.findById(req.params.id);
  res.status(200).json(user);
});
export const UserRoutes = router;
