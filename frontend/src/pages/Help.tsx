import React, { useState } from 'react';
import { 
  Box, 
  Grid, 
  Typography, 
  Paper, 
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  Avatar,
  Divider,
  CircularProgress
} from '@mui/material';
import { 
  Send, 
  SmartToy, 
  Person,
  Help as HelpIcon
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import GeminiService from '../services/geminiService';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const Help: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m your Big Data Analytics assistant. I can help you understand your dashboard, explain analytics concepts, and guide you through using the platform. How can I assist you today?',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Initialize Gemini service - you'll need to provide your API key
  const geminiService = new GeminiService(process.env.REACT_APP_GEMINI_API_KEY || '');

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
      let responseText: string;
      
      if (process.env.REACT_APP_GEMINI_API_KEY) {
        // Use Gemini API if key is provided
        responseText = await geminiService.generateResponse(inputMessage);
      } else {
        // Fallback to local responses
        responseText = getBotResponse(inputMessage);
      }
      
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsLoading(false);
    } catch (error) {
      console.error('Error sending message:', error);
      
      // Fallback response on error
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(inputMessage),
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsLoading(false);
    }
  };

  const getBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    if (input.includes('dashboard') || input.includes('overview')) {
      return 'The Analytics Dashboard provides a comprehensive overview of your business metrics including total revenue, orders, customers, and average order value. You can view revenue trends, sales by category, and daily orders through interactive charts.';
    }
    
    if (input.includes('hadoop') || input.includes('big data')) {
      return 'The Hadoop Big Data Jobs section allows you to process large datasets using MapReduce algorithms. You can run sales data processing, customer analytics, and inventory optimization jobs. Monitor job progress and view results in real-time.';
    }
    
    if (input.includes('sales') || input.includes('report')) {
      return 'Sales Reports provide detailed analysis of your sales performance. Use filters to view data by date range, category, and region. Export reports and analyze monthly performance trends and top-selling products.';
    }
    
    if (input.includes('analytics') || input.includes('advanced')) {
      return 'Advanced Analytics offers predictive analytics, behavioral analysis, and big data insights. View customer segmentation, conversion funnel analysis, and retention cohort data to make data-driven decisions.';
    }
    
    if (input.includes('product') || input.includes('inventory')) {
      return 'Product Analysis shows performance metrics for your products including total products, best sellers, average ratings, and low stock alerts. View top product performance, inventory status, and category trends.';
    }
    
    if (input.includes('regional') || input.includes('region')) {
      return 'Regional Data Analysis provides insights into performance across different geographical regions. Compare revenue, orders, customers, and growth rates across North America, Europe, Asia Pacific, and other regions.';
    }
    
    return 'I can help you with various aspects of the Big Data Analytics platform including dashboard navigation, understanding charts and metrics, Hadoop job processing, sales reporting, and regional analysis. What specific topic would you like to learn more about?';
  };

  const quickQuestions = [
    'How do I read the dashboard metrics?',
    'What are Hadoop MapReduce jobs?',
    'How to filter sales reports?',
    'Explain customer analytics',
    'How to export data?'
  ];

  return (
    <Box sx={{ p: 3, height: 'calc(100vh - 120px)' }}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Typography 
          variant="h4" 
          sx={{ 
            fontWeight: 700,
            mb: 3,
            color: '#ffffff',
            fontFamily: '"Inter", "Segoe UI", "Roboto", sans-serif'
          }}
        >
          Help & Support
        </Typography>
      </motion.div>

      <Grid container spacing={3} sx={{ height: 'calc(100% - 80px)' }}>
        {/* Quick Help */}
        <Grid item xs={12} md={4}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Paper sx={{ 
              p: 3,
              height: '100%',
              background: 'linear-gradient(135deg, #1e3a8a 0%, #7c3aed 100%)',
              borderRadius: 3,
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <HelpIcon sx={{ color: '#ffffff', mr: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 600, color: '#ffffff' }}>
                  Quick Questions
                </Typography>
              </Box>
              
              <List>
                {quickQuestions.map((question, index) => (
                  <ListItem 
                    key={index}
                    button
                    onClick={() => setInputMessage(question)}
                    sx={{ 
                      borderRadius: 2,
                      mb: 1,
                      '&:hover': {
                        background: 'rgba(30, 58, 138, 0.2)',
                      }
                    }}
                  >
                    <ListItemText 
                      primary={question} 
                      sx={{ '& .MuiListItemText-primary': { color: '#ffffff' } }} 
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </motion.div>
        </Grid>

        {/* Chat Interface */}
        <Grid item xs={12} md={8}>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Paper sx={{ 
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              background: 'linear-gradient(135deg, #1e3a8a 0%, #7c3aed 100%)',
              borderRadius: 3,
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            }}>
              {/* Chat Header */}
              <Box sx={{ p: 2, borderBottom: '1px solid rgba(0, 0, 0, 0.1)' }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Avatar sx={{ bgcolor: '#7c3aed', mr: 2 }}>
                    <SmartToy sx={{ color: '#ffffff' }} />
                  </Avatar>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, color: '#ffffff' }}>
                      Analytics Assistant
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#ffffff' }}>
                      Powered by Gemini AI
                    </Typography>
                  </Box>
                </Box>
              </Box>

              {/* Messages */}
              <Box sx={{ 
                flexGrow: 1, 
                p: 2, 
                overflowY: 'auto',
                maxHeight: 'calc(100% - 140px)'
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
                        maxWidth: '70%',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 1,
                        flexDirection: message.sender === 'user' ? 'row-reverse' : 'row'
                      }}
                    >
                      <Avatar 
                        sx={{ 
                          width: 32, 
                          height: 32,
                          bgcolor: message.sender === 'user' ? '#1e3a8a' : '#7c3aed'
                        }}
                      >
                        {message.sender === 'user' ? <Person /> : <SmartToy />}
                      </Avatar>
                      <Paper
                        sx={{
                          p: 2,
                          background: message.sender === 'user' 
                            ? 'linear-gradient(135deg, #1e3a8a 0%, #7c3aed 100%)'
                            : 'rgba(255, 255, 255, 0.95)',
                          color: message.sender === 'user' ? 'white' : '#333',
                          borderRadius: 2,
                          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                        }}
                      >
                        <Typography variant="body2">
                          {message.text}
                        </Typography>
                        <Typography 
                          variant="caption" 
                          sx={{ 
                            opacity: 0.7,
                            display: 'block',
                            mt: 1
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
                    <Avatar sx={{ width: 32, height: 32, bgcolor: '#7c3aed' }}>
                      <SmartToy />
                    </Avatar>
                    <Paper sx={{ p: 2, bgcolor: '#f5f5f5', borderRadius: 2 }}>
                      <CircularProgress size={20} />
                      <Typography variant="body2" sx={{ ml: 1, display: 'inline' }}>
                        Thinking...
                      </Typography>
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
                    placeholder="Ask me anything about the analytics platform..."
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    size="small"
                  />
                  <Button
                    variant="contained"
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim() || isLoading}
                    sx={{
                      background: 'linear-gradient(135deg, #1e3a8a 0%, #7c3aed 100%)',
                      minWidth: 'auto',
                      px: 2
                    }}
                  >
                    <Send />
                  </Button>
                </Box>
              </Box>
            </Paper>
          </motion.div>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Help;
