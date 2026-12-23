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
    const productColl = mongoose.connection.db.collection('products');
    const categoryColl = mongoose.connection.db.collection('categories');
    
    const allCategories = await categoryColl.find({}).toArray();
    const categoryNames = allCategories.map(c => c.name.toLowerCase());
    const categorySlugs = allCategories.map(c => c.slug.toLowerCase());

    const products = await productColl.find({}).toArray();
    
    products.forEach(p => {
        const potentialCats = [];
        if (p.tags) {
            p.tags.forEach(tag => {
                if (categoryNames.includes(tag.toLowerCase()) || categorySlugs.includes(tag.toLowerCase())) {
                    potentialCats.push(tag);
                }
            });
        }
        if (potentialCats.length > 1) {
            console.log(`Product "${p.name}" has multiple potential categories in tags:`, potentialCats);
        }
    });

    await mongoose.disconnect();
  } catch (err) {
    console.error('Error:', err);
  }
}

diagnose();
