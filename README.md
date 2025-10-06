# MERN Blog Application

A full-stack blog application built with the MERN stack (MongoDB, Express.js, React, Node.js) featuring a modern, responsive design.

## 🚀 Features

- **Create Posts**: Add new blog posts with title and content
- **View Posts**: Browse all posts in a responsive grid layout
- **Post Details**: Read full post content with detailed view
- **Delete Posts**: Remove posts you no longer need
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Modern UI**: Clean, professional interface with smooth animations

## 🛠️ Tech Stack

### Frontend
- **React 19.1.1** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **CSS3** - Responsive design with modern styling
- **ESLint** - Code linting and formatting

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling

## 📱 Responsive Design

The application is fully responsive with breakpoints for:
- **Mobile** (< 768px): Single column layout
- **Tablet** (768px - 1024px): Side-by-side layout
- **Desktop** (> 1024px): Multi-column grid layout

## 🏗️ Project Structure

```
mern-blog-app/
├── blog-backend/          # Backend API server
│   ├── models/           # Database models
│   ├── routes/           # API routes
│   └── server.js         # Express server setup
├── blog-frontend/        # React frontend
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── App.jsx       # Main app component
│   │   └── index.css     # Global styles
│   └── package.json      # Frontend dependencies
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/pirgan/mern-blog-app.git
   cd mern-blog-app
   ```

2. **Install backend dependencies**
   ```bash
   cd blog-backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../blog-frontend
   npm install
   ```

4. **Start MongoDB**
   - Make sure MongoDB is running on your system
   - Default connection: `mongodb://localhost:27017/blog`

5. **Start the backend server**
   ```bash
   cd blog-backend
   npm start
   ```
   Server will run on `http://localhost:5000`

6. **Start the frontend development server**
   ```bash
   cd blog-frontend
   npm run dev
   ```
   Frontend will run on `http://localhost:5173`

## 📖 API Endpoints

- `GET /api/posts` - Get all posts
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create new post
- `DELETE /api/posts/:id` - Delete post

## 🎨 UI Components

- **AddPost**: Form for creating new posts
- **PostList**: Grid display of all posts
- **PostDetails**: Individual post view
- **App**: Main application with navigation

## 🔧 Development

### Frontend Development
```bash
cd blog-frontend
npm run dev    # Start development server
npm run build  # Build for production
npm run lint   # Run ESLint
```

### Backend Development
```bash
cd blog-backend
npm start      # Start production server
npm run dev    # Start with nodemon (if configured)
```

## 📝 Code Quality

- **Comprehensive Comments**: All components include detailed JSDoc comments
- **ESLint Configuration**: Consistent code formatting
- **Responsive CSS**: Mobile-first design approach
- **Modern React Patterns**: Functional components with hooks

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Danko Pirgan**
- GitHub: [@pirgan](https://github.com/pirgan)
- Company: Scalefocus
- Location: Skopje, Macedonia

## 🙏 Acknowledgments

- Built as part of MERN stack learning journey
- Inspired by modern web development best practices
- Special thanks to the React and Node.js communities
