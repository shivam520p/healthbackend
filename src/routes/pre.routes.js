import { Router } from "express";
import { getAllPrescriptions, uploadPrescription } from "../controllers/prescription.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
import { upload } from "../middleware/multer.middleware.js";

export const presRoutes = Router();

presRoutes.post(
    "/upload-prescription",
    authMiddleware,
    upload.single("file"),
    uploadPrescription
);

presRoutes.get("/get-all-prescription", authMiddleware, getAllPrescriptions);

