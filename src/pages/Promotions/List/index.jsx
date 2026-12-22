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
  Chip
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

const PromotionList = ({ promotions, onEdit, onDelete }) => {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Discount</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {promotions?.map?.((promotion) => (
            <TableRow key={promotion.promotionId}>
              <TableCell>{promotion.name}</TableCell>
              <TableCell>${promotion.discountValue}</TableCell> 
              <TableCell>
                <Chip
                  icon={promotion.isActive ? <CheckCircleIcon /> : <CancelIcon />}
                  label={promotion.isActive ? 'Active' : 'Inactive'}
                  color={promotion.isActive ? 'success' : 'error'}
                  size="small"
                />
              </TableCell>
              <TableCell>
                <IconButton onClick={() => onEdit(promotion)} size="small">
                  <EditIcon />
                </IconButton>
                <IconButton onClick={() => onDelete(promotion.promotionId)} size="small" color="error">
                  <DeleteIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default PromotionList;