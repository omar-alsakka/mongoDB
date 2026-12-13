const { ObjectId } = require('mongodb');
const { getDB } = require('../config/db');

async function insertLog(req, res) {
  const log = { ...req.body };
  if (typeof log.book_id === 'string' && ObjectId.isValid(log.book_id)) {
    log.book_id = new ObjectId(log.book_id);
  }
  const result = await getDB().collection('logs').insertOne(log);
  return res.json(result);
}

module.exports = { insertLog };
