// === EXPRESS ===
const express = require("express")
const router = express.Router()

// === CONTROLLER ===
const userController = require("../controllers/user_controller")


// CREATE: Create user
router.post("/", userController.create)

// READ: List all users
router.get("/", userController.getAll)

// READ: Get user by id
router.get("/:id", userController.getById)

// READ: List all users and enrolled courses
router.get("/:id/courses", userController.getUserWithCoursesById)

// UPDATE: Update user data by id
router.put("/:id", userController.update)

// DELETE: Delete user by id
router.delete("/:id", userController.remove)

module.exports = router