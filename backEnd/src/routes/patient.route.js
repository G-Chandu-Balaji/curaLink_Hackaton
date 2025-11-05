import express from "express";
import {
  createPatient,
  getAllPatients,
  getPatientById,
} from "../controllers/patient.controller.js";

const router = express.Router();

router.get("/", getAllPatients);
router.get("/:id", getPatientById);

router.post("/", createPatient);

export default router;
