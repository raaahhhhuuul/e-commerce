import React, { useState, useEffect } from 'react';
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
  Badge,
  AppBar,
  Toolbar,
  InputBase,
  Chip,
  Rating,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Stepper,
  Step,
  StepLabel,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Tab,
  Tabs,
  Fab
} from '@mui/material';
import {
  ShoppingCart as ShoppingCartIcon,
  Search,
  Person,
  FavoriteBorder,
  Favorite,
  Add,
  Remove,
  Delete,
  ArrowBack,
  LocalShipping,
  Payment,
  CheckCircle,
  Chat,
  Close,
  Star,
  Menu,
  Notifications,
  LocationOn,
  FlashOn,
  Percent,
  TrendingUp,
  LocalOffer,
  AccessTime,
  PlayArrow
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import UserProfile from './UserProfile';
import { formatIndianCurrency } from '../utils/formatCurrency';

// Types
interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  stock: number;
  brand: string;
}

interface CartItem extends Product {
  quantity: number;
}

interface EcommerceProps {
  onNavigate?: (page: string) => void;
}

const Ecommerce: React.FC<EcommerceProps> = ({ onNavigate }) => {
  // State Management
  const [currentView, setCurrentView] = useState<'products' | 'productDetail' | 'cart' | 'checkout' | 'profile' | 'orderSuccess'>('products');
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [checkoutStep, setCheckoutStep] = useState(0);
  const [profileTab, setProfileTab] = useState(0);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<{role: string, content: string}[]>([]);

  // Categories
  const categories = [
    'All', 'Electronics', 'Fashion', 'Home & Garden', 'Sports & Fitness', 
    'Beauty & Health', 'Books & Media', 'Automotive', 'Toys & Games', 'Food & Beverages'
  ];

  // Generate Products
  useEffect(() => {
    const generateProducts = () => {
      const productData = {
        'Electronics': {
          items: ['iPhone 15 Pro', 'Samsung Galaxy S24', 'MacBook Air M3', 'Dell XPS 13', 'iPad Pro', 'AirPods Pro', 'Sony WH-1000XM5', 'Nintendo Switch', 'PlayStation 5', 'Apple Watch'],
          brands: ['Apple', 'Samsung', 'Dell', 'Sony', 'Nintendo'],
          priceRange: [15000, 150000]
        },
        'Fashion': {
          items: ['Designer T-Shirt', 'Denim Jeans', 'Leather Jacket', 'Sneakers', 'Formal Shirt', 'Dress', 'Handbag', 'Watch', 'Sunglasses', 'Belt'],
          brands: ['Nike', 'Adidas', 'Zara', 'H&M', 'Levi\'s'],
          priceRange: [500, 15000]
        },
        'Home & Garden': {
          items: ['Sofa Set', 'Dining Table', 'Bed Frame', 'Wardrobe', 'Kitchen Set', 'Garden Tools', 'Decorative Lamp', 'Curtains', 'Carpet', 'Plant Pot'],
          brands: ['IKEA', 'Godrej', 'Nilkamal', 'Urban Ladder'],
          priceRange: [1000, 50000]
        },
        'Sports & Fitness': {
          items: ['Treadmill', 'Dumbbells', 'Yoga Mat', 'Cricket Bat', 'Football', 'Basketball', 'Tennis Racket', 'Gym Bag', 'Protein Powder', 'Fitness Tracker'],
          brands: ['Nike', 'Adidas', 'Reebok', 'Puma'],
          priceRange: [500, 80000]
        },
        'Beauty & Health': {
          items: ['Face Cream', 'Shampoo', 'Perfume', 'Makeup Kit', 'Hair Dryer', 'Electric Toothbrush', 'Skincare Set', 'Nail Polish', 'Lipstick', 'Foundation'],
          brands: ['L\'Oreal', 'Maybelline', 'Lakme', 'Nivea'],
          priceRange: [200, 8000]
        },
        'Books & Media': {
          items: ['Fiction Novel', 'Programming Book', 'Cookbook', 'Biography', 'Self-Help Book', 'Children\'s Book', 'Magazine', 'Comic Book', 'Textbook', 'Art Book'],
          brands: ['Penguin', 'Harper Collins', 'Oxford', 'McGraw Hill'],
          priceRange: [100, 2000]
        },
        'Automotive': {
          items: ['Car Accessories', 'Bike Helmet', 'Car Perfume', 'Seat Covers', 'Steering Wheel Cover', 'Car Charger', 'Bike Lock', 'Car Polish', 'Tire Pressure Gauge', 'Jump Starter'],
          brands: ['Bosch', 'Philips', 'Michelin', 'Bridgestone'],
          priceRange: [300, 25000]
        },
        'Toys & Games': {
          items: ['Board Game', 'Action Figure', 'Puzzle', 'Remote Control Car', 'Doll', 'Building Blocks', 'Video Game', 'Toy Train', 'Stuffed Animal', 'Educational Toy'],
          brands: ['Lego', 'Mattel', 'Hasbro', 'Fisher-Price'],
          priceRange: [200, 10000]
        },
        'Food & Beverages': {
          items: ['Organic Honey', 'Green Tea', 'Dark Chocolate', 'Olive Oil', 'Protein Bar', 'Nuts Mix', 'Coffee Beans', 'Spice Set', 'Fruit Juice', 'Energy Drink'],
          brands: ['Organic India', 'Tata', 'Nestle', 'Amul'],
          priceRange: [100, 3000]
        }
      };

      const allProducts: Product[] = [];
      let productId = 1;

      Object.entries(productData).forEach(([category, data]) => {
        data.items.forEach((item, index) => {
          const price = Math.floor(Math.random() * (data.priceRange[1] - data.priceRange[0]) + data.priceRange[0]);
          const rating = Math.round((Math.random() * 2 + 3) * 10) / 10;
          const reviews = Math.floor(Math.random() * 1000 + 50);
          const stock = Math.floor(Math.random() * 50 + 10);
          const brand = data.brands[Math.floor(Math.random() * data.brands.length)];

          allProducts.push({
            id: productId.toString(),
            name: item,
            price,
            description: `Premium quality ${item.toLowerCase()} from ${brand}. Perfect for everyday use with excellent durability and modern design.`,
            category,
            image: `https://picsum.photos/400/400?random=${productId}`,
            rating,
            reviews,
            stock,
            brand
          });
          productId++;
        });
      });

      return allProducts;
    };

    setProducts(generateProducts());
  }, []);

  // Cart Functions
  const addToCart = (product: Product, quantity: number = 1) => {
    setCart(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(prev =>
        prev.map(item =>
          item.id === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartItemCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  // Navigation Functions
  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('productDetail');
  };

  const handleBackToProducts = () => {
    setCurrentView('products');
    setSelectedProduct(null);
  };

  const toggleFavorite = (productId: string) => {
    setFavorites(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };


  // Filter Products
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Chatbot Function with Gemini AI
  const sendChatMessage = async () => {
    if (!chatMessage.trim()) return;

    const userMessage = chatMessage;
    const newMessage = { role: 'user', content: userMessage };
    setChatHistory(prev => [...prev, newMessage]);
    setChatMessage('');

    // Add loading message
    const loadingMessage = { role: 'assistant', content: 'Thinking...' };
    setChatHistory(prev => [...prev, loadingMessage]);

    try {
      const apiKey = process.env.REACT_APP_GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error('API key not found');
      }

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `You are a helpful shopping assistant for DataMart Store. We sell products in these categories: Electronics, Fashion, Home & Garden, Sports & Fitness, Beauty & Health, Books & Media, Automotive, Toys & Games, and Food & Beverages. 

Current products available: ${products.slice(0, 10).map(p => `${p.name} (₹${p.price})`).join(', ')}

User question: ${userMessage}

Please provide helpful, friendly responses about our products, shopping experience, or general assistance. Keep responses concise and helpful.`
            }]
          }]
        })
      });

      if (!response.ok) {
        throw new Error('Failed to get response from AI');
      }

      const data = await response.json();
      const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, I could not process your request.';

      // Remove loading message and add AI response
      setChatHistory(prev => {
        const newHistory = prev.slice(0, -1); // Remove loading message
        return [...newHistory, { role: 'assistant', content: aiResponse }];
      });

    } catch (error) {
      console.error('Chat error:', error);
      // Remove loading message and add error response
      setChatHistory(prev => {
        const newHistory = prev.slice(0, -1); // Remove loading message
        return [...newHistory, { 
          role: 'assistant', 
          content: 'Sorry, I\'m having trouble connecting right now. But I\'m here to help with any questions about our products, orders, or shopping experience!' 
        }];
      });
    }
  };

  return (
    <Box sx={{
      minHeight: '100vh',
      background: '#f8fafc',
      position: 'relative'
    }}>
      {/* Animated Background */}
      <Box sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: 'hidden',
        zIndex: 0
      }}>
        {[...Array(6)].map((_, i) => (
          <Box
            key={i}
            sx={{
              position: 'absolute',
              borderRadius: '50%',
              background: `linear-gradient(135deg, 
                rgba(20, 184, 166, ${Math.random() * 0.1 + 0.05}) 0%, 
                rgba(251, 146, 60, ${Math.random() * 0.1 + 0.05}) 100%)`,
              width: Math.random() * 200 + 100,
              height: Math.random() * 200 + 100,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float ${Math.random() * 10 + 15}s ease-in-out infinite`,
              '@keyframes float': {
                '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
                '50%': { transform: 'translateY(-30px) rotate(180deg)' }
              }
            }}
          />
        ))}
      </Box>

      {/* Modern Navbar */}
      <AppBar position="static" sx={{
        background: 'linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 30%, #ffffff 70%, #fed7aa 100%)',
        boxShadow: '0 2px 15px rgba(20,184,166,0.25)',
        zIndex: 10,
        position: 'relative'
      }}>
        {/* Main Navigation */}
        <Toolbar sx={{ py: 1, minHeight: '70px !important', px: { xs: 2, md: 4 } }}>
          {/* Logo Section */}
          <Box 
            sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              mr: 4,
              cursor: 'pointer',
              '&:hover': {
                opacity: 0.8
              },
              transition: 'opacity 0.2s ease'
            }}
            onClick={() => {
              setCurrentView('products');
              setSelectedCategory('All');
            }}
          >
            {/* Leaf Logo */}
            <Box sx={{
              width: 32,
              height: 32,
              mr: 1.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <svg width="40" height="40" viewBox="0 0 32 32" fill="none">
                <path 
                  d="M8 24C8 24 12 20 16 16C20 12 24 8 24 8C24 8 20 12 16 16C12 20 8 24 8 24Z" 
                  fill="#0f3443"
                />
                <path 
                  d="M16 16C16 16 20 12 24 8C24 8 20 12 16 16C12 20 8 24 8 24C8 24 12 20 16 16Z" 
                  fill="#059669"
                />
                <ellipse cx="16" cy="16" rx="12" ry="8" fill="#047857" opacity="0.4"/>
                <circle cx="16" cy="16" r="14" stroke="#0f3443" strokeWidth="1.5" fill="none" opacity="0.3"/>
              </svg>
            </Box>
            <Typography variant="h5" sx={{
              background: 'linear-gradient(135deg, #0d9488 0%, #f97316 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: 900,
              fontSize: '1.75rem',
              letterSpacing: '0.5px'
            }}>
              DataMart
            </Typography>
          </Box>

          {/* Enhanced Search Bar */}
          <Box sx={{
            flexGrow: 1,
            display: 'flex',
            justifyContent: 'center',
            maxWidth: '500px',
            mx: 'auto'
          }}>
            <Box sx={{
              display: 'flex',
              alignItems: 'center',
              background: 'rgba(255,255,255,0.95)',
              borderRadius: '8px',
              px: 3,
              py: 1.5,
              width: '100%',
              border: '2px solid rgba(20,184,166,0.2)',
              boxShadow: '0 2px 8px rgba(20,184,166,0.08)',
              '&:focus-within': {
                borderColor: '#14b8a6',
                boxShadow: '0 0 0 3px rgba(20, 184, 166, 0.15)'
              },
              transition: 'all 0.2s ease'
            }}>
              <Search sx={{ 
                color: '#0d9488', 
                mr: 2, 
                fontSize: '1.3rem' 
              }} />
              <InputBase
                placeholder="Search for herbs, supplements, wellness products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                sx={{ 
                  flex: 1, 
                  color: '#0d9488',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  '& .MuiInputBase-input::placeholder': {
                    color: '#64748b',
                    opacity: 0.8
                  }
                }}
              />
              <Typography variant="caption" sx={{
                background: '#e5e7eb',
                color: '#6b7280',
                px: 1,
                py: 0.5,
                borderRadius: '4px',
                fontSize: '0.75rem',
                fontWeight: 600
              }}>
                ⌘K
              </Typography>
            </Box>
          </Box>

          {/* Right Side Actions */}
          <Box sx={{ display: 'flex', alignItems: 'center', ml: 3, gap: 2 }}>
            {/* Cart */}
            <IconButton
              sx={{
                color: '#0d9488',
                bgcolor: 'rgba(255,255,255,0.9)',
                '&:hover': {
                  background: 'white',
                  transform: 'scale(1.05)'
                },
                transition: 'all 0.2s ease'
              }}
              onClick={() => setCurrentView('cart')}
            >
              <Badge 
                badgeContent={getCartItemCount()} 
                sx={{
                  '& .MuiBadge-badge': {
                    bgcolor: '#f97316',
                    color: 'white',
                    fontWeight: 700
                  }
                }}
              >
                <ShoppingCartIcon sx={{ fontSize: 24 }} />
              </Badge>
            </IconButton>

            {/* Sign In Button */}
            <Button
              variant="text"
              onClick={() => setCurrentView('profile')}
              sx={{
                color: '#0d9488',
                bgcolor: 'rgba(255,255,255,0.7)',
                textTransform: 'none',
                fontWeight: 700,
                px: 2.5,
                borderRadius: 2,
                '&:hover': {
                  background: 'white',
                  transform: 'translateY(-1px)'
                },
                transition: 'all 0.2s ease'
              }}
            >
              Sign In
            </Button>

            {/* Join Now Button */}
            <Button
              variant="contained"
              sx={{
                background: 'linear-gradient(135deg, #14b8a6 0%, #f97316 100%)',
                color: 'white',
                borderRadius: '8px',
                px: 3,
                py: 1.2,
                fontWeight: 700,
                textTransform: 'none',
                boxShadow: '0 4px 12px rgba(20,184,166,0.3)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #0d9488 0%, #ea580c 100%)',
                  boxShadow: '0 6px 16px rgba(20,184,166,0.4)',
                  transform: 'translateY(-2px)'
                },
                transition: 'all 0.2s ease'
              }}
            >
              Join Now
            </Button>

            {/* Back to Home */}
            {onNavigate && (
              <Button
                variant="outlined"
                onClick={() => onNavigate('landing')}
                sx={{
                  borderColor: '#0d9488',
                  bgcolor: 'rgba(255,255,255,0.8)',
                  color: '#0d9488',
                  borderRadius: '8px',
                  borderWidth: 2,
                  px: 2.5,
                  py: 1,
                  fontWeight: 700,
                  textTransform: 'none',
                  '&:hover': {
                    borderColor: '#14b8a6',
                    bgcolor: 'white',
                    transform: 'translateY(-1px)',
                    boxShadow: '0 4px 12px rgba(20,184,166,0.15)'
                  },
                  transition: 'all 0.2s ease'
                }}
              >
                Home
              </Button>
            )}
          </Box>
        </Toolbar>

        {/* Category Navigation */}
        <Box sx={{
          borderTop: '2px solid rgba(20,184,166,0.3)',
          background: 'linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 50%, #fed7aa 100%)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <Container maxWidth="xl">
            <Box 
              sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                py: 2, 
                gap: 4, 
                overflowX: 'auto',
                scrollBehavior: 'smooth',
                '&::-webkit-scrollbar': {
                  height: '0px'
                },
                position: 'relative'
              }}
              onMouseEnter={(e) => {
                const container = e.currentTarget;
                let scrollAmount = 0;
                const scrollStep = 1;
                const scrollInterval = setInterval(() => {
                  if (scrollAmount < container.scrollWidth - container.clientWidth) {
                    container.scrollLeft += scrollStep;
                    scrollAmount += scrollStep;
                  } else {
                    clearInterval(scrollInterval);
                    setTimeout(() => {
                      container.scrollLeft = 0;
                    }, 1000);
                  }
                }, 30);
                
                container.addEventListener('mouseleave', () => {
                  clearInterval(scrollInterval);
                }, { once: true });
              }}
            >
              {/* Animated gradient shimmer behind categories */}
              <Box sx={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                height: 3,
                background: 'linear-gradient(90deg, rgba(20,184,166,0) 0%, rgba(20,184,166,0.6) 25%, rgba(20,184,166,0.9) 50%, rgba(20,184,166,0.6) 75%, rgba(20,184,166,0) 100%)',
                backgroundSize: '200% 100%',
                animation: 'shimmer 2.5s linear infinite',
                '@keyframes shimmer': {
                  '0%': { backgroundPosition: '200% 0%' },
                  '100%': { backgroundPosition: '-200% 0%' }
                }
              }} />

              {categories.map((category, index) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.03 * index, duration: 0.35, ease: 'easeOut' }}
                  whileHover={{ y: -2, scale: 1.04 }}
                  style={{ display: 'inline-flex' }}
                >
                  <Button
                    onClick={() => {
                      setSelectedCategory(category);
                      setCurrentView('products');
                    }}
                    sx={{
                      position: 'relative',
                      color: selectedCategory === category 
                        ? '#f97316' 
                        : '#6b7280',
                      fontWeight: selectedCategory === category ? 800 : 600,
                      textTransform: 'none',
                      letterSpacing: 0.2,
                      fontSize: '0.98rem',
                      minWidth: 'auto',
                      whiteSpace: 'nowrap',
                      px: 0.5,
                      py: 1,
                      mx: 0.5,
                      borderRadius: 0,
                      transition: 'all 0.25s ease',
                      '&:hover': {
                        background: 'transparent',
                        color: '#f97316'
                      },
                      '&:hover::before': {
                        content: '""',
                        position: 'absolute',
                        inset: '-6px -10px',
                        background: 'radial-gradient(50% 50% at 50% 60%, rgba(249,115,22,0.25) 0%, rgba(249,115,22,0.15) 50%, rgba(249,115,22,0) 70%)',
                        pointerEvents: 'none'
                      },
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        bottom: -6,
                        height: 4,
                        transformOrigin: 'left',
                        transform: selectedCategory === category ? 'scaleX(1)' : 'scaleX(0)',
                        transition: 'transform 300ms ease',
                        background: 'linear-gradient(90deg, #f97316 0%, #14b8a6 50%, #fb923c 100%)',
                        borderRadius: 6,
                        boxShadow: '0 2px 8px rgba(249,115,22,0.4)'
                      },
                      ...(selectedCategory === category ? {
                        background: 'linear-gradient(135deg, rgba(249,115,22,0.15) 0%, rgba(251,146,60,0.12) 100%)',
                        borderRadius: 2,
                        px: 1.5,
                        boxShadow: '0 2px 8px rgba(249,115,22,0.15)'
                      } : {})
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box sx={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: selectedCategory === category ? 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)' : 'transparent',
                        boxShadow: selectedCategory === category ? '0 0 0 0 rgba(249,115,22,0.8)' : 'none',
                        animation: selectedCategory === category ? 'pulseDot 1.5s ease-out infinite' : 'none',
                        '@keyframes pulseDot': {
                          '0%': { boxShadow: '0 0 0 0 rgba(249,115,22,0.7)' },
                          '70%': { boxShadow: '0 0 0 10px rgba(249,115,22,0)' },
                          '100%': { boxShadow: '0 0 0 0 rgba(249,115,22,0)' }
                        }
                      }} />
                      <span>{category}</span>
                    </Box>
                  </Button>
                </motion.div>
              ))}
            </Box>
          </Container>
        </Box>
      </AppBar>

      {/* Main Content */}
      <Container maxWidth="xl" sx={{ 
        py: 3, 
        position: 'relative', 
        zIndex: 5,
        background: 'linear-gradient(180deg, rgba(240,253,250,0.3) 0%, rgba(255,255,255,0) 30%)'
      }}>
        {currentView === 'productDetail' && selectedProduct && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Button
              startIcon={<ArrowBack />}
              onClick={handleBackToProducts}
              sx={{
                mb: 3,
                color: 'white',
                '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' }
              }}
            >
              Back to Products
            </Button>

            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <Card sx={{
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: 3,
                  overflow: 'hidden'
                }}>
                  <CardMedia
                    component="img"
                    height="500"
                    image={selectedProduct.image}
                    alt={selectedProduct.name}
                    sx={{ objectFit: 'cover' }}
                  />
                </Card>
              </Grid>

              <Grid item xs={12} md={6}>
                <Card sx={{
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: 3,
                  p: 4,
                  height: 'fit-content'
                }}>
                  <Chip
                    label={selectedProduct.category}
                    sx={{
                      background: 'linear-gradient(135deg, #14b8a6 0%, #f97316 100%)',
                      color: 'white',
                      mb: 2
                    }}
                  />

                  <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, color: '#0d9488' }}>
                    {selectedProduct.name}
                  </Typography>

                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <Rating value={selectedProduct.rating} precision={0.1} readOnly sx={{ mr: 2 }} />
                    <Typography variant="body1" color="text.secondary">
                      ({selectedProduct.reviews} reviews)
                    </Typography>
                  </Box>

                  <Typography variant="h3" sx={{
                    fontWeight: 900,
                    background: 'linear-gradient(45deg, #0d9488 30%, #f97316 90%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    mb: 3
                  }}>
                    {formatIndianCurrency(selectedProduct.price, 0)}
                  </Typography>

                  <Typography variant="body1" sx={{ mb: 4, color: '#666', lineHeight: 1.8 }}>
                    {selectedProduct.description}
                  </Typography>

                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                    <Typography variant="h6" sx={{ mr: 3, color: '#0d9488' }}>
                      Quantity:
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', border: '2px solid #14b8a6', borderRadius: 2 }}>
                      <IconButton
                        onClick={() => {
                          const qty = Math.max(1, (selectedProduct as any).selectedQuantity - 1 || 1);
                          setSelectedProduct({ ...selectedProduct, selectedQuantity: qty } as any);
                        }}
                        sx={{ color: '#0d9488' }}
                      >
                        <Remove />
                      </IconButton>
                      <Typography sx={{ px: 3, py: 1, minWidth: 40, textAlign: 'center', fontWeight: 600 }}>
                        {(selectedProduct as any).selectedQuantity || 1}
                      </Typography>
                      <IconButton
                        onClick={() => {
                          const qty = Math.min(selectedProduct.stock, (selectedProduct as any).selectedQuantity + 1 || 2);
                          setSelectedProduct({ ...selectedProduct, selectedQuantity: qty } as any);
                        }}
                        sx={{ color: '#0d9488' }}
                      >
                        <Add />
                      </IconButton>
                    </Box>
                    <Typography variant="body2" sx={{ ml: 2, color: '#666' }}>
                      ({selectedProduct.stock} in stock)
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Button
                      variant="contained"
                      size="large"
                      onClick={() => {
                        addToCart(selectedProduct, (selectedProduct as any).selectedQuantity || 1);
                        setCurrentView('cart');
                      }}
                      sx={{
                        flex: 1,
                        background: 'linear-gradient(135deg, #14b8a6 0%, #f97316 100%)',
                        color: 'white',
                        py: 2,
                        fontSize: '1.1rem',
                        fontWeight: 600,
                        '&:hover': {
                          background: 'linear-gradient(135deg, #0d9488 0%, #ea580c 100%)',
                          boxShadow: '0 8px 25px rgba(20, 184, 166, 0.4)'
                        }
                      }}
                    >
                      Add to Cart
                    </Button>
                    <IconButton
                      onClick={() => toggleFavorite(selectedProduct.id)}
                      sx={{
                        border: '2px solid #14b8a6',
                        color: favorites.includes(selectedProduct.id) ? '#ef4444' : '#0d9488',
                        '&:hover': { bgcolor: 'rgba(20, 184, 166, 0.1)' }
                      }}
                    >
                      {favorites.includes(selectedProduct.id) ? <Favorite /> : <FavoriteBorder />}
                    </IconButton>
                  </Box>
                </Card>
              </Grid>
            </Grid>
          </motion.div>
        )}

        {currentView === 'products' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Hero Ads Section - Only show on "All" category */}
            {selectedCategory === 'All' && (
              <Grid container spacing={3} sx={{ mb: 4 }}>
              {/* Main Hero Ad */}
              <Grid item xs={12} md={8}>
                <Card sx={{
                  background: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 50%, #0f766e 100%)',
                  borderRadius: 4,
                  overflow: 'hidden',
                  position: 'relative',
                  height: 300,
                  cursor: 'pointer',
                  '&:hover': {
                    transform: 'scale(1.02)',
                    boxShadow: '0 20px 40px rgba(20,184,166,0.4)'
                  },
                  transition: 'all 0.3s ease'
                }}>
                  <Box sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'url("https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&h=400&fit=crop") center/cover',
                    opacity: 0.3
                  }} />
                  <CardContent sx={{
                    position: 'relative',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'flex-start',
                    p: 4,
                    color: 'white'
                  }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <FlashOn sx={{ fontSize: 40, mr: 1 }} />
                      <Typography variant="h3" sx={{ fontWeight: 900 }}>
                        MEGA SALE
                      </Typography>
                    </Box>
                    <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
                      Up to 70% OFF on Electronics
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 3, opacity: 0.9 }}>
                      Limited time offer! Get the best deals on smartphones, laptops & more
                    </Typography>
                    <Button
                      variant="contained"
                      size="large"
                      sx={{
                        background: 'rgba(255,255,255,0.9)',
                        color: '#f97316',
                        fontWeight: 700,
                        px: 4,
                        py: 1.5,
                        borderRadius: 3,
                        '&:hover': {
                          background: 'white',
                          transform: 'scale(1.05)'
                        }
                      }}
                    >
                      Shop Now
                    </Button>
                  </CardContent>
                </Card>
              </Grid>

              {/* Side Ads */}
              <Grid item xs={12} md={4}>
                <Grid container spacing={2} sx={{ height: '100%' }}>
                  {/* Fashion Ad */}
                  <Grid item xs={12}>
                    <Card sx={{
                      background: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)',
                      borderRadius: 3,
                      height: 140,
                      position: 'relative',
                      cursor: 'pointer',
                      overflow: 'hidden',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: '0 12px 30px rgba(20,184,166,0.4)'
                      },
                      transition: 'all 0.3s ease'
                    }}>
                      <Box sx={{
                        position: 'absolute',
                        top: 0,
                        right: -20,
                        width: 120,
                        height: 120,
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.1)',
                      }} />
                      <CardContent sx={{ p: 3, color: 'white', position: 'relative', zIndex: 1 }}>
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                          Fashion Week
                        </Typography>
                        <Typography variant="body2" sx={{ mb: 2, opacity: 0.9 }}>
                          Trending styles up to 50% off
                        </Typography>
                        <Chip
                          label="Explore →"
                          sx={{
                            background: 'rgba(255,255,255,0.2)',
                            color: 'white',
                            fontWeight: 600
                          }}
                        />
                      </CardContent>
                    </Card>
                  </Grid>

                  {/* Home & Garden Ad */}
                  <Grid item xs={12}>
                    <Card sx={{
                      background: 'linear-gradient(135deg, #2dd4bf 0%, #14b8a6 100%)',
                      borderRadius: 3,
                      height: 140,
                      position: 'relative',
                      cursor: 'pointer',
                      overflow: 'hidden',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: '0 12px 30px rgba(45,212,191,0.4)'
                      },
                      transition: 'all 0.3s ease'
                    }}>
                      <Box sx={{
                        position: 'absolute',
                        bottom: -30,
                        right: -30,
                        width: 100,
                        height: 100,
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.1)',
                      }} />
                      <CardContent sx={{ p: 3, color: 'white', position: 'relative', zIndex: 1 }}>
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                          Home Decor
                        </Typography>
                        <Typography variant="body2" sx={{ mb: 2, opacity: 0.9 }}>
                          Transform your space
                        </Typography>
                        <Chip
                          label="Shop Now →"
                          sx={{
                            background: 'rgba(255,255,255,0.2)',
                            color: 'white',
                            fontWeight: 600
                          }}
                        />
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
            )}

            {/* Flash Deals Section - Only show on "All" category */}
            {selectedCategory === 'All' && (
            <Card sx={{
              background: 'linear-gradient(135deg, rgba(240,253,250,0.4) 0%, rgba(255,255,255,0.95) 100%)',
              backdropFilter: 'blur(20px)',
              borderRadius: 4,
              p: 4,
              mb: 4,
              border: '2px solid rgba(20,184,166,0.3)',
              boxShadow: '0 4px 20px rgba(20,184,166,0.15)'
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Box sx={{
                    width: 50,
                    height: 50,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mr: 2,
                    animation: 'pulse 2s infinite',
                    '@keyframes pulse': {
                      '0%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(20,184,166,0.7)' },
                      '70%': { transform: 'scale(1.05)', boxShadow: '0 0 0 10px rgba(20,184,166,0)' },
                      '100%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(20,184,166,0)' }
                    }
                  }}>
                    <FlashOn sx={{ color: 'white', fontSize: 28 }} />
                  </Box>
                  <Box>
                    <Typography variant="h4" sx={{
                      fontWeight: 900,
                      background: 'linear-gradient(45deg, #14b8a6 30%, #f97316 90%)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent'
                    }}>
                      Flash Deals
                    </Typography>
                    <Typography variant="body1" sx={{ 
                      color: '#64748b' 
                    }}>
                      Limited time offers - Grab them fast!
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: '#ff6b6b' }}>
                      02
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#6b7280', fontWeight: 600 }}>
                      HOURS
                    </Typography>
                  </Box>
                  <Typography variant="h4" sx={{ color: '#ff6b6b' }}>:</Typography>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: '#ff6b6b' }}>
                      45
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#6b7280', fontWeight: 600 }}>
                      MINS
                    </Typography>
                  </Box>
                  <Typography variant="h4" sx={{ color: '#ff6b6b' }}>:</Typography>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: '#ff6b6b' }}>
                      30
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#6b7280', fontWeight: 600 }}>
                      SECS
                    </Typography>
                  </Box>
                </Box>
              </Box>

              {/* Flash Deal Products */}
              <Grid container spacing={2}>
                {products.slice(0, 4).map((product, index) => (
                  <Grid item xs={6} sm={3} key={product.id}>
                    <Card
                      sx={{
                        cursor: 'pointer',
                        borderRadius: 3,
                        overflow: 'hidden',
                        position: 'relative',
                        '&:hover': {
                          transform: 'scale(1.05)',
                          boxShadow: '0 8px 25px rgba(249, 115, 22, 0.3)'
                        },
                        transition: 'all 0.3s ease',
                        '&:active': {
                          transform: 'scale(0.98)'
                        }
                      }}
                      onClick={() => handleProductClick(product)}
                    >
                      <Box sx={{ position: 'relative' }}>
                        <Chip
                          label={`${30 + index * 10}% OFF`}
                          size="small"
                          sx={{
                            position: 'absolute',
                            top: 8,
                            left: 8,
                            background: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)',
                            color: 'white',
                            fontWeight: 700,
                            zIndex: 1,
                            boxShadow: '0 2px 8px rgba(20,184,166,0.4)'
                          }}
                        />
                        <CardMedia
                          component="img"
                          height="150"
                          image={product.image}
                          alt={product.name}
                        />
                      </Box>
                      <CardContent sx={{ p: 2 }}>
                        <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                          {product.name}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography variant="h6" sx={{ fontWeight: 700, color: '#f97316' }}>
                            {formatIndianCurrency(Math.floor(product.price * (1 - (30 + index * 10) / 100)), 0)}
                          </Typography>
                          <Typography variant="body2" sx={{ textDecoration: 'line-through', color: '#999' }}>
                            {formatIndianCurrency(product.price, 0)}
                          </Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Card>
            )}

            {/* Promotional Banners - Only show on "All" category */}
            {selectedCategory === 'All' && (
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12} sm={6} md={3}>
                <Card sx={{
                  background: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)',
                  color: 'white',
                  p: 3,
                  textAlign: 'center',
                  borderRadius: 3,
                  cursor: 'pointer',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 12px 30px rgba(20,184,166,0.4)'
                  },
                  transition: 'all 0.3s ease'
                }}>
                  <LocalOffer sx={{ fontSize: 40, mb: 1 }} />
                  <Typography variant="h6" fontWeight="bold">Beauty Sale</Typography>
                  <Typography variant="body2">Up to 60% off on cosmetics</Typography>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card sx={{
                  background: 'linear-gradient(135deg, #2dd4bf 0%, #14b8a6 100%)',
                  color: 'white',
                  p: 3,
                  textAlign: 'center',
                  borderRadius: 3,
                  cursor: 'pointer',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 12px 30px rgba(45,212,191,0.4)'
                  },
                  transition: 'all 0.3s ease'
                }}>
                  <TrendingUp sx={{ fontSize: 40, mb: 1 }} />
                  <Typography variant="h6" fontWeight="bold">Trending Now</Typography>
                  <Typography variant="body2">Most popular products</Typography>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card sx={{
                  background: 'linear-gradient(135deg, #0d9488 0%, #0f766e 100%)',
                  color: 'white',
                  p: 3,
                  textAlign: 'center',
                  borderRadius: 3,
                  cursor: 'pointer',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 12px 30px rgba(13,148,136,0.4)'
                  },
                  transition: 'all 0.3s ease'
                }}>
                  <LocalShipping sx={{ fontSize: 40, mb: 1 }} />
                  <Typography variant="h6" fontWeight="bold">Free Shipping</Typography>
                  <Typography variant="body2">On orders above ₹999</Typography>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card sx={{
                  background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                  color: 'white',
                  p: 3,
                  textAlign: 'center',
                  borderRadius: 3,
                  cursor: 'pointer',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 12px 30px rgba(249,115,22,0.4)'
                  },
                  transition: 'all 0.3s ease'
                }}>
                  <Percent sx={{ fontSize: 40, mb: 1 }} />
                  <Typography variant="h6" fontWeight="bold">Daily Deals</Typography>
                  <Typography variant="body2">New offers every day</Typography>
                </Card>
              </Grid>
            </Grid>
            )}

            {/* Products Grid */}
            <Grid container spacing={3}>
              {filteredProducts.slice(0, 12).map((product) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                  <motion.div
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card
                      sx={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        background: 'linear-gradient(135deg, rgba(240,253,250,0.3) 0%, rgba(255,255,255,0.95) 100%)',
                        backdropFilter: 'blur(20px)',
                        borderRadius: 3,
                        boxShadow: '0 4px 20px rgba(20,184,166,0.08)',
                        cursor: 'pointer',
                        border: '1px solid rgba(20,184,166,0.15)',
                        '&:hover': {
                          boxShadow: '0 8px 30px rgba(20,184,166,0.25)',
                          border: '1px solid rgba(20,184,166,0.4)',
                          transform: 'translateY(-2px)'
                        },
                        transition: 'all 0.3s ease'
                      }}
                      onClick={() => handleProductClick(product)}
                    >
                      <Box sx={{ position: 'relative' }}>
                        <Chip
                          label={product.category}
                          size="small"
                          sx={{
                            position: 'absolute',
                            top: 8,
                            left: 8,
                            background: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)',
                            color: 'white',
                            zIndex: 1,
                            boxShadow: '0 2px 8px rgba(20,184,166,0.3)'
                          }}
                        />
                        <IconButton
                          sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                            bgcolor: 'rgba(255,255,255,0.9)',
                            zIndex: 1,
                            '&:hover': { bgcolor: 'white' }
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(product.id);
                          }}
                        >
                          {favorites.includes(product.id) ? (
                            <Favorite sx={{ color: '#ef4444' }} />
                          ) : (
                            <FavoriteBorder sx={{ color: '#666' }} />
                          )}
                        </IconButton>
                        <CardMedia
                          component="img"
                          height="200"
                          image={product.image}
                          alt={product.name}
                          sx={{ objectFit: 'cover' }}
                        />
                      </Box>

                      <CardContent sx={{ flexGrow: 1, p: 2 }}>
                        <Typography variant="h6" sx={{ 
                          fontWeight: 600, 
                          mb: 1, 
                          fontSize: '1rem',
                          color: '#1f2937'
                        }}>
                          {product.name}
                        </Typography>

                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <Rating value={product.rating} precision={0.1} size="small" readOnly sx={{ mr: 1 }} />
                          <Typography variant="body2" sx={{ color: '#6b7280' }}>
                            ({product.reviews})
                          </Typography>
                        </Box>

                        <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#14b8a6', mb: 2 }}>
                          {formatIndianCurrency(product.price, 0)}
                        </Typography>

                        <Button
                          variant="contained"
                          fullWidth
                          onClick={(e) => {
                            e.stopPropagation();
                            addToCart(product);
                          }}
                          sx={{
                            background: 'linear-gradient(135deg, #14b8a6 0%, #f97316 100%)',
                            color: 'white',
                            borderRadius: '8px',
                            py: 1,
                            fontWeight: 600,
                            textTransform: 'none',
                            boxShadow: 'none',
                            '&:hover': {
                              background: 'linear-gradient(135deg, #0d9488 0%, #ea580c 100%)',
                              boxShadow: 'none'
                            }
                          }}
                        >
                          Add to Cart
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </motion.div>
        )}

        {currentView === 'cart' && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Button
              startIcon={<ArrowBack />}
              onClick={handleBackToProducts}
              sx={{
                mb: 3,
                color: 'white',
                '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' }
              }}
            >
              Continue Shopping
            </Button>

            <Card sx={{
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(20px)',
              borderRadius: 3,
              p: 4
            }}>
              <Typography variant="h4" sx={{
                fontWeight: 700,
                mb: 4,
                background: 'linear-gradient(45deg, #0d9488 30%, #f97316 90%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Shopping Cart ({getCartItemCount()} items)
              </Typography>

              {cart.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                  <ShoppingCartIcon sx={{ fontSize: 80, color: '#ccc', mb: 2 }} />
                  <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
                    Your cart is empty
                  </Typography>
                  <Button
                    variant="contained"
                    onClick={handleBackToProducts}
                    sx={{
                      background: 'linear-gradient(135deg, #14b8a6 0%, #f97316 100%)',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #0d9488 0%, #ea580c 100%)'
                      }
                    }}
                  >
                    Start Shopping
                  </Button>
                </Box>
              ) : (
                <>
                  <List>
                    {cart.map((item, index) => (
                      <React.Fragment key={item.id}>
                        <ListItem sx={{ py: 2 }}>
                          <ListItemAvatar>
                            <Avatar
                              src={item.image}
                              alt={item.name}
                              sx={{ width: 80, height: 80, borderRadius: 2 }}
                              variant="rounded"
                            />
                          </ListItemAvatar>
                          <ListItemText
                            sx={{ ml: 2 }}
                            primary={
                              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                {item.name}
                              </Typography>
                            }
                            secondary={
                              <Box>
                                <Typography variant="body2" color="text.secondary">
                                  {item.category} • {item.brand}
                                </Typography>
                                <Typography variant="h6" sx={{ fontWeight: 700, color: '#0d9488', mt: 1 }}>
                                  {formatIndianCurrency(item.price, 0)}
                                </Typography>
                              </Box>
                            }
                          />
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', border: '2px solid #14b8a6', borderRadius: 2 }}>
                              <IconButton
                                onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                                sx={{ color: '#0d9488' }}
                              >
                                <Remove />
                              </IconButton>
                              <Typography sx={{ px: 2, py: 1, minWidth: 40, textAlign: 'center', fontWeight: 600 }}>
                                {item.quantity}
                              </Typography>
                              <IconButton
                                onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                                sx={{ color: '#0d9488' }}
                              >
                                <Add />
                              </IconButton>
                            </Box>
                            <Typography variant="h6" sx={{ fontWeight: 700, minWidth: 100, textAlign: 'right' }}>
                              {formatIndianCurrency(item.price * item.quantity, 0)}
                            </Typography>
                            <IconButton
                              onClick={() => removeFromCart(item.id)}
                              sx={{ color: '#ef4444' }}
                            >
                              <Delete />
                            </IconButton>
                          </Box>
                        </ListItem>
                        {index < cart.length - 1 && <Divider />}
                      </React.Fragment>
                    ))}
                  </List>

                  <Divider sx={{ my: 3 }} />

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                    <Typography variant="h4" sx={{ fontWeight: 700 }}>
                      Total: ₹{getCartTotal().toLocaleString()}
                    </Typography>
                    <Button
                      variant="contained"
                      size="large"
                      onClick={() => setCurrentView('checkout')}
                      sx={{
                        background: 'linear-gradient(135deg, #14b8a6 0%, #f97316 100%)',
                        color: 'white',
                        px: 4,
                        py: 2,
                        fontSize: '1.2rem',
                        fontWeight: 600,
                        '&:hover': {
                          background: 'linear-gradient(135deg, #0d9488 0%, #ea580c 100%)',
                          boxShadow: '0 8px 25px rgba(20, 184, 166, 0.4)'
                        }
                      }}
                    >
                      Proceed to Checkout
                    </Button>
                  </Box>
                </>
              )}
            </Card>
          </motion.div>
        )}

        {currentView === 'checkout' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Button
              startIcon={<ArrowBack />}
              onClick={() => setCurrentView('cart')}
              sx={{
                mb: 3,
                color: 'white',
                '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' }
              }}
            >
              Back to Cart
            </Button>

            <Card sx={{
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(20px)',
              borderRadius: 3,
              p: 4
            }}>
              <Typography variant="h4" sx={{
                fontWeight: 700,
                mb: 4,
                background: 'linear-gradient(45deg, #0d9488 30%, #f97316 90%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Checkout
              </Typography>

              <Stepper activeStep={checkoutStep} sx={{ mb: 4 }}>
                <Step>
                  <StepLabel>Shipping Address</StepLabel>
                </Step>
                <Step>
                  <StepLabel>Payment Method</StepLabel>
                </Step>
                <Step>
                  <StepLabel>Order Confirmation</StepLabel>
                </Step>
              </Stepper>

              {checkoutStep === 0 && (
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="First Name" variant="outlined" />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Last Name" variant="outlined" />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField fullWidth label="Address Line 1" variant="outlined" />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField fullWidth label="Address Line 2 (Optional)" variant="outlined" />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="City" variant="outlined" />
                  </Grid>
                  <Grid item xs={12} sm={3}>
                    <TextField fullWidth label="State" variant="outlined" />
                  </Grid>
                  <Grid item xs={12} sm={3}>
                    <TextField fullWidth label="PIN Code" variant="outlined" />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField fullWidth label="Phone Number" variant="outlined" />
                  </Grid>
                </Grid>
              )}

              {checkoutStep === 1 && (
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <FormControl fullWidth>
                      <InputLabel>Payment Method</InputLabel>
                      <Select defaultValue="card">
                        <MenuItem value="card">Credit/Debit Card</MenuItem>
                        <MenuItem value="upi">UPI</MenuItem>
                        <MenuItem value="netbanking">Net Banking</MenuItem>
                        <MenuItem value="cod">Cash on Delivery</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12}>
                    <TextField fullWidth label="Card Number" variant="outlined" />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Expiry Date (MM/YY)" variant="outlined" />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="CVV" variant="outlined" />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField fullWidth label="Cardholder Name" variant="outlined" />
                  </Grid>
                </Grid>
              )}

              {checkoutStep === 2 && (
                <Box>
                  <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                    Order Summary
                  </Typography>
                  <List>
                    {cart.map((item) => (
                      <ListItem key={item.id}>
                        <ListItemText
                          primary={`${item.name} x ${item.quantity}`}
                          secondary={item.category}
                        />
                        <Typography variant="h6">
                          {formatIndianCurrency(item.price * item.quantity, 0)}
                        </Typography>
                      </ListItem>
                    ))}
                  </List>
                  <Divider sx={{ my: 2 }} />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                    <Typography variant="h5" sx={{ fontWeight: 700 }}>
                      Total: {formatIndianCurrency(getCartTotal(), 0)}
                    </Typography>
                  </Box>
                </Box>
              )}

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
                {checkoutStep > 0 && (
                  <Button
                    onClick={() => setCheckoutStep(checkoutStep - 1)}
                    sx={{ color: '#0d9488' }}
                  >
                    Back
                  </Button>
                )}
                <Button
                  variant="contained"
                  onClick={() => {
                    if (checkoutStep < 2) {
                      setCheckoutStep(checkoutStep + 1);
                    } else {
                      setCurrentView('orderSuccess');
                      setCart([]);
                      setCheckoutStep(0);
                    }
                  }}
                  sx={{
                    background: 'linear-gradient(135deg, #14b8a6 0%, #f97316 100%)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #0d9488 0%, #ea580c 100%)'
                    },
                    ml: 'auto'
                  }}
                >
                  {checkoutStep === 2 ? 'Place Order' : 'Next'}
                </Button>
              </Box>
            </Card>
          </motion.div>
        )}

        {currentView === 'orderSuccess' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <Card sx={{
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(20px)',
              borderRadius: 3,
              p: 6,
              textAlign: 'center'
            }}>
              <CheckCircle sx={{ fontSize: 100, color: '#14b8a6', mb: 3 }} />
              <Typography variant="h3" sx={{
                fontWeight: 700,
                mb: 2,
                background: 'linear-gradient(45deg, #0d9488 30%, #f97316 90%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Order Placed Successfully!
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
                Thank you for your purchase. Your order will be delivered soon.
              </Typography>
              <Button
                variant="contained"
                size="large"
                onClick={handleBackToProducts}
                sx={{
                  background: 'linear-gradient(135deg, #14b8a6 0%, #f97316 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #0d9488 0%, #ea580c 100%)'
                  },
                  px: 4,
                  py: 2
                }}
              >
                Continue Shopping
              </Button>
            </Card>
          </motion.div>
        )}

        {currentView === 'profile' && (
          <UserProfile 
            onBack={handleBackToProducts}
            onLogout={() => {
              handleBackToProducts();
              if (onNavigate) onNavigate('landing');
            }}
          />
        )}

      </Container>

      {/* Chatbot FAB with Leaf Logo */}
      <Fab
        color="primary"
        sx={{
          position: 'fixed',
          bottom: 20,
          right: 20,
          background: 'linear-gradient(135deg, #14b8a6 0%, #f97316 100%)',
          width: 60,
          height: 60,
          '&:hover': {
            background: 'linear-gradient(135deg, #0d9488 0%, #ea580c 100%)',
            transform: 'scale(1.1)'
          },
          transition: 'all 0.2s ease',
          boxShadow: '0 8px 25px rgba(20, 184, 166, 0.3)'
        }}
        onClick={() => setChatOpen(true)}
      >
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <path 
            d="M8 24C8 24 12 20 16 16C20 12 24 8 24 8C24 8 20 12 16 16C12 20 8 24 8 24Z" 
            fill="white"
          />
          <path 
            d="M16 16C16 16 20 12 24 8C24 8 20 12 16 16C12 20 8 24 8 24C8 24 12 20 16 16Z" 
            fill="rgba(255,255,255,0.8)"
          />
          <ellipse cx="16" cy="16" rx="12" ry="8" fill="white" opacity="0.2"/>
        </svg>
      </Fab>

      {/* Chatbot Dialog */}
      <Dialog
        open={chatOpen}
        onClose={() => setChatOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            borderRadius: 3
          }
        }}
      >
        <DialogTitle sx={{
          background: 'linear-gradient(135deg, #14b8a6 0%, #f97316 100%)',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none" style={{ marginRight: '8px' }}>
              <path 
                d="M8 24C8 24 12 20 16 16C20 12 24 8 24 8C24 8 20 12 16 16C12 20 8 24 8 24Z" 
                fill="white"
              />
              <path 
                d="M16 16C16 16 20 12 24 8C24 8 20 12 16 16C12 20 8 24 8 24C8 24 12 20 16 16Z" 
                fill="rgba(255,255,255,0.8)"
              />
              <ellipse cx="16" cy="16" rx="12" ry="8" fill="white" opacity="0.2"/>
            </svg>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Shopping Assistant
            </Typography>
          </Box>
          <IconButton onClick={() => setChatOpen(false)} sx={{ color: 'white' }}>
            <Close />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ height: 400, overflow: 'auto' }}>
          {chatHistory.map((msg, index) => (
            <Box
              key={index}
              sx={{
                display: 'flex',
                justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                mb: 2
              }}
            >
              <Box
                sx={{
                  maxWidth: '70%',
                  p: 2,
                  borderRadius: 2,
                  background: msg.role === 'user'
                    ? 'linear-gradient(135deg, #14b8a6 0%, #f97316 100%)'
                    : '#f5f5f5',
                  color: msg.role === 'user' ? 'white' : '#333'
                }}
              >
                {msg.content}
              </Box>
            </Box>
          ))}
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <TextField
            fullWidth
            placeholder="Ask me anything about products..."
            value={chatMessage}
            onChange={(e) => setChatMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
            sx={{ mr: 1 }}
          />
          <Button
            variant="contained"
            onClick={sendChatMessage}
            sx={{
              background: 'linear-gradient(135deg, #14b8a6 0%, #f97316 100%)',
              borderRadius: '8px',
              px: 3,
              fontWeight: 600,
              textTransform: 'none',
              boxShadow: 'none',
              '&:hover': {
                background: 'linear-gradient(135deg, #0d9488 0%, #ea580c 100%)',
                boxShadow: 'none'
              }
            }}
          >
            Send
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Ecommerce;

