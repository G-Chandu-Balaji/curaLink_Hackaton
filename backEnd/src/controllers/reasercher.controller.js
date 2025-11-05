// src/controllers/researcherController.js
import prisma from "../prismaClient.js";

// ✅ Create Researcher
export const createResearcher = async (req, res) => {
  try {
    const {
      name,
      bio,
      credentials,
      institution,
      specialties,
      interests,
      orcid,
      researchGateProfile,
    } = req.body;

    const newResearcher = await prisma.researcher.create({
      data: {
        name,
        bio,
        credentials,
        institution,
        specialties,
        interests,
        orcid,
        researchGateProfile,
      },
    });

    res.status(201).json({ success: true, data: newResearcher });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ success: false, message: "Failed to create researcher" });
  }
};

// ✅ Get All Researchers
export const getAllResearchers = async (req, res) => {
  try {
    const researchers = await prisma.researcher.findMany();
    res.json({ success: true, data: researchers });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Error fetching researchers" });
  }
};

// ✅ Get Researcher by ID
export const getResearcherById = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate ID
    if (!id) {
      return res
        .status(400)
        .json({ success: false, message: "Researcher ID is required" });
    }

    // Fetch researcher by ID
    const researcher = await prisma.researcher.findUnique({
      where: { id: Number(id) }, // or id if string type in DB
    });

    if (!researcher) {
      return res
        .status(404)
        .json({ success: false, message: "Researcher not found" });
    }

    res.json({ success: true, data: researcher });
  } catch (error) {
    console.error("Error fetching researcher by ID:", error);
    res
      .status(500)
      .json({ success: false, message: "Error fetching researcher by ID" });
  }
};
