import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Grid,
  FormControlLabel,
  Switch,
  InputAdornment, 
  Box,
  Chip,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  OutlinedInput,
  ListItemText,
  Checkbox
} from '@mui/material'; 
import { getAllProducts } from '../../../Services/PromotionService';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

const PromotionForm = ({ open, onClose, onSubmit, initialValues }) => {
  const [formValues, setFormValues] = useState({
    name: '',
    discountValue: 0,
    isActive: true,
    productIds: []
  });

  const [allProducts, setAllProducts] = useState([]); 

  useEffect(() => {
    const fetchData = async () => {
      const [products] = await Promise.all([
        getAllProducts()
      ]);
      setAllProducts(products.data.collection);
      
      if (initialValues) {
        setFormValues({
          name: initialValues.name,
          discountValue: initialValues.discountValue || 0,
          isActive: initialValues.isActive !== false,
          productIds: initialValues.promotionProducts?.map(p => p.productId.toString()) || []
        }); 
      }
    };
    fetchData();
  }, [initialValues]);

  const handleMultiSelectChange = (event) => {
    const { name, value } = event.target;
    setFormValues({
      ...formValues,
      [name]: value
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
  };

  const handleSwitchChange = (e) => {
    setFormValues({ ...formValues, [e.target.name]: e.target.checked });
  };
 

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formValues);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>{initialValues ? 'Edit Promotion' : 'Create Promotion'}</DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Grid container spacing={3}>
            <Grid item xs={12} md={initialValues ? '6' : '12'}>
              <TextField
                fullWidth
                label="Promotion Name"
                name="name"
                value={formValues.name}
                onChange={handleInputChange}
                required
                margin="normal"
              />
              
              <TextField
                fullWidth
                label="Discount Value"
                name="discountValue"
                type="number"
                value={formValues.discountValue}
                onChange={handleInputChange}
                required
                margin="normal"
                InputProps={{
                  startAdornment: <InputAdornment position="start">$</InputAdornment>,
                }}
              />
              
              <FormControlLabel
                control={
                  <Switch
                    checked={formValues.isActive}
                    onChange={handleSwitchChange}
                    name="isActive"
                  />
                }
                label="Active Promotion"
              />
              
              <FormControl fullWidth margin="normal">
                <InputLabel id="products-label">Products</InputLabel>
                <Select
                  labelId="products-label"
                  id="products-select"
                  multiple
                  name="productIds"
                  value={formValues.productIds}
                  onChange={handleMultiSelectChange}
                  input={<OutlinedInput label="Products" />}
                  renderValue={(selected) => (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {selected.map((value) => (
                        <Chip 
                          key={value} 
                          label={allProducts.find(p => p.productId.toString() === value)?.name || value}
                        />
                      ))}
                    </Box>
                  )}
                  MenuProps={MenuProps}
                >
                  {allProducts?.map?.((product) => (
                    <MenuItem key={product.productId} value={product.productId.toString()}>
                      <Checkbox checked={formValues.productIds.includes(product.productId.toString())} />
                      <ListItemText primary={product.name} />
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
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

export default PromotionForm;