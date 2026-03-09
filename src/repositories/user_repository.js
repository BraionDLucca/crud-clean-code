const prisma = require("../database/adapter")

async function create(body) {

    return await prisma.user.create({
        data: {
            name: body.name,
            email: body.email
        }
    })
}

async function findAll() {

    return await prisma.user.findMany()
}

async function findById(userId) {

    return await prisma.user.findUnique({
        where: { id: userId },
    })
}

async function findUserWithCoursesById(userId) {
    return await prisma.user.findUnique({
        where: { id: userId },
        include: {
            enrollment: {
                include: {
                    course: true
                }
            }
        }
    })
}

async function findByEmail(body) {

    return await prisma.user.findUnique({
        where: { email: body.email },
    })
}

async function updateById(userId, body) {

    return await prisma.user.update({
        where: { id: userId },
        data: {
            name: body.name,
            email: body.email
        }
    })
}

async function deleteById(userId) {

    return await prisma.user.delete({
        where: { id: userId }
    })
}

module.exports = { create, findAll, findById, findUserWithCoursesById, findByEmail, updateById, deleteById }