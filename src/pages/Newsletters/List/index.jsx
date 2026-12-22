import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination, 
  Chip
} from '@mui/material'; 
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

const NewsletterList = ({ 
  newsletters, 
  page, 
  rowsPerPage, 
  totalCount,
  onPageChange,
  onRowsPerPageChange,
  onRowClick 
}) => {
  return (
    <Paper>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Subscriber ID</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>isActive</TableCell>
              <TableCell>Subscribed At</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {newsletters.map((newsletter) => (
              <TableRow 
                key={newsletter.subscriberId} 
                hover
                onClick={() => onRowClick(newsletter.subscriberId)}
                sx={{ cursor: 'pointer' }}
              >
                <TableCell>#{newsletter.subscriberId}</TableCell>
                <TableCell>{newsletter.email}</TableCell>
                <TableCell>
                <Chip
                  icon={newsletter.isActive ? <CheckCircleIcon /> : <CancelIcon />}
                  label={newsletter.isActive ? 'Active' : 'Inactive'}
                  color={newsletter.isActive ? 'success' : 'error'}
                  variant="outlined"
                />
              </TableCell>
              <TableCell>
                                {new Date(newsletter.subscribedAt).toLocaleDateString()}
                              </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={totalCount}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={onPageChange}
        onRowsPerPageChange={onRowsPerPageChange}
      />
    </Paper>
  );
};

export default NewsletterList;