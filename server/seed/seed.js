require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Product = require('../models/Product');
const Service = require('../models/Service');
const User = require('../models/user');
const bcrypt = require('bcryptjs');

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/smartserve';

const run = async () => {
  await connectDB(MONGO);

  // wipe
  await Product.deleteMany({});
  await Service.deleteMany({});
  await User.deleteMany({});

  // create admin user
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash('admin123', salt);
  const admin = await User.create({ name: 'Admin', email: 'admin@smartserve.com', password: hash, role: 'admin' });

  // products
  const products = [
    { name: 'UltraTech Cement (50kg)', description: 'Premium cement', price: 350, category: 'cement', brand: 'UltraTech', image: 'cementbag.jpg', stock: 500 },
    { name: 'TMT Steel Rod 12mm', description: 'High strength steel', price: 45, category: 'steel', brand: 'JSW', image: 'tmtsteel.jpg', stock: 1000 },
    { name: 'Ceramic Wall Tiles', description: 'Premium tiles', price: 280, category: 'tiles', image: 'walltiles.jpg', stock: 2000 }
  ];
  await Product.insertMany(products);

  // services
  const services = [
    { title: 'Plumbing', description: 'Leak repair and fittings', price: 500, category: 'plumbing', image: 'plumber.jpg' },
    { title: 'Electrician', description: 'Wiring and lighting', price: 600, category: 'electrician', image: 'electrician.jpg' },
    { title: 'Carpentry', description: 'Woodwork and furniture', price: 800, category: 'carpentry', image: 'carpenter.jpg' }
  ];
  await Service.insertMany(services);

  console.log('Seeding completed');
  process.exit(0);
};

run().catch(err => {
  console.error(err);
  process.exit(1);
});
