const mongoose = require('mongoose');

// Read the connection string from the environment; never commit it.
const { requireMongoUrl } = require('./lib/mongoUrl');
const nonSrvUrl = requireMongoUrl();

async function diagnose() {
  try {
    await mongoose.connect(nonSrvUrl);
    const collection = mongoose.connection.db.collection('products');
    
    const modernProduct = await collection.findOne({ sku: { $exists: true, $ne: null } });
    console.log('Modern Product Sample:', JSON.stringify(modernProduct, null, 2));

    const legacyProduct = await collection.findOne({ sku: { $exists: false } });
    console.log('Legacy Product Sample:', JSON.stringify(legacyProduct, null, 2));

    await mongoose.disconnect();
  } catch (err) {
    console.error('Error:', err);
  }
}

diagnose();
