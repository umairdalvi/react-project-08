import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { clearCart, removeProduct, updateQuantity } from '../features/cart/cartSlice';

const CartPage = () => {
    const { cart } = useSelector(state => state.cart);
    const dispatch = useDispatch();
    const subtotal = cart.reduce((total, p) => Number((total + p.price * p.qty).toFixed(2)), 0);
    const shipping = 10;
    return (
        <>
            <div className="container">
                <h2 className="page-title">Shopping Cart</h2>
            </div>

            {cart.length > 0 ? (
                <div className="container cart-details">
                    <div className="cart-table-wrapper" id="cart-table-wrapper">
                        <table className="cart-table">
                            <thead className="table-head">
                                <tr className="table-head-row">
                                    <th>&nbsp;</th>
                                    <th>&nbsp;</th>
                                    <th>Product</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Total</th>
                                    <th>&nbsp;</th>
                                </tr>
                            </thead>
                            <tbody className="table-body" id="cart-items">
                                {cart.map((p, idx) => {
                                    return (
                                        <tr className="table-body-row" key={p.id}>
                                            <td
                                                className="table-data remove-btn"
                                                onClick={() => dispatch(removeProduct(p.id))}
                                            >
                                                <i className="ri-delete-bin-5-line"></i>
                                            </td>
                                            <td className="table-data product-thumbnail-wrapper">
                                                <img
                                                    className="product-thumbnail"
                                                    src={p.image}
                                                    alt="productImage"
                                                ></img>
                                            </td>
                                            <td className="table-data product-name">{p.title}</td>
                                            <td className="table-data product-price">${p.price}</td>
                                            <td className="table-data product-quantity">
                                                <div className="quantity">
                                                    <button
                                                        className="dec qty-btn"
                                                        onClick={() =>
                                                            dispatch(updateQuantity({ value: -1, idx: idx }))
                                                        }
                                                    >
                                                        -
                                                    </button>
                                                    <input
                                                        type="number"
                                                        name="qty"
                                                        id="qty-${productIdx + 1}"
                                                        value={p.qty}
                                                        readOnly
                                                        min="1"
                                                    />
                                                    <button
                                                        className="inc qty-btn"
                                                        onClick={() =>
                                                            dispatch(updateQuantity({ value: +1, idx: idx }))
                                                        }
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </td>
                                            <td className="table-data product-total-price">${p.price * p.qty}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>

                        <div className="cart-actions">
                            <button className="cart-action-btn" id="clear-cart" onClick={() => dispatch(clearCart())}>
                                Clear Cart
                            </button>
                        </div>
                    </div>

                    <div className="cart-totals" id="cart-totals">
                        <div className="cart-amounts">
                            <p>Cart Totals</p>
                            <div>
                                <p>Subtotal</p>
                                <p id="cart-subtotal">${subtotal}</p>
                            </div>
                            <div>
                                <p>Shipping</p>
                                <p id="cart-shipping">${shipping}</p>
                            </div>
                            <div>
                                <p>Total</p>
                                <p id="cart-total">${subtotal + shipping}</p>
                            </div>
                        </div>
                        <div className="checkout-btn-wrapper">
                            <button className="checkout-btn">Proceed to Checkout</button>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="empty-state" id="empty-state">
                    <h2>Your Cart is Empty.</h2>
                    <Link to="/products" className="btn-outline">
                        Go to Shop
                    </Link>
                    <img src="./images/empty-cart.jpg" alt="empty-cart"></img>
                </div>
            )}
        </>
    );
};

export default CartPage;
