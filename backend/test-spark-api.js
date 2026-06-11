const axios = require('axios');

const API_BASE = 'http://localhost:5000/api';

async function testSparkAPI() {
    console.log('\n🧪 Testing Spark API Endpoints...\n');
    
    const endpoints = [
        '/spark/sales-analytics',
        '/spark/product-analytics',
        '/spark/customer-analytics',
        '/spark/dashboard'
    ];
    
    for (const endpoint of endpoints) {
        try {
            const response = await axios.get(`${API_BASE}${endpoint}`);
            console.log(`✅ ${endpoint}: ${response.status} - Data received`);
        } catch (error) {
            console.log(`❌ ${endpoint}: ${error.response?.status || 'No response'} - ${error.message}`);
        }
    }
}

testSparkAPI();
