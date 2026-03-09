const prisma = require("../database/adapter")

async function create(body) {

    return await prisma.enrollment.create({
        data: {
            user_id: body.user_id,
            course_id: body.course_id
        }
    })
}

async function findByUserId(body) {

    return await prisma.enrollment.findFirst({
        where: { user_id: body.user_id },
    })
}

module.exports = { create, findByUserId }