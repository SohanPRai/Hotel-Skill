import express from "express";

import {
    createPrescription,
    getMyPrescriptions
} from "../controllers/prescriptionController.js";

import {
    verifyToken
} from "../middleware/authMiddleware.js";

import {
    checkDoctor
} from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post(
    "/create",
    verifyToken,
    checkDoctor,
    createPrescription
);

router.get(
    "/my",
    verifyToken,
    getMyPrescriptions
);

export default router;