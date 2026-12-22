import React, {useEffect} from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
  Chip,
  Avatar
} from '@mui/material';

const OrderItemsDialog = ({ open, onClose, order }) => {
  //if (!order) return null;


    

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        Order #{order.orderId} Details
      </DialogTitle>
      <DialogContent>
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle1">
            Customer: {order.user ? `${order.user.firstName} ${order.user.lastName}` : 'Guest'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Date: {new Date(order.orderDate).toLocaleString()}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Status: <Chip 
              label={order.status} 
              size="small"
              color={
                order.status === 'Delivered' ? 'success' :
                order.status === 'Pending' ? 'warning' :
                order.status === 'Cancelled' ? 'error' : 'default'
              }
            />
          </Typography>
        </Box>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Product</TableCell>
                <TableCell>Price</TableCell>
                <TableCell>Quantity</TableCell>
                <TableCell>Size</TableCell>
                <TableCell>Color</TableCell>
                <TableCell align="right">Total</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {order.orderItems?.map((item) => (
                <TableRow key={item.orderItemId}>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Avatar 
                        src={`https://localhost:7291/images/products/${item.productId}/1.jpg`} 
                        sx={{ width: 40, height: 40, mr: 2 }}
                      />
                      {item.product?.name || `Product ID: ${item.productId}`}
                    </Box>
                  </TableCell>
                  <TableCell>${item.price?.toFixed(2)}</TableCell>
                  <TableCell>{item.quantity}</TableCell>
                  <TableCell>{item.size}</TableCell>
                  <TableCell>
                    {item.color && (
                      <Chip 
                        size="small"
                        sx={{ 
                          backgroundColor: item.colorHex || '#fff',
                          color: item.colorHex ? getContrastText(item.colorHex) : '#000'
                        }}
                        label={item.color}
                      />
                    )}
                  </TableCell>
                  <TableCell align="right">
                    ${(item.price * item.quantity)?.toFixed(2)}
                  </TableCell>
                </TableRow>
              ))}
              <TableRow>
                <TableCell colSpan={5} align="right">
                  <Typography variant="subtitle1">Subtotal:</Typography>
                </TableCell>
                <TableCell align="right">
                  <Typography variant="subtitle1">
                    ${order.subtotal?.toFixed(2)}
                  </Typography>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell colSpan={5} align="right">
                  <Typography variant="body2">Shipping:</Typography>
                </TableCell>
                <TableCell align="right">
                  <Typography variant="body2">
                    ${order.shippingCost?.toFixed(2)}
                  </Typography>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell colSpan={5} align="right">
                  <Typography variant="h6">Total:</Typography>
                </TableCell>
                <TableCell align="right">
                  <Typography variant="h6">
                    ${order.totalAmount?.toFixed(2)}
                  </Typography>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
};

// Fonction utilitaire pour le contraste du texte
function getContrastText(hexColor) {
  // ... implémentez la même fonction que dans vos autres composants
  return '#000'; // Simplification pour l'exemple
}

export default OrderItemsDialog;