// === PRISMA ===
const prisma = require("./database/adapter")

// === EXPRESS ===
const express = require("express")

const app = express()
const PORT = 8080

// Connects with database and starts server
async function startServer() {

    try {
        await prisma.$connect()
        console.log("Connected with database successfully!")

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`)
        })

    } catch (error) {
        console.error(error)
        process.exit(1) // Shuts down server
    }
}

startServer()

// Middleware para receber JSON adequadamente
app.use(express.json())

// === Importing and defining routes ==

// user_route
const user_route = require("./routes/user_route")
app.use("/users", user_route)

// course_route
const course_route = require("./routes/course_route")
app.use("/courses", course_route)

// enrollment_route
const enrollment_route = require("./routes/enrollment_route")
app.use("/enrollments", enrollment_route)