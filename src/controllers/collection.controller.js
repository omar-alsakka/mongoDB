const { getDB } = require('../config/db');

async function createBooksCollection(req, res) {
  const db = getDB();
  const validator = {
    $jsonSchema: {
      bsonType: 'object',
      required: ['title'],
      properties: {
        title: { bsonType: 'string', minLength: 1 }
      }
    }
  };

  try {
    await db.createCollection('books', { validator });
  } catch (error) {
    if (error.code !== 48) throw error;
    await db.command({ collMod: 'books', validator });
  }
  return res.json({ ok: 1 });
}

async function insertAuthor(req, res) {
  const result = await getDB().collection('authors').insertOne(req.body);
  return res.json(result);
}

async function createCappedLogs(req, res) {
  await getDB().createCollection('logs', { capped: true, size: 1024 * 1024 });
  return res.json({ ok: 1 });
}

async function createBookTitleIndex(req, res) {
  const name = await getDB().collection('books').createIndex({ title: 1 });
  return res.json(name);
}

module.exports = { createBookTitleIndex, createBooksCollection, createCappedLogs, insertAuthor };
