# 🏗️ Apache Spark Integration Architecture

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                         DATA LAYER                                   │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                    MySQL Database                              │  │
│  │  ┌─────────┐  ┌──────────┐  ┌────────┐  ┌─────────────────┐  │  │
│  │  │  Users  │  │ Products │  │ Orders │  │  Relationships  │  │  │
│  │  │  (8)    │  │  (26)    │  │  (50+) │  │  (Foreign Keys) │  │  │
│  │  └─────────┘  └──────────┘  └────────┘  └─────────────────┘  │  │
│  └───────────────────────────────────────────────────────────────┘  │
└────────────────────────────┬─────────────────────────────────────────┘
                             │ JDBC Connection
                             ↓
┌─────────────────────────────────────────────────────────────────────┐
│                    PROCESSING LAYER (Apache Spark)                   │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                   Spark Session (PySpark)                      │  │
│  │                   Memory: 2GB | Partitions: 10                 │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                                                                       │
│  ┌─────────────────────────┐  ┌─────────────────────────────────┐  │
│  │   ANALYTICS JOBS        │  │      ML JOBS (MLlib)            │  │
│  │  ┌──────────────────┐   │  │  ┌──────────────────────────┐  │  │
│  │  │ Sales Analytics  │   │  │  │ Sales Forecasting        │  │  │
│  │  │ • Daily trends   │   │  │  │ • Linear Regression      │  │  │
│  │  │ • Revenue by     │   │  │  │ • 30-day predictions     │  │  │
│  │  │   status         │   │  │  │ • Accuracy: RMSE, MAE    │  │  │
│  │  │ • Hourly         │   │  │  └──────────────────────────┘  │  │
│  │  │   patterns       │   │  │                                 │  │
│  │  └──────────────────┘   │  │  ┌──────────────────────────┐  │  │
│  │                          │  │  │ Recommendation System    │  │  │
│  │  ┌──────────────────┐   │  │  │ • ALS Algorithm          │  │  │
│  │  │ Product          │   │  │  │ • Collaborative          │  │  │
│  │  │ Analytics        │   │  │  │   Filtering              │  │  │
│  │  │ • Best/worst     │   │  │  │ • Personalized recs      │  │  │
│  │  │ • Categories     │   │  │  │ • Similar products       │  │  │
│  │  │ • Inventory      │   │  │  │ • Trending detection     │  │  │
│  │  │ • Trending       │   │  │  └──────────────────────────┘  │  │
│  │  └──────────────────┘   │  │                                 │  │
│  │                          │  └─────────────────────────────────┘  │
│  │  ┌──────────────────┐   │                                        │
│  │  │ Customer         │   │                                        │
│  │  │ Analytics        │   │                                        │
│  │  │ • Top customers  │   │                                        │
│  │  │ • RFM segments   │   │                                        │
│  │  │ • Purchase freq  │   │                                        │
│  │  │ • Geography      │   │                                        │
│  │  └──────────────────┘   │                                        │
│  └─────────────────────────┘                                        │
│                                                                       │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                    Scheduler (Optional)                        │  │
│  │  • Full Analytics: Daily at 2:00 AM                           │  │
│  │  • Quick Analytics: Every 6 hours                             │  │
│  │  • Recommendations: Every 4 hours                             │  │
│  └───────────────────────────────────────────────────────────────┘  │
└────────────────────────────┬─────────────────────────────────────────┘
                             │ Write JSON
                             ↓
┌─────────────────────────────────────────────────────────────────────┐
│                      STORAGE LAYER                                   │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                    spark_output/                               │  │
│  │  ┌─────────────────┐  ┌──────────────────┐  ┌──────────────┐ │  │
│  │  │   analytics/    │  │ recommendations/ │  │   models/    │ │  │
│  │  │  • sales.json   │  │  • recs.json     │  │  • als_model │ │  │
│  │  │  • products.json│  │                  │  │              │ │  │
│  │  │  • customers.json│ │                  │  │              │ │  │
│  │  │  • forecast.json│  │                  │  │              │ │  │
│  │  └─────────────────┘  └──────────────────┘  └──────────────┘ │  │
│  └───────────────────────────────────────────────────────────────┘  │
└────────────────────────────┬─────────────────────────────────────────┘
                             │ Read JSON
                             ↓
┌─────────────────────────────────────────────────────────────────────┐
│                       API LAYER (Node.js/Express)                    │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                    /api/spark/* Routes                         │  │
│  │  ┌──────────────────────────────────────────────────────────┐ │  │
│  │  │  GET /sales-analytics      → sales.json                  │ │  │
│  │  │  GET /product-analytics    → products.json               │ │  │
│  │  │  GET /customer-analytics   → customers.json              │ │  │
│  │  │  GET /sales-forecasting    → forecast.json               │ │  │
│  │  │  GET /recommendations      → recs.json                   │ │  │
│  │  │  GET /recommendations/user/:id → filtered recs           │ │  │
│  │  │  GET /recommendations/product/:id → similar products     │ │  │
│  │  │  GET /trending             → trending products           │ │  │
│  │  │  GET /dashboard            → combined summary            │ │  │
│  │  │  POST /run-analytics       → trigger Spark jobs          │ │  │
│  │  └──────────────────────────────────────────────────────────┘ │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                                                                       │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                    Socket.io (Real-time)                       │  │
│  │  • Job completion notifications                               │  │
│  │  • Error alerts                                               │  │
│  │  • Live updates to admin dashboard                            │  │
│  └───────────────────────────────────────────────────────────────┘  │
└────────────────────────────┬─────────────────────────────────────────┘
                             │ HTTP/WebSocket
                             ↓
┌─────────────────────────────────────────────────────────────────────┐
│                   PRESENTATION LAYER (React/TypeScript)              │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                    ADMIN DASHBOARD                             │  │
│  │  ┌──────────────────────────────────────────────────────────┐ │  │
│  │  │  SparkAnalytics.tsx                                      │ │  │
│  │  │  ┌────────────┐ ┌────────────┐ ┌────────────┐          │ │  │
│  │  │  │   Sales    │ │  Products  │ │ Customers  │          │ │  │
│  │  │  │ Analytics  │ │ Analytics  │ │ Analytics  │          │ │  │
│  │  │  │            │ │            │ │            │          │ │  │
│  │  │  │ • Charts   │ │ • Tables   │ │ • RFM      │          │ │  │
│  │  │  │ • Metrics  │ │ • Trending │ │ • Segments │          │ │  │
│  │  │  └────────────┘ └────────────┘ └────────────┘          │ │  │
│  │  │                                                          │ │  │
│  │  │  ┌────────────────────────────────────────────────────┐ │ │  │
│  │  │  │         Sales Forecasting                          │ │ │  │
│  │  │  │  • 30-day predictions                              │ │ │  │
│  │  │  │  • Accuracy metrics                                │ │ │  │
│  │  │  │  • Confidence intervals                            │ │ │  │
│  │  │  └────────────────────────────────────────────────────┘ │ │  │
│  │  └──────────────────────────────────────────────────────────┘ │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                                                                       │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                  USER INTERFACE (E-commerce)                   │  │
│  │  ┌──────────────────────────────────────────────────────────┐ │  │
│  │  │  RecommendationsSection.tsx                              │ │  │
│  │  │  ┌────────────────┐ ┌────────────────┐ ┌─────────────┐ │ │  │
│  │  │  │  Personalized  │ │    Similar     │ │  Trending   │ │ │  │
│  │  │  │      For You   │ │    Products    │ │   Products  │ │ │  │
│  │  │  │                │ │                │ │             │ │ │  │
│  │  │  │ • Based on     │ │ • Based on     │ │ • Popular   │ │ │  │
│  │  │  │   history      │ │   current item │ │   now       │ │ │  │
│  │  │  │ • Match %      │ │ • Similarity % │ │ • Hot items │ │ │  │
│  │  │  └────────────────┘ └────────────────┘ └─────────────┘ │ │  │
│  │  └──────────────────────────────────────────────────────────┘ │  │
│  └───────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
```

## Data Flow Sequence

```
1. USER ACTION
   ↓
2. TRIGGER (Manual/Scheduled)
   ↓
3. SPARK JOBS RUN
   • Read from MySQL via JDBC
   • Process data (analytics/ML)
   • Generate insights
   ↓
4. SAVE RESULTS
   • Write JSON files
   • Save ML models
   ↓
5. API SERVES DATA
   • Read cached JSON
   • Return instantly
   ↓
6. FRONTEND DISPLAYS
   • Charts, tables, cards
   • Interactive UI
   ↓
7. USER SEES INSIGHTS
   • Make decisions
   • Get recommendations
```

## Component Interaction

```
┌──────────────┐     JDBC      ┌──────────────┐
│    MySQL     │◄──────────────│    Spark     │
│   Database   │               │    Jobs      │
└──────────────┘               └──────┬───────┘
                                      │
                                      │ Write
                                      ↓
                               ┌──────────────┐
                               │     JSON     │
                               │    Files     │
                               └──────┬───────┘
                                      │
                                      │ Read
                                      ↓
┌──────────────┐     HTTP      ┌──────────────┐
│    React     │◄──────────────│   Express    │
│   Frontend   │               │     API      │
└──────────────┘               └──────────────┘
       │                              │
       │                              │
       └──────────WebSocket───────────┘
              (Real-time updates)
```

## Technology Stack

```
┌─────────────────────────────────────────────┐
│           FRONTEND                          │
│  • React 18                                 │
│  • TypeScript                               │
│  • Material-UI                              │
│  • Recharts                                 │
│  • Framer Motion                            │
│  • Axios                                    │
└─────────────────────────────────────────────┘
                    ↕ HTTP/REST
┌─────────────────────────────────────────────┐
│           BACKEND API                       │
│  • Node.js                                  │
│  • Express.js                               │
│  • Socket.io                                │
│  • MySQL (Sequelize)                        │
└─────────────────────────────────────────────┘
                    ↕ JDBC
┌─────────────────────────────────────────────┐
│           SPARK LAYER                       │
│  • Apache Spark 3.5.0                       │
│  • PySpark                                  │
│  • Spark MLlib                              │
│  • Python 3.8+                              │
└─────────────────────────────────────────────┘
                    ↕ SQL
┌─────────────────────────────────────────────┐
│           DATABASE                          │
│  • MySQL 8.0                                │
│  • InnoDB Engine                            │
│  • UTF-8 Encoding                           │
└─────────────────────────────────────────────┘
```

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    PRODUCTION                           │
│                                                         │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐   │
│  │   Frontend  │  │   Backend   │  │    Spark    │   │
│  │   (React)   │  │  (Node.js)  │  │  (Python)   │   │
│  │             │  │             │  │             │   │
│  │  Port 3000  │  │  Port 5000  │  │  Batch Jobs │   │
│  └─────────────┘  └─────────────┘  └─────────────┘   │
│         │                │                 │           │
│         └────────────────┴─────────────────┘           │
│                          │                             │
│                          ↓                             │
│                  ┌─────────────┐                       │
│                  │    MySQL    │                       │
│                  │  Port 3306  │                       │
│                  └─────────────┘                       │
└─────────────────────────────────────────────────────────┘
```

## Security Architecture

```
┌─────────────────────────────────────────────┐
│           SECURITY LAYERS                   │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │  1. API Authentication (Optional)   │   │
│  │     • JWT tokens                    │   │
│  │     • Session management            │   │
│  └─────────────────────────────────────┘   │
│                    ↓                        │
│  ┌─────────────────────────────────────┐   │
│  │  2. Rate Limiting                   │   │
│  │     • 100 requests per 15 min       │   │
│  │     • Per IP address                │   │
│  └─────────────────────────────────────┘   │
│                    ↓                        │
│  ┌─────────────────────────────────────┐   │
│  │  3. CORS Protection                 │   │
│  │     • Allowed origins only          │   │
│  │     • Credentials handling          │   │
│  └─────────────────────────────────────┘   │
│                    ↓                        │
│  ┌─────────────────────────────────────┐   │
│  │  4. Data Validation                 │   │
│  │     • Input sanitization            │   │
│  │     • Type checking                 │   │
│  └─────────────────────────────────────┘   │
│                    ↓                        │
│  ┌─────────────────────────────────────┐   │
│  │  5. Secure Database Access          │   │
│  │     • Parameterized queries         │   │
│  │     • Connection pooling            │   │
│  └─────────────────────────────────────┘   │
└─────────────────────────────────────────────┘
```

## Scalability Architecture

```
┌─────────────────────────────────────────────┐
│         HORIZONTAL SCALING                  │
│                                             │
│  ┌─────────────┐  ┌─────────────┐         │
│  │  Frontend   │  │  Frontend   │         │
│  │  Instance 1 │  │  Instance 2 │         │
│  └─────────────┘  └─────────────┘         │
│         │                │                  │
│         └────────┬───────┘                  │
│                  ↓                          │
│         ┌─────────────────┐                │
│         │  Load Balancer  │                │
│         └─────────────────┘                │
│                  ↓                          │
│  ┌─────────────┐  ┌─────────────┐         │
│  │   Backend   │  │   Backend   │         │
│  │  Instance 1 │  │  Instance 2 │         │
│  └─────────────┘  └─────────────┘         │
│         │                │                  │
│         └────────┬───────┘                  │
│                  ↓                          │
│  ┌─────────────────────────────────┐       │
│  │      Spark Cluster              │       │
│  │  ┌────────┐  ┌────────┐        │       │
│  │  │ Master │  │ Worker │ ...    │       │
│  │  └────────┘  └────────┘        │       │
│  └─────────────────────────────────┘       │
│                  ↓                          │
│         ┌─────────────────┐                │
│         │  MySQL Cluster  │                │
│         │  (Master/Slave) │                │
│         └─────────────────┘                │
└─────────────────────────────────────────────┘
```

---

**This architecture ensures:**
- ✅ Scalability
- ✅ Performance
- ✅ Security
- ✅ Maintainability
- ✅ Real-time capabilities
- ✅ Fault tolerance
