import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../features/products/productSlice';
import ProductCard from '../components/ProductCard';
import { addProduct } from '../features/cart/cartSlice';

const ProductPage = () => {
    const { products, loading } = useSelector(state => state.products);

    const handleAddToCart = id => {
        const product = products.find(p => p.id === id);
        dispatch(addProduct(product));
    };

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchProducts());
    }, []);

    return (
        <main>
            <div className="container">
                <h2 className="page-title">Shop Products</h2>
            </div>
            <div className="container">
                <div className="product-grid" id="product-grid">
                    {loading ? (
                        <div className="loader"></div>
                    ) : (
                        products.map(p => {
                            return (
                                <ProductCard
                                    key={p.id}
                                    id={p.id}
                                    name={p.title}
                                    price={p.price}
                                    dsc={p.description}
                                    imgUrl={p.image}
                                    handleAddToCart={handleAddToCart}
                                />
                            );
                        })
                    )}
                </div>
            </div>
        </main>
    );
};

export default ProductPage;
