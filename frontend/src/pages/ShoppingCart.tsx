import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  IconButton,
  TextField,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Chip
} from '@mui/material';
import {
  ArrowBack,
  Add,
  Remove,
  Delete,
  Security
} from '@mui/icons-material';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  category: string;
  description: string;
}

interface ShoppingCartProps {
  cartItems: CartItem[];
  onBack: () => void;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onProceedToCheckout: () => void;
}

const ShoppingCart: React.FC<ShoppingCartProps> = ({
  cartItems,
  onBack,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoDiscount, setPromoDiscount] = useState(0);

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 0 ? (subtotal > 5000 ? 0 : 99) : 0;
  const tax = subtotal * 0.08; // 8% tax
  const discount = subtotal * promoDiscount;
  const total = subtotal + shipping + tax - discount;

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'SAVE10') {
      setAppliedPromo('SAVE10');
      setPromoDiscount(0.10);
    } else {
      setAppliedPromo(null);
      setPromoDiscount(0);
    }
  };

  const handleQuantityChange = (id: string, change: number) => {
    const item = cartItems.find(item => item.id === id);
    if (item) {
      const newQuantity = Math.max(1, item.quantity + change);
      onUpdateQuantity(id, newQuantity);
    }
  };

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      background: '#f8fafc',
      py: 2
    }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <IconButton 
            onClick={onBack}
            sx={{ 
              color: '#34e89e',
              bgcolor: 'rgba(52, 232, 158, 0.1)',
              '&:hover': { bgcolor: 'rgba(52, 232, 158, 0.2)' }
            }}
          >
            <ArrowBack />
          </IconButton>
          <Typography variant="h5" sx={{ color: '#1f2937', ml: 2, fontWeight: 600 }}>
            Shopping Cart ({cartItems.length} items)
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {/* Cart Items */}
          <Grid item xs={12} md={8}>
            <Card sx={{ 
              borderRadius: 3,
              boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
              bgcolor: 'rgba(255,255,255,0.95)',
              backdropFilter: 'blur(10px)'
            }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Cart Items
                </Typography>

                {cartItems.length === 0 ? (
                  <Box sx={{ textAlign: 'center', py: 4 }}>
                    <Typography variant="h6" color="text.secondary">
                      Your cart is empty
                    </Typography>
                    <Button 
                      variant="contained" 
                      onClick={onBack}
                      sx={{ mt: 2, bgcolor: '#667eea' }}
                    >
                      Continue Shopping
                    </Button>
                  </Box>
                ) : (
                  <List sx={{ p: 0 }}>
                    {cartItems.map((item, index) => (
                      <React.Fragment key={item.id}>
                        <ListItem sx={{ px: 0, py: 2 }}>
                          <ListItemAvatar>
                            <Avatar
                              src={item.image}
                              alt={item.name}
                              variant="rounded"
                              sx={{ width: 80, height: 80, mr: 2 }}
                            />
                          </ListItemAvatar>
                          
                          <ListItemText
                            primary={
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <Box>
                                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                    {item.name}
                                  </Typography>
                                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                                    {item.description}
                                  </Typography>
                                  <Chip label={item.category} size="small" color="primary" variant="outlined" />
                                </Box>
                                <Typography variant="h6" sx={{ color: '#667eea', fontWeight: 700 }}>
                                  ₹{item.price.toLocaleString()}
                                </Typography>
                              </Box>
                            }
                            secondary={
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                  <IconButton 
                                    size="small"
                                    onClick={() => handleQuantityChange(item.id, -1)}
                                    disabled={item.quantity <= 1}
                                  >
                                    <Remove />
                                  </IconButton>
                                  <Typography sx={{ mx: 2, minWidth: '20px', textAlign: 'center' }}>
                                    {item.quantity}
                                  </Typography>
                                  <IconButton 
                                    size="small"
                                    onClick={() => handleQuantityChange(item.id, 1)}
                                  >
                                    <Add />
                                  </IconButton>
                                </Box>
                                
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                    ₹{(item.price * item.quantity).toLocaleString()}
                                  </Typography>
                                  <IconButton 
                                    color="error"
                                    onClick={() => onRemoveItem(item.id)}
                                  >
                                    <Delete />
                                  </IconButton>
                                </Box>
                              </Box>
                            }
                          />
                        </ListItem>
                        {index < cartItems.length - 1 && <Divider />}
                      </React.Fragment>
                    ))}
                  </List>
                )}
              </CardContent>
            </Card>
          </Grid>

          {/* Order Summary */}
          <Grid item xs={12} md={4}>
            <Grid container spacing={2}>
              {/* Promo Code */}
              <Grid item xs={12}>
                <Card sx={{ 
                  borderRadius: 3,
                  boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
                  bgcolor: 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(10px)'
                }}>
                  <CardContent>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, display: 'flex', alignItems: 'center' }}>
                      🏷️ Promo Code
                    </Typography>
                    
                    <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                      <TextField
                        size="small"
                        placeholder="Enter promo code"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        sx={{ flex: 1 }}
                      />
                      <Button 
                        variant="outlined"
                        onClick={handleApplyPromo}
                        disabled={!promoCode}
                      >
                        Apply
                      </Button>
                    </Box>
                    
                    {appliedPromo && (
                      <Chip 
                        label={`${appliedPromo} applied - 10% off`}
                        color="success"
                        size="small"
                      />
                    )}
                    
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                      Try code: <strong>SAVE10</strong> for 10% off
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>

              {/* Order Summary */}
              <Grid item xs={12}>
                <Card sx={{ 
                  borderRadius: 3,
                  boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
                  bgcolor: 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(10px)'
                }}>
                  <CardContent>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                      Order Summary
                    </Typography>

                    <Box sx={{ mb: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography>Subtotal ({cartItems.length} items):</Typography>
                        <Typography>₹{subtotal.toLocaleString()}</Typography>
                      </Box>
                      
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography>Shipping:</Typography>
                        <Typography color={shipping === 0 ? 'success.main' : 'inherit'}>
                          {shipping === 0 ? 'FREE' : `₹${shipping}`}
                        </Typography>
                      </Box>
                      
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography>Tax:</Typography>
                        <Typography>₹{tax.toFixed(2)}</Typography>
                      </Box>
                      
                      {discount > 0 && (
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                          <Typography color="success.main">Discount:</Typography>
                          <Typography color="success.main">-₹{discount.toFixed(2)}</Typography>
                        </Box>
                      )}
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        Total:
                      </Typography>
                      <Typography variant="h5" sx={{ fontWeight: 700, color: '#667eea' }}>
                        ₹{total.toFixed(2)}
                      </Typography>
                    </Box>

                    <Button
                      variant="contained"
                      fullWidth
                      size="large"
                      onClick={onProceedToCheckout}
                      disabled={cartItems.length === 0}
                      sx={{
                        bgcolor: '#667eea',
                        color: 'white',
                        py: 1.5,
                        fontSize: '1.1rem',
                        fontWeight: 600,
                        '&:hover': { bgcolor: '#5a67d8' }
                      }}
                    >
                      Proceed to Checkout
                    </Button>

                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 2 }}>
                      <Security sx={{ fontSize: 16, color: '#666', mr: 0.5 }} />
                      <Typography variant="body2" color="text.secondary">
                        Secure checkout with SSL encryption
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default ShoppingCart;
