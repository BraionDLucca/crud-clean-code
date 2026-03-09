const userRepository = require("../repositories/user_repository")

async function createUser(body) {

    const emailExists = await userRepository.findByEmail(body)

    if (emailExists) {
        const error = new Error("Email already exists")
        error.code = "EMAIL_ALREADY_EXISTS"
        throw error
    }

    return await userRepository.create(body)
}

async function listUsers() {

    const allUsers = await userRepository.findAll()

    if (allUsers.length === 0) {
        throw new Error("No users to list")
    }

    return allUsers
}

async function findUserById(userId) {

    if (isNaN(userId)) {
        const error = new Error("Invalid user id")
        error.code = "INVALID_ID"
        throw error
    }

    const user = await userRepository.findById(userId)

    if (user === null) {

        const error = new Error("User not found")
        error.code = "USER_NOT_FOUND"
        throw error
    }

    console.log(user)
    return user
}

async function findUserWithCoursesById(userId) {

    if (isNaN(userId)) {
        const error = new Error("Invalid user id")
        error.code = "INVALID_ID"
        throw error
    }

    const userAndCourse = await userRepository.findUserWithCoursesById(userId)

    if (userAndCourse === null) {

        const error = new Error("User not found")
        error.code = "USER_NOT_FOUND"
        throw error
    }

    return userAndCourse
}

async function updateById(userId, body) {

    if (isNaN(userId)) {
        const error = new Error("Invalid user id")
        error.code = "INVALID_ID"
        throw error
    }

    const userExists = await userRepository.findById(userId)

    if (userExists === null) {

        const error = new Error("User not found")
        error.code = "USER_NOT_FOUND"
        throw error
    }

    const user = await userRepository.updateById(userId, body)

    return user
}

async function deleteUser(userId) {

    if (isNaN(userId)) {
        const error = new Error("Invalid user id")
        error.code = "INVALID_ID"
        throw error
    }

    const userExists = await userRepository.findById(userId)

    if (userExists === null) {

        const error = new Error("User not found")
        error.code = "USER_NOT_FOUND"
        throw error
    }

    const user = await userRepository.deleteById(userId)

    return user
}

module.exports = { createUser, listUsers, findUserById, findUserWithCoursesById, updateById, deleteUser}