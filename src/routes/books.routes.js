const express = require('express');
const controller = require('../controllers/books.controller');
const asyncHandler = require('../asyncHandler');

const router = express.Router();

router.post('/batch', asyncHandler(controller.insertBooksBatch));
router.patch('/Future', asyncHandler(controller.updateFutureBook));
router.get('/title', asyncHandler(controller.findBookByTitle));
router.get('/year', asyncHandler(controller.findBooksByYearRange));
router.get('/genre', asyncHandler(controller.findBooksByGenre));
router.get('/skip-limit', asyncHandler(controller.findBooksSkipLimit));
router.get('/year-integer', asyncHandler(controller.findBooksWithIntegerYear));
router.get('/exclude-genres', asyncHandler(controller.findBooksExcludingGenres));
router.delete('/before-year', asyncHandler(controller.deleteBooksBeforeYear));
router.get('/aggregate1', asyncHandler(controller.aggregateBooksAfter2000));
router.get('/aggregate2', asyncHandler(controller.aggregateBookSummary));
router.get('/aggregate3', asyncHandler(controller.aggregateUnwindGenres));
router.get('/aggregate4', asyncHandler(controller.aggregateBooksWithLogs));
router.post('/', asyncHandler(controller.insertBook));

module.exports = router;
