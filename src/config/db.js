const { MongoClient } = require('mongodb');

const client = new MongoClient(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017');
let database;

async function connectDB() {
  await client.connect();
  database = client.db(process.env.DB_NAME || 'books_db');
  return database;
}

function getDB() {
  if (!database) throw new Error('Database connection has not been established.');
  return database;
}

async function closeDB() {
  await client.close();
  database = undefined;
}

module.exports = { closeDB, connectDB, getDB };
