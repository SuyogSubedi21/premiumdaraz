import { useGetSingleProductQuery } from "../services/productApi";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";
import "./productDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { data, error, isLoading } = useGetSingleProductQuery(id);

  if (isLoading) return <h1>Loading...</h1>;
  if (error) return <h1>Error: {error.message}</h1>;

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: data.id,
        title: data.title,
        price: data.price,
        image: data.thumbnail,
      })
    );
    alert("Added to cart!");
  };

  return (
    <div className="details-page">
      <div className="details-grid">
        <div className="details-image">
          <img src={data.thumbnail} alt={data.title} />
        </div>

        <div className="details-info">
          <h1>{data.title}</h1>

          <p className="description">{data.description}</p>

          <p className="price">${data.price}</p>

          <div className="details-meta">
            <span>
              Rating: <strong>{data.rating}</strong>
            </span>
            <span>
              Brand: <strong>{data.brand}</strong>
            </span>
            <span>
              Category: <strong>{data.category}</strong>
            </span>
          </div>

          <button className="add-to-cart" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
