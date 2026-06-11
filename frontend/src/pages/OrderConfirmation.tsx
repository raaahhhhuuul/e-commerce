import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Divider,
  Chip,
  AppBar,
  Toolbar,
  IconButton
} from '@mui/material';
import {
  CheckCircle,
  Home,
  LocalShipping,
  Receipt,
  ArrowBack
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useUser } from '../contexts/UserContext';
import ProfileMenu from '../components/ProfileMenu';

interface OrderConfirmationProps {
  orderId: string;
  onBackToStore: () => void;
  onLogout: () => void;
}

const OrderConfirmation: React.FC<OrderConfirmationProps> = ({ orderId, onBackToStore, onLogout }) => {
  const { getOrderById } = useUser();
  const [order, setOrder] = useState<any>(null);

  useEffect(() => {
    const orderData = getOrderById(orderId);
    setOrder(orderData);
  }, [orderId, getOrderById]);

  if (!order) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h5">Order not found</Typography>
        <Button onClick={onBackToStore} sx={{ mt: 2 }}>Back to Store</Button>
      </Box>
    );
  }

  const estimatedDelivery = new Date();
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 5);

  return (
    <Box sx={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      {/* Header */}
      <AppBar 
        position="sticky" 
        sx={{ 
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
          color: '#333'
        }}
      >
        <Toolbar>
          <IconButton onClick={onBackToStore} sx={{ mr: 2 }}>
            <ArrowBack />
          </IconButton>
          
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
            Order Confirmation
          </Typography>

          <ProfileMenu onLogout={onLogout} />
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ py: 4 }}>
        {/* Success Message */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Card
            sx={{
              p: 4,
              mb: 4,
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(20px)',
              borderRadius: 3,
              boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
              textAlign: 'center'
            }}
          >
            <CheckCircle 
              sx={{ 
                fontSize: 80, 
                color: '#4caf50', 
                mb: 2 
              }} 
            />
            
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, color: '#333' }}>
              Order Confirmed!
            </Typography>
            
            <Typography variant="h6" sx={{ mb: 2, color: 'text.secondary' }}>
              Order #{order.id}
            </Typography>
            
            <Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>
              Thank you for your purchase! We've received your order and will send you a confirmation email shortly.
            </Typography>

            <Chip 
              label={`Total: ₹${order.totalAmount.toFixed(2)}`}
              sx={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                fontWeight: 600,
                fontSize: '1.1rem',
                px: 2,
                py: 1
              }}
            />
          </Card>
        </motion.div>

        <Grid container spacing={4}>
          {/* Order Details */}
          <Grid item xs={12} md={8}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card
                sx={{
                  p: 3,
                  mb: 3,
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: 3,
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
                }}
              >
                <Typography variant="h6" sx={{ mb: 3, fontWeight: 600, display: 'flex', alignItems: 'center' }}>
                  <Receipt sx={{ mr: 1 }} />
                  Order Items
                </Typography>
                
                <List>
                  {order.items.map((item: any, index: number) => (
                    <React.Fragment key={item.productId}>
                      <ListItem sx={{ px: 0 }}>
                        <ListItemAvatar>
                          <Avatar 
                            src={item.image} 
                            variant="rounded" 
                            sx={{ width: 60, height: 60 }} 
                          />
                        </ListItemAvatar>
                        <ListItemText
                          primary={item.productName}
                          secondary={`Quantity: ${item.quantity}`}
                          sx={{ ml: 2 }}
                        />
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </Typography>
                      </ListItem>
                      {index < order.items.length - 1 && <Divider />}
                    </React.Fragment>
                  ))}
                </List>
              </Card>

              {/* Shipping Address */}
              <Card
                sx={{
                  p: 3,
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: 3,
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
                }}
              >
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, display: 'flex', alignItems: 'center' }}>
                  <LocalShipping sx={{ mr: 1 }} />
                  Shipping Address
                </Typography>
                
                <Typography variant="body1" sx={{ lineHeight: 1.6 }}>
                  {order.shippingAddress.street}<br />
                  {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}<br />
                  {order.shippingAddress.country}
                </Typography>
              </Card>
            </motion.div>
          </Grid>

          {/* Order Summary & Status */}
          <Grid item xs={12} md={4}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {/* Order Status */}
              <Card
                sx={{
                  p: 3,
                  mb: 3,
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: 3,
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
                }}
              >
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                  Order Status
                </Typography>
                
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <CheckCircle sx={{ color: '#4caf50', mr: 1 }} />
                  <Typography variant="body2">Order Confirmed</Typography>
                </Box>
                
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                  Estimated delivery: {estimatedDelivery.toLocaleDateString()}
                </Typography>
                
                <Chip 
                  label="Processing"
                  color="primary"
                  sx={{ fontWeight: 600 }}
                />
              </Card>

              {/* Order Summary */}
              <Card
                sx={{
                  p: 3,
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: 3,
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
                }}
              >
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                  Order Summary
                </Typography>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Subtotal:</Typography>
                  <Typography variant="body2">
                    ₹{(order.totalAmount - 9.99 - (order.totalAmount - 9.99) * 0.08).toFixed(2)}
                  </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Shipping:</Typography>
                  <Typography variant="body2">₹9.99</Typography>
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="body2">Tax:</Typography>
                  <Typography variant="body2">
                    ₹{((order.totalAmount - 9.99) * 0.08).toFixed(2)}
                  </Typography>
                </Box>
                
                <Divider sx={{ mb: 2 }} />
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>Total:</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#667eea' }}>
                    ₹{order.totalAmount.toFixed(2)}
                  </Typography>
                </Box>

                <Button
                  fullWidth
                  variant="contained"
                  onClick={onBackToStore}
                  startIcon={<Home />}
                  sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    textTransform: 'none',
                    fontWeight: 600,
                    py: 1.5
                  }}
                >
                  Continue Shopping
                </Button>
              </Card>
            </motion.div>
          </Grid>
        </Grid>

        {/* Additional Information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Card
            sx={{
              p: 3,
              mt: 4,
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(20px)',
              borderRadius: 3,
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
            }}
          >
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
              What's Next?
            </Typography>
            
            <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
              • You'll receive an email confirmation shortly with your order details
            </Typography>
            
            <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
              • We'll send you tracking information once your order ships
            </Typography>
            
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              • Questions? Contact our customer support team anytime
            </Typography>
          </Card>
        </motion.div>
      </Container>
    </Box>
  );
};

export default OrderConfirmation;
