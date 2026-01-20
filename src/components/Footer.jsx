import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer>
            <div className="container">
                <div className="footer-content">
                    <div className="footer-column">
                        <img className="footer-logo" src="./images/logo.webp" alt="logo"></img>
                        <p className="footer-dsc">
                            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Illo dignissimos nihil corporis,
                            possimus dolore consequatur?
                        </p>
                    </div>
                    <div className="footer-column">
                        <h3 className="footer-column-title">COMPANY</h3>
                        <ul className="footer-nav">
                            <li className="footer-nav-item">
                                <Link className="footer-nav-link" to="/">
                                    About Us
                                </Link>
                            </li>
                            <li className="footer-nav-item">
                                <Link className="footer-nav-link" to="/">
                                    Blog
                                </Link>
                            </li>
                            <li className="footer-nav-item">
                                <Link className="footer-nav-link" to="/">
                                    Careers
                                </Link>
                            </li>
                            <li className="footer-nav-item">
                                <Link className="footer-nav-link" to="/">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div className="footer-column">
                        <h3 className="footer-column-title">PRODUCT</h3>
                        <ul className="footer-nav">
                            <li className="footer-nav-item">
                                <Link className="footer-nav-link" to="/">
                                    Pricing
                                </Link>
                            </li>
                            <li className="footer-nav-item">
                                <Link className="footer-nav-link" to="/">
                                    Features
                                </Link>
                            </li>
                            <li className="footer-nav-item">
                                <Link className="footer-nav-link" to="/">
                                    Customers
                                </Link>
                            </li>
                            <li className="footer-nav-item">
                                <Link className="footer-nav-link" to="/">
                                    Demos
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div className="footer-column">
                        <h3 className="footer-column-title">HELP</h3>
                        <ul className="footer-nav">
                            <li className="footer-nav-item">
                                <Link className="footer-nav-link" to="/">
                                    Introduction
                                </Link>
                            </li>
                            <li className="footer-nav-item">
                                <Link className="footer-nav-link" to="/">
                                    Feedback
                                </Link>
                            </li>
                            <li className="footer-nav-item">
                                <Link className="footer-nav-link" to="/">
                                    Referrals
                                </Link>
                            </li>
                            <li className="footer-nav-item">
                                <Link className="footer-nav-link" to="/">
                                    Network Status
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div className="footer-column">
                        <h3 className="footer-column-title">SOCIALS</h3>
                        <ul className="footer-nav">
                            <li className="footer-nav-item">
                                <Link className="footer-nav-link" to="/">
                                    Facebook
                                </Link>
                            </li>
                            <li className="footer-nav-item">
                                <Link className="footer-nav-link" to="/">
                                    Twitter
                                </Link>
                            </li>
                            <li className="footer-nav-item">
                                <Link className="footer-nav-link" to="/">
                                    LinkedIn
                                </Link>
                            </li>
                            <li className="footer-nav-item">
                                <Link className="footer-nav-link" to="/">
                                    Google+
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
