// components/colors/ColorForm.js
import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Grid,
  Box,
  Avatar,
  Typography
} from '@mui/material';
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';
import ColorLensIcon from '@mui/icons-material/ColorLens';

const ColorForm = ({ open, onClose, onSubmit, initialValues }) => {
  const [formValues, setFormValues] = useState({
    name: '',
    hexCode: '#ffffff'
  });

  useEffect(() => {
    if (initialValues) {
      setFormValues({
        name: initialValues.name,
        cssClass: initialValues.cssClass,
        hexCode: initialValues.hexCode || '#ffffff'
      });
    }
  }, [initialValues]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formValues);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>{initialValues ? 'Edit Color' : 'Create Color'}</DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Color Name"
                name="name"
                value={formValues.name}
                onChange={handleInputChange}
                required
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="Css Class "
                name="cssClass"
                value={formValues.cssClass}
                onChange={handleInputChange}
                required
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="Hex Code"
                name="hexCode"
                value={formValues.hexCode}
                onChange={handleInputChange}
                InputProps={{
                  startAdornment: (
                    <ColorLensIcon 
                      sx={{ 
                        color: formValues.hexCode, 
                        mr: 1,
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        padding: '4px'
                      }}
                    />
                  )
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Box sx={{ 
                display: 'flex', 
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                border: '1px dashed #ddd',
                borderRadius: '4px',
                p: 4
              }}>
                <Avatar
                  sx={{ 
                    width: 100, 
                    height: 100, 
                    bgcolor: formValues.hexCode,
                    mb: 2
                  }}
                >
                  <ColorLensIcon fontSize="large" />
                </Avatar>
                <Typography variant="body1">
                  {formValues.name || 'Color Preview'}
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" color="primary" variant="contained">
            Save
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default ColorForm;