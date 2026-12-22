// components/brands/BrandManagement.js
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
import BrandList from './List';
import BrandForm from './Form';
import { getBrands, createBrand, updateBrand, deleteBrand } from '../../Services/BrandService';

const Brands = () => {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openForm, setOpenForm] = useState(false);
  const [currentBrand, setCurrentBrand] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');

  useEffect(() => {
    fetchBrands();
  }, []);

  const fetchBrands = async () => {
    try {
      setLoading(true);
      const result = await getBrands();
      setBrands(result.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch brands');
      setLoading(false);
      showSnackbar('Failed to fetch brands', 'error');
    }
  };

  const handleCreate = async (formValues) => {
    try {
      await createBrand(formValues);
      await fetchBrands();
      showSnackbar('Brand created successfully', 'success');
      setOpenForm(false);
    } catch (err) {
      showSnackbar('Failed to create brand', 'error');
    }
  };

  const handleUpdate = async (brandId, formValues) => {
    try {
      await updateBrand(brandId, formValues);
      await fetchBrands();
      showSnackbar('Brand updated successfully', 'success');
      setOpenForm(false);
      setCurrentBrand(null);
    } catch (err) {
      showSnackbar('Failed to update brand', 'error');
    }
  };

  const handleDelete = async (brandId) => {
    try {
      await deleteBrand(brandId);
      await fetchBrands();
      showSnackbar('Brand deleted successfully', 'success');
    } catch (err) {
      showSnackbar('Failed to delete brand', 'error');
    }
  };

  const handleEdit = (brand) => {
    setCurrentBrand(brand);
    setOpenForm(true);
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
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
            <Typography variant="h4" component="h1" gutterBottom>
              Brand Management
            </Typography>
            
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              onClick={() => {
                setCurrentBrand(null);
                setOpenForm(true);
              }}
              sx={{ mb: 2, alignSelf: 'flex-end' }}
            >
              Add New Brand
            </Button>

            {loading ? (
              <CircularProgress sx={{ alignSelf: 'center', my: 4 }} />
            ) : error ? (
              <Typography color="error">{error}</Typography>
            ) : (
              <BrandList 
                brands={brands} 
                onEdit={handleEdit} 
                onDelete={handleDelete} 
              />
            )}
          </Paper>
        </Grid>
      </Grid>

      <BrandForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        onSubmit={currentBrand ? 
          (values) => handleUpdate(currentBrand.brandId, values) : 
          handleCreate}
        initialValues={currentBrand}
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

export default Brands;