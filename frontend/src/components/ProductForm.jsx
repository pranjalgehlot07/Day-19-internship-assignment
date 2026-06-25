import { useEffect, useState } from "react";

const ProductForm = ({ editingProduct, onSubmit, onCancel, loading }) => {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    brand: "",
    stock: "",
    description: "",
    image: "",
    averageRating: "",
    numReviews: ""
  });

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        name: editingProduct.name || "",
        price: editingProduct.price || "",
        category: editingProduct.category || "",
        brand: editingProduct.brand || "",
        stock: editingProduct.stock || "",
        description: editingProduct.description || "",
        image: editingProduct.image || "",
        averageRating: editingProduct.averageRating || "",
        numReviews: editingProduct.numReviews || ""
      });
    } else {
      setFormData({
        name: "",
        price: "",
        category: "",
        brand: "",
        stock: "",
        description: "",
        image: "",
        averageRating: "",
        numReviews: ""
      });
    }
  }, [editingProduct]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const productData = {
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock),
      averageRating: Number(formData.averageRating || 0),
      numReviews: Number(formData.numReviews || 0)
    };

    onSubmit(productData);
  };

  return (
    <div className="form-card">
      <h3>{editingProduct ? "Update Product" : "Add Product"}</h3>

      <form onSubmit={handleSubmit} className="product-form">
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="brand"
          placeholder="Brand"
          value={formData.brand}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="stock"
          placeholder="Stock"
          value={formData.stock}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={formData.image}
          onChange={handleChange}
        />

        <input
          type="number"
          step="0.1"
          name="averageRating"
          placeholder="Average Rating"
          value={formData.averageRating}
          onChange={handleChange}
        />

        <input
          type="number"
          name="numReviews"
          placeholder="Number of Reviews"
          value={formData.numReviews}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Product Description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <div className="form-buttons">
          <button type="submit" disabled={loading}>
            {loading
              ? "Saving..."
              : editingProduct
              ? "Update Product"
              : "Add Product"}
          </button>

          <button type="button" onClick={onCancel} className="cancel-btn">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;