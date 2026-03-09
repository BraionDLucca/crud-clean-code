const courseRepository = require("../repositories/course_repository")

async function createCourse(body) {

    return await courseRepository.create(body)
}

async function listCourses() {

    const allCourses = await courseRepository.findAll()

    if (allCourses.length === 0) {
        throw new Error("No courses to list")
    }

    return allCourses
}

async function findCourseById(courseId) {

    if (isNaN(courseId)) {
        const error = new Error("Invalid course id")
        error.code = "INVALID_ID"
        throw error
    }

    const course = await courseRepository.findById(courseId)

    if (course === null) {

        const error = new Error("Course not found")
        error.code = "COURSE_NOT_FOUND"
        throw error
    }

    console.log(course)
    return course
}

async function updateById(courseId, body) {

    if (isNaN(courseId)) {
        const error = new Error("Invalid course id")
        error.code = "INVALID_ID"
        throw error
    }

    const courseExists = await courseRepository.findById(courseId)

    if (courseExists === null) {

        const error = new Error("Course not found")
        error.code = "COURSE_NOT_FOUND"
        throw error
    }

    const course = await courseRepository.updateById(courseId, body)

    return course
}

async function deleteCourse(courseId) {

    if (isNaN(courseId)) {
        const error = new Error("Invalid course id")
        error.code = "INVALID_ID"
        throw error
    }

    const courseExists = await courseRepository.findById(courseId)

    if (courseExists === null) {

        const error = new Error("Course not found")
        error.code = "COURSE_NOT_FOUND"
        throw error
    }

    const course = await courseRepository.deleteById(courseId)

    return course
}

module.exports = { createCourse, listCourses, findCourseById, updateById, deleteCourse}