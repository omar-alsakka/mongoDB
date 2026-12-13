const express = require('express');
const controller = require('../controllers/logs.controller');
const asyncHandler = require('../asyncHandler');

const router = express.Router();

router.post('/', asyncHandler(controller.insertLog));

module.exports = router;
