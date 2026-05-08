import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  products: [],
  filteredProducts: [],
  loading: false,
  error: null,
  categories: [],
  selectedCategory: 'all',
  currentPage: 1,
  itemsPerPage: 12,
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    fetchProductsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchProductsSuccess: (state, action) => {
      state.loading = false;
      state.products = action.payload;
      state.filteredProducts = action.payload;
      
      // Extract unique categories
      const uniqueCategories = [
        ...new Set(action.payload.map((product) => product.category)),
      ];
      state.categories = uniqueCategories;
    },
    fetchProductsError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    filterByCategory: (state, action) => {
      state.selectedCategory = action.payload;
      state.currentPage = 1;
      
      if (action.payload === 'all') {
        state.filteredProducts = state.products;
      } else {
        state.filteredProducts = state.products.filter(
          (product) => product.category === action.payload
        );
      }
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
  },
});

export const {
  fetchProductsStart,
  fetchProductsSuccess,
  fetchProductsError,
  filterByCategory,
  setCurrentPage,
} = productSlice.actions;
export default productSlice.reducer;
