// components/banners/BannerList.js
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
  Chip,
  Avatar,
  Box
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

const BannerList = ({ banners, onEdit, onDelete }) => {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Image</TableCell>
            <TableCell>Title</TableCell>
            <TableCell>Subtitle</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Order</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {banners?.map?.((banner) => (
            <TableRow key={banner.bannerId}>
              <TableCell>
                <Avatar 
                  variant="rounded" 
                  src={`https://localhost:7291/images/banners/${banner.displayOrder}.jpg`} 
                  sx={{ width: 80, height: 60 }}
                />
              </TableCell>
              <TableCell>{banner.title}</TableCell>
              <TableCell>{banner.subtitle}</TableCell>
              <TableCell>
                <Chip
                  icon={banner.isActive ? <CheckCircleIcon /> : <CancelIcon />}
                  label={banner.isActive ? 'Active' : 'Inactive'}
                  color={banner.isActive ? 'success' : 'error'}
                  variant="outlined"
                />
              </TableCell>
              <TableCell>{banner.displayOrder}</TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <IconButton 
                    color="primary" 
                    onClick={() => onEdit(banner)}
                    aria-label="edit"
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton 
                    color="error" 
                    onClick={() => onDelete(banner.bannerId)}
                    aria-label="delete"
                  >
                    <DeleteIcon />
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

export default BannerList;