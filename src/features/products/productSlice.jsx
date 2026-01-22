import { createAsyncThunk } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import toast from 'react-hot-toast';

export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
    try {
        const { data } = await axios.get('https://fakestoreapi.com/products');
        return data;
    } catch (err) {
        throw err;
    }
});

export const productSlice = createSlice({
    name: 'products',
    initialState: { products: [], loading: false },
    reducers: {},
    extraReducers: builder => {
        builder.addCase(fetchProducts.pending, state => {
            state.loading = true;
        });
        builder.addCase(fetchProducts.fulfilled, (state, action) => {
            state.loading = false;
            state.products = action.payload;
        });
        builder.addCase(fetchProducts.rejected, state => {
            state.loading = false;
            toast.error('Something went wrong. Please try again later.');
        });
    }
});

export default productSlice.reducer;
