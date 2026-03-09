const prisma = require("../database/adapter")

async function create(body) {

    return await prisma.course.create({
        data: {
            title: body.title,
            description: body.description,
            workload: body.workload
        }
    })
}

async function findAll() {

    return await prisma.course.findMany()
}

async function findById(courseId) {

    return await prisma.course.findUnique({
        where: { id: courseId },
    })
}

async function updateById(courseId, body) {

    return await prisma.course.update({
        where: { id: courseId },
        data: {
            title: body.title,
            description: body.description,
            workload: body.workload
        }
    })
}

async function deleteById(courseId) {
    
    return await prisma.course.delete({
        where: { id: courseId }
    })
}

module.exports = { create, findAll, findById, updateById, deleteById }