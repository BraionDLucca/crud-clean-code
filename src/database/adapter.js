require("dotenv").config();
const { PrismaClient } = require("../../generated/prisma");

const { PrismaMariaDb } = require("@prisma/adapter-mariadb");

// Adapter for connecting Prisma with MySQL
const adapter = new PrismaMariaDb({
    host: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME,
    connectionLimit: 5,
    allowPublicKeyRetrieval: true,
});

// PrismaClient instanciation to use it's methods on the API
const prisma = new PrismaClient({ adapter })

module.exports = prisma