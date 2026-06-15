import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  useGetProductsQuery,
  useSearchProductsQuery,
} from "../services/productApi";
import "./productList.css";

const PAGE_SIZE = 12;

function ProductList() {
  const location = useLocation();
  const navigate = useNavigate();

  const searchParams = new URLSearchParams(location.search);
  const searchText = searchParams.get("search") || "";

  const [page, setPage] = useState(0);
  const skip = page * PAGE_SIZE;

  const normalProducts = useGetProductsQuery({ limit: PAGE_SIZE, skip });
  const searchedProducts = useSearchProductsQuery(
    { searchText, limit: PAGE_SIZE, skip },
    { skip: !searchText }
  );

  const data = searchText ? searchedProducts.data : normalProducts.data;
  const isLoading = searchText
    ? searchedProducts.isLoading
    : normalProducts.isLoading;

  const total = data?.total || 0;
  const totalPages = Math.ceil(total / PAGE_SIZE);

  const handleSearch = (e) => {
    e.preventDefault();
    const value = e.target.search.value;
    setPage(0);
    navigate(`/products?search=${value}`);
  };

  if (isLoading) return <h1>Loading...</h1>;

  return (
    <main className="products-page">
      <h1>Product List</h1>

      <form className="search-form" onSubmit={handleSearch}>
        <input name="search" placeholder="Search product..." defaultValue={searchText} />
        <button type="submit">Search</button>
      </form>

      <div className="product-grid">
        {data?.products?.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.thumbnail} alt={product.title} />
            <h2>{product.title}</h2>
            <p className="price">${product.price}</p>
            <Link to={`/products/${product.id}`}>
              <button>View Details</button>
            </Link>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={() => setPage((p) => p - 1)}
            disabled={page === 0}
          >
            Previous
          </button>
          <span>
            Page {page + 1} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={page + 1 >= totalPages}
          >
            Next
          </button>
        </div>
      )}
    </main>
  );
}

export default ProductList;
