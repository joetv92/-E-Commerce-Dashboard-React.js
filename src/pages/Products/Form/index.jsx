// components/products/ProductForm.js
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
  MenuItem,
  InputAdornment,
  Typography,
  Avatar,
  Box,
  Chip,
  Select,
  InputLabel,
  FormControl,
  OutlinedInput,
  ListItemText,
  Checkbox
} from '@mui/material';
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';
import { getCategories, getBrands ,getSizes, getColors } from '../../../Services/ProductService';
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
const ProductForm = ({ open, onClose, onSubmit, initialValues }) => {
  const [formValues, setFormValues] = useState({
    name: '',
    description: '',
    sku: '',
    price: 0,
    stockQuantity: 0,
    categoryId: null,
    brandId: null,
    isFeatured: false,
    isSale: false,
    isNew: true,
    imageFile: null,
    sizes: [],
    colors: []
  });
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [previewImage1, setPreviewImage1] = useState(null);
  const [previewImage2, setPreviewImage2] = useState(null);
  const [previewImage3, setPreviewImage3] = useState(null);
  const [previewImage4, setPreviewImage4] = useState(null);
  const [sizes, setSizes] = useState([]);
  const [colors, setColors] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      const [cats, brds, szs, clrs] = await Promise.all([
        getCategories(),
        getBrands(),
        getSizes(),
        getColors()
      ]);
      setCategories(cats.data);
      setBrands(brds.data);
      setSizes(szs.data);
      setColors(clrs.data);
    };
    fetchData();
  }, []);

  const handleMultiSelectChange = (event) => {
    const { name, value } = event.target;
    setFormValues({
      ...formValues,
      [name]: value
    });
  };

  useEffect(() => {
    if (initialValues) { 
      setFormValues({
        name: initialValues.name,
        description: initialValues.description || '',
        sku: initialValues.sku,
        price: initialValues.price,
        stockQuantity: initialValues.stockQuantity || 0,
        categoryId: initialValues.categoryId || null,
        brandId: initialValues.brandId || null,
        isFeatured: Boolean(initialValues.isFeatured),
        isSale: Boolean(initialValues.isSale),
        isNew: Boolean(initialValues.isNew),
        sizes: initialValues.productSizes?.map(ps => ps.sizeId.toString()) || [],
        colors: initialValues.productColors?.map(pc => pc.colorId.toString()) || []
      });
      setPreviewImage1(`https://localhost:7291/images/products/${initialValues.productId}/1.jpg?${Date.now()}`);
        setPreviewImage2(`https://localhost:7291/images/products/${initialValues.productId}/2.jpg?${Date.now()}`);
        setPreviewImage3(`https://localhost:7291/images/products/${initialValues.productId}/3.jpg?${Date.now()}`);
        setPreviewImage4(`https://localhost:7291/images/products/${initialValues.productId}/4.jpg?${Date.now()}`);
    }else {
      setFormValues({
        name: '',
    description: '',
    sku: '',
    price: 0,
    stockQuantity: 0,
    categoryId: null,
    brandId: null,
    isFeatured: false,
    isSale: false,
    isNew: true,
    imageFile: null,
    sizes: [],
    colors: []
      });
    }
  }, [initialValues]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
  };

  const handleSwitchChange = (e) => {
    setFormValues({ ...formValues, [e.target.name]: e.target.checked });
  };

  const handleImageChange = async (e, imageName) => {
    console.log('imageName',imageName);
    const file = e.target.files[0];
    if (!file) return; 
    const formData = new FormData();
    formData.append('file', file);
    formData.append('imageName', imageName);
    formData.append('productId', initialValues.productId);
    try {
      const response = await fetch('https://localhost:7291/api/upload/product', {
        method: 'POST',
        body: formData, 
      });

      if (!response.ok) {
        throw new Error('Échec de l\'upload');
      }  
      setPreviewImage1(`https://localhost:7291/images/products/${initialValues.productId}/1.jpg?${Date.now()}`);
        setPreviewImage2(`https://localhost:7291/images/products/${initialValues.productId}/2.jpg?${Date.now()}`);
        setPreviewImage3(`https://localhost:7291/images/products/${initialValues.productId}/3.jpg?${Date.now()}`);
        setPreviewImage4(`https://localhost:7291/images/products/${initialValues.productId}/4.jpg?${Date.now()}`);
    } catch (err) {
      console.log('err','Une erreur est survenue lors de l\'upload'); 
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formValues);
  };
const  getContrastText = (hexColor) => {
  // Convert hex to RGB
  const r = parseInt(hexColor.slice(1, 3), 16);
  const g = parseInt(hexColor.slice(3, 5), 16);
  const b = parseInt(hexColor.slice(5, 7), 16);

  // Calculate luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

  // Return black or white depending on luminance
  return luminance > 0.5 ? '#000000' : '#ffffff';
}
  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>{initialValues ? 'Edit Product' : 'Create Product'}</DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Grid container spacing={3}>
            <Grid item xs={12} md={initialValues ? '6' : '12'}>
              <TextField
                fullWidth
                label="Product Name"
                name="name"
                value={formValues.name}
                onChange={handleInputChange}
                required
                margin="normal"
              />
              <TextField
                fullWidth
                label="Description"
                name="description"
                value={formValues.description}
                onChange={handleInputChange}
                multiline
                rows={4}
                margin="normal"
              />
              <TextField
                fullWidth
                label="SKU"
                name="sku"
                value={formValues.sku}
                onChange={handleInputChange}
                required
                margin="normal"
              />
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label="Price"
                    name="price"
                    type="number"
                    value={formValues.price}
                    onChange={handleInputChange}
                    required
                    margin="normal"
                    InputProps={{
                      startAdornment: <InputAdornment position="start">$</InputAdornment>,
                    }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label="Stock Quantity"
                    name="stockQuantity"
                    type="number"
                    value={formValues.stockQuantity}
                    onChange={handleInputChange}
                    required
                    margin="normal"
                  />
                </Grid>
              </Grid>
              <TextField
                select
                fullWidth
                label="Category"
                name="categoryId"
                value={formValues.categoryId || ''}
                onChange={handleInputChange}
                margin="normal"
              >
                {/* Option par défaut */}
                <MenuItem value="">
                  <em>Select a category</em>
                </MenuItem>
                {/* Options des catégories */}
                {categories.map((category) => (
                  <MenuItem key={category.categoryId} value={category.categoryId}>
                    {category.name}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                select
                fullWidth
                label="Brand"
                name="brandId"
                value={formValues.brandId || ''}
                onChange={handleInputChange}
                margin="normal"
              >
                {/* Option par défaut */}
                <MenuItem value="">
                  <em>Select a brand</em>
                </MenuItem>
                {/* Options des marques */}
                {brands.map((brand) => (
                  <MenuItem key={brand.brandId} value={brand.brandId}>
                    {brand.name}
                  </MenuItem>
                ))}
              </TextField>
              <Box>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={formValues.isFeatured}
                        onChange={handleSwitchChange}
                        name="isFeatured"
                      />
                    }
                    label="Featured Product"
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={formValues.isSale}
                        onChange={handleSwitchChange}
                        name="isSale"
                      />
                    }
                    label="On Sale"
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={formValues.isNew}
                        onChange={handleSwitchChange}
                        name="isNew"
                      />
                    }
                    label="New Product"
                  />
                </Box>
                <FormControl fullWidth margin="normal">
                  <InputLabel id="sizes-label">Sizes</InputLabel>
                  <Select
                    labelId="sizes-label"
                    id="sizes-select"
                    multiple
                    name="sizes"
                    value={formValues.sizes}
                    onChange={handleMultiSelectChange}
                    input={<OutlinedInput label="Sizes" />}
                    renderValue={(selected) => (
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {selected.map((value) => (
                          <Chip key={value} label={sizes.find(s => s.sizeId == value)?.name || value} />
                        ))}
                      </Box>
                    )}
                    MenuProps={MenuProps}
                  >
                    {sizes.map((size) => (
                      <MenuItem key={size.sizeId} value={size.sizeId}>
                        <Checkbox checked={formValues.sizes.includes((size.sizeId).toString())} />
                        <ListItemText primary={`${size.name}`} />
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl fullWidth margin="normal">
                  <InputLabel id="colors-label">Colors</InputLabel>
                  <Select
                    labelId="colors-label"
                    id="colors-select"
                    multiple
                    name="colors"
                    value={formValues.colors}
                    onChange={handleMultiSelectChange}
                    input={<OutlinedInput label="Colors" />}
                    renderValue={(selected) => (
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {selected.map((value) => {
                          const color = colors.find(c => c.colorId == value);
                          return (
                            <Chip 
                              key={value} 
                              label={color?.name || value}
                              sx={{ 
                                backgroundColor: color?.hexCode || '#fff',
                                color: color?.hexCode ? getContrastText(color.hexCode) : '#000'
                              }}
                            />
                          );
                        })}
                      </Box>
                    )}
                    MenuProps={MenuProps}
                  >
                    {colors.map((color) => (
                      <MenuItem key={color.colorId} value={color.colorId}>
                        <Checkbox checked={formValues.colors.includes((color.colorId).toString())} /> 
                        <Box sx={{
                          width: 20,
                          height: 20,
                          backgroundColor: color.hexCode,
                          marginRight: 2,
                          border: '1px solid #ddd'
                        }} />
                        <ListItemText primary={`${color.name}`} />
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
            </Grid>
            {initialValues ? 
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box sx={{ 
                  border: '1px dashed #ccc', 
                  borderRadius: 1, 
                  p: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center'
                }}>
                  {previewImage1 ? (
                    <Avatar
                      variant="rounded"
                      src={previewImage1}
                      sx={{ width: '100%', height: 200, mb: 2 }}
                    />
                  ) : (
                    <Typography color="textSecondary" sx={{ mb: 2 }}>
                      No image selected
                    </Typography>
                  )}
                  <input
                    accept="image/*"
                    style={{ display: 'none' }}
                    id="product-image-upload1"
                    type="file"
                    onChange={(e) => handleImageChange(e, '1')}
                  />
                  <label htmlFor="product-image-upload1">
                    <Button
                      variant="outlined"
                      component="span"
                      startIcon={<AddPhotoAlternateIcon />}
                    >
                      Upload Image
                    </Button>
                  </label>
                </Box>
                <Box sx={{ 
                  border: '1px dashed #ccc', 
                  borderRadius: 1, 
                  p: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center'
                }}>
                  {previewImage2 ? (
                    <Avatar
                      variant="rounded"
                      src={previewImage2}
                      sx={{ width: '100%', height: 200, mb: 2 }}
                    />
                  ) : (
                    <Typography color="textSecondary" sx={{ mb: 2 }}>
                      No image selected2
                    </Typography>
                  )}
                  <input
                    accept="image/*"
                    style={{ display: 'none' }}
                    id="product-image-upload2"
                    type="file"
                    onChange={(e) => handleImageChange(e, '2')}
                  />
                  <label htmlFor="product-image-upload2">
                    <Button
                      variant="outlined"
                      component="span"
                      startIcon={<AddPhotoAlternateIcon />}
                    >
                      Upload Image
                    </Button>
                  </label>
                </Box>
                <Box sx={{ 
                  border: '1px dashed #ccc', 
                  borderRadius: 1, 
                  p: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center'
                }}>
                  {previewImage3 ? (
                    <Avatar
                      variant="rounded"
                      src={previewImage3}
                      sx={{ width: '100%', height: 200, mb: 2 }}
                    />
                  ) : (
                    <Typography color="textSecondary" sx={{ mb: 2 }}>
                      No image selected
                    </Typography>
                  )}
                  <input
                    accept="image/*"
                    style={{ display: 'none' }}
                    id="product-image-upload3"
                    type="file"
                    onChange={(e) => handleImageChange(e, '3')}
                  />
                  <label htmlFor="product-image-upload3">
                    <Button
                      variant="outlined"
                      component="span"
                      startIcon={<AddPhotoAlternateIcon />}
                    >
                      Upload Image
                    </Button>
                  </label>
                </Box>
                <Box sx={{ 
                  border: '1px dashed #ccc', 
                  borderRadius: 1, 
                  p: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center'
                }}>
                  {previewImage4 ? (
                    <Avatar
                      variant="rounded"
                      src={previewImage4}
                      sx={{ width: '100%', height: 200, mb: 2 }}
                    />
                  ) : (
                    <Typography color="textSecondary" sx={{ mb: 2 }}>
                      No image selected
                    </Typography>
                  )}
                  <input
                    accept="image/*"
                    style={{ display: 'none' }}
                    id="product-image-upload4"
                    type="file"
                    onChange={(e) => handleImageChange(e, '4')}
                  />
                  <label htmlFor="product-image-upload4">
                    <Button
                      variant="outlined"
                      component="span"
                      startIcon={<AddPhotoAlternateIcon />}
                    >
                      Upload Image
                    </Button>
                  </label>
                </Box>
              </Box>
            </Grid>
            : 
             <></>
             }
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

export default ProductForm;