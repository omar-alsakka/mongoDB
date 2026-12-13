const { Int32 } = require('mongodb');
const { getDB } = require('../config/db');

const books = () => getDB().collection('books');

function bookWithIntegerYear(book) {
  if (Number.isInteger(book.year)) return { ...book, year: new Int32(book.year) };
  return book;
}

async function insertBook(req, res) {
  const result = await books().insertOne(bookWithIntegerYear(req.body));
  return res.json(result);
}

async function insertBooksBatch(req, res) {
  if (!Array.isArray(req.body) || req.body.length < 3) {
    return res.status(400).json({ error: 'Request body must be an array with at least three books.' });
  }
  const result = await books().insertMany(req.body.map(bookWithIntegerYear));
  return res.json(result);
}

async function updateFutureBook(req, res) {
  const result = await books().updateOne({ title: 'Future' }, { $set: { year: new Int32(2022) } });
  return res.json(result);
}

async function findBookByTitle(req, res) {
  const book = await books().findOne({ title: req.query.title });
  return res.json(book);
}

async function findBooksByYearRange(req, res) {
  const from = Number(req.query.from);
  const to = Number(req.query.to);
  if (!Number.isFinite(from) || !Number.isFinite(to)) {
    return res.status(400).json({ error: 'Provide numeric from and to query parameters.' });
  }
  return res.json(await books().find({ year: { $gte: from, $lte: to } }).toArray());
}

async function findBooksByGenre(req, res) {
  return res.json(await books().find({ genres: req.query.genre }).toArray());
}

async function findBooksSkipLimit(req, res) {
  const result = await books().find().sort({ year: -1 }).skip(2).limit(3).toArray();
  return res.json(result);
}

async function findBooksWithIntegerYear(req, res) {
  return res.json(await books().find({ year: { $type: 'int' } }).toArray());
}

async function findBooksExcludingGenres(req, res) {
  const result = await books().find({ genres: { $nin: ['Horror', 'Science Fiction'] } }).toArray();
  return res.json(result);
}

async function deleteBooksBeforeYear(req, res) {
  const year = Number(req.query.year);
  if (!Number.isFinite(year)) return res.status(400).json({ error: 'Provide a numeric year query parameter.' });
  return res.json(await books().deleteMany({ year: { $lt: year } }));
}

async function aggregateBooksAfter2000(req, res) {
  const result = await books().aggregate([
    { $match: { year: { $gt: 2000 } } },
    { $sort: { year: -1 } }
  ]).toArray();
  return res.json(result);
}

async function aggregateBookSummary(req, res) {
  const result = await books().aggregate([
    { $match: { year: { $gt: 2000 } } },
    { $project: { _id: 0, title: 1, author: 1, year: 1 } }
  ]).toArray();
  return res.json(result);
}

async function aggregateUnwindGenres(req, res) {
  const result = await books().aggregate([
    { $unwind: '$genres' },
    { $project: { _id: 0, title: 1, genres: 1 } }
  ]).toArray();
  return res.json(result);
}

async function aggregateBooksWithLogs(req, res) {
  const result = await getDB().collection('logs').aggregate([
    { $lookup: { from: 'books', localField: 'book_id', foreignField: '_id', as: 'book_details' } },
    { $project: { _id: 0, action: 1, 'book_details.title': 1, 'book_details.author': 1, 'book_details.year': 1 } }
  ]).toArray();
  return res.json(result);
}

module.exports = {
  aggregateBookSummary,
  aggregateBooksAfter2000,
  aggregateBooksWithLogs,
  aggregateUnwindGenres,
  deleteBooksBeforeYear,
  findBookByTitle,
  findBooksByGenre,
  findBooksByYearRange,
  findBooksExcludingGenres,
  findBooksSkipLimit,
  findBooksWithIntegerYear,
  insertBook,
  insertBooksBatch,
  updateFutureBook
};
