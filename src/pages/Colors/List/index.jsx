// components/colors/ColorList.js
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
  Box
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import ColorLensIcon from '@mui/icons-material/ColorLens';

const ColorList = ({ colors, onEdit, onDelete }) => {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Preview</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Hex Code</TableCell>
            <TableCell>Css Class</TableCell> 
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {colors?.map?.((color) => (
            <TableRow key={color.colorId}>
              <TableCell>
                <Avatar 
                  sx={{ 
                    bgcolor: color.hexCode || '#ffffff', 
                    width: 24, 
                    height: 24 
                  }}
                >
                  <ColorLensIcon sx={{ fontSize: '1rem' }} />
                </Avatar>
              </TableCell>
              <TableCell>{color.name}</TableCell>
              <TableCell>{color.hexCode || 'N/A'}</TableCell>
              <TableCell>{color.cssClass}</TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <IconButton onClick={() => onEdit(color)}>
                    <EditIcon color="primary" />
                  </IconButton>
                  <IconButton onClick={() => onDelete(color.colorId)}>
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

export default ColorList;