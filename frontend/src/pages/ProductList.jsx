import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import ProductForm from "../components/ProductForm";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [order, setOrder] = useState("desc");

  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);

  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    try {
      setTableLoading(true);
      setError("");

      const { data } = await API.get(
        `/admin/products?search=${search}&sortBy=${sortBy}&order=${order}&page=${page}&limit=5`
      );

      setProducts(data.products);
      setPages(data.pages);
      setTotal(data.total);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to fetch products");
    } finally {
      setTableLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [search, sortBy, order, page]);

  const handleAddClick = () => {
    setEditingProduct(null);
    setShowForm(true);
  };

  const handleEditClick = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleCancel = () => {
    setEditingProduct(null);
    setShowForm(false);
  };

  const handleSubmit = async (productData) => {
    try {
      setLoading(true);

      if (editingProduct) {
        await API.put(`/admin/products/${editingProduct._id}`, productData);
      } else {
        await API.post("/admin/products", productData);
      }

      setShowForm(false);
      setEditingProduct(null);
      fetchProducts();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to save product");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await API.delete(`/admin/products/${id}`);
      fetchProducts();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete product");
    }
  };

  return (
    <>
      <Navbar />

      <main className="container">
        <div className="page-header product-header">
          <div>
            <h1>Product Management</h1>
            <p>Add, update, delete, search, sort, and paginate products.</p>
          </div>

          <button className="primary-btn" onClick={handleAddClick}>
            Add Product
          </button>
        </div>

        {showForm && (
          <ProductForm
            editingProduct={editingProduct}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            loading={loading}
          />
        )}

        <div className="filter-card">
          <input
            type="text"
            placeholder="Search by name, category, or brand..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />

          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setPage(1);
            }}
          >
            <option value="createdAt">Newest</option>
            <option value="name">Name</option>
            <option value="price">Price</option>
            <option value="stock">Stock</option>
            <option value="averageRating">Rating</option>
          </select>

          <select
            value={order}
            onChange={(e) => {
              setOrder(e.target.value);
              setPage(1);
            }}
          >
            <option value="desc">Descending</option>
            <option value="asc">Ascending</option>
          </select>
        </div>

        {error && <div className="error">{error}</div>}

        <div className="table-card">
          {tableLoading ? (
            <h3>Loading products...</h3>
          ) : (
            <>
              <table>
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Brand</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Rating</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {products.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="empty-row">
                        No products found
                      </td>
                    </tr>
                  ) : (
                    products.map((product) => (
                      <tr key={product._id}>
                        <td>
                          <img
                            src={product.image}
                            alt={product.name}
                            className="product-img"
                          />
                        </td>
                        <td>{product.name}</td>
                        <td>{product.brand}</td>
                        <td>{product.category}</td>
                        <td>₹{product.price}</td>
                        <td>{product.stock}</td>
                        <td>
                          ⭐ {product.averageRating} ({product.numReviews})
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button
                              className="edit-btn"
                              onClick={() => handleEditClick(product)}
                            >
                              Edit
                            </button>

                            <button
                              className="delete-btn"
                              onClick={() => handleDelete(product._id)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>

              <div className="pagination">
                <p>
                  Total Products: <strong>{total}</strong>
                </p>

                <div>
                  <button
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                  >
                    Previous
                  </button>

                  <span>
                    Page {page} of {pages || 1}
                  </span>

                  <button
                    disabled={page === pages || pages === 0}
                    onClick={() => setPage(page + 1)}
                  >
                    Next
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </>
  );
};

export default ProductList;