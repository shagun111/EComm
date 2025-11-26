// Run with: npm run seed
const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce';

const sampleProducts = [];

const categories = ['Electronics','Books','Clothing','Home','Toys','Beauty'];
for (let i = 1; i <= 120; i++) {
  sampleProducts.push({
    name: `Sample Product ${i}`,
    description: `This is the description for sample product ${i}.`,
    price: Math.round(100 + Math.random() * 9900) / 100,
    category: categories[i % categories.length],
    image: `https://picsum.photos/seed/prod${i}/400/300`,
    stock: Math.floor(Math.random()*100)
  });
}

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    console.log('Connected to Mongo, seeding...');
    await Product.deleteMany({});
    await Product.insertMany(sampleProducts);
    console.log('Seed complete');
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
