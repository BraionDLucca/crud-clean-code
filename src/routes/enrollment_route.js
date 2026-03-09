// === EXPRESS ===
const express = require("express")
const router = express.Router()

// === CONTROLLER ===
const enrollmentController = require("../controllers/enrollment_controller")


// CREATE: Create enrollment
router.post("/", enrollmentController.create)

module.exports = router