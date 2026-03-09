const userService = require("../services/user_service")

async function create(req, res) {

    try {
        const user = await userService.createUser(req.body)
        res.status(201).json({ "message": "success", "data": user })

    } catch (error) {
        console.error(error)

        if (error.code === "EMAIL_ALREADY_EXISTS") {
            return res.status(400).json({ message: error.message, data: null })
        }

        return res.status(500).json({ message: "Internal error", data: null })
    }
}

async function getAll(req, res) {

    try {
        const allUsers = await userService.listUsers()
        res.status(200).json({ "message": "success", "data": allUsers })

    } catch (error) {
        console.error(error)
        res.status(404).send({ "message": error, "data": null })
    }
}

async function getById(req, res) {

    try {

        const userId = parseInt(req.params.id)

        const user = await userService.findUserById(userId)

        res.status(200).json({ "message": "success", "data": user })

    } catch (error) {

        console.error(error)

        if (error.code === "USER_NOT_FOUND") {
            return res.status(404).json({ message: error.message, data: null })
        }

        if (error.code === "INVALID_ID") {
            return res.status(400).json({ message: error.message, data: null })
        }

        return res.status(500).json({ message: "Internal error", data: null })
    }
}

async function getUserWithCoursesById(req, res) {

    try {

        const userId = parseInt(req.params.id)

        const userAndCourse = await userService.findUserWithCoursesById(userId)

        res.status(200).json({ "message": "success", "data": userAndCourse })

    } catch (error) {

        console.error(error)

        if (error.code === "USER_NOT_FOUND") {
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

        const userId = parseInt(req.params.id)

        const user = await userService.updateById(userId, req.body)

        res.status(200).json({ "message": "success", "data": user })

    } catch (error) {

        console.error(error)

        if (error.code === "USER_NOT_FOUND") {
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

        const userId = parseInt(req.params.id)

        const user = await userService.deleteUser(userId)

        res.status(200).json({ "message": "success", "data": user })

    } catch (error) {

        console.error(error)

        if (error.code === "USER_NOT_FOUND") {
            return res.status(404).json({ message: error.message, data: null })
        }

        if (error.code === "INVALID_ID") {
            return res.status(400).json({ message: error.message, data: null })
        }

        return res.status(500).json({ message: "Internal error", data: null })
    }
}

module.exports = { create, getAll, getById, getUserWithCoursesById, update, remove }