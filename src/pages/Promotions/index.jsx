import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Button,
  Paper,
  CircularProgress,
  Snackbar,
  Box,
  Alert
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import PromotionList from './List';
import PromotionForm from './Form';
import { getPromotions, createPromotion, updatePromotion, deletePromotion } from '../../Services/PromotionService';

const Promotions = () => {
  const [promotions, setPromotions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openForm, setOpenForm] = useState(false);
  const [currentPromotion, setCurrentPromotion] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  useEffect(() => {
    fetchPromotions();
  }, []);

  const fetchPromotions = async () => {
    try {
      setLoading(true);
      const response = await getPromotions();
      setPromotions(response.data);
    } catch (error) {
      showSnackbar('Failed to load promotions', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      if (currentPromotion) {
        await updatePromotion(currentPromotion.promotionId, formData);
        showSnackbar('Promotion updated successfully', 'success');
      } else {
        await createPromotion(formData);
        showSnackbar('Promotion created successfully', 'success');
      }
      fetchPromotions();
      setOpenForm(false);
    } catch (error) {
      showSnackbar(error.message, 'error');
    }
  };

  const showSnackbar = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="h5">Promotion Management</Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => {
              setCurrentPromotion(null);
              setOpenForm(true);
            }}
          >
            New Promotion
          </Button>
        </Box>

        {loading ? (
          <CircularProgress sx={{ display: 'block', mx: 'auto', my: 4 }} />
        ) : (
          <PromotionList
            promotions={promotions}
            onEdit={(promotion) => {
              setCurrentPromotion(promotion);
              setOpenForm(true);
            }}
            onDelete={async (promotionId) => {
              if (window.confirm('Delete this promotion?')) {
                try {
                  await deletePromotion(promotionId);
                  showSnackbar('Promotion deleted', 'success');
                  fetchPromotions();
                } catch (error) {
                  showSnackbar('Delete failed', 'error');
                }
              }
            }}
          />
        )}
      </Paper>

      <PromotionForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        onSubmit={handleSubmit}
        initialValues={currentPromotion}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Promotions;