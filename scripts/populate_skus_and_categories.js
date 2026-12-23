const mongoose = require('mongoose');

// Read the connection string from the environment; never commit it.
const nonSrvUrl = process.env.MONGO_URL || process.env.MONGODB_URI;
if (!nonSrvUrl) {
  console.error('Set MONGO_URL (or MONGODB_URI) to the database connection string before running this script.');
  process.exit(1);
}

async function migrate() {
  try {
    await mongoose.connect(nonSrvUrl);
    const productColl = mongoose.connection.db.collection('products');
    const categoryColl = mongoose.connection.db.collection('categories');
    
    // 1. Get all categories for mapping
    const allCategories = await categoryColl.find({}).toArray();
    const categoryMap = {}; // Name -> ID
    allCategories.forEach(cat => {
        categoryMap[cat.name.toLowerCase()] = cat._id;
    });

    // 2. Iterate and update products
    const products = await productColl.find({}).toArray();
    let skuUpdated = 0;
    let categoryMapped = 0;

    for (const p of products) {
        const update = {};
        
        // Populate SKU if missing
        if (!p.sku) {
            update.sku = "SR-" + (p.productId || p._id.toString().slice(-8));
            skuUpdated++;
        }

        // Map categoryName to categories array if needed
        if ((!p.categories || p.categories.length === 0) && p.categoryName) {
            const catId = categoryMap[p.categoryName.toLowerCase()];
            if (catId) {
                update.categories = [catId];
                update.categoryId = catId.toString();
                categoryMapped++;
            }
        }

        if (Object.keys(update).length > 0) {
            await productColl.updateOne({ _id: p._id }, { $set: update });
        }
    }

    console.log(`Migration Complete:`);
    console.log(`- SKUs Generated/Updated: ${skuUpdated}`);
    console.log(`- Categories Mapped to Array: ${categoryMapped}`);

    await mongoose.disconnect();
  } catch (err) {
    console.error('Error during migration:', err);
  }
}

migrate();
