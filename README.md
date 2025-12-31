# BeyondChats Articles - MERN Stack Application

A full-stack web application that automatically scrapes blog articles from BeyondChats.com, stores them in MongoDB, and displays them in a React frontend. The application supports AI-enhanced article rewriting using Google Search and content scraping.

## 🚀 Features

- **Automatic Blog Scraping**: Uses Puppeteer to scrape articles from BeyondChats.com
- **Article Management**: CRUD operations for articles via RESTful API
- **AI-Enhanced Content**: Optional article rewriting using Google Search and AI
- **Real-time Updates**: Articles are automatically scraped on server startup
- **Modern UI**: Clean, responsive React frontend with article cards
- **Data Persistence**: MongoDB storage with automatic duplicate prevention

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v20.16.0 or higher)
- **npm** (v10.9.2 or higher)
- **MongoDB** (local installation or MongoDB Atlas account)
- **Git** (for cloning the repository)

## 🛠️ Local Setup Instructions

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd beyondchats
```

### Step 2: Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Install Chrome for Puppeteer (required for web scraping):
```bash
npx puppeteer browsers install chrome
```
**Note**: This step downloads Chrome (~100MB) and may take a few minutes.

4. Create a `.env` file in the backend directory:
```bash
# Create .env file
touch .env  # On Windows: type nul > .env
```

5. Add the following environment variables to `.env`:
```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

**MongoDB Connection String Examples:**
- Local MongoDB: `mongodb://localhost:27017/beyondchats`
- MongoDB Atlas: `mongodb+srv://username:password@cluster.mongodb.net/beyondchats?retryWrites=true&w=majority`

6. Start the backend server:
```bash
npm run dev
```

The backend server will:
- Start on `http://localhost:5000`
- Automatically connect to MongoDB
- Run the scraper on startup to fetch articles
- Display logs showing scraped articles count

### Step 3: Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend application will:
- Start on `http://localhost:3000`
- Automatically open in your browser
- Connect to the backend API at `http://localhost:5000`

### Step 4: Verify Installation

1. **Backend**: Check terminal for:
   - ✅ MongoDB Connected
   - 🚀 Server running on port 5000
   - ✅ Scraped articles: X total

2. **Frontend**: Open `http://localhost:3000` in your browser
   - You should see "BeyondChats Articles" header
   - Articles should be displayed in cards below

3. **Manual Scrape**: To manually trigger scraping, visit:
   - `http://localhost:5000/scrape`

## 📊 Architecture & Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                            │
│                    (http://localhost:3000)                       │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ HTTP Requests (GET /api/articles)
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                      REACT FRONTEND                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │   App.js     │  │ ArticleList  │  │ ArticleCard  │          │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘          │
│         │                 │                  │                  │
│         └─────────────────┴──────────────────┘                  │
│                            │                                     │
│                            │ Axios API Calls                     │
│                            │ (http://localhost:5000/api)         │
└────────────────────────────┼────────────────────────────────────┘
                             │
                             │ REST API
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    EXPRESS BACKEND SERVER                       │
│                    (http://localhost:5000)                      │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    MIDDLEWARE                             │  │
│  │  • CORS (Cross-Origin Resource Sharing)                  │  │
│  │  • Express JSON Parser                                   │  │
│  └──────────────────────────────────────────────────────────┘  │
│                            │                                     │
│                            ▼                                     │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    ROUTES                                 │  │
│  │  • GET    /api/articles          → Get all articles      │  │
│  │  • GET    /api/articles/:id      → Get single article    │  │
│  │  • POST   /api/articles          → Create article       │  │
│  │  • PUT    /api/articles/:id       → Update article       │  │
│  │  • DELETE /api/articles/:id       → Delete article       │  │
│  │  • POST   /api/articles/scrape    → Manual scrape        │  │
│  │  • GET    /scrape                 → Manual scrape       │  │
│  └──────────────────────────────────────────────────────────┘  │
│                            │                                     │
│                            ▼                                     │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                 CONTROLLERS                               │  │
│  │  • articleController.js                                   │  │
│  │    - getArticles()                                        │  │
│  │    - getArticleById()                                     │  │
│  │    - createArticle()                                      │  │
│  │    - updateArticle()                                      │  │
│  │    - deleteArticle()                                     │  │
│  └──────────────────────────────────────────────────────────┘  │
│                            │                                     │
│                            ▼                                     │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    MODELS                                 │  │
│  │  • Article Model (Mongoose Schema)                       │  │
│  │    - title: String                                        │  │
│  │    - link: String                                         │  │
│  │    - excerpt: String                                      │  │
│  │    - content: String (optional, AI-enhanced)              │  │
│  │    - createdAt: Date                                     │  │
│  │    - updatedAt: Date                                      │  │
│  └──────────────────────────────────────────────────────────┘  │
│                            │                                     │
│                            ▼                                     │
└────────────────────────────┼────────────────────────────────────┘
                             │
                             │ Mongoose ODM
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                      MONGODB DATABASE                           │
│                    (Local or Atlas)                             │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                   articles Collection                      │  │
│  │  {                                                         │  │
│  │    _id: ObjectId,                                         │  │
│  │    title: "Article Title",                                │  │
│  │    link: "https://beyondchats.com/blogs/...",             │  │
│  │    excerpt: "Article excerpt...",                         │  │
│  │    content: "AI-enhanced content...",                     │  │
│  │    createdAt: ISODate,                                    │  │
│  │    updatedAt: ISODate                                     │  │
│  │  }                                                         │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    AUTOMATED SCRAPING PROCESS                   │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              Puppeteer Scraper                            │  │
│  │              (scraper/scrapeBlogs.js)                     │  │
│  │                                                            │  │
│  │  1. Launch Headless Chrome Browser                       │  │
│  │  2. Navigate to https://beyondchats.com/blogs/            │  │
│  │  3. Extract Article Links & Titles                       │  │
│  │  4. Filter & Deduplicate                                 │  │
│  │  5. Upsert to MongoDB (preserve old articles)            │  │
│  └──────────────────────────────────────────────────────────┘  │
│                            │                                     │
│                            │ Runs on:                            │
│                            │ • Server Startup                    │
│                            │ • Manual Trigger (/scrape)         │
│                            │ • API Endpoint (/api/articles/scrape)│
│                            │                                     │
│                            ▼                                     │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              Optional: AI Enhancement                     │  │
│  │              (scripts/runTask2.js)                       │  │
│  │                                                            │  │
│  │  1. Google Search for related articles                    │  │
│  │  2. Scrape content from search results                    │  │
│  │  3. Rewrite article using AI                              │  │
│  │  4. Update article in database                            │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

## 🔄 Data Flow Summary

1. **Scraping Flow**:
   - Puppeteer scrapes `https://beyondchats.com/blogs/`
   - Extracts article titles and links
   - Checks MongoDB for existing articles (by link)
   - Creates new articles or updates existing ones
   - Preserves all old articles (no deletion)

2. **API Flow**:
   - Frontend makes GET request to `/api/articles`
   - Backend queries MongoDB for all articles
   - Returns JSON array of articles
   - Frontend renders articles in cards

3. **Article Display**:
   - Each article card shows:
     - Original article title and excerpt
     - AI-enhanced content (if available)
     - Link to original article

## 🌐 Live Link

**Frontend Application**: [http://localhost:3000](http://localhost:3000)

**Note**: For production deployment, you can:
- Deploy frontend to Vercel, Netlify, or similar
- Deploy backend to Heroku, Railway, or similar
- Update CORS settings in `backend/server.js` to allow your production domain

## 📁 Project Structure

```
beyondchats/
├── backend/
│   ├── controllers/
│   │   └── articleController.js    # API route handlers
│   ├── models/
│   │   └── Article.js               # Mongoose schema
│   ├── routes/
│   │   └── articleRoutes.js        # Express routes
│   ├── scraper/
│   │   └── scrapeBlogs.js          # Puppeteer scraper
│   ├── scripts/
│   │   ├── googleSearch.js          # Google Search integration
│   │   ├── scrapeContent.js         # Content scraper
│   │   ├── rewriteArticle.js        # AI article rewriter
│   │   └── runTask2.js              # AI enhancement script
│   ├── server.js                    # Main server file
│   ├── package.json                 # Backend dependencies
│   └── .env                         # Environment variables (create this)
│
├── frontend/
│   ├── public/
│   │   └── index.html               # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── ArticleList.js      # Article list component
│   │   │   └── ArticleCard.js      # Individual article card
│   │   ├── api.js                   # Axios API configuration
│   │   ├── App.js                   # Main React component
│   │   ├── App.css                  # Styles
│   │   └── index.js                 # React entry point
│   ├── package.json                 # Frontend dependencies
│   └── build/                       # Production build (after npm run build)
│
└── README.md                        # This file
```

## 🧪 Available Scripts

### Backend

```bash
npm start          # Start production server
npm run dev        # Start development server with nodemon (auto-reload)
```

### Frontend

```bash
npm start          # Start React development server
npm run build      # Build for production
npm test           # Run tests
```

## 🔧 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/articles` | Get all articles |
| GET | `/api/articles/:id` | Get single article by ID |
| POST | `/api/articles` | Create new article |
| PUT | `/api/articles/:id` | Update article |
| DELETE | `/api/articles/:id` | Delete article |
| POST | `/api/articles/scrape` | Manually trigger scraping |
| GET | `/scrape` | Manually trigger scraping (alternative) |
| POST | `/api/articles/enhance` | Enhance all articles (Google Search + LLM rewrite) |
| POST | `/api/articles/enhance/:id` | Enhance a specific article by ID |

## 🐛 Troubleshooting

### Backend Issues

1. **"Cannot find module 'puppeteer'"**
   - Run: `npm install` in the backend directory
   - Then: `npx puppeteer browsers install chrome`

2. **"Could not find Chrome"**
   - Run: `npx puppeteer browsers install chrome`
   - This downloads Chrome (~100MB) and may take a few minutes

3. **"MongoDB Connection Error"**
   - Check your `.env` file has correct `MONGO_URI`
   - Ensure MongoDB is running (if local) or Atlas cluster is accessible

4. **"No articles found"**
   - Check if the website structure has changed
   - Verify Puppeteer can access `https://beyondchats.com/blogs/`
   - Check browser console for errors

### Frontend Issues

1. **"Failed to fetch articles"**
   - Ensure backend server is running on port 5000
   - Check CORS settings in `backend/server.js`
   - Verify API URL in `frontend/src/api.js`

2. **"Proxy error: ECONNREFUSED"**
   - Backend server is not running
   - Start backend with `npm run dev` in backend directory

3. **Blank page / No articles**
   - Check browser console (F12) for errors
   - Verify backend is returning data: `http://localhost:5000/api/articles`
   - Check if scraper ran successfully (backend logs)

## 🛡️ Environment Variables

Create a `.env` file in the `backend/` directory:

```env
# MongoDB Connection
MONGO_URI=mongodb://localhost:27017/beyondchats

# Server Port (optional, defaults to 5000)
PORT=5000

# Google Custom Search API (required for article enhancement)
GOOGLE_API_KEY=your_google_api_key
GOOGLE_CX=your_google_search_engine_id

# Groq LLM API (required for article rewriting)
GROQ_API_KEY=your_groq_api_key
```

**Getting API Keys:**

1. **Google Custom Search API**:
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a project and enable Custom Search API
   - Create credentials (API Key)
   - Create a Custom Search Engine at [Google Programmable Search](https://programmablesearchengine.google.com/)
   - Get your Search Engine ID (CX)

2. **Groq API Key**:
   - Sign up at [Groq](https://console.groq.com/)
   - Get your API key from the dashboard

For MongoDB Atlas:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/beyondchats?retryWrites=true&w=majority
```

## 📦 Dependencies

### Backend
- **express**: Web framework
- **mongoose**: MongoDB ODM
- **puppeteer**: Headless browser for scraping
- **cors**: Cross-origin resource sharing
- **dotenv**: Environment variable management
- **axios**: HTTP client
- **cheerio**: HTML parsing (for content scraping)

### Frontend
- **react**: UI library
- **react-dom**: React DOM rendering
- **axios**: HTTP client for API calls
- **react-router-dom**: Routing (if needed)

## 🚀 Deployment

### Backend Deployment (Heroku/Railway)

1. Set environment variables:
   - `MONGO_URI`: Your MongoDB connection string
   - `PORT`: Will be set automatically by platform

2. Ensure `package.json` has:
   ```json
   "scripts": {
     "start": "node server.js"
   }
   ```

### Frontend Deployment (Vercel/Netlify)

1. Update `frontend/src/api.js`:
   ```javascript
   baseURL: "https://your-backend-url.com/api"
   ```

2. Build and deploy:
   ```bash
   cd frontend
   npm run build
   # Deploy the build/ folder
   ```

3. Update CORS in `backend/server.js`:
   ```javascript
   app.use(cors({
     origin: "https://your-frontend-url.com"
   }));
   ```

## 📝 License

ISC

## 👥 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📞 Support

For issues or questions, please open an issue in the repository.

---

**Built with ❤️ using MERN Stack**
