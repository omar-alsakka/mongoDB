require('dotenv').config();

const app = require('./app');
const { closeDB, connectDB } = require('./src/config/db');

const port = Number(process.env.PORT) || 3000;

connectDB()
  .then(() => {
    const server = app.listen(port, () => console.log(`Server running on port ${port}`));
    const shutdown = async () => {
      server.close();
      await closeDB();
    };
    process.once('SIGINT', shutdown);
    process.once('SIGTERM', shutdown);
  })
  .catch(error => {
    console.error('Could not connect to MongoDB:', error.message);
    process.exit(1);
  });
