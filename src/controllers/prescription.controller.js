import fs from "fs";
import Prescription from "../models/prescriptionSchema.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";

export const uploadPrescription = async (req, res) => {
    try {
        const userId = req.user._id;
        const link = req.body?.link;
        if (link) {
            const prescription = await Prescription.create({
                userId,
                fileUrl: link,
                type: "link",
            });
            return res.status(201).json({
                success: true,
                message: "Prescription link saved successfully",
                data: prescription,
            });
        }
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "File or link is required",
            });
        }
        const localFilePath = req.file.path;
        const uploadedFile = await uploadOnCloudinary(localFilePath);
        if (!uploadedFile) {
            return res.status(500).json({
                success: false,
                message: "Cloudinary upload failed",
            });
        }
        const fileType =
            uploadedFile.resource_type === "raw" ? "pdf" : "image";
        const prescription = await Prescription.create({
            userId,
            fileUrl: uploadedFile.secure_url,
            type: fileType,
        });
        return res.status(201).json({
            success: true,
            message: "Prescription uploaded successfully",
            data: prescription,
        });
    } catch (error) {
        if (req.file?.path && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
        console.error("Prescription Upload Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

export const getAllPrescriptions = async (req, res) => {
    try {
        const userId = req.user._id;
        const prescriptions = await Prescription.find({ userId })
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: prescriptions.length,
            data: prescriptions,
        });
    } catch (error) {
        console.error("Get Prescriptions Error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch prescriptions",
        });
    }
};
