import { Router } from "express";
import { UserController } from "./controller";

const router = Router();

router.post("/create-user", UserController.createUser);
router.get("/", UserController.getAllUsers);
router.get("/:id", UserController.getUser);
router.patch("/:id", UserController.updateUser);
router.delete("/:id", UserController.deleteUser);

export const UserRoutes = router;
