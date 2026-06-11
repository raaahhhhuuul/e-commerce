import React, { useState } from 'react';
import { 
  Box, 
  Paper, 
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  Avatar,
  Typography,
  IconButton,
  Collapse,
  CircularProgress,
  Fab
} from '@mui/material';
import { 
  Send, 
  SmartToy, 
  Person,
  ShoppingBag,
  Close,
  Chat
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface ShoppingChatbotProps {
  apiKey: string;
}

const ShoppingChatbot: React.FC<ShoppingChatbotProps> = ({ apiKey }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m your personal shopping assistant. I can help you find products, compare prices, answer questions about our store, and assist with your shopping experience. What can I help you with today?',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const generateResponse = async (userInput: string): Promise<string> => {
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `You are a helpful shopping assistant for DataMart Store, an e-commerce platform. You help customers with product recommendations, shopping questions, order assistance, and general store inquiries. Keep responses friendly, helpful, and concise. Here's the user's question: ${userInput}`
            }]
          }]
        })
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();
      return data.candidates[0].content.parts[0].text;
    } catch (error) {
      console.error('Error calling Gemini API:', error);
      return getLocalResponse(userInput);
    }
  };

  const getLocalResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    if (input.includes('product') || input.includes('find') || input.includes('search')) {
      return 'I can help you find products! Use the search bar at the top to look for specific items, or browse through our categories like Electronics, Clothing, Books, and more. What type of product are you looking for?';
    }
    
    if (input.includes('cart') || input.includes('checkout')) {
      return 'To view your cart, click the shopping cart icon in the top right corner. From there you can review items, update quantities, and proceed to checkout. Need help with the checkout process?';
    }
    
    if (input.includes('shipping') || input.includes('delivery')) {
      return 'We offer free shipping on orders over ₹50! Standard delivery takes 3-5 business days, and express delivery is available for 1-2 business days. You can see shipping options during checkout.';
    }
    
    if (input.includes('return') || input.includes('refund')) {
      return 'We have a 30-day return policy for most items. Items must be in original condition. You can initiate returns from your profile page under "Order History". Refunds are processed within 5-7 business days.';
    }
    
    if (input.includes('account') || input.includes('profile')) {
      return 'You can access your account by clicking the person icon in the top right. From your profile, you can view order history, manage addresses, update payment methods, and track shipments.';
    }
    
    if (input.includes('payment') || input.includes('pay')) {
      return 'We accept all major credit cards, PayPal, and digital wallets like Apple Pay and Google Pay. All payments are processed securely with encryption.';
    }
    
    return 'I\'m here to help with your shopping experience! I can assist with finding products, answering questions about orders, shipping, returns, or anything else related to DataMart Store. What would you like to know?';
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const responseText = await generateResponse(inputMessage);
      
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
    } catch (error) {
      console.error('Error sending message:', error);
      
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getLocalResponse(inputMessage),
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickQuestions = [
    'How do I track my order?',
    'What\'s your return policy?',
    'Do you offer free shipping?',
    'How can I find electronics?',
    'What payment methods do you accept?'
  ];

  return (
    <>
      {/* Chat Toggle Button */}
      <Fab
        color="primary"
        onClick={() => setIsOpen(!isOpen)}
        sx={{
          position: 'fixed',
          bottom: 20,
          right: 20,
          background: 'linear-gradient(135deg, #34e89e 0%, #0f3443 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #2dd284 0%, #0d2d36 100%)',
          },
          zIndex: 1000
        }}
      >
        {isOpen ? <Close /> : <Chat />}
      </Fab>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              bottom: 90,
              right: 20,
              width: '380px',
              height: '500px',
              zIndex: 999
            }}
          >
            <Paper sx={{ 
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              background: 'rgba(255, 255, 255, 0.98)',
              backdropFilter: 'blur(20px)',
              borderRadius: 3,
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
              border: '1px solid rgba(52, 232, 158, 0.2)',
              overflow: 'hidden'
            }}>
              {/* Chat Header */}
              <Box sx={{ 
                p: 2, 
                background: 'linear-gradient(135deg, #34e89e 0%, #0f3443 100%)',
                color: 'white'
              }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', mr: 2 }}>
                      <ShoppingBag sx={{ color: '#ffffff' }} />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        Shopping Assistant
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        DataMart Store Helper
                      </Typography>
                    </Box>
                  </Box>
                  <IconButton 
                    size="small" 
                    onClick={() => setIsOpen(false)}
                    sx={{ color: 'white' }}
                  >
                    <Close />
                  </IconButton>
                </Box>
              </Box>

              {/* Quick Questions */}
              <Box sx={{ p: 2, borderBottom: '1px solid rgba(0, 0, 0, 0.1)' }}>
                <Typography variant="body2" sx={{ mb: 1, color: '#0f3443', fontWeight: 600 }}>
                  Quick Questions:
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {quickQuestions.slice(0, 3).map((question, index) => (
                    <Button
                      key={index}
                      size="small"
                      variant="outlined"
                      onClick={() => setInputMessage(question)}
                      sx={{
                        fontSize: '0.7rem',
                        textTransform: 'none',
                        borderColor: 'rgba(52, 232, 158, 0.3)',
                        color: '#0f3443',
                        '&:hover': {
                          borderColor: '#34e89e',
                          background: 'rgba(52, 232, 158, 0.1)'
                        }
                      }}
                    >
                      {question}
                    </Button>
                  ))}
                </Box>
              </Box>

              {/* Messages */}
              <Box sx={{ 
                flexGrow: 1, 
                p: 2, 
                overflowY: 'auto',
                maxHeight: 'calc(100% - 200px)'
              }}>
                {messages.map((message) => (
                  <Box
                    key={message.id}
                    sx={{
                      display: 'flex',
                      justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start',
                      mb: 2
                    }}
                  >
                    <Box
                      sx={{
                        maxWidth: '80%',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 1,
                        flexDirection: message.sender === 'user' ? 'row-reverse' : 'row'
                      }}
                    >
                      <Avatar 
                        sx={{ 
                          width: 28, 
                          height: 28,
                          bgcolor: message.sender === 'user' ? '#0f3443' : '#34e89e'
                        }}
                      >
                        {message.sender === 'user' ? <Person sx={{ fontSize: 16 }} /> : <ShoppingBag sx={{ fontSize: 16 }} />}
                      </Avatar>
                      <Paper
                        sx={{
                          p: 1.5,
                          background: message.sender === 'user' 
                            ? 'linear-gradient(135deg, #34e89e 0%, #0f3443 100%)'
                            : '#f8f9fa',
                          color: message.sender === 'user' ? 'white' : '#333',
                          borderRadius: 2,
                          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                        }}
                      >
                        <Typography variant="body2" sx={{ fontSize: '0.85rem' }}>
                          {message.text}
                        </Typography>
                        <Typography 
                          variant="caption" 
                          sx={{ 
                            opacity: 0.7,
                            display: 'block',
                            mt: 0.5,
                            fontSize: '0.7rem'
                          }}
                        >
                          {message.timestamp.toLocaleTimeString()}
                        </Typography>
                      </Paper>
                    </Box>
                  </Box>
                ))}
                
                {isLoading && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <Avatar sx={{ width: 28, height: 28, bgcolor: '#34e89e' }}>
                      <ShoppingBag sx={{ fontSize: 16 }} />
                    </Avatar>
                    <Paper sx={{ p: 1.5, bgcolor: '#f8f9fa', borderRadius: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <CircularProgress size={16} />
                        <Typography variant="body2" sx={{ fontSize: '0.85rem' }}>
                          Thinking...
                        </Typography>
                      </Box>
                    </Paper>
                  </Box>
                )}
              </Box>

              {/* Input */}
              <Box sx={{ p: 2, borderTop: '1px solid rgba(0, 0, 0, 0.1)' }}>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <TextField
                    fullWidth
                    variant="outlined"
                    placeholder="Ask me anything..."
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    size="small"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        fontSize: '0.85rem'
                      }
                    }}
                  />
                  <Button
                    variant="contained"
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim() || isLoading}
                    sx={{
                      background: 'linear-gradient(135deg, #34e89e 0%, #0f3443 100%)',
                      minWidth: 'auto',
                      px: 2,
                      borderRadius: 2
                    }}
                  >
                    <Send sx={{ fontSize: 18 }} />
                  </Button>
                </Box>
              </Box>
            </Paper>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ShoppingChatbot;
