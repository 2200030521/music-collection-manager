import express from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { roleMiddleware } from "../../middleware/role.middleware";
import * as userController from "./user.controller";

const router = express.Router();


router.use(authMiddleware, roleMiddleware(["superadmin"]));

router.post("/", userController.createAdmin);
router.get("/", userController.getAdmins);
router.patch("/:id/toggle", userController.toggleAdmin);
router.delete("/:id", userController.deleteAdmin);
router.put("/:id", userController.updateUser);
router.get("/:id", userController.getUserById);
export default router;