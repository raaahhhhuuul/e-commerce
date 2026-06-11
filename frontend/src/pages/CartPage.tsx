import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  IconButton,
  TextField,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Chip,
  AppBar,
  Toolbar,
  Badge,
  Alert
} from '@mui/material';
import {
  ArrowBack,
  Add,
  Remove,
  Delete,
  ShoppingCart,
  LocalOffer,
  Security
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data/products';
import { moreProducts } from '../data/moreProducts';
import ProfileMenu from '../components/ProfileMenu';

interface CartItem {
  id: string;
  quantity: number;
}

interface CartPageProps {
  cart: CartItem[];
  onUpdateCart: (cart: CartItem[]) => void;
  onBack: () => void;
  onCheckout: () => void;
  onLogout: () => void;
}

const CartPage: React.FC<CartPageProps> = ({ 
  cart, 
  onUpdateCart, 
  onBack, 
  onCheckout, 
  onLogout 
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  
  const allProducts = [...products, ...moreProducts];
  
  const cartItems = cart.map(cartItem => {
    const product = allProducts.find(p => p.id === cartItem.id);
    return {
      ...cartItem,
      product: product!
    };
  }).filter(item => item.product);

  const subtotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const promoDiscount = promoApplied ? subtotal * 0.1 : 0; // 10% discount
  const shipping = subtotal > 50 ? 0 : 9.99;
  const tax = (subtotal - promoDiscount) * 0.08;
  const total = subtotal - promoDiscount + shipping + tax;

  const updateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    
    const updatedCart = cart.map(item =>
      item.id === productId ? { ...item, quantity: newQuantity } : item
    );
    onUpdateCart(updatedCart);
  };

  const removeFromCart = (productId: string) => {
    const updatedCart = cart.filter(item => item.id !== productId);
    onUpdateCart(updatedCart);
  };

  const applyPromoCode = () => {
    if (promoCode.toLowerCase() === 'save10') {
      setPromoApplied(true);
    }
  };

  const removePromoCode = () => {
    setPromoApplied(false);
    setPromoCode('');
  };

  if (cartItems.length === 0) {
    return (
      <Box sx={{ minHeight: '100vh', background: '#f8fafc' }}>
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
            <IconButton onClick={onBack} sx={{ mr: 2 }}>
              <ArrowBack />
            </IconButton>
            
            <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
              Shopping Cart
            </Typography>

            <ProfileMenu onLogout={onLogout} />
          </Toolbar>
        </AppBar>

        <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <ShoppingCart sx={{ fontSize: 120, color: '#94a3b8', mb: 3 }} />
            <Typography variant="h4" sx={{ color: '#1f2937', fontWeight: 700, mb: 2 }}>
              Your cart is empty
            </Typography>
            <Typography variant="body1" sx={{ color: '#6b7280', mb: 4 }}>
              Looks like you haven't added anything to your cart yet. Start shopping to fill it up!
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={onBack}
              sx={{
                background: 'linear-gradient(135deg, #14b8a6 0%, #f97316 100%)',
                textTransform: 'none',
                fontWeight: 600,
                px: 4,
                py: 1.5,
                borderRadius: 2,
                boxShadow: 'none',
                '&:hover': {
                  background: 'linear-gradient(135deg, #0d9488 0%, #ea580c 100%)',
                  boxShadow: 'none'
                },
                '&:active': {
                  background: 'linear-gradient(135deg, #0f766e 0%, #c2410c 100%)',
                  boxShadow: 'none'
                }
              }}
            >
              Continue Shopping
            </Button>
          </motion.div>
        </Container>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', background: '#f8fafc' }}>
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
          <IconButton onClick={onBack} sx={{ mr: 2 }}>
            <ArrowBack />
          </IconButton>
          
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
            Shopping Cart ({cartItems.length} items)
          </Typography>

          <ProfileMenu onLogout={onLogout} />
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Grid container spacing={4}>
          {/* Cart Items */}
          <Grid item xs={12} md={8}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card
                sx={{
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: 3,
                  boxShadow: '0 20px 60px rgba(0,0,0,0.2)'
                }}
              >
                <CardContent sx={{ p: 0 }}>
                  <Box sx={{ p: 3, borderBottom: '1px solid #e0e0e0' }}>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      Cart Items
                    </Typography>
                  </Box>

                  <List sx={{ p: 0 }}>
                    <AnimatePresence>
                      {cartItems.map((item, index) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                        >
                          <ListItem
                            sx={{
                              py: 2,
                              px: 3,
                              borderBottom: index < cartItems.length - 1 ? '1px solid #f0f0f0' : 'none'
                            }}
                          >
                            <ListItemAvatar>
                              <Avatar
                                src={item.product.image}
                                variant="rounded"
                                sx={{ width: 80, height: 80, mr: 2 }}
                              />
                            </ListItemAvatar>

                            <ListItemText
                              primary={
                                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                                  {item.product.name}
                                </Typography>
                              }
                              secondary={
                                <Box>
                                  <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                                    {item.product.description}
                                  </Typography>
                                  <Chip 
                                    label={item.product.category} 
                                    size="small" 
                                    sx={{ background: '#f0f0f0' }}
                                  />
                                </Box>
                              }
                              sx={{ flex: 1, mr: 2 }}
                            />

                            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 120 }}>
                              <Typography variant="h6" sx={{ fontWeight: 700, color: '#14b8a6', mb: 2 }}>
                                ₹{item.product.price}
                              </Typography>

                              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                <IconButton
                                  size="small"
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  sx={{ border: '1px solid #ddd' }}
                                >
                                  <Remove />
                                </IconButton>
                                <TextField
                                  size="small"
                                  value={item.quantity}
                                  onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                                  sx={{ 
                                    width: 60, 
                                    mx: 1,
                                    '& input': { textAlign: 'center' }
                                  }}
                                />
                                <IconButton
                                  size="small"
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  sx={{ border: '1px solid #ddd' }}
                                >
                                  <Add />
                                </IconButton>
                              </Box>

                              <IconButton
                                onClick={() => removeFromCart(item.id)}
                                color="error"
                                size="small"
                              >
                                <Delete />
                              </IconButton>
                            </Box>

                            <Box sx={{ minWidth: 100, textAlign: 'right' }}>
                              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                ₹{(item.product.price * item.quantity).toFixed(2)}
                              </Typography>
                            </Box>
                          </ListItem>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </List>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>

          {/* Order Summary */}
          <Grid item xs={12} md={4}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {/* Promo Code */}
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
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, display: 'flex', alignItems: 'center' }}>
                  <LocalOffer sx={{ mr: 1 }} />
                  Promo Code
                </Typography>

                {!promoApplied ? (
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <TextField
                      size="small"
                      placeholder="Enter promo code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      sx={{ flexGrow: 1 }}
                    />
                    <Button
                      variant="outlined"
                      onClick={applyPromoCode}
                      disabled={!promoCode}
                    >
                      Apply
                    </Button>
                  </Box>
                ) : (
                  <Alert 
                    severity="success" 
                    action={
                      <Button color="inherit" size="small" onClick={removePromoCode}>
                        Remove
                      </Button>
                    }
                  >
                    Promo code "SAVE10" applied! 10% discount
                  </Alert>
                )}

                <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary' }}>
                  Try code: <strong>SAVE10</strong> for 10% off
                </Typography>
              </Card>

              {/* Order Summary */}
              <Card
                sx={{
                  p: 3,
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: 3,
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                  position: 'sticky',
                  top: 100
                }}
              >
                <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                  Order Summary
                </Typography>

                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography>Subtotal ({cartItems.length} items):</Typography>
                  <Typography>₹{subtotal.toFixed(2)}</Typography>
                </Box>

                {promoApplied && (
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1, color: 'success.main' }}>
                    <Typography>Promo Discount:</Typography>
                    <Typography>-₹{promoDiscount.toFixed(2)}</Typography>
                  </Box>
                )}

                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography>Shipping:</Typography>
                  <Typography>
                    {shipping === 0 ? (
                      <span style={{ color: '#4caf50' }}>FREE</span>
                    ) : (
                      `₹${shipping.toFixed(2)}`
                    )}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography>Tax:</Typography>
                  <Typography>₹{tax.toFixed(2)}</Typography>
                </Box>

                <Divider sx={{ mb: 2 }} />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>Total:</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#14b8a6' }}>
                    ₹{total.toFixed(2)}
                  </Typography>
                </Box>

                {shipping > 0 && (
                  <Alert severity="info" sx={{ mb: 3 }}>
                    Add ₹{(50 - subtotal).toFixed(2)} more for FREE shipping!
                  </Alert>
                )}

                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  onClick={onCheckout}
                  sx={{
                    background: 'linear-gradient(135deg, #14b8a6 0%, #f97316 100%)',
                    textTransform: 'none',
                    fontWeight: 600,
                    py: 1.5,
                    mb: 2,
                    boxShadow: 'none',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #0d9488 0%, #ea580c 100%)',
                      boxShadow: 'none'
                    }
                  }}
                >
                  Proceed to Checkout
                </Button>

                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'text.secondary' }}>
                  <Security sx={{ fontSize: 16, mr: 1 }} />
                  <Typography variant="body2">
                    Secure checkout with SSL encryption
                  </Typography>
                </Box>
              </Card>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default CartPage;
