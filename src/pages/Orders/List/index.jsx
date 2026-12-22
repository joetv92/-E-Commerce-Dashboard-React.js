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
  IconButton,
  Chip
} from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';

const OrderList = ({ 
  orders, 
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
              <TableCell>Order ID</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Amount</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Items</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((order) => (
              <TableRow 
                key={order.orderId} 
                hover
                onClick={() => onRowClick(order.orderId)}
                sx={{ cursor: 'pointer' }}
              >
                <TableCell>#{order.orderId}</TableCell>
                <TableCell>
                  {new Date(order.orderDate).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  {order.user ? `${order.user.firstName} ${order.user.lastName}` : 'Guest'}
                </TableCell>
                <TableCell>${order.totalAmount.toFixed(2)}</TableCell>
                <TableCell>
                  <Chip 
                    label={order.status} 
                    color={
                      order.status === 'Delivered' ? 'success' :
                      order.status === 'Pending' ? 'warning' :
                      order.status === 'Cancelled' ? 'error' : 'default'
                    }
                  />
                </TableCell>
                <TableCell>{order.orderItems?.length || 0}</TableCell>
                <TableCell>
                  <IconButton onClick={(e) => {
                    e.stopPropagation();
                    onRowClick(order.orderId);
                  }}>
                    <InfoIcon color="primary" />
                  </IconButton>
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

export default OrderList;