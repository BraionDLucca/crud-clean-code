const enrollmentService = require("../services/enrollment_service")

async function create(req, res) {

    try {
        const enrollment = await enrollmentService.createEnrollment(req.body)
        res.status(201).json({ "message": "success", "data": enrollment })

    } catch (error) {
        console.error(error)

        if (error.code === "USER_ALREADY_ENROLLED") {
            return res.status(400).json({ message: error.message, data: null })
        }

        return res.status(500).json({ message: "Internal error", data: null })
    }
}

module.exports = { create }