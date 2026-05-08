import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Container,
  Grid,
  Box,
  Typography,
  Chip,
  Stack,
  Pagination,
  CircularProgress,
  Alert,
} from '@mui/material';
import ProductCard from '../components/ProductCard';
import { productsAPI } from '../services/api';
import {
  fetchProductsStart,
  fetchProductsSuccess,
  fetchProductsError,
  filterByCategory,
  setCurrentPage,
} from '../redux/slices/productSlice';

export default function Home() {
  const dispatch = useDispatch();
  const { filteredProducts, categories, selectedCategory, currentPage, itemsPerPage, loading, error } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    const fetchProducts = async () => {
      dispatch(fetchProductsStart());
      try {
        const response = await productsAPI.getAllProducts();
        dispatch(fetchProductsSuccess(response.data.products));
      } catch (err) {
        dispatch(fetchProductsError('Failed to fetch products'));
      }
    };

    fetchProducts();
  }, [dispatch]);

  const handleCategoryFilter = (category) => {
    dispatch(filterByCategory(category));
  };

  const handlePageChange = (event, newPage) => {
    dispatch(setCurrentPage(newPage));
  };

  // Calculate pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const displayedProducts = filteredProducts.slice(startIndex, endIndex);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
          Shop Products
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Browse our collection of {filteredProducts.length} products
        </Typography>
      </Box>

      {/* Category Filter */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
          Categories
        </Typography>
        <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
          <Chip
            label="All"
            onClick={() => handleCategoryFilter('all')}
            variant={selectedCategory === 'all' ? 'filled' : 'outlined'}
            color={selectedCategory === 'all' ? 'primary' : 'default'}
            sx={{ cursor: 'pointer' }}
          />
          {categories.map((category) => (
            <Chip
              key={category}
              label={category}
              onClick={() => handleCategoryFilter(category)}
              variant={selectedCategory === category ? 'filled' : 'outlined'}
              color={selectedCategory === category ? 'primary' : 'default'}
              sx={{ cursor: 'pointer' }}
            />
          ))}
        </Stack>
      </Box>

      {/* Loading */}
      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {/* Error */}
      {error && <Alert severity="error">{error}</Alert>}

      {/* Products Grid */}
      {!loading && !error && (
        <>
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {displayedProducts.map((product) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                <ProductCard product={product} />
              </Grid>
            ))}
          </Grid>

          {displayedProducts.length === 0 && (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography color="textSecondary">
                No products found in this category.
              </Typography>
            </Box>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Pagination
                count={totalPages}
                page={currentPage}
                onChange={handlePageChange}
                color="primary"
                size="large"
              />
            </Box>
          )}
        </>
      )}
    </Container>
  );
}
