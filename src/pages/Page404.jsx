import { Link } from 'react-router-dom';

const Page404 = () => {
    return (
        <div className="nf-root">
            <div className="nf-container">
                <h1 className="nf-code">404</h1>
                <p className="nf-text">The page you are looking for does not exist.</p>
                <Link className="nf-link" to="/">
                    Go Home
                </Link>
            </div>
        </div>
    );
};

export default Page404;
