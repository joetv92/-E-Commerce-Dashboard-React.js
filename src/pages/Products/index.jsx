// components/products/ProductManagement.js
import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Button,
  Grid,
  Paper,
  CircularProgress,
  Snackbar,
  Alert
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import ProductList from './List';
import ProductForm from './Form';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../../Services/ProductService';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openForm, setOpenForm] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');

  useEffect(() => {
    fetchProducts();
  }, []);
  useEffect(() => {
    console.log('currentProduct',currentProduct);
  }, [currentProduct]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const result = await getProducts();
      setProducts(result.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch products');
      setLoading(false);
      showSnackbar('Failed to fetch products', 'error');
    }
  };

  const handleCreate = async (formValues) => {
    try {
      await createProduct(formValues);
      await fetchProducts();
      showSnackbar('Product created successfully', 'success');
      setOpenForm(false);
    } catch (err) {
      showSnackbar('Failed to create product', 'error');
    }
  };

  const handleUpdate = async (productId, formValues) => {
    try {
      await updateProduct(productId, formValues);
      await fetchProducts();
      showSnackbar('Product updated successfully', 'success');
      setOpenForm(false);
      setCurrentProduct(null);
    } catch (err) {
      showSnackbar('Failed to update product', 'error');
    }
  };

  const handleDelete = async (productId) => {
    try {
      await deleteProduct(productId);
      await fetchProducts();
      showSnackbar('Product deleted successfully', 'success');
    } catch (err) {
      showSnackbar('Failed to delete product', 'error');
    }
  };

  const showSnackbar = (message, severity) => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
            <Typography variant="h4" component="h1" gutterBottom>
              Product Management
            </Typography>
            
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              onClick={() => {
                setCurrentProduct(null);
                setOpenForm(true);
              }}
              sx={{ mb: 2, alignSelf: 'flex-end' }}
            >
              Add New Product
            </Button>

            {loading ? (
              <CircularProgress sx={{ alignSelf: 'center', my: 4 }} />
            ) : error ? (
              <Typography color="error">{error}</Typography>
            ) : (
              <ProductList 
                products={products} 
                onEdit={(product) => {
                  setCurrentProduct(product);
                  setOpenForm(true);
                }} 
                onDelete={handleDelete} 
              />
            )}
          </Paper>
        </Grid>
      </Grid>

      <ProductForm
        open={openForm}
        onClose={() => {
          setOpenForm(false);
          setCurrentProduct(null); // Réinitialiser explicitement
        }}
        onSubmit={currentProduct ? 
          (values) => handleUpdate(currentProduct.productId, values) : 
          handleCreate}
        initialValues={currentProduct}
      />

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbarSeverity}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Products;