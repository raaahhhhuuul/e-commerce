import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Stepper,
  Step,
  StepLabel,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormLabel,
  AppBar,
  Toolbar,
  IconButton
} from '@mui/material';
import {
  ArrowBack,
  ShoppingCart,
  LocationOn,
  Payment,
  CheckCircle
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useUser } from '../contexts/UserContext';
import ProfileMenu from '../components/ProfileMenu';

interface CheckoutItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface CheckoutPageProps {
  items: CheckoutItem[];
  onBack: () => void;
  onOrderComplete: (orderId: string) => void;
  onLogout: () => void;
}

const steps = ['Shipping Address', 'Payment Method', 'Review Order'];

const CheckoutPage: React.FC<CheckoutPageProps> = ({ items, onBack, onOrderComplete, onLogout }) => {
  const { currentUser, addAddress, placeOrder } = useUser();
  const [activeStep, setActiveStep] = useState(0);
  const [shippingAddress, setShippingAddress] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'USA',
    phone: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });

  const totalAmount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 9.99;
  const tax = totalAmount * 0.08;
  const finalTotal = totalAmount + shipping + tax;

  const handleNext = () => {
    if (activeStep === 0 && validateAddress()) {
      setActiveStep(prev => prev + 1);
    } else if (activeStep === 1 && validatePayment()) {
      setActiveStep(prev => prev + 1);
    } else if (activeStep === 2) {
      handlePlaceOrder();
    }
  };

  const handleBack = () => {
    setActiveStep(prev => prev - 1);
  };

  const validateAddress = () => {
    return shippingAddress.street && shippingAddress.city && 
           shippingAddress.state && shippingAddress.zipCode && shippingAddress.phone;
  };

  const validatePayment = () => {
    if (paymentMethod === 'card') {
      return cardDetails.number && cardDetails.expiry && 
             cardDetails.cvv && cardDetails.name;
    }
    return true;
  };

  const handlePlaceOrder = () => {
    if (!currentUser) return;

    const address = {
      id: `addr-${Date.now()}`,
      type: 'home' as const,
      ...shippingAddress,
      isDefault: false
    };

    const orderItems = items.map(item => ({
      productId: item.id,
      productName: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image
    }));

    const orderId = placeOrder({
      userId: currentUser.id,
      items: orderItems,
      totalAmount: finalTotal,
      shippingAddress: address
    });

    onOrderComplete(orderId);
  };

  const renderAddressForm = () => (
    <Card sx={{ p: 3, background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(20px)' }}>
      <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
        Shipping Address
      </Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Street Address"
            value={shippingAddress.street}
            onChange={(e) => setShippingAddress(prev => ({ ...prev, street: e.target.value }))}
            required
          />
        </Grid>
        
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="City"
            value={shippingAddress.city}
            onChange={(e) => setShippingAddress(prev => ({ ...prev, city: e.target.value }))}
            required
          />
        </Grid>
        
        <Grid item xs={12} sm={3}>
          <TextField
            fullWidth
            label="State"
            value={shippingAddress.state}
            onChange={(e) => setShippingAddress(prev => ({ ...prev, state: e.target.value }))}
            required
          />
        </Grid>
        
        <Grid item xs={12} sm={3}>
          <TextField
            fullWidth
            label="ZIP Code"
            value={shippingAddress.zipCode}
            onChange={(e) => setShippingAddress(prev => ({ ...prev, zipCode: e.target.value }))}
            required
          />
        </Grid>
        
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <InputLabel>Country</InputLabel>
            <Select
              value={shippingAddress.country}
              onChange={(e) => setShippingAddress(prev => ({ ...prev, country: e.target.value }))}
            >
              <MenuItem value="USA">United States</MenuItem>
              <MenuItem value="Canada">Canada</MenuItem>
              <MenuItem value="UK">United Kingdom</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Phone Number"
            value={shippingAddress.phone}
            onChange={(e) => setShippingAddress(prev => ({ ...prev, phone: e.target.value }))}
            placeholder="+1 (555) 123-4567"
            required
          />
        </Grid>
      </Grid>
    </Card>
  );

  const renderPaymentForm = () => (
    <Card sx={{ p: 3, background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(20px)' }}>
      <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
        Payment Method
      </Typography>
      
      <FormControl component="fieldset" sx={{ mb: 3 }}>
        <RadioGroup
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
        >
          <FormControlLabel value="card" control={<Radio />} label="Credit/Debit Card" />
          <FormControlLabel value="paypal" control={<Radio />} label="PayPal" />
          <FormControlLabel value="apple" control={<Radio />} label="Apple Pay" />
        </RadioGroup>
      </FormControl>

      {paymentMethod === 'card' && (
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Cardholder Name"
              value={cardDetails.name}
              onChange={(e) => setCardDetails(prev => ({ ...prev, name: e.target.value }))}
              required
            />
          </Grid>
          
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Card Number"
              value={cardDetails.number}
              onChange={(e) => setCardDetails(prev => ({ ...prev, number: e.target.value }))}
              placeholder="1234 5678 9012 3456"
              required
            />
          </Grid>
          
          <Grid item xs={6}>
            <TextField
              fullWidth
              label="Expiry Date"
              value={cardDetails.expiry}
              onChange={(e) => setCardDetails(prev => ({ ...prev, expiry: e.target.value }))}
              placeholder="MM/YY"
              required
            />
          </Grid>
          
          <Grid item xs={6}>
            <TextField
              fullWidth
              label="CVV"
              value={cardDetails.cvv}
              onChange={(e) => setCardDetails(prev => ({ ...prev, cvv: e.target.value }))}
              placeholder="123"
              required
            />
          </Grid>
        </Grid>
      )}
    </Card>
  );

  const renderOrderReview = () => (
    <Card sx={{ p: 3, background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(20px)' }}>
      <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
        Order Summary
      </Typography>
      
      <List>
        {items.map((item) => (
          <ListItem key={item.id} sx={{ px: 0 }}>
            <ListItemAvatar>
              <Avatar src={item.image} variant="rounded" sx={{ width: 60, height: 60 }} />
            </ListItemAvatar>
            <ListItemText
              primary={item.name}
              secondary={`Quantity: ${item.quantity}`}
              sx={{ ml: 2 }}
            />
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              ₹{(item.price * item.quantity).toFixed(2)}
            </Typography>
          </ListItem>
        ))}
      </List>
      
      <Divider sx={{ my: 2 }} />
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
        <Typography>Subtotal:</Typography>
        <Typography>₹{totalAmount.toFixed(2)}</Typography>
      </Box>
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
        <Typography>Shipping:</Typography>
        <Typography>₹{shipping.toFixed(2)}</Typography>
      </Box>
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Typography>Tax:</Typography>
        <Typography>₹{tax.toFixed(2)}</Typography>
      </Box>
      
      <Divider sx={{ mb: 2 }} />
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>Total:</Typography>
        <Typography variant="h6" sx={{ fontWeight: 700, color: '#667eea' }}>
          ₹{finalTotal.toFixed(2)}
        </Typography>
      </Box>
    </Card>
  );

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
          <IconButton onClick={onBack} sx={{ mr: 2 }}>
            <ArrowBack />
          </IconButton>
          
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
            Checkout
          </Typography>

          <ProfileMenu onLogout={onLogout} />
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Stepper */}
        <Card sx={{ 
          p: 3, 
          mb: 4, 
          background: 'rgba(255, 255, 255, 0.95)', 
          backdropFilter: 'blur(20px)',
          borderRadius: 3
        }}>
          <Stepper activeStep={activeStep}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </Card>

        <Grid container spacing={4}>
          {/* Main Content */}
          <Grid item xs={12} md={8}>
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              {activeStep === 0 && renderAddressForm()}
              {activeStep === 1 && renderPaymentForm()}
              {activeStep === 2 && renderOrderReview()}
            </motion.div>
          </Grid>

          {/* Order Summary Sidebar */}
          <Grid item xs={12} md={4}>
            <Card sx={{ 
              p: 3, 
              background: 'rgba(255, 255, 255, 0.95)', 
              backdropFilter: 'blur(20px)',
              position: 'sticky',
              top: 100
            }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Order Total
              </Typography>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography>Items ({items.length}):</Typography>
                <Typography>₹{totalAmount.toFixed(2)}</Typography>
              </Box>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography>Shipping:</Typography>
                <Typography>₹{shipping.toFixed(2)}</Typography>
              </Box>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography>Tax:</Typography>
                <Typography>₹{tax.toFixed(2)}</Typography>
              </Box>
              
              <Divider sx={{ mb: 2 }} />
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>Total:</Typography>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#667eea' }}>
                  ₹{finalTotal.toFixed(2)}
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', gap: 2 }}>
                {activeStep > 0 && (
                  <Button
                    onClick={handleBack}
                    variant="outlined"
                    sx={{ flex: 1 }}
                  >
                    Back
                  </Button>
                )}
                
                <Button
                  onClick={handleNext}
                  variant="contained"
                  disabled={
                    (activeStep === 0 && !validateAddress()) ||
                    (activeStep === 1 && !validatePayment())
                  }
                  sx={{
                    flex: 1,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    textTransform: 'none',
                    fontWeight: 600
                  }}
                >
                  {activeStep === 2 ? 'Place Order' : 'Continue'}
                </Button>
              </Box>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default CheckoutPage;
