const express = require('express');

const router = express.Router();

const authController = require('../controllers/auth.controller')
router.post("/create-user", authController)

module.exports = router