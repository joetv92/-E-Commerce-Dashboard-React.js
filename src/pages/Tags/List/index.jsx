// components/tags/TagList.js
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

const TagList = ({ tags, onEdit, onDelete }) => {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Description</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>CSS Class</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {tags?.map?.((tag) => (
            <TableRow key={tag.tagId}>
              <TableCell>{tag.name}</TableCell>
              <TableCell>{tag.description || '-'}</TableCell>
              <TableCell>
                <Chip
                  icon={tag.isActive ? <CheckCircleIcon /> : <CancelIcon />}
                  label={tag.isActive ? 'Active' : 'Inactive'}
                  color={tag.isActive ? 'success' : 'error'}
                />
              </TableCell>
              <TableCell>
                {tag.cssClass ? (
                  <Chip label={tag.cssClass} variant="outlined" />
                ) : (
                  '-'
                )}
              </TableCell>
              <TableCell>
                <IconButton onClick={() => onEdit(tag)}>
                  <EditIcon color="primary" />
                </IconButton>
                <IconButton onClick={() => onDelete(tag.tagId)}>
                  <DeleteIcon color="error" />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default TagList;