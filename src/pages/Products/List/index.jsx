// components/products/ProductList.js
import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Avatar,
  Chip,
  Box
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const ProductList = ({ products, onEdit, onDelete }) => {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Image</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>SKU</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Stock</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {products?.collection?.map?.((product) => (
            <TableRow key={product.productId}>
              <TableCell>
                <Avatar 
                  variant="rounded" 
                  src={`https://localhost:7291/images/products/${product.productId}/1.jpg`}
                  sx={{ width: 56, height: 56 }}
                />
              </TableCell>
              <TableCell>{product.name}</TableCell>
              <TableCell>{product.sku}</TableCell>
              <TableCell>${product.price.toFixed(2)}</TableCell>
              <TableCell>{product.stockQuantity}</TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  {product.isFeatured && <Chip label="Featured" size="small" color="primary" />}
                  {product.isSale && <Chip label="Sale" size="small" color="secondary" />}
                  {product.isNew && <Chip label="New" size="small" color="success" />}
                </Box>
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <IconButton onClick={() => onEdit(product)}>
                    <EditIcon color="primary" />
                  </IconButton>
                  <IconButton onClick={() => onDelete(product.productId)}>
                    <DeleteIcon color="error" />
                  </IconButton>
                </Box>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ProductList;