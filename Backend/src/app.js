const express = require('express');
const cookieParser = require('cookie-parser');

const app = express();
app.use(express.json());
app.use(cookieParser());

const authRoutes = require('./routes/auth.route');
app.use("/api/auth", authRoutes)    // Prefix for auth routes

module.exports = app