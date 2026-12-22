// components/banners/BannerManagement.js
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
import BannerList from './List';
import BannerForm from './Form';
import { getBanners, createBanner, updateBanner, deleteBanner } from '../../Services/BannerService';

const Banners = () => {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openForm, setOpenForm] = useState(false);
  const [currentBanner, setCurrentBanner] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');

  useEffect(() => {
    fetchBanners();
  }, []);
  const fetchBanners = async () => {
    try {
      setLoading(true);
      const result = await getBanners();
      setBanners(result.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch banners');
      setLoading(false);
      showSnackbar('Failed to fetch banners', 'error');
    }
  };

  const handleCreate = async (formValues) => {
    try {
      await createBanner(formValues);
      await fetchBanners();
      showSnackbar('Banner created successfully', 'success');
      setOpenForm(false);
    } catch (err) {
      showSnackbar('Failed to create banner', 'error');
    }
  };

  const handleUpdate = async (bannerId, formValues) => {
    try {
      await updateBanner(bannerId, formValues);
      await fetchBanners();
      showSnackbar('Banner updated successfully', 'success');
      setOpenForm(false);
      setCurrentBanner(null);
    } catch (err) {
      showSnackbar('Failed to update banner', 'error');
    }
  };

  const handleDelete = async (bannerId) => {
    try {
      await deleteBanner(bannerId);
      await fetchBanners();
      showSnackbar('Banner deleted successfully', 'success');
    } catch (err) {
      showSnackbar('Failed to delete banner', 'error');
    }
  };

  const handleEdit = (banner) => {
    setCurrentBanner(banner);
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
              Banner Management
            </Typography>
            
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              onClick={() => {
                setCurrentBanner(null);
                setOpenForm(true);
              }}
              sx={{ mb: 2, alignSelf: 'flex-end' }}
            >
              Add New Banner
            </Button>

            {loading ? (
              <CircularProgress sx={{ alignSelf: 'center', my: 4 }} />
            ) : error ? (
              <Typography color="error">{error}</Typography>
            ) : (
              <BannerList 
                banners={banners} 
                onEdit={handleEdit} 
                onDelete={handleDelete} 
              />
            )}
          </Paper>
        </Grid>
      </Grid>

      <BannerForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        onSubmit={currentBanner ? 
          (values) => handleUpdate(currentBanner.bannerId, values) : 
          handleCreate}
        initialValues={currentBanner}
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

export default Banners;