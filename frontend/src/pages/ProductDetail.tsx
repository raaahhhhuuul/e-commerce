import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  Button,
  Rating,
  Chip,
  Divider,
  IconButton,
  Badge,
  AppBar,
  Toolbar,
  TextField,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Avatar,
  Collapse
} from '@mui/material';
import {
  ArrowBack,
  ShoppingCart,
  Favorite,
  FavoriteBorder,
  Add,
  Remove,
  Search,
  LocationOn,
  Store,
  DirectionsCar,
  DirectionsBike,
  DirectionsWalk,
  AccessTime,
  Navigation,
  ExpandMore,
  ExpandLess,
  Phone,
  Schedule
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
// import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
// import L from 'leaflet';
import { products } from '../data/products';
import { moreProducts } from '../data/moreProducts';
import ProfileMenu from '../components/ProfileMenu';

// Fix for default markers in react-leaflet
// delete (L.Icon.Default.prototype as any)._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
//   iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
//   shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
// });

interface ProductDetailProps {
  productId: string;
  onBack: () => void;
  onLogout: () => void;
}

interface StoreLocation {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  distance: number;
  lat: number;
  lng: number;
  inStock: boolean;
}

interface TransportOption {
  type: 'car' | 'bike' | 'walk';
  duration: string;
  distance: string;
  icon: React.ReactElement;
  color: string;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ productId, onBack, onLogout }) => {
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showOfflineDialog, setShowOfflineDialog] = useState(false);
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);
  const [selectedStore, setSelectedStore] = useState<StoreLocation | null>(null);
  const [expandedStore, setExpandedStore] = useState<string | null>(null);
  
  const allProducts = [...products, ...moreProducts];
  const product = allProducts.find(p => p.id === productId);
  
  // All hooks must be called before any early returns
  useEffect(() => {
    // Get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.log('Geolocation error:', error);
          // Fallback to NYC coordinates
          setUserLocation({ lat: 40.7589, lng: -73.9851 });
        }
      );
    } else {
      // Fallback to NYC coordinates
      setUserLocation({ lat: 40.7589, lng: -73.9851 });
    }
  }, []);

  if (!product) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h5">Product not found</Typography>
        <Button onClick={onBack} sx={{ mt: 2 }}>Go Back</Button>
      </Box>
    );
  }

  // Get suggested products from same category
  const suggestedProducts = allProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // Mock store locations (in a real app, this would come from an API)
  const storeLocations: StoreLocation[] = [
    {
      id: '1',
      name: 'DataMart Downtown',
      address: '123 Main St, Downtown, NY 10001',
      phone: '+1 (555) 123-4567',
      hours: 'Mon-Sat: 9AM-9PM, Sun: 10AM-7PM',
      distance: 0.8,
      lat: 40.7589,
      lng: -73.9851,
      inStock: true
    },
    {
      id: '2',
      name: 'DataMart Mall Plaza',
      address: '456 Shopping Blvd, Mall Plaza, NY 10002',
      phone: '+1 (555) 234-5678',
      hours: 'Mon-Sun: 10AM-10PM',
      distance: 2.3,
      lat: 40.7505,
      lng: -73.9934,
      inStock: true
    },
    {
      id: '3',
      name: 'DataMart Express',
      address: '789 Quick Ave, Express District, NY 10003',
      phone: '+1 (555) 345-6789',
      hours: 'Mon-Fri: 8AM-8PM, Sat-Sun: 9AM-6PM',
      distance: 1.5,
      lat: 40.7614,
      lng: -73.9776,
      inStock: false
    },
    {
      id: '4',
      name: 'DataMart Superstore',
      address: '321 Mega Center Dr, Superstore Complex, NY 10004',
      phone: '+1 (555) 456-7890',
      hours: '24/7',
      distance: 4.2,
      lat: 40.7282,
      lng: -74.0776,
      inStock: true
    }
  ];

  const getTransportOptions = (distance: number): TransportOption[] => [
    {
      type: 'car',
      duration: `${Math.ceil(distance * 3)} min`,
      distance: `${distance.toFixed(1)} miles`,
      icon: <DirectionsCar />,
      color: '#2196f3'
    },
    {
      type: 'bike',
      duration: `${Math.ceil(distance * 8)} min`,
      distance: `${distance.toFixed(1)} miles`,
      icon: <DirectionsBike />,
      color: '#4caf50'
    },
    {
      type: 'walk',
      duration: `${Math.ceil(distance * 20)} min`,
      distance: `${distance.toFixed(1)} miles`,
      icon: <DirectionsWalk />,
      color: '#ff9800'
    }
  ];

  const handleQuantityChange = (change: number) => {
    setQuantity(prev => Math.max(1, Math.min(product.stock, prev + change)));
  };

  const handleOfflineSearch = () => {
    setShowOfflineDialog(true);
  };

  const handleStoreSelect = (store: StoreLocation) => {
    setSelectedStore(store);
  };

  const handleGetDirections = (store: StoreLocation) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${store.lat},${store.lng}`;
    window.open(url, '_blank');
  };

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
            {product.name}
          </Typography>

          <ProfileMenu onLogout={onLogout} />
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Grid container spacing={4}>
          {/* Product Image */}
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card
                sx={{
                  borderRadius: 3,
                  overflow: 'hidden',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.2)'
                }}
              >
                <CardMedia
                  component="img"
                  height="500"
                  image={product.image}
                  alt={product.name}
                  sx={{ objectFit: 'cover' }}
                />
              </Card>
            </motion.div>
          </Grid>

          {/* Product Details */}
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card
                sx={{
                  p: 4,
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: 3,
                  boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
                  height: 'fit-content'
                }}
              >
                <Chip 
                  label={product.category} 
                  sx={{ 
                    mb: 2,
                    background: '#34e89e',
                    color: 'white',
                    fontWeight: 600
                  }} 
                />
                
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
                  {product.name}
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Rating value={product.rating} precision={0.1} readOnly />
                  <Typography variant="body2" sx={{ ml: 1, color: 'text.secondary' }}>
                    ({product.rating})
                  </Typography>
                </Box>

                <Typography variant="h3" sx={{ 
                  fontWeight: 700, 
                  color: '#34e89e',
                  mb: 2 
                }}>
                  ₹{product.price}
                </Typography>

                <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.6 }}>
                  {product.description}
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Typography variant="body2" sx={{ mr: 2 }}>
                    Brand: <strong>{product.brand}</strong>
                  </Typography>
                  <Typography variant="body2" color={product.stock > 0 ? 'success.main' : 'error.main'}>
                    {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                  </Typography>
                </Box>

                <Divider sx={{ my: 3 }} />

                {/* Quantity Selector */}
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Typography variant="body1" sx={{ mr: 2, fontWeight: 600 }}>
                    Quantity:
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: 2 }}>
                    <IconButton 
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= 1}
                      size="small"
                    >
                      <Remove />
                    </IconButton>
                    <Typography sx={{ px: 2, minWidth: 40, textAlign: 'center' }}>
                      {quantity}
                    </Typography>
                    <IconButton 
                      onClick={() => handleQuantityChange(1)}
                      disabled={quantity >= product.stock}
                      size="small"
                    >
                      <Add />
                    </IconButton>
                  </Box>
                </Box>

                {/* Action Buttons */}
                <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                  <Button
                    variant="contained"
                    size="large"
                    startIcon={<ShoppingCart />}
                    disabled={product.stock === 0}
                    sx={{
                      flexGrow: 1,
                      background: '#34e89e',
                      borderRadius: 2,
                      py: 1.5,
                      fontWeight: 600,
                      textTransform: 'none',
                      boxShadow: 'none',
                      '&:hover': {
                        background: '#22c55e',
                        boxShadow: 'none'
                      }
                    }}
                  >
                    Add to Cart
                  </Button>
                  
                  <IconButton
                    onClick={() => setIsFavorite(!isFavorite)}
                    sx={{
                      border: '2px solid #34e89e',
                      borderRadius: 2,
                      p: 1.5,
                      color: isFavorite ? '#ff4757' : '#34e89e'
                    }}
                  >
                    {isFavorite ? (
                      <Favorite sx={{ color: '#ff4757' }} />
                    ) : (
                      <FavoriteBorder sx={{ color: '#34e89e' }} />
                    )}
                  </IconButton>
                </Box>

                {/* Buy Offline Feature */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Paper
                    sx={{
                      p: 3,
                      background: 'linear-gradient(135deg, rgba(52, 232, 158, 0.1) 0%, rgba(15, 52, 67, 0.1) 100%)',
                      border: '2px solid rgba(52, 232, 158, 0.3)',
                      borderRadius: 3,
                      mb: 3
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Store sx={{ color: '#34e89e', mr: 2, fontSize: 28 }} />
                      <Typography variant="h6" sx={{ fontWeight: 600, color: '#0f3443' }}>
                        Also Available Offline
                      </Typography>
                    </Box>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                      Find this product at nearby DataMart stores. Check availability, get directions, and see travel times.
                    </Typography>
                    <Button
                      variant="outlined"
                      startIcon={<LocationOn />}
                      onClick={handleOfflineSearch}
                      sx={{
                        borderColor: '#34e89e',
                        color: '#0f3443',
                        fontWeight: 600,
                        '&:hover': {
                          borderColor: '#2dd284',
                          background: 'rgba(52, 232, 158, 0.1)'
                        }
                      }}
                    >
                      Find Nearby Stores
                    </Button>
                  </Paper>
                </motion.div>
              </Card>
            </motion.div>
          </Grid>
        </Grid>

        {/* Suggested Products */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Box sx={{ mt: 6 }}>
            <Typography 
              variant="h5" 
              sx={{ 
                color: 'white', 
                fontWeight: 600, 
                mb: 3,
                textAlign: 'center'
              }}
            >
              You might also like
            </Typography>
            
            <Grid container spacing={3}>
              {suggestedProducts.map((suggestedProduct) => (
                <Grid item xs={12} sm={6} md={3} key={suggestedProduct.id}>
                  <Card
                    sx={{
                      background: 'rgba(255, 255, 255, 0.95)',
                      backdropFilter: 'blur(10px)',
                      borderRadius: 3,
                      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                      '&:hover': {
                        transform: 'translateY(-5px)',
                        boxShadow: '0 12px 40px rgba(0, 0, 0, 0.15)'
                      }
                    }}
                  >
                    <CardMedia
                      component="img"
                      height="200"
                      image={suggestedProduct.image}
                      alt={suggestedProduct.name}
                    />
                    <Box sx={{ p: 2 }}>
                      <Typography variant="h6" sx={{ 
                        fontWeight: 600, 
                        mb: 1,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap'
                      }}>
                        {suggestedProduct.name}
                      </Typography>
                      <Typography variant="h6" sx={{ 
                        color: '#667eea', 
                        fontWeight: 700 
                      }}>
                        ₹{suggestedProduct.price}
                      </Typography>
                    </Box>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        </motion.div>
      </Container>

      {/* Offline Store Finder Dialog */}
      <Dialog
        open={showOfflineDialog}
        onClose={() => setShowOfflineDialog(false)}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 4,
            maxHeight: '90vh'
          }
        }}
      >
        <DialogTitle sx={{ 
          background: 'linear-gradient(135deg, #34e89e 0%, #0f3443 100%)',
          color: 'white',
          display: 'flex',
          alignItems: 'center'
        }}>
          <Store sx={{ mr: 2 }} />
          Find {product.name} Near You
        </DialogTitle>
        
        <DialogContent sx={{ p: 0 }}>
          <Grid container sx={{ height: 600 }}>
            {/* Map Section */}
            <Grid item xs={12} md={7} sx={{ position: 'relative' }}>
              <Box
                sx={{
                  height: '100%',
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'linear-gradient(135deg, #34e89e 0%, #0f3443 100%)',
                  borderRadius: 2,
                  color: 'white',
                  textAlign: 'center',
                  p: 4
                }}
              >
                <Box>
                  <LocationOn sx={{ fontSize: 60, mb: 2, opacity: 0.8 }} />
                  <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
                    Interactive Store Map
                  </Typography>
                  <Typography variant="body1" sx={{ opacity: 0.9 }}>
                    Map integration will be available once the leaflet dependencies are installed.
                    <br />
                    Click on stores in the list to see details and get directions.
                  </Typography>
                </Box>
              </Box>
            </Grid>
            
            {/* Store List Section */}
            <Grid item xs={12} md={5}>
              <Box sx={{ height: '100%', overflow: 'auto', p: 2 }}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                  Nearby Stores ({storeLocations.length})
                </Typography>
                
                <List sx={{ p: 0 }}>
                  {storeLocations
                    .sort((a, b) => a.distance - b.distance)
                    .map((store) => (
                    <motion.div
                      key={store.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * parseInt(store.id) }}
                    >
                      <Card
                        sx={{
                          mb: 2,
                          border: selectedStore?.id === store.id ? '2px solid #34e89e' : '1px solid #e0e0e0',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                            transform: 'translateY(-2px)'
                          }
                        }}
                        onClick={() => handleStoreSelect(store)}
                      >
                        <Box sx={{ p: 2 }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                            <Typography variant="h6" sx={{ fontWeight: 600, flex: 1 }}>
                              {store.name}
                            </Typography>
                            <Chip
                              label={store.inStock ? 'In Stock' : 'Out of Stock'}
                              color={store.inStock ? 'success' : 'error'}
                              size="small"
                            />
                          </Box>
                          
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            {store.address}
                          </Typography>
                          
                          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                            <LocationOn sx={{ fontSize: 16, color: '#666', mr: 0.5 }} />
                            <Typography variant="body2" color="text.secondary">
                              {store.distance} miles away
                            </Typography>
                          </Box>
                          
                          {/* Transport Options */}
                          <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                            {getTransportOptions(store.distance).map((option) => (
                              <Chip
                                key={option.type}
                                icon={option.icon}
                                label={option.duration}
                                size="small"
                                sx={{
                                  backgroundColor: `${option.color}15`,
                                  color: option.color,
                                  '& .MuiChip-icon': { color: option.color }
                                }}
                              />
                            ))}
                          </Box>
                          
                          {/* Expandable Details */}
                          <Box>
                            <Button
                              size="small"
                              onClick={(e) => {
                                e.stopPropagation();
                                setExpandedStore(expandedStore === store.id ? null : store.id);
                              }}
                              endIcon={expandedStore === store.id ? <ExpandLess /> : <ExpandMore />}
                              sx={{ mb: 1 }}
                            >
                              Details
                            </Button>
                            
                            <Collapse in={expandedStore === store.id}>
                              <Box sx={{ pl: 2, borderLeft: '2px solid #f0f0f0' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                  <Phone sx={{ fontSize: 16, mr: 1, color: '#666' }} />
                                  <Typography variant="body2">{store.phone}</Typography>
                                </Box>
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                  <Schedule sx={{ fontSize: 16, mr: 1, color: '#666' }} />
                                  <Typography variant="body2">{store.hours}</Typography>
                                </Box>
                                
                                <Button
                                  variant="contained"
                                  size="small"
                                  startIcon={<Navigation />}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleGetDirections(store);
                                  }}
                                  sx={{
                                    background: 'linear-gradient(135deg, #34e89e 0%, #0f3443 100%)',
                                    textTransform: 'none'
                                  }}
                                >
                                  Get Directions
                                </Button>
                              </Box>
                            </Collapse>
                          </Box>
                        </Box>
                      </Card>
                    </motion.div>
                  ))}
                </List>
              </Box>
            </Grid>
          </Grid>
        </DialogContent>
        
        <DialogActions sx={{ p: 3, borderTop: '1px solid #e0e0e0' }}>
          <Button onClick={() => setShowOfflineDialog(false)} color="inherit">
            Close
          </Button>
          {selectedStore && (
            <Button
              variant="contained"
              startIcon={<Navigation />}
              onClick={() => handleGetDirections(selectedStore)}
              sx={{
                background: 'linear-gradient(135deg, #34e89e 0%, #0f3443 100%)',
                textTransform: 'none'
              }}
            >
              Get Directions to {selectedStore.name}
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ProductDetail;
