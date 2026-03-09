const enrollmentRepository = require("../repositories/enrollment_repository")

async function createEnrollment(body) {

    const enrollmentExists = await enrollmentRepository.findByUserId(body)

    if (enrollmentExists) {
        const error = new Error("User already enrolled")
        error.code = "USER_ALREADY_ENROLLED"
        throw error
    }

    return await enrollmentRepository.create(body)
}

module.exports = { createEnrollment }