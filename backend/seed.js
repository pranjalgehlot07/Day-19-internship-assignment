const dotenv = require("dotenv");
const connectDB = require("./config/db");
const User = require("./models/User");
const Product = require("./models/Product");
const Order = require("./models/Order");

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    await User.deleteMany();
    await Product.deleteMany();
    await Order.deleteMany();

    const adminUser = await User.create({
      name: "Admin User",
      email: "admin@gmail.com",
      password: "admin123",
      isAdmin: true
    });

    const normalUser1 = await User.create({
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      password: "123456",
      isAdmin: false
    });

    const normalUser2 = await User.create({
      name: "Priya Verma",
      email: "priya@gmail.com",
      password: "123456",
      isAdmin: false
    });

    const products = await Product.insertMany([
      {
        name: "Wireless Headphones",
        price: 1499,
        category: "Electronics",
        brand: "Boat",
        stock: 25,
        description: "High-quality wireless headphones with deep bass.",
        image: "https://via.placeholder.com/300x200?text=Headphones",
        averageRating: 4.5,
        numReviews: 12
      },
      {
        name: "Smart Watch",
        price: 2499,
        category: "Electronics",
        brand: "Noise",
        stock: 15,
        description: "Smart watch with fitness tracking features.",
        image: "https://via.placeholder.com/300x200?text=Smart+Watch",
        averageRating: 4.2,
        numReviews: 9
      },
      {
        name: "Laptop Bag",
        price: 899,
        category: "Accessories",
        brand: "Skybags",
        stock: 40,
        description: "Durable laptop bag suitable for college and office.",
        image: "https://via.placeholder.com/300x200?text=Laptop+Bag",
        averageRating: 4.1,
        numReviews: 7
      },
      {
        name: "Bluetooth Speaker",
        price: 999,
        category: "Electronics",
        brand: "JBL",
        stock: 30,
        description: "Portable Bluetooth speaker with powerful sound.",
        image: "https://via.placeholder.com/300x200?text=Speaker",
        averageRating: 4.4,
        numReviews: 18
      },
      {
        name: "Running Shoes",
        price: 1999,
        category: "Fashion",
        brand: "Campus",
        stock: 20,
        description: "Comfortable running shoes for daily use.",
        image: "https://via.placeholder.com/300x200?text=Shoes",
        averageRating: 4.0,
        numReviews: 5
      }
    ]);

    await Order.insertMany([
      {
        user: normalUser1._id,
        orderItems: [
          {
            product: products[0]._id,
            name: products[0].name,
            quantity: 1,
            price: products[0].price
          }
        ],
        totalPrice: 1499,
        status: "Delivered",
        isPaid: true
      },
      {
        user: normalUser2._id,
        orderItems: [
          {
            product: products[1]._id,
            name: products[1].name,
            quantity: 1,
            price: products[1].price
          },
          {
            product: products[2]._id,
            name: products[2].name,
            quantity: 1,
            price: products[2].price
          }
        ],
        totalPrice: 3398,
        status: "Placed",
        isPaid: true
      }
    ]);

    console.log("Data Seeded Successfully");
    console.log("Admin Login:");
    console.log("Email: admin@gmail.com");
    console.log("Password: admin123");

    process.exit();
  } catch (error) {
    console.log("Seed Error");
    console.log(error.message);
    process.exit(1);
  }
};

seedData();