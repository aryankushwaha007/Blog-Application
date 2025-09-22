# Full Stack Blog Application

## Project Overview

A modern full-stack blog application built with React frontend and Node.js/Express backend, featuring user authentication, blog management, and responsive design.

## Tech Stack

### Frontend
- **React.js** - UI library for building interactive user interfaces
- **React Router** - Client-side routing
- **Axios** - HTTP client for API requests
- **CSS3** - Responsive styling with modern layouts
- **React Hooks** - State management and side effects

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web framework for Node.js
- **MongoDB** - NoSQL database for data storage
- **Mongoose** - MongoDB object modeling
- **JWT (jsonwebtoken)** - Token-based authentication
- **bcryptjs** - Password hashing
- **cors** - Cross-Origin Resource Sharing
- **dotenv** - Environment variable management

### Cloud Deployment
- **Frontend**: Vercel, Netlify, or AWS S3
- **Backend**: Heroku, Railway, Render, or AWS EC2
- **Database**: MongoDB Atlas (cloud database)

## Features

### Core Features
- ✅ User registration and login with email/password
- ✅ JWT-based authentication and authorization
- ✅ Create, read, update, delete (CRUD) blog posts
- ✅ Public blog listing with pagination
- ✅ Individual blog post details page
- ✅ Edit/delete permissions (only for blog authors)
- ✅ Responsive design for desktop and mobile
- ✅ User profile management
- ✅ Search and filter functionality
- ✅ Rich text editor for blog content

### Security Features
- Password hashing with bcrypt
- JWT token authentication
- Protected API routes
- Input validation and sanitization
- CORS configuration

## Project Structure

```
blog-app/
├── client/                     # React frontend
│   ├── public/
│   │   ├── index.html
│   │   └── favicon.ico
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   │   ├── common/         # Shared components
│   │   │   │   ├── Header.jsx
│   │   │   │   ├── Footer.jsx
│   │   │   │   ├── Loading.jsx
│   │   │   │   └── ErrorMessage.jsx
│   │   │   ├── auth/           # Authentication components
│   │   │   │   ├── Login.jsx
│   │   │   │   ├── Signup.jsx
│   │   │   │   └── ProtectedRoute.jsx
│   │   │   └── blog/           # Blog-related components
│   │   │       ├── BlogCard.jsx
│   │   │       ├── BlogForm.jsx
│   │   │       ├── BlogList.jsx
│   │   │       └── BlogDetail.jsx
│   │   ├── pages/              # Page components
│   │   │   ├── HomePage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── SignupPage.jsx
│   │   │   ├── BlogListPage.jsx
│   │   │   ├── BlogDetailPage.jsx
│   │   │   ├── CreateBlogPage.jsx
│   │   │   ├── EditBlogPage.jsx
│   │   │   └── ProfilePage.jsx
│   │   ├── hooks/              # Custom React hooks
│   │   │   ├── useAuth.js
│   │   │   ├── useBlogs.js
│   │   │   └── useLocalStorage.js
│   │   ├── context/            # React Context for state management
│   │   │   └── AuthContext.jsx
│   │   ├── services/           # API service functions
│   │   │   ├── api.js          # Axios configuration
│   │   │   ├── authService.js  # Authentication API calls
│   │   │   └── blogService.js  # Blog API calls
│   │   ├── utils/              # Utility functions
│   │   │   ├── helpers.js
│   │   │   ├── constants.js
│   │   │   └── validators.js
│   │   ├── styles/             # CSS files
│   │   │   ├── global.css
│   │   │   ├── components.css
│   │   │   └── responsive.css
│   │   ├── App.jsx             # Main App component
│   │   ├── index.js            # Entry point
│   │   └── setupTests.js       # Test configuration
│   ├── package.json
│   └── README.md
├── server/                     # Node.js backend
│   ├── config/                 # Configuration files
│   │   ├── database.js         # MongoDB connection
│   │   └── jwt.js              # JWT configuration
│   ├── controllers/            # Route controllers
│   │   ├── authController.js   # Authentication logic
│   │   ├── blogController.js   # Blog CRUD operations
│   │   └── userController.js   # User profile operations
│   ├── middleware/             # Custom middleware
│   │   ├── auth.js             # JWT verification
│   │   ├── validation.js       # Input validation
│   │   └── errorHandler.js     # Error handling
│   ├── models/                 # Mongoose schemas
│   │   ├── User.js             # User model
│   │   └── Blog.js             # Blog post model
│   ├── routes/                 # Express routes
│   │   ├── auth.js             # Authentication routes
│   │   ├── blogs.js            # Blog CRUD routes
│   │   └── users.js            # User profile routes
│   ├── utils/                  # Utility functions
│   │   ├── helpers.js
│   │   └── validators.js
│   ├── uploads/                # File upload directory
│   ├── tests/                  # Test files
│   │   ├── auth.test.js
│   │   └── blog.test.js
│   ├── .env.example            # Environment variables template
│   ├── server.js               # Express server entry point
│   ├── package.json
│   └── README.md
├── .gitignore
├── README.md                   # Main project documentation
└── deployment/                 # Deployment configurations
    ├── docker-compose.yml      # Local development
    ├── Dockerfile.client       # Frontend container
    ├── Dockerfile.server       # Backend container
    └── heroku.yml              # Heroku deployment
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager
- MongoDB (local installation or MongoDB Atlas account)
- Git

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/blog-app.git
   cd blog-app
   ```

2. **Install server dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Create environment variables**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables** (.env file)
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/blogapp
   # Or for MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/blogapp
   JWT_SECRET=your-super-secret-jwt-key-here-make-it-long-and-random
   JWT_EXPIRE=7d
   NODE_ENV=development
   ```

5. **Start the server**
   ```bash
   npm run dev     # Development with nodemon
   # or
   npm start       # Production
   ```

   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Install client dependencies**
   ```bash
   cd ../client
   npm install
   ```

2. **Create environment variables** (.env file)
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   REACT_APP_APP_NAME=BlogApp
   ```

3. **Start the React application**
   ```bash
   npm start
   ```

   Frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication Routes
```
POST /api/auth/register    # User registration
POST /api/auth/login       # User login
GET  /api/auth/profile     # Get user profile (protected)
PUT  /api/auth/profile     # Update user profile (protected)
```

### Blog Routes
```
GET    /api/blogs          # Get all blogs (public, paginated)
GET    /api/blogs/:id      # Get single blog (public)
POST   /api/blogs          # Create new blog (protected)
PUT    /api/blogs/:id      # Update blog (protected, author only)
DELETE /api/blogs/:id      # Delete blog (protected, author only)
GET    /api/blogs/user/:userId  # Get user's blogs
```

### Request/Response Examples

#### User Registration
```javascript
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}

Response:
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64a1b2c3d4e5f6789",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Create Blog Post
```javascript
POST /api/blogs
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "title": "My First Blog Post",
  "content": "This is the content of my blog post...",
  "tags": ["technology", "programming"]
}

Response:
{
  "success": true,
  "blog": {
    "id": "64a1b2c3d4e5f6789",
    "title": "My First Blog Post",
    "content": "This is the content of my blog post...",
    "author": {
      "id": "64a1b2c3d4e5f6789",
      "name": "John Doe"
    },
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

## Database Schema

### User Model
```javascript
{
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 50
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  avatar: {
    type: String,
    default: null
  },
  bio: {
    type: String,
    maxlength: 500
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}
```

### Blog Model
```javascript
{
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  content: {
    type: String,
    required: true,
    minlength: 10
  },
  author: {
    type: ObjectId,
    ref: 'User',
    required: true
  },
  tags: [{
    type: String,
    trim: true
  }],
  published: {
    type: Boolean,
    default: true
  },
  views: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}
```

## Deployment

### Frontend Deployment (Vercel)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Build and deploy**
   ```bash
   cd client
   npm run build
   vercel --prod
   ```

3. **Environment variables in Vercel**
   - Go to Vercel dashboard
   - Add `REACT_APP_API_URL` with your backend URL

### Backend Deployment (Railway)

1. **Install Railway CLI**
   ```bash
   npm install -g @railway/cli
   ```

2. **Login and deploy**
   ```bash
   cd server
   railway login
   railway init
   railway up
   ```

3. **Set environment variables**
   ```bash
   railway variables set MONGODB_URI=your-mongodb-atlas-url
   railway variables set JWT_SECRET=your-jwt-secret
   railway variables set NODE_ENV=production
   ```

### Alternative Deployment Options

#### Heroku (Backend)
```bash
# Install Heroku CLI
npm install -g heroku

# Login and create app
heroku login
heroku create your-blog-app-backend

# Set environment variables
heroku config:set MONGODB_URI=your-mongodb-uri
heroku config:set JWT_SECRET=your-jwt-secret
heroku config:set NODE_ENV=production

# Deploy
git subtree push --prefix server heroku main
```

#### Netlify (Frontend)
```bash
# Build the project
cd client
npm run build

# Drag and drop the build folder to Netlify dashboard
# Or use Netlify CLI
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

## Testing

### Backend Testing
```bash
cd server
npm test                    # Run all tests
npm run test:auth          # Test authentication
npm run test:blogs         # Test blog operations
npm run test:watch         # Watch mode
```

### Frontend Testing
```bash
cd client
npm test                    # Run React tests
npm run test:coverage      # Coverage report
```

## Development Workflow

### Local Development
1. Start MongoDB service
2. Run backend server: `cd server && npm run dev`
3. Run frontend: `cd client && npm start`
4. Access application at `http://localhost:3000`

### Code Style & Linting
```bash
# Backend
cd server
npm run lint               # Check for linting errors
npm run lint:fix           # Fix linting errors

# Frontend
cd client
npm run lint               # ESLint check
npm run format             # Prettier formatting
```

### Git Workflow
```bash
# Create feature branch
git checkout -b feature/blog-search

# Make changes and commit
git add .
git commit -m "Add blog search functionality"

# Push and create PR
git push origin feature/blog-search
```

## Environment Variables

### Backend (.env)
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/blogapp

# Authentication
JWT_SECRET=your-super-secret-jwt-key-minimum-32-characters
JWT_EXPIRE=7d

# Email (optional - for password reset)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# File Upload (optional)
MAX_FILE_SIZE=5000000
FILE_UPLOAD_PATH=./uploads
```

### Frontend (.env)
```env
# API Configuration
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_APP_NAME=BlogApp

# Optional: Analytics
REACT_APP_GA_ID=your-google-analytics-id
```

## Troubleshooting

### Common Issues

1. **CORS Errors**
   - Ensure backend CORS is configured for frontend URL
   - Check if API URL in frontend matches backend

2. **MongoDB Connection**
   - Verify MongoDB is running locally
   - Check connection string format
   - Ensure network access for MongoDB Atlas

3. **JWT Token Issues**
   - Check if JWT_SECRET is set
   - Verify token expiration
   - Clear localStorage and re-login

4. **Build Failures**
   - Clear node_modules and reinstall
   - Check Node.js version compatibility
   - Verify all environment variables are set

### Debug Commands
```bash
# Check ports
netstat -tulpn | grep :5000
netstat -tulpn | grep :3000

# View logs
cd server && npm run dev --verbose
cd client && npm start --verbose

# Database connection test
node -e "require('./server/config/database.js')"
```

## Performance Optimization

### Backend Optimizations
- Database indexing on frequently queried fields
- Implement caching with Redis
- Use compression middleware
- Optimize database queries
- Implement rate limiting

### Frontend Optimizations
- Code splitting with React.lazy()
- Image optimization and lazy loading
- Bundle size optimization
- Service worker for caching
- Performance monitoring

## Security Best Practices

### Backend Security
- Input validation and sanitization
- Rate limiting on API endpoints
- Helmet.js for security headers
- HTTPS in production
- Regular dependency updates
- SQL injection prevention
- XSS protection

### Frontend Security
- Content Security Policy
- Secure token storage
- Input sanitization
- HTTPS enforcement
- Dependency vulnerability scanning

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Review Checklist
- [ ] Code follows style guidelines
- [ ] Tests are added/updated
- [ ] Documentation is updated
- [ ] No console.log statements
- [ ] Environment variables are documented
- [ ] Security considerations addressed

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Resources & References

### Documentation
- [React Documentation](https://reactjs.org/docs)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [MongoDB Manual](https://docs.mongodb.com/manual/)
- [JWT.io](https://jwt.io/introduction/)

### Tutorials
- [Full Stack React & Node Tutorial](https://www.youtube.com/watch?v=7CqJlxBYj-M)
- [JWT Authentication Guide](https://blog.logrocket.com/jwt-authentication-best-practices/)
- [MongoDB Atlas Setup](https://docs.atlas.mongodb.com/getting-started/)

### Tools
- [Postman](https://www.postman.com/) - API testing
- [MongoDB Compass](https://www.mongodb.com/products/compass) - Database GUI
- [VS Code](https://code.visualstudio.com/) - Recommended editor

## Support

For support, email support@blogapp.com or create an issue in the GitHub repository.

---

**Happy Coding! 🚀**

*Built with ❤️ using the MERN Stack*