import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import patientRoutes from "./src/routes/patient.route.js";
import researcherRoutes from "./src/routes/reasercher.route.js";
import dataFetching from "./src/routes/data.route.js";

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());

// API routes
app.use("/api/patients", patientRoutes);
app.use("/api/researchers", researcherRoutes);
app.use("/api/data", dataFetching);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
