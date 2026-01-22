import { Route, Routes } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import CartPage from './pages/CartPage';
import ProductPage from './pages/ProductPage';
import Footer from './components/Footer';
import { Toaster } from 'react-hot-toast';
import Page404 from './pages/Page404';

const App = () => {
    return (
        <div>
            <Toaster />
            <Header />

            <Routes>
                <Route path="*" element={<Page404 />} />
                <Route path="/" element={<HomePage />} />
                <Route path="/products" element={<ProductPage />} />
                <Route path="/cart" element={<CartPage />} />
            </Routes>

            <Footer />
        </div>
    );
};

export default App;
