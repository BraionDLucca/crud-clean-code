// === EXPRESS ===
const express = require("express")
const router = express.Router()

// === CONTROLLER ===
const courseController = require("../controllers/course_controller")


// CREATE: Create course
router.post("/", courseController.create)

// READ: List all courses
router.get("/", courseController.getAll)

// READ: Get course by id
router.get("/:id", courseController.getById)

// UPDATE: Update course data by id
router.put("/:id", courseController.update)

// DELETE: Delete course by id
router.delete("/:id", courseController.remove)

module.exports = router