const express = require('express');
const controller = require('../controllers/collection.controller');
const asyncHandler = require('../asyncHandler');

const router = express.Router();

router.post('/books/index', asyncHandler(controller.createBookTitleIndex));
router.post('/logs/capped', asyncHandler(controller.createCappedLogs));
router.post('/authors', asyncHandler(controller.insertAuthor));
router.post('/books', asyncHandler(controller.createBooksCollection));

module.exports = router;
