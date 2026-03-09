const courseService = require("../services/course_service")

async function create(req, res) {

    try {
        const course = await courseService.createCourse(req.body)
        res.status(201).json({ "message": "success", "data": course })

    } catch (error) {
        console.error(error)

        return res.status(500).json({ message: "Internal error", data: null })
    }
}

async function getAll(req, res) {

    try {
        const allCourses = await courseService.listCourses()
        res.status(200).json({ "message": "success", "data": allCourses })

    } catch (error) {
        console.error(error)
        res.status(404).send({ "message": error.message, "data": null })
    }
}

async function getById(req, res) {

    try {

        const courseId = parseInt(req.params.id)

        const course = await courseService.findCourseById(courseId)

        res.status(200).json({ "message": "success", "data": course })

    } catch (error) {

        console.error(error)

        if (error.code === "COURSE_NOT_FOUND") {
            return res.status(404).json({ message: error.message, data: null })
        }

        if (error.code === "INVALID_ID") {
            return res.status(400).json({ message: error.message, data: null })
        }

        return res.status(500).json({ message: "Internal error", data: null })
    }
}

async function update(req, res) {

    try {

        const courseId = parseInt(req.params.id)

        const course = await courseService.updateById(courseId, req.body)

        res.status(200).json({ "message": "success", "data": course })

    } catch (error) {

        console.error(error)

        if (error.code === "COURSE_NOT_FOUND") {
            return res.status(404).json({ message: error.message, data: null })
        }

        if (error.code === "INVALID_ID") {
            return res.status(400).json({ message: error.message, data: null })
        }

        return res.status(500).json({ message: "Internal error", data: null })
    }
}

async function remove(req, res) {

    try {

        const courseId = parseInt(req.params.id)

        const course = await courseService.deleteCourse(courseId)

        res.status(200).json({ "message": "success", "data": course })

    } catch (error) {

        console.error(error)

        if (error.code === "COURSE_NOT_FOUND") {
            return res.status(404).json({ message: error.message, data: null })
        }

        if (error.code === "INVALID_ID") {
            return res.status(400).json({ message: error.message, data: null })
        }

        return res.status(500).json({ message: "Internal error", data: null })
    }
}

module.exports = { create, getAll, getById, update, remove }