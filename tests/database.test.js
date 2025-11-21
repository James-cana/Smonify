const mongoose = require('mongoose');

describe('Database Connection', () => {
  beforeAll(async () => {
    // Connect to test database
    const mongoURI =
      process.env.MONGODB_URI || 'mongodb://localhost:27017/smonify_test';
    await mongoose.connect(mongoURI);
  });

  afterAll(async () => {
    // Close database connection
    await mongoose.connection.close();
  });

  it('should connect to MongoDB', () => {
    expect(mongoose.connection.readyState).toBe(1); // 1 = connected
  });

  it('should have correct database name', () => {
    const dbName = mongoose.connection.db.databaseName;
    expect(dbName).toMatch(/smonify/);
  });
});
