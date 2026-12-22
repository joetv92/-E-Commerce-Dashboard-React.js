// components/banners/BannerForm.js
import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Grid,
  Avatar,
  Box,
  Typography
} from '@mui/material';
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';
import { uploadBannerImage } from '../../../Services/BannerService';

const BannerForm = ({ open, onClose, onSubmit, initialValues }) => {
  const [formValues, setFormValues] = useState({
    title: '',
    subtitle: '',
    imageFile: null,
    buttonText: '',
    buttonUrl: '',
    isActive: true,
    displayOrder: 1
  });

  const [previewImage, setPreviewImage] = useState(null); 
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialValues) { 
      setFormValues({
        title: initialValues.title,
        subtitle: initialValues.subtitle,
        imageUrl: initialValues.imageUrl,
        buttonText: initialValues.buttonText,
        buttonUrl: initialValues.buttonUrl,
        isActive: initialValues.isActive,
        displayOrder: initialValues.displayOrder
      });
      setPreviewImage(`https://localhost:7291/images/banners/${initialValues.displayOrder}.jpg?${Date.now()}`);
    } else {
      setFormValues({
        title: '',
        subtitle: '',
        imageUrl: null,
        buttonText: '',
        buttonUrl: '',
        isActive: true,
        displayOrder: 1
      });
      setPreviewImage(null);
    }
  }, [initialValues]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormValues({
      ...formValues,
      [name]: value
    });
  };

  const handleSwitchChange = (e) => {
    setFormValues({
      ...formValues,
      isActive: e.target.checked
    });
  };

  const handleImageChange = async (e) => { 
    const file = e.target.files[0];
    if (!file) return; 
    const formData = new FormData();
    formData.append('file', file);
    formData.append('imageName', formValues.displayOrder);
    try {
      const response = await fetch('https://localhost:7291/api/upload/banner', {
        method: 'POST',
        body: formData, 
      });

      if (!response.ok) {
        throw new Error('Échec de l\'upload');
      } 
      setPreviewImage(`https://localhost:7291/images/banners/${initialValues.displayOrder}.jpg?${Date.now()}`);
    } catch (err) {
      console.log('err','Une erreur est survenue lors de l\'upload'); 
    }
  }; 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try { 

      // Prepare the data to submit
      const bannerData = {
        ...formValues
      };

      await onSubmit(bannerData);
    } catch (error) {
      console.error('Error submitting banner:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        {initialValues ? 'Edit Banner' : 'Create New Banner'}
      </DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Grid container spacing={3}>
            <Grid item xs={12} md={initialValues ? '6' : '12'}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField
                  label="Title"
                  name="title"
                  value={formValues.title}
                  onChange={handleInputChange}
                  fullWidth
                  required
                />
                <TextField
                  label="Subtitle"
                  name="subtitle"
                  value={formValues.subtitle}
                  onChange={handleInputChange}
                  fullWidth
                  multiline
                  rows={3}
                />
                <TextField
                  label="Button Text"
                  name="buttonText"
                  value={formValues.buttonText}
                  onChange={handleInputChange}
                  fullWidth
                />
                <TextField
                  label="Button URL"
                  name="buttonUrl"
                  value={formValues.buttonUrl}
                  onChange={handleInputChange}
                  fullWidth
                />
                <TextField
                  label="Display Order"
                  name="displayOrder"
                  type="number"
                  value={formValues.displayOrder}
                  onChange={handleInputChange}
                  fullWidth
                  inputProps={{ min: 0 }}
                />
                <FormControlLabel
                  control={
                    <Switch
                      checked={formValues.isActive}
                      onChange={handleSwitchChange}
                      color="primary"
                    />
                  }
                  label="Active"
                />
              </Box>
            </Grid>
            {initialValues ? 
            <Grid item xs={12} md={6}>
              <Box sx={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center',
                gap: 2
              }}>
                {previewImage ? (
                  <Avatar
                    variant="rounded"
                    src={previewImage}
                    sx={{ width: '100%', height: 200 }}
                  />
                ) : (
                  <Box sx={{ 
                    width: '100%', 
                    height: 200, 
                    border: '2px dashed gray',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    flexDirection: 'column'
                  }}>
                    <Typography variant="body1" color="textSecondary">
                      Banner Image Preview
                    </Typography>
                  </Box>
                )}
                <input
                  accept="image/*"
                  style={{ display: 'none' }}
                  id="banner-image-upload"
                  type="file"
                  onChange={handleImageChange}
                />
                <label htmlFor="banner-image-upload">
                  <Button
                    variant="contained"
                    component="span"
                    startIcon={<AddPhotoAlternateIcon />}
                  >
                    Upload Image
                  </Button>
                </label> 
              </Box>
            </Grid>
             : 
             <></>
             }
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button 
            type="submit" 
            color="primary" 
            variant="contained"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Saving...' : 'Save'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default BannerForm;