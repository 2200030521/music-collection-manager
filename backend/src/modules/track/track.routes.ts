import express from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import * as trackController from "./track.controller";

const router = express.Router();

router.use(authMiddleware); 

router.post("/", trackController.createTrack);
router.get("/", trackController.getTracks);
router.get("/:id", trackController.getTrackById);
router.put("/:id", trackController.updateTrack);
router.delete("/:id", trackController.deleteTrack);
router.patch("/:id/favourite", trackController.toggleFavourite);

export default router;