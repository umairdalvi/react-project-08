import { Link } from 'react-router-dom';

const HomePage = () => {
    return (
        <main>
            <section className="hero-section">
                <div className="container">
                    <div className="hero-slider">
                        <div className="hero-left">
                            <div className="hero-info">
                                <div className="hero-text">
                                    <p>#New Trend</p>
                                    <p>Enlight your world. Make yourself more bright.</p>
                                    <h2 className="hero-title">ABOTAR LIGHTING</h2>
                                </div>
                                <div className="hero-cta-wrapper">
                                    <Link to="./products" className="hero-cta">
                                        SHOP NOW
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className="hero-right">
                            <img src="./images/slider-02-img-01.webp" alt="hero-img1"></img>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section2">
                <div className="container">
                    <div className="section2-info">
                        <div className="section2-left half">
                            <div className="section2-text">
                                <h2>Carnival Full Set</h2>
                                <p>
                                    Lorem, ipsum dolor sit amet consectetur <br /> adipisicing elit. Ducimus, deserunt
                                </p>
                                <Link to="/products">BUY NOW</Link>
                            </div>
                            <div className="banner-img1">
                                <img src="./images/banner-01.jpeg" alt="banner1"></img>
                            </div>
                        </div>
                        <div className="section2-right half">
                            <div className="section2-right-top">
                                <div className="section2-right-text-top">
                                    <h2>Carnival Full Set</h2>
                                    <p>
                                        Lorem, ipsum dolor sit amet <br />
                                        consectetur adipisicing elit. <br /> Ducimus, deserunt
                                    </p>
                                    <Link to="/products">BUY NOW</Link>
                                </div>
                                <img src="./images/banner-02.webp" alt="banner2"></img>
                            </div>
                            <div className="section2-right-bottom">
                                <div className="section2-right-text-bottom">
                                    <h2>Carnival Full Set</h2>
                                    <p>
                                        Lorem, ipsum dolor sit amet <br /> consectetur adipisicing elit. <br /> Ducimus,
                                        deserunt
                                    </p>
                                    <Link to="/products">BUY NOW</Link>
                                </div>
                                <img src="./images/banner-03.webp" alt="banner3"></img>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section3">
                <div className="container">
                    <div className="brands">
                        <img src="./images/brand-01.webp" alt="brand1"></img>
                        <img src="./images/brand-02.webp" alt="brand2"></img>
                        <img src="./images/brand-03.webp" alt="brand3"></img>
                        <img src="./images/brand-04.webp" alt="brand4"></img>
                        <img src="./images/brand-05.webp" alt="brand5"></img>
                    </div>
                </div>
            </section>

            <section className="section4">
                <div className="container">
                    <div className="section4-content-wrapper">
                        <div className="section4-content">
                            <div className="section4-left">
                                <img
                                    className="section4-img1"
                                    src="./images/best-product-01.webp"
                                    alt="best-product"
                                ></img>
                            </div>
                            <div className="section4-right">
                                <div className="section4-right-text">
                                    <h3 className="section4-title">Get Best Discount</h3>
                                    <p className="section4-dsc">
                                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. <br />
                                        Sequi aut error id?
                                    </p>
                                    <Link className="btn-outline" to="/products">
                                        SHOP NOW
                                    </Link>
                                </div>
                            </div>
                            <img className="section4-img2" src="./images/1.webp" alt="decor"></img>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default HomePage;
