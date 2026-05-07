import db from "../config/db.js";

export const createPrescriptionModel = (
    doctor_id,
    patient_id,
    medicine,
    dosage,
    callback
) => {

    db.run(
        `INSERT INTO prescriptions
        (doctor_id, patient_id, medicine, dosage)
        VALUES(?,?,?,?)`,
        [doctor_id, patient_id, medicine, dosage],
        callback
    );
};

export const getPatientPrescriptionsModel = (
    patient_id,
    callback
) => {

    db.all(
        `SELECT * FROM prescriptions
         WHERE patient_id = ?`,
        [patient_id],
        callback
    );
};