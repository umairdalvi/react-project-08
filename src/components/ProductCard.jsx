import { useDispatch } from 'react-redux';
import { addProduct } from '../features/cart/cartSlice';

const ProductCard = ({ id, name, price, dsc, imgUrl, handleAddToCart }) => {
    const dispatch = useDispatch();

    return (
        <div className="product-card">
            <div className="product-image-wrapper">
                <img className="product-image" src={imgUrl} alt={name}></img>
            </div>
            <div className="product-details">
                <p className="product-name">{name}</p>
                <p className="product-dsc">{dsc}</p>
                <p className="product-price">${price}</p>
                <button onClick={() => handleAddToCart(id)} title="Add to cart" className="add-to-cart">
                    +Add to Cart
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
