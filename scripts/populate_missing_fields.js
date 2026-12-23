const mongoose = require('mongoose');

// Read the connection string from the environment; never commit it.
const nonSrvUrl = process.env.MONGO_URL || process.env.MONGODB_URI;
if (!nonSrvUrl) {
  console.error('Set MONGO_URL (or MONGODB_URI) to the database connection string before running this script.');
  process.exit(1);
}

async function migrate() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(nonSrvUrl);
    console.log('Connected.');

    const collection = mongoose.connection.db.collection('products');
    
    console.log('Starting migration for products collection...');

    // 1. Populate is_deleted where missing
    const deletedRes = await collection.updateMany(
      { is_deleted: { $exists: false } },
      { $set: { is_deleted: false } }
    );
    console.log(`Updated ${deletedRes.modifiedCount} documents with is_deleted: false`);

    // 2. Populate status where missing
    const statusRes = await collection.updateMany(
      { status: { $exists: false } },
      { $set: { status: 'published' } }
    );
    console.log(`Updated ${statusRes.modifiedCount} documents with status: published`);

    // 3. Populate tenant_id and tenantId where missing (default to 1)
    const tenantRes = await collection.updateMany(
      { $and: [ { tenant_id: { $exists: false } }, { tenantId: { $exists: false } } ] },
      { $set: { tenant_id: 1, tenantId: 1 } }
    );
    console.log(`Updated ${tenantRes.modifiedCount} documents with tenant_id: 1`);

    console.log('Migration completed successfully.');
    await mongoose.disconnect();
  } catch (err) {
    console.error('Migration failed:', err);
  }
}

migrate();
