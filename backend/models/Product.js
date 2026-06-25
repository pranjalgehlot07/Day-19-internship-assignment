const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    price: {
      type: Number,
      required: true
    },

    category: {
      type: String,
      required: true
    },

    brand: {
      type: String,
      required: true
    },

    stock: {
      type: Number,
      required: true,
      default: 0
    },

    description: {
      type: String,
      required: true
    },

    image: {
      type: String,
      default: "https://via.placeholder.com/300"
    },

    averageRating: {
      type: Number,
      default: 0
    },

    numReviews: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Product", productSchema);