import { Router } from "express";
import { createReservation, getReservation } from "../controllers/reservations.controller.js";
import { listInspections, saveInspection } from "../controllers/inspections.controller.js";

const router = Router();

router.post("/", createReservation);
router.get("/:id", getReservation);
router.post("/:id/inspections", saveInspection);
router.get("/:id/inspections", listInspections);

export default router;