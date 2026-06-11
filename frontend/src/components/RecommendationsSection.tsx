import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Chip,
  CircularProgress,
  Rating
} from '@mui/material';
import { Star, TrendingUp, LocalOffer, Favorite } from '@mui/icons-material';
import { motion } from 'framer-motion';
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

interface Product {
  product_id: number;
  product_name: string;
  category: string;
  price: number;
  rating: number;
  image_url: string;
  predicted_rating?: number;
  similarity_score?: number;
}

interface RecommendationsSectionProps {
  userId?: number;
  productId?: number;
  onProductClick?: (productId: number) => void;
  onAddToCart?: (product: any) => void;
}

const RecommendationsSection: React.FC<RecommendationsSectionProps> = ({
  userId,
  productId,
  onProductClick,
  onAddToCart
}) => {
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [trending, setTrending] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'personalized' | 'similar' | 'trending'>('trending');

  useEffect(() => {
    loadRecommendations();
  }, [userId, productId]);

  const loadRecommendations = async () => {
    setLoading(true);
    
    try {
      // Load trending products (always available)
      const trendingRes = await axios.get(`${API_BASE}/spark/trending`);
      setTrending(trendingRes.data?.data?.trending_products || []);

      // Load personalized recommendations if userId is provided
      if (userId) {
        try {
          const userRecsRes = await axios.get(`${API_BASE}/spark/recommendations/user/${userId}`);
          setRecommendations(userRecsRes.data?.data?.recommendations || []);
          setActiveTab('personalized');
        } catch (err) {
          console.log('No personalized recommendations available');
        }
      }

      // Load similar products if productId is provided
      if (productId) {
        try {
          const similarRes = await axios.get(`${API_BASE}/spark/recommendations/product/${productId}`);
          const similarProducts = similarRes.data?.data?.similar_products || [];
          if (similarProducts.length > 0) {
            setRecommendations(similarProducts);
            setActiveTab('similar');
          }
        } catch (err) {
          console.log('No similar products available');
        }
      }
    } catch (error) {
      console.error('Error loading recommendations:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const ProductCard = ({ product, index }: { product: any; index: number }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
    >
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-8px)',
            boxShadow: 6
          }
        }}
        onClick={() => onProductClick && onProductClick(product.product_id || product.similar_product_id)}
      >
        <CardMedia
          component="img"
          height="200"
          image={product.image_url || product.similar_image_url || 'https://via.placeholder.com/300x200'}
          alt={product.product_name || product.similar_product_name}
          sx={{ objectFit: 'cover' }}
        />
        <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          <Typography variant="subtitle2" noWrap gutterBottom>
            {product.product_name || product.similar_product_name || product.name}
          </Typography>
          
          <Typography variant="caption" color="text.secondary" gutterBottom>
            {product.category || product.similar_category}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, my: 1 }}>
            <Rating
              value={product.rating || product.similar_rating || 0}
              precision={0.1}
              size="small"
              readOnly
            />
            <Typography variant="caption" color="text.secondary">
              ({(product.rating || product.similar_rating || 0).toFixed(1)})
            </Typography>
          </Box>

          {product.predicted_rating && (
            <Chip
              label={`Match: ${(product.predicted_rating * 20).toFixed(0)}%`}
              size="small"
              color="primary"
              sx={{ mb: 1, width: 'fit-content' }}
            />
          )}

          {product.similarity_score && (
            <Chip
              label={`${(product.similarity_score * 100).toFixed(0)}% Similar`}
              size="small"
              color="secondary"
              sx={{ mb: 1, width: 'fit-content' }}
            />
          )}

          {product.trending_score && (
            <Chip
              icon={<TrendingUp />}
              label="Trending"
              size="small"
              color="error"
              sx={{ mb: 1, width: 'fit-content' }}
            />
          )}

          <Box sx={{ mt: 'auto', pt: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#10b981', mb: 1 }}>
              {formatPrice(product.price || product.similar_price)}
            </Typography>

            <Button
              variant="contained"
              fullWidth
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart && onAddToCart(product);
              }}
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)'
                }
              }}
            >
              Add to Cart
            </Button>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  const displayProducts = activeTab === 'trending' ? trending : recommendations;

  if (displayProducts.length === 0) {
    return null;
  }

  return (
    <Box sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
            {activeTab === 'personalized' && '✨ Recommended For You'}
            {activeTab === 'similar' && '🔗 Similar Products'}
            {activeTab === 'trending' && '🔥 Trending Now'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {activeTab === 'personalized' && 'Powered by Apache Spark ML - Based on your preferences'}
            {activeTab === 'similar' && 'Customers who viewed this also liked'}
            {activeTab === 'trending' && 'Most popular products right now'}
          </Typography>
        </Box>

        {/* Tab Chips */}
        <Box sx={{ display: 'flex', gap: 1 }}>
          {userId && recommendations.length > 0 && (
            <Chip
              label="For You"
              icon={<Star />}
              onClick={() => setActiveTab('personalized')}
              color={activeTab === 'personalized' ? 'primary' : 'default'}
              sx={{ cursor: 'pointer' }}
            />
          )}
          {productId && recommendations.length > 0 && (
            <Chip
              label="Similar"
              onClick={() => setActiveTab('similar')}
              color={activeTab === 'similar' ? 'primary' : 'default'}
              sx={{ cursor: 'pointer' }}
            />
          )}
          {trending.length > 0 && (
            <Chip
              label="Trending"
              icon={<TrendingUp />}
              onClick={() => setActiveTab('trending')}
              color={activeTab === 'trending' ? 'error' : 'default'}
              sx={{ cursor: 'pointer' }}
            />
          )}
        </Box>
      </Box>

      {/* Products Grid */}
      <Grid container spacing={3}>
        {displayProducts.slice(0, 6).map((product, index) => (
          <Grid item xs={12} sm={6} md={4} lg={2} key={index}>
            <ProductCard product={product} index={index} />
          </Grid>
        ))}
      </Grid>

      {/* Spark Badge */}
      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
        <Chip
          label="⚡ Powered by Apache Spark MLlib"
          size="small"
          variant="outlined"
          sx={{ opacity: 0.7 }}
        />
      </Box>
    </Box>
  );
};

export default RecommendationsSection;
