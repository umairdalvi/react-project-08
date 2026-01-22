import { createSlice } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';

const setCart = cart => localStorage.setItem('cart', JSON.stringify(cart));

const initialCart = () => {
    try {
        return JSON.parse(localStorage.getItem('cart')) || [];
    } catch {
        return [];
    }
};

export const cartSlice = createSlice({
    name: 'cart',
    initialState: { cart: initialCart() },
    reducers: {
        addProduct: (state, action) => {
            const product = action.payload;

            const existingItem = state.cart.find(p => p.id === product.id);

            if (existingItem) {
                existingItem.qty = (existingItem.qty || 0) + 1;
                state.cart = state.cart.map(p => (p.id === existingItem.id ? existingItem : p));
            } else {
                state.cart.push({ ...product, qty: 1 });
            }

            setCart(state.cart);
            toast.success('Product added successfully');
        },

        removeProduct: (state, action) => {
            const id = action.payload;
            state.cart = state.cart.filter(p => p.id !== id);
            setCart(state.cart);
            toast.success('Product removed successfully');
        },

        updateQuantity: (state, action) => {
            const { value, idx } = action.payload;
            if (state.cart[idx].qty <= 1 && value === -1) return;
            state.cart[idx].qty += value;
            setCart(state.cart);
        },

        clearCart: state => {
            state.cart = [];
            setCart(state.cart);
            toast.success('Cart cleared successfully');
        }
    }
});

export const { addProduct, removeProduct, updateQuantity, clearCart } = cartSlice.actions;

export default cartSlice.reducer;
