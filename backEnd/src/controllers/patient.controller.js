// src/controllers/patientController.js
import prisma from "../prismaClient.js";

// ✅ Create Patient
export const createPatient = async (req, res) => {
  try {
    const { fullName, bio, conditions, location } = req.body;

    if (!fullName) {
      return res
        .status(400)
        .json({ success: false, message: "Full name is required" });
    }

    const newPatient = await prisma.patient.create({
      data: {
        name: fullName,
        bio,
        interests: conditions, //
        location,
      },
    });

    res.status(201).json({ success: true, data: newPatient });
  } catch (error) {
    console.error("❌ Error creating patient:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ✅ Get All Patients
export const getAllPatients = async (req, res) => {
  try {
    const patients = await prisma.patient.findMany();
    res.json({ success: true, data: patients });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Error fetching patients" });
  }
};

export const getPatientById = async (req, res) => {
  try {
    const { id } = req.params; // get id from URL (e.g. /api/patients/:id)

    const patient = await prisma.patient.findUnique({
      where: { id: Number(id) }, // Prisma expects a number if your schema uses Int
    });

    if (!patient) {
      return res
        .status(404)
        .json({ success: false, message: "Patient not found" });
    }

    res.json({ success: true, data: patient });
  } catch (error) {
    console.error("Error fetching patient:", error);
    res
      .status(500)
      .json({ success: false, message: "Error fetching patient details" });
  }
};
