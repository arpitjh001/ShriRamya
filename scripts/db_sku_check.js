const mongoose = require('mongoose');

// Read the connection string from the environment; never commit it.
const nonSrvUrl = process.env.MONGO_URL || process.env.MONGODB_URI;
if (!nonSrvUrl) {
  console.error('Set MONGO_URL (or MONGODB_URI) to the database connection string before running this script.');
  process.exit(1);
}

async function diagnose() {
  try {
    await mongoose.connect(nonSrvUrl);
    const collection = mongoose.connection.db.collection('products');

    const hasSku = await collection.findOne({ sku: { $exists: true, $ne: null } });
    console.log('Product with SKU exists:', !!hasSku);
    if (hasSku) console.log('SKU Sample:', hasSku.sku);

    const hasCategories = await collection.findOne({ categories: { $exists: true, $not: { $size: 0 } } });
    console.log('Product with categories array exists:', !!hasCategories);

    const hasVariants = await collection.findOne({ variants: { $exists: true, $not: { $size: 0 } } });
    console.log('Product with variants array exists:', !!hasVariants);

    const total = await collection.countDocuments();
    const countWithSku = await collection.countDocuments({ sku: { $exists: true } });
    const countWithCategories = await collection.countDocuments({ categories: { $exists: true } });
    
    console.log(`Total Products: ${total}`);
    console.log(`Products with SKU: ${countWithSku}`);
    console.log(`Products with Categories Array: ${countWithCategories}`);

    const sample = await collection.findOne({});
    console.log('Full Sample Document:', JSON.stringify(sample, null, 2));

    await mongoose.disconnect();
  } catch (err) {
    console.error('Error:', err);
  }
}

diagnose();
