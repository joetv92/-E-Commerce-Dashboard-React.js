// components/sizes/SizeManagement.js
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
import SizeList from './List';
import SizeForm from './Form';
import { getSizes, createSize, updateSize, deleteSize } from '../../Services/SizeService';

const Sizes = () => {
  const [sizes, setSizes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openForm, setOpenForm] = useState(false);
  const [currentSize, setCurrentSize] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');

  useEffect(() => {
    fetchSizes();
  }, []);

  const fetchSizes = async () => {
    try {
      setLoading(true);
      const result = await getSizes();
      setSizes(result.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch sizes');
      setLoading(false);
      showSnackbar('Failed to fetch sizes', 'error');
    }
  };

  const handleCreate = async (formValues) => {
    try {
      await createSize(formValues);
      await fetchSizes();
      showSnackbar('Size created successfully', 'success');
      setOpenForm(false);
    } catch (err) {
      showSnackbar('Failed to create size', 'error');
    }
  };

  const handleUpdate = async (sizeId, formValues) => {
    try {
      await updateSize(sizeId, formValues);
      await fetchSizes();
      showSnackbar('Size updated successfully', 'success');
      setOpenForm(false);
      setCurrentSize(null);
    } catch (err) {
      showSnackbar('Failed to update size', 'error');
    }
  };

  const handleDelete = async (sizeId) => {
    try {
      await deleteSize(sizeId);
      await fetchSizes();
      showSnackbar('Size deleted successfully', 'success');
    } catch (err) {
      showSnackbar('Failed to delete size', 'error');
    }
  };

  const handleEdit = (size) => {
    setCurrentSize(size);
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
              Size Management
            </Typography>
            
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              onClick={() => {
                setCurrentSize(null);
                setOpenForm(true);
              }}
              sx={{ mb: 2, alignSelf: 'flex-end' }}
            >
              Add New Size
            </Button>

            {loading ? (
              <CircularProgress sx={{ alignSelf: 'center', my: 4 }} />
            ) : error ? (
              <Typography color="error">{error}</Typography>
            ) : (
              <SizeList 
                sizes={sizes} 
                onEdit={handleEdit} 
                onDelete={handleDelete} 
              />
            )}
          </Paper>
        </Grid>
      </Grid>

      <SizeForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        onSubmit={currentSize ? 
          (values) => handleUpdate(currentSize.sizeId, values) : 
          handleCreate}
        initialValues={currentSize}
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

export default Sizes;