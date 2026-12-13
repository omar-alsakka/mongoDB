const express = require('express');
const collectionRoutes = require('./src/routes/collection.routes');
const booksRoutes = require('./src/routes/books.routes');
const logsRoutes = require('./src/routes/logs.routes');

const app = express();

app.use(express.json());
app.use('/collection', collectionRoutes);
app.use('/books', booksRoutes);
app.use('/logs', logsRoutes);

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  const status = error.code === 11000 ? 409 : error.name === 'MongoServerError' ? 400 : 500;
  return res.status(status).json({ error: error.message });
});

module.exports = app;
