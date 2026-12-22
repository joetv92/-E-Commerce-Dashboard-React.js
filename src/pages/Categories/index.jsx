// components/categories/CategoryManagement.js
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
import CategoryList from './List';
import CategoryForm from './Form';
import { getCategories, createCategory, updateCategory, deleteCategory } from '../../Services/CategoryService';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openForm, setOpenForm] = useState(false);
  const [currentCategory, setCurrentCategory] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const result = await getCategories();
      setCategories(result.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch categories');
      setLoading(false);
      showSnackbar('Failed to fetch categories', 'error');
    }
  };

  const handleCreate = async (formValues) => {
    try {
      await createCategory(formValues);
      await fetchCategories();
      showSnackbar('Category created successfully', 'success');
      setOpenForm(false);
    } catch (err) {
      showSnackbar('Failed to create category', 'error');
    }
  };

  const handleUpdate = async (categoryId, formValues) => {
    try {
      await updateCategory(categoryId, formValues);
      await fetchCategories();
      showSnackbar('Category updated successfully', 'success');
      setOpenForm(false);
      setCurrentCategory(null);
    } catch (err) {
      showSnackbar('Failed to update category', 'error');
    }
  };

  const handleDelete = async (categoryId) => {
    try {
      await deleteCategory(categoryId);
      await fetchCategories();
      showSnackbar('Category deleted successfully', 'success');
    } catch (err) {
      showSnackbar('Failed to delete category', 'error');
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
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
            <Typography variant="h4" component="h1" gutterBottom>
              Category Management
            </Typography>
            
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              onClick={() => {
                setCurrentCategory(null);
                setOpenForm(true);
              }}
              sx={{ mb: 2, alignSelf: 'flex-end' }}
            >
              Add New Category
            </Button>

            {loading ? (
              <CircularProgress sx={{ alignSelf: 'center', my: 4 }} />
            ) : error ? (
              <Typography color="error">{error}</Typography>
            ) : (
              <CategoryList 
                categories={categories} 
                onEdit={(category) => {
                  setCurrentCategory(category);
                  setOpenForm(true);
                }} 
                onDelete={handleDelete} 
              />
            )}
          </Paper>
        </Grid>
      </Grid>

      <CategoryForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        onSubmit={currentCategory ? 
          (values) => handleUpdate(currentCategory.categoryId, values) : 
          handleCreate}
        initialValues={currentCategory}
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

export default Categories;