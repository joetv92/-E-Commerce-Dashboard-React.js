// components/colors/ColorManagement.js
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
import ColorList from './List';
import ColorForm from './Form';
import { getColors, createColor, updateColor, deleteColor } from '../../Services/ColorService';

const Colors = () => {
  const [colors, setColors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openForm, setOpenForm] = useState(false);
  const [currentColor, setCurrentColor] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');

  useEffect(() => {
    fetchColors();
  }, []);

  const fetchColors = async () => {
    try {
      setLoading(true);
      const result = await getColors();
      setColors(result.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch colors');
      setLoading(false);
      showSnackbar('Failed to fetch colors', 'error');
    }
  };

  const handleCreate = async (formValues) => {
    try {
      await createColor(formValues);
      await fetchColors();
      showSnackbar('Color created successfully', 'success');
      setOpenForm(false);
    } catch (err) {
      showSnackbar('Failed to create color', 'error');
    }
  };

  const handleUpdate = async (colorId, formValues) => {
    try {
      await updateColor(colorId, formValues);
      await fetchColors();
      showSnackbar('Color updated successfully', 'success');
      setOpenForm(false);
      setCurrentColor(null);
    } catch (err) {
      showSnackbar('Failed to update color', 'error');
    }
  };

  const handleDelete = async (colorId) => {
    try {
      await deleteColor(colorId);
      await fetchColors();
      showSnackbar('Color deleted successfully', 'success');
    } catch (err) {
      showSnackbar('Failed to delete color', 'error');
    }
  };

  const showSnackbar = (message, severity) => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
            <Typography variant="h4" component="h1" gutterBottom>
              Color Management
            </Typography>
            
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              onClick={() => {
                setCurrentColor(null);
                setOpenForm(true);
              }}
              sx={{ mb: 2, alignSelf: 'flex-end' }}
            >
              Add New Color
            </Button>

            {loading ? (
              <CircularProgress sx={{ alignSelf: 'center', my: 4 }} />
            ) : error ? (
              <Typography color="error">{error}</Typography>
            ) : (
              <ColorList 
                colors={colors} 
                onEdit={(color) => {
                  setCurrentColor(color);
                  setOpenForm(true);
                }} 
                onDelete={handleDelete} 
              />
            )}
          </Paper>
        </Grid>
      </Grid>

      <ColorForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        onSubmit={currentColor ? 
          (values) => handleUpdate(currentColor.colorId, values) : 
          handleCreate}
        initialValues={currentColor}
      />

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={() => setSnackbarOpen(false)}
      >
        <Alert 
          onClose={() => setSnackbarOpen(false)} 
          severity={snackbarSeverity}
          sx={{ width: '100%' }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Colors;