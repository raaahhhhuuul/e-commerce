import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  Avatar,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  AppBar,
  Toolbar,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Switch,
  FormControlLabel,
  LinearProgress,
  Badge
} from '@mui/material';
import {
  ArrowBack,
  Edit,
  Person,
  Email,
  Phone,
  Home,
  Add,
  Delete,
  ShoppingBag,
  Logout,
  FavoriteOutlined,
  Security,
  CreditCard,
  Notifications,
  Lock,
  Shield,
  Verified,
  Star,
  Diamond,
  LocalShipping,
  AccountBalance,
  Settings,
  VpnKey,
  Payment as PaymentIcon
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useUser } from '../contexts/UserContext';

interface UserProfilePageProps {
  onBack: () => void;
  onLogout: () => void;
}

const UserProfilePage: React.FC<UserProfilePageProps> = ({ onBack, onLogout }) => {
  const { currentUser, updateProfile, addAddress, updateAddress, deleteAddress, getOrderHistory } = useUser();
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [addressDialogOpen, setAddressDialogOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<any>(null);
  
  const [profileForm, setProfileForm] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || ''
  });

  const [addressForm, setAddressForm] = useState({
    type: 'home' as 'home' | 'work' | 'other',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'USA',
    isDefault: false
  });

  const orders = currentUser ? getOrderHistory(currentUser.id) : [];

  useEffect(() => {
    if (currentUser) {
      setProfileForm({
        name: currentUser.name,
        email: currentUser.email,
        phone: currentUser.phone
      });
    }
  }, [currentUser]);

  const handleSaveProfile = () => {
    updateProfile(profileForm);
    setEditDialogOpen(false);
  };

  const handleAddAddress = () => {
    setEditingAddress(null);
    setAddressForm({
      type: 'home',
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'USA',
      isDefault: false
    });
    setAddressDialogOpen(true);
  };

  const handleEditAddress = (address: any) => {
    setEditingAddress(address);
    setAddressForm(address);
    setAddressDialogOpen(true);
  };

  const handleSaveAddress = () => {
    if (editingAddress) {
      updateAddress(editingAddress.id, addressForm);
    } else {
      addAddress(addressForm);
    }
    setAddressDialogOpen(false);
  };

  const handleDeleteAddress = (addressId: string) => {
    deleteAddress(addressId);
  };

  const handleLogout = () => {
    onLogout();
  };

  if (!currentUser) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h5">Please log in to view your profile</Typography>
        <Button onClick={onBack} sx={{ mt: 2 }}>Go Back</Button>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', background: '#ffffff' }}>
      {/* Header */}
      <AppBar 
        position="sticky" 
        sx={{ 
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 8px 32px rgba(20, 184, 166, 0.1)',
          color: '#0d9488'
        }}
      >
        <Toolbar>
          <IconButton onClick={onBack} sx={{ mr: 2 }}>
            <ArrowBack />
          </IconButton>
          
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
            My Profile
          </Typography>

          <Button
            onClick={handleLogout}
            startIcon={<Logout />}
            sx={{
              color: '#14b8a6',
              textTransform: 'none',
              fontWeight: 600
            }}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Grid container spacing={4}>
          {/* Profile Information */}
          <Grid item xs={12} md={4}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card
                sx={{
                  p: 3,
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: 3,
                  boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
                  textAlign: 'center'
                }}
              >
                <Avatar
                  sx={{
                    width: 100,
                    height: 100,
                    mx: 'auto',
                    mb: 2,
                    background: 'linear-gradient(135deg, #14b8a6 0%, #f97316 100%)',
                    fontSize: '2rem'
                  }}
                >
                  {currentUser.name.charAt(0).toUpperCase()}
                </Avatar>

                <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                  {currentUser.name}
                </Typography>

                <Chip 
                  icon={<Person />}
                  label="Customer"
                  sx={{ 
                    mb: 3,
                    background: 'linear-gradient(135deg, #14b8a6 0%, #f97316 100%)',
                    color: 'white',
                    fontWeight: 600
                  }} 
                />

                <Button
                  variant="contained"
                  startIcon={<Edit />}
                  onClick={() => setEditDialogOpen(true)}
                  sx={{
                    background: 'linear-gradient(135deg, #14b8a6 0%, #f97316 100%)',
                    textTransform: 'none',
                    fontWeight: 600,
                    borderRadius: 2
                  }}
                >
                  Edit Profile
                </Button>
              </Card>
            </motion.div>
          </Grid>

          {/* Profile Details & Addresses */}
          <Grid item xs={12} md={8}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {/* Contact Information */}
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
                  <Person sx={{ mr: 1 }} />
                  Contact Information
                </Typography>

                <List>
                  <ListItem>
                    <ListItemIcon>
                      <Email sx={{ color: '#14b8a6' }} />
                    </ListItemIcon>
                    <ListItemText primary="Email" secondary={currentUser.email} />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <Phone sx={{ color: '#14b8a6' }} />
                    </ListItemIcon>
                    <ListItemText primary="Phone" secondary={currentUser.phone} />
                  </ListItem>
                </List>
              </Card>

              {/* Addresses */}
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
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center' }}>
                    <Home sx={{ mr: 1 }} />
                    Saved Addresses
                  </Typography>
                  <Button
                    startIcon={<Add />}
                    onClick={handleAddAddress}
                    sx={{
                      background: 'linear-gradient(135deg, #14b8a6 0%, #f97316 100%)',
                      color: 'white',
                      textTransform: 'none',
                      fontWeight: 600
                    }}
                  >
                    Add Address
                  </Button>
                </Box>

                {currentUser.addresses.length === 0 ? (
                  <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center', py: 3 }}>
                    No addresses saved yet. Add your first address to get started.
                  </Typography>
                ) : (
                  <List>
                    {currentUser.addresses.map((address) => (
                      <ListItem
                        key={address.id}
                        sx={{
                          border: '1px solid #e0e0e0',
                          borderRadius: 2,
                          mb: 1,
                          background: address.isDefault ? 'rgba(20, 184, 166, 0.1)' : 'transparent'
                        }}
                      >
                        <ListItemText
                          primary={
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Typography variant="subtitle1" sx={{ fontWeight: 600, textTransform: 'capitalize' }}>
                                {address.type}
                              </Typography>
                              {address.isDefault && (
                                <Chip label="Default" size="small" color="primary" />
                              )}
                            </Box>
                          }
                          secondary={`${address.street}, ${address.city}, ${address.state} ${address.zipCode}, ${address.country}`}
                        />
                        <Box>
                          <IconButton onClick={() => handleEditAddress(address)} size="small">
                            <Edit />
                          </IconButton>
                          <IconButton onClick={() => handleDeleteAddress(address.id)} size="small" color="error">
                            <Delete />
                          </IconButton>
                        </Box>
                      </ListItem>
                    ))}
                  </List>
                )}
              </Card>

              {/* Order History */}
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
                  <ShoppingBag sx={{ mr: 1, color: '#14b8a6' }} />
                  Recent Orders ({orders.length})
                </Typography>

                {orders.length === 0 ? (
                  <Box sx={{ textAlign: 'center', py: 4 }}>
                    <FavoriteOutlined sx={{ fontSize: 60, color: 'rgba(20, 184, 166, 0.3)', mb: 2 }} />
                    <Typography variant="body1" sx={{ color: 'text.secondary', mb: 1 }}>
                      No orders yet
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      Start shopping to see your order history here!
                    </Typography>
                  </Box>
                ) : (
                  <List>
                    {orders.slice(0, 5).map((order) => (
                      <ListItem
                        key={order.id}
                        sx={{
                          border: '1px solid rgba(20, 184, 166, 0.2)',
                          borderRadius: 2,
                          mb: 1,
                          background: 'rgba(20, 184, 166, 0.05)',
                          '&:hover': {
                            background: 'rgba(20, 184, 166, 0.1)',
                            transform: 'translateX(5px)',
                            transition: 'all 0.3s ease'
                          }
                        }}
                      >
                        <ListItemIcon>
                          <LocalShipping sx={{ color: '#14b8a6' }} />
                        </ListItemIcon>
                        <ListItemText
                          primary={
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                                Order #{order.id}
                              </Typography>
                              <Chip 
                                label={order.status.toUpperCase()} 
                                size="small"
                                color={order.status === 'delivered' ? 'success' : 'primary'}
                              />
                            </Box>
                          }
                          secondary={
                            <Box sx={{ mt: 1 }}>
                              <Typography variant="body2">
                                {order.items.length} items • <strong style={{ color: '#14b8a6' }}>₹{order.totalAmount.toFixed(2)}</strong>
                              </Typography>
                              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                {new Date(order.date).toLocaleDateString()}
                              </Typography>
                            </Box>
                          }
                        />
                        <Button 
                          variant="outlined" 
                          size="small"
                          sx={{
                            borderColor: '#14b8a6',
                            color: '#14b8a6',
                            '&:hover': {
                              borderColor: '#0d9488',
                              background: 'rgba(20, 184, 166, 0.1)'
                            }
                          }}
                        >
                          Track
                        </Button>
                      </ListItem>
                    ))}
                  </List>
                )}
              </Card>

              {/* Security & Login Section */}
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
                  <Security sx={{ mr: 1, color: '#14b8a6' }} />
                  Login & Security
                </Typography>

                <List>
                  <ListItem
                    sx={{
                      border: '1px solid #e0e0e0',
                      borderRadius: 2,
                      mb: 1,
                      '&:hover': { background: 'rgba(20, 184, 166, 0.05)' }
                    }}
                  >
                    <ListItemIcon>
                      <Lock sx={{ color: '#14b8a6' }} />
                    </ListItemIcon>
                    <ListItemText
                      primary="Password"
                      secondary="Last changed 3 months ago"
                    />
                    <Button variant="outlined" size="small" sx={{ borderColor: '#14b8a6', color: '#14b8a6' }}>
                      Change
                    </Button>
                  </ListItem>

                  <ListItem
                    sx={{
                      border: '1px solid #e0e0e0',
                      borderRadius: 2,
                      mb: 1,
                      '&:hover': { background: 'rgba(20, 184, 166, 0.05)' }
                    }}
                  >
                    <ListItemIcon>
                      <Shield sx={{ color: '#14b8a6' }} />
                    </ListItemIcon>
                    <ListItemText
                      primary="Two-Factor Authentication"
                      secondary="Add extra security to your account"
                    />
                    <Switch
                      defaultChecked
                      sx={{
                        '& .MuiSwitch-switchBase.Mui-checked': {
                          color: '#14b8a6'
                        },
                        '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                          backgroundColor: '#14b8a6'
                        }
                      }}
                    />
                  </ListItem>

                  <ListItem
                    sx={{
                      border: '1px solid #e0e0e0',
                      borderRadius: 2,
                      '&:hover': { background: 'rgba(20, 184, 166, 0.05)' }
                    }}
                  >
                    <ListItemIcon>
                      <VpnKey sx={{ color: '#14b8a6' }} />
                    </ListItemIcon>
                    <ListItemText
                      primary="Active Sessions"
                      secondary="Manage devices logged into your account"
                    />
                    <Button variant="outlined" size="small" sx={{ borderColor: '#14b8a6', color: '#14b8a6' }}>
                      View
                    </Button>
                  </ListItem>
                </List>
              </Card>

              {/* Payment Methods Section */}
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
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center' }}>
                    <PaymentIcon sx={{ mr: 1, color: '#14b8a6' }} />
                    Payment Options
                  </Typography>
                  <Button
                    startIcon={<Add />}
                    sx={{
                      background: 'linear-gradient(135deg, #14b8a6 0%, #f97316 100%)',
                      color: 'white',
                      textTransform: 'none',
                      fontWeight: 600
                    }}
                  >
                    Add Card
                  </Button>
                </Box>

                <List>
                  <ListItem
                    sx={{
                      border: '1px solid #e0e0e0',
                      borderRadius: 2,
                      mb: 1,
                      background: 'rgba(20, 184, 166, 0.05)',
                      '&:hover': { background: 'rgba(20, 184, 166, 0.1)' }
                    }}
                  >
                    <ListItemIcon>
                      <CreditCard sx={{ color: '#14b8a6' }} />
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                            Visa •••• 4242
                          </Typography>
                          <Chip label="Default" size="small" sx={{ background: '#14b8a6', color: 'white' }} />
                        </Box>
                      }
                      secondary="Expires 12/2025"
                    />
                    <IconButton size="small">
                      <Edit />
                    </IconButton>
                    <IconButton size="small" color="error">
                      <Delete />
                    </IconButton>
                  </ListItem>

                  <ListItem
                    sx={{
                      border: '1px solid #e0e0e0',
                      borderRadius: 2,
                      '&:hover': { background: 'rgba(20, 184, 166, 0.05)' }
                    }}
                  >
                    <ListItemIcon>
                      <CreditCard sx={{ color: '#14b8a6' }} />
                    </ListItemIcon>
                    <ListItemText
                      primary="Mastercard •••• 8888"
                      secondary="Expires 06/2026"
                    />
                    <IconButton size="small">
                      <Edit />
                    </IconButton>
                    <IconButton size="small" color="error">
                      <Delete />
                    </IconButton>
                  </ListItem>
                </List>
              </Card>

              {/* Wishlist Section */}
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
                  <FavoriteOutlined sx={{ mr: 1, color: '#14b8a6' }} />
                  Your Wishlist
                </Typography>

                <Box sx={{ textAlign: 'center', py: 3 }}>
                  <FavoriteOutlined sx={{ fontSize: 60, color: 'rgba(20, 184, 166, 0.3)', mb: 2 }} />
                  <Typography variant="body1" sx={{ color: 'text.secondary', mb: 1 }}>
                    Your wishlist is empty
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                    Save items you love to your wishlist!
                  </Typography>
                  <Button
                    variant="contained"
                    sx={{
                      background: 'linear-gradient(135deg, #14b8a6 0%, #f97316 100%)',
                      textTransform: 'none',
                      fontWeight: 600
                    }}
                  >
                    Start Shopping
                  </Button>
                </Box>
              </Card>

              {/* Premium Membership Section */}
              <Card
                sx={{
                  p: 3,
                  background: 'linear-gradient(135deg, #ffd700 0%, #ffb347 100%)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: 3,
                  boxShadow: '0 8px 32px rgba(255, 215, 0, 0.3)',
                  color: 'white'
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Diamond sx={{ fontSize: 40, mr: 2 }} />
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      Premium Member
                    </Typography>
                    <Typography variant="body2">
                      Gold Tier • Member since Jan 2024
                    </Typography>
                  </Box>
                </Box>

                <Divider sx={{ my: 2, borderColor: 'rgba(255, 255, 255, 0.3)' }} />

                <Typography variant="body2" sx={{ mb: 2 }}>
                  Membership Benefits:
                </Typography>

                <List dense>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemIcon>
                      <Star sx={{ color: 'white', fontSize: 20 }} />
                    </ListItemIcon>
                    <ListItemText primary="Free shipping on all orders" />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemIcon>
                      <Star sx={{ color: 'white', fontSize: 20 }} />
                    </ListItemIcon>
                    <ListItemText primary="Exclusive deals and early access" />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemIcon>
                      <Star sx={{ color: 'white', fontSize: 20 }} />
                    </ListItemIcon>
                    <ListItemText primary="Priority customer support" />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemIcon>
                      <Star sx={{ color: 'white', fontSize: 20 }} />
                    </ListItemIcon>
                    <ListItemText primary="5% cashback on all purchases" />
                  </ListItem>
                </List>

                <Box sx={{ mt: 2 }}>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    Next Tier Progress
                  </Typography>
                  <LinearProgress 
                    variant="determinate" 
                    value={65} 
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: 'rgba(255, 255, 255, 0.3)',
                      '& .MuiLinearProgress-bar': {
                        backgroundColor: 'white'
                      }
                    }}
                  />
                  <Typography variant="caption" sx={{ mt: 0.5, display: 'block' }}>
                    ₹350 more to reach Platinum tier
                  </Typography>
                </Box>
              </Card>
            </motion.div>
          </Grid>
        </Grid>
      </Container>

      {/* Edit Profile Dialog */}
      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Profile</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Name"
            value={profileForm.name}
            onChange={(e) => setProfileForm(prev => ({ ...prev, name: e.target.value }))}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Email"
            type="email"
            value={profileForm.email}
            onChange={(e) => setProfileForm(prev => ({ ...prev, email: e.target.value }))}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Phone"
            value={profileForm.phone}
            onChange={(e) => setProfileForm(prev => ({ ...prev, phone: e.target.value }))}
            margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleSaveProfile} variant="contained">Save</Button>
        </DialogActions>
      </Dialog>

      {/* Add/Edit Address Dialog */}
      <Dialog open={addressDialogOpen} onClose={() => setAddressDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editingAddress ? 'Edit Address' : 'Add New Address'}</DialogTitle>
        <DialogContent>
          <FormControl fullWidth margin="normal">
            <InputLabel>Address Type</InputLabel>
            <Select
              value={addressForm.type}
              onChange={(e) => setAddressForm(prev => ({ ...prev, type: e.target.value as any }))}
            >
              <MenuItem value="home">Home</MenuItem>
              <MenuItem value="work">Work</MenuItem>
              <MenuItem value="other">Other</MenuItem>
            </Select>
          </FormControl>
          
          <TextField
            fullWidth
            label="Street Address"
            value={addressForm.street}
            onChange={(e) => setAddressForm(prev => ({ ...prev, street: e.target.value }))}
            margin="normal"
          />
          
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="City"
                value={addressForm.city}
                onChange={(e) => setAddressForm(prev => ({ ...prev, city: e.target.value }))}
                margin="normal"
              />
            </Grid>
            <Grid item xs={3}>
              <TextField
                fullWidth
                label="State"
                value={addressForm.state}
                onChange={(e) => setAddressForm(prev => ({ ...prev, state: e.target.value }))}
                margin="normal"
              />
            </Grid>
            <Grid item xs={3}>
              <TextField
                fullWidth
                label="ZIP Code"
                value={addressForm.zipCode}
                onChange={(e) => setAddressForm(prev => ({ ...prev, zipCode: e.target.value }))}
                margin="normal"
              />
            </Grid>
          </Grid>
          
          <TextField
            fullWidth
            label="Country"
            value={addressForm.country}
            onChange={(e) => setAddressForm(prev => ({ ...prev, country: e.target.value }))}
            margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAddressDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleSaveAddress} variant="contained">
            {editingAddress ? 'Update' : 'Add'} Address
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default UserProfilePage;
