import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const Header = () => {
    const { cart } = useSelector(state => state.cart);

    return (
        <header>
            <div className="container header">
                <div className="logo">
                    <Link to="/">
                        <img src="./images/logo.webp" alt="logo"></img>
                    </Link>
                </div>

                <nav className="navbar">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <Link to="/" className="nav-link">
                                Home
                            </Link>
                            <div className="hover-menu-wrapper">
                                <div className="spacer"></div>
                                <div className="hover-menu home">
                                    <ul className="hover-menu-nav">
                                        <li className="hover-menu-item">
                                            <Link to="/" className="hover-menu-link">
                                                Home 1
                                            </Link>
                                        </li>
                                        <li className="hover-menu-item">
                                            <Link to="/" className="hover-menu-link">
                                                Home 2
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </li>
                        <li className="nav-item">
                            <Link to="/products" className="nav-link">
                                Shop
                            </Link>
                            <div className="hover-menu-wrapper">
                                <div className="spacer"></div>
                                <div className="hover-menu">
                                    <div className="list-grid">
                                        <div className="list">
                                            <h3 className="list-title">
                                                <span className="underline">Shop</span> Grid
                                            </h3>
                                            <ul className="hover-menu-nav">
                                                <li className="hover-menu-item">
                                                    <Link to="/products" className="hover-menu-link">
                                                        Lorem, ipsum
                                                    </Link>
                                                </li>
                                                <li className="hover-menu-item">
                                                    <Link to="/products" className="hover-menu-link">
                                                        Lorem, ipsum
                                                    </Link>
                                                </li>
                                                <li className="hover-menu-item">
                                                    <Link to="/products" className="hover-menu-link">
                                                        Lorem, ipsum
                                                    </Link>
                                                </li>
                                                <li className="hover-menu-item">
                                                    <Link to="/products" className="hover-menu-link">
                                                        Lorem, ipsum
                                                    </Link>
                                                </li>
                                                <li className="hover-menu-item">
                                                    <Link to="/products" className="hover-menu-link">
                                                        Lorem, ipsum
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="list">
                                            <h3 className="list-title">
                                                <span className="underline">Shop</span> Grid
                                            </h3>
                                            <ul className="hover-menu-nav">
                                                <li className="hover-menu-item">
                                                    <Link to="/products" className="hover-menu-link">
                                                        Lorem, ipsum
                                                    </Link>
                                                </li>
                                                <li className="hover-menu-item">
                                                    <Link to="/products" className="hover-menu-link">
                                                        Lorem, ipsum
                                                    </Link>
                                                </li>
                                                <li className="hover-menu-item">
                                                    <Link to="/products" className="hover-menu-link">
                                                        Lorem, ipsum
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="list">
                                            <h3 className="list-title">
                                                <span className="underline">Product</span> Details
                                            </h3>
                                            <ul className="hover-menu-nav">
                                                <li className="hover-menu-item">
                                                    <Link to="/products" className="hover-menu-link">
                                                        Lorem, ipsum
                                                    </Link>
                                                </li>
                                                <li className="hover-menu-item">
                                                    <Link to="/products" className="hover-menu-link">
                                                        Lorem, ipsum
                                                    </Link>
                                                </li>
                                                <li className="hover-menu-item">
                                                    <Link to="/products" className="hover-menu-link">
                                                        Lorem, ipsum
                                                    </Link>
                                                </li>
                                                <li className="hover-menu-item">
                                                    <Link to="/products" className="hover-menu-link">
                                                        Lorem, ipsum
                                                    </Link>
                                                </li>
                                                <li className="hover-menu-item">
                                                    <Link to="/products" className="hover-menu-link">
                                                        Lorem, ipsum
                                                    </Link>
                                                </li>
                                                <li className="hover-menu-item">
                                                    <Link to="/products" className="hover-menu-link">
                                                        Lorem, ipsum
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="list">
                                            <h3 className="list-title">
                                                <span className="underline">Product</span> Details
                                            </h3>
                                            <ul className="hover-menu-nav">
                                                <li className="hover-menu-item">
                                                    <Link to="/products" className="hover-menu-link">
                                                        Lorem, ipsum
                                                    </Link>
                                                </li>
                                                <li className="hover-menu-item">
                                                    <Link to="/products" className="hover-menu-link">
                                                        Lorem, ipsum
                                                    </Link>
                                                </li>
                                                <li className="hover-menu-item">
                                                    <Link to="/products" className="hover-menu-link">
                                                        Lorem, ipsum
                                                    </Link>
                                                </li>
                                                <li className="hover-menu-item">
                                                    <Link to="/products" className="hover-menu-link">
                                                        Lorem, ipsum
                                                    </Link>
                                                </li>
                                                <li className="hover-menu-item">
                                                    <Link to="/products" className="hover-menu-link">
                                                        Lorem, ipsum
                                                    </Link>
                                                </li>
                                                <li className="hover-menu-item">
                                                    <Link to="/products" className="hover-menu-link">
                                                        Lorem, ipsum
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </li>
                        <li className="nav-item">
                            <Link to="/" className="nav-link">
                                Blog
                            </Link>
                            <div className="hover-menu-wrapper">
                                <div className="spacer"></div>
                                <div className="hover-menu home">
                                    <ul className="hover-menu-nav">
                                        <li className="hover-menu-item">
                                            <Link to="/" className="hover-menu-link">
                                                Blog 1
                                            </Link>
                                        </li>
                                        <li className="hover-menu-item">
                                            <Link to="/" className="hover-menu-link">
                                                Blog 2
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </li>
                        <li className="nav-item">
                            <Link to="/" className="nav-link">
                                Pages
                            </Link>
                            <div className="hover-menu-wrapper">
                                <div className="spacer"></div>
                                <div className="hover-menu home">
                                    <ul className="hover-menu-nav">
                                        <li className="hover-menu-item">
                                            <Link to="/" className="hover-menu-link">
                                                Page 1
                                            </Link>
                                        </li>
                                        <li className="hover-menu-item">
                                            <Link to="/" className="hover-menu-link">
                                                Page 2
                                            </Link>
                                        </li>
                                        <li className="hover-menu-item">
                                            <Link to="/" className="hover-menu-link">
                                                Page 2
                                            </Link>
                                        </li>
                                        <li className="hover-menu-item">
                                            <Link to="/" className="hover-menu-link">
                                                Page 2
                                            </Link>
                                        </li>
                                        <li className="hover-menu-item">
                                            <Link to="/" className="hover-menu-link">
                                                Page 2
                                            </Link>
                                        </li>
                                        <li className="hover-menu-item">
                                            <Link to="/" className="hover-menu-link">
                                                Page 2
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </li>
                        <li className="nav-item">
                            <Link to="/" className="nav-link">
                                Contact Us
                            </Link>
                        </li>
                    </ul>
                </nav>

                <div className="nav-actions">
                    <button className="btn">
                        <i className="ri-search-line"></i>
                    </button>
                    <Link to="/cart" className="btn cart-btn" id="cart-btn">
                        <i className="ri-shopping-cart-2-line"></i>
                        <span className="item-count" id="item-count">
                            {cart.length > 0 ? cart.reduce((total, p) => total + p.qty, 0) : 0}
                        </span>
                    </Link>
                    <button className="menu-toggle">
                        <i className="ri-menu-line"></i>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
