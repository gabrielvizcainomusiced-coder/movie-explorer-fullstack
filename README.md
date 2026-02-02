# Movie Explorer Full-Stack

A full-stack movie management application with PostgreSQL database, demonstrating modern web development practices.

## 🎯 Project Overview

This monorepo contains both frontend and backend for a complete movie management system, built to demonstrate:
- Full-stack development with separation of concerns
- RESTful API design
- Docker containerization
- Test-Driven Development (TDD)
- PostgreSQL database design

## 📁 Project Structure
```
movie-explorer-fullstack/
├── frontend/          # React + Vite application
├── backend/           # Node.js + Express + PostgreSQL API
└── README.md          # This file
```

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 18+ (for local development)

### Running the Full Stack
```bash
# Start backend (from root)
cd backend
docker-compose up --build

# In a new terminal, start frontend
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`
The backend API will be available at `http://localhost:5000`

## 🎨 Frontend

**Tech Stack:**
- React 18
- Vite
- Modern CSS

**Features:**
- Movie browsing and management
- Search and filtering
- Responsive design

## 🔧 Backend

**Tech Stack:**
- Node.js + Express
- PostgreSQL
- Docker
- Jest (testing)

**Features:**
- RESTful API
- CRUD operations
- Input validation
- Database migrations
- Comprehensive test suite

## 🧪 Testing
```bash
# Run backend tests
cd backend
npm test

# Run backend tests in watch mode
npm run test:watch
```

## 🏗️ Architecture

### Frontend → Backend Communication
```
┌─────────────┐      HTTP/REST      ┌─────────────┐
│   React     │ ←──────────────────→ │   Express   │
│  Frontend   │    localhost:5000    │   Backend   │
└─────────────┘                      └──────┬──────┘
                                            │
                                            ↓
                                     ┌─────────────┐
                                     │ PostgreSQL  │
                                     │  Database   │
                                     └─────────────┘
```

### API Endpoints

- `GET /api/movies` - Get all movies
- `GET /api/movies/:id` - Get movie by ID
- `POST /api/movies` - Create new movie
- `PUT /api/movies/:id` - Update movie
- `DELETE /api/movies/:id` - Delete movie

## 🌍 Environment Variables

### Backend (.env)
```env
PORT=5000
DB_HOST=postgres
DB_PORT=5432
DB_NAME=movieexplorer
DB_USER=postgres
DB_PASSWORD=postgres
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 📚 Learning Objectives

This project demonstrates:
- ✅ Monorepo structure
- ✅ Full-stack JavaScript development
- ✅ RESTful API design
- ✅ Docker containerization
- ✅ PostgreSQL database design
- ✅ Test-Driven Development
- ✅ Environment configuration
- ✅ Git version control

## 🔄 Development Workflow

1. **Backend-First Development:**
   - Write tests for new endpoints
   - Implement API functionality
   - Verify with Postman/curl

2. **Frontend Integration:**
   - Update API service layer
   - Build UI components
   - Connect to backend

## 📝 TODO / Future Enhancements

- [ ] Add unit tests with TDD
- [ ] Add user authentication (JWT)
- [ ] Implement search/filter functionality
- [ ] Add movie poster uploads
- [ ] Create user watchlists
- [ ] Add movie reviews and ratings
- [ ] Deploy to production

## 🤝 Portfolio Project

This is a demonstration project showcasing full-stack development skills.

**Related Projects:**
- [Movie Explorer (TMDB API version)](https://github.com/gabrielvizcainomusiced-coder/movie-explorer) - API integration
- [Movie Explorer API](https://github.com/gabrielvizcainomusiced-coder/movie-explorer-api) - Standalone backend

## 📄 License

MIT

## 👤 Author

Gabriel Vizcaino
- GitHub: [@gabrielvizcainomusiced-coder](https://github.com/gabrielvizcainomusiced-coder)
EOF