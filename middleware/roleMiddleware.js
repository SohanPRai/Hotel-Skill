export const checkDoctor = (
    req,
    res,
    next
) => {

    if (req.user.role !== "doctor") {

        return res.json({
            message: "Only Doctor Allowed"
        });
    }

    next();
};