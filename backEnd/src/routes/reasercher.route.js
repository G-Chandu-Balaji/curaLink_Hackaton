import express from "express";
import {
  createResearcher,
  getAllResearchers,
  getResearcherById,
} from "../controllers/reasercher.controller.js";

const router = express.Router();

router.get("/", getAllResearchers);
router.get("/:id", getResearcherById);

router.post("/", createResearcher);

export default router;
