import express from "express";
import {
  getClinicalTrials,
  getPublications,
} from "../controllers/data.controller.js";

const router = express.Router();

router.get("/clinical-trials", getClinicalTrials);
router.get("/publications", getPublications);

export default router;
