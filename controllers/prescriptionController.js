import {
    createPrescriptionModel,
    getPatientPrescriptionsModel
} from "../models/prescriptionModel.js";

export const createPrescription = (req, res) => {

    const { patient_id, medicine, dosage } = req.body;

    const doctor_id = req.user.id;

    createPrescriptionModel(
        doctor_id,
        patient_id,
        medicine,
        dosage,
        (err) => {

            if (err) {
                return res.json({
                    message: "Error"
                });
            }

            res.json({
                message: "Prescription Added"
            });
        }
    );
};

export const getMyPrescriptions = (req, res) => {

    const patient_id = req.user.id;

    getPatientPrescriptionsModel(
        patient_id,
        (err, rows) => {

            res.json(rows);
        }
    );
};