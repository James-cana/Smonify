# Smonify

<div align="center">

<img src="public/media/smonify.png" alt="Smonify Logo" width="200">

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.21-blue.svg)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-8.7-brightgreen.svg)](https://www.mongodb.com/)

</div>

---

## Description

**Smonify** is a music streaming web app that lets users enjoy music, explore artists, and manage playlists while also learning through built-in quizzes. Developed with Node.js and Express, it offers a smooth and easy listening experience.

### Key Features

- **Music Player** - Stream and enjoy your favorite tracks with a beautiful, intuitive interface
- **Music Categories** - Browse music by genre, artist, and mood
- **Interactive Quiz** - Test your music knowledge with fun quizzes
- **Quiz Records** - Track your quiz scores and progress over time
- **User Authentication** - Secure login system with password reset functionality
- **Modern UI** - Responsive design with a Spotify-inspired dark theme
- **Database Integration** - MongoDB for reliable data storage

---

## Screenshots

### Home Page
![Home Page Preview](https://drive.google.com/thumbnail?id=1_MyMZGdKkuZLcYepZgb9N3DlwTdoa5Qb&sz=w1920-h1080)

### Category Page
![Category Page Preview 1](https://drive.google.com/thumbnail?id=1Vsc8JdaZaB9fDylxiLEyra9ulcP9ukJV&sz=w1920-h1080)

![Category Page Preview 2](https://drive.google.com/thumbnail?id=1OMG4GE9CcnXgOZXwLFbx2ErrkdV34XbC&sz=w1920-h1080)

### Quiz
![Quiz Page Preview 1](https://drive.google.com/thumbnail?id=1U8tBZW36-go-mArFvYEFiQCtndXnFxEW&sz=w1920-h1080)

![Quiz Page Preview 2](https://drive.google.com/thumbnail?id=1tzhtuaBwvwJ_YKUkzNk65_QZmBtF0fxu&sz=w1920-h1080)

### Records
![Records Page Preview](https://drive.google.com/thumbnail?id=1g_qxH7JcZSJsVf7RU3y-eWNPC95aHehN&sz=w1920-h1080)

---

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling

### Frontend
- **EJS** - Embedded JavaScript templating
- **CSS3** - Custom styling with modern design
- **JavaScript** - Client-side interactivity

### Authentication & Security
- **Express Session** - Session management
- **Bcryptjs** - Password hashing
- **JWT** - JSON Web Tokens

### Additional Tools
- **Nodemailer** - Email service for password reset
- **Nodemon** - Development server auto-reload
- **Jest** - Testing framework
- **ESLint** - Code linting

---

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (v6 or higher) - [Download here](https://www.mongodb.com/try/download/community)
- **npm** (comes with Node.js) or **yarn**
- **Git** (optional) - [Download here](https://git-scm.com/)

---

## Quick Start Guide

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd Smonify
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Setup MongoDB

1. **Start MongoDB Service**
   - On Windows: MongoDB should start automatically as a service
   - On Mac/Linux: Run `mongod` in your terminal

2. **Create Database Connection**
   - Open MongoDB Compass (or your preferred MongoDB client)
   - Create a new connection with the following URL:
     ```
     mongodb://localhost:27017/smonify
     ```
   - Name: `Smonify`
   - Color: `Green` (optional)
   - Click **Create**

   **Alternative:** If you don't have MongoDB Compass, the database will be created automatically when you run the application.

### Step 4: Configure Environment Variables

Create a `.env` file in the root directory:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/smonify

# Session Secret (generate a random string)
SESSION_SECRET=your-super-secret-session-key-here

# Node Environment
NODE_ENV=development

# Port (optional, defaults to 3000)
PORT=3000

# Email Configuration (for password reset)
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

> **Note:** Generate a secure session secret. You can use: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

### Step 5: Run the Application

**Development Mode** (with auto-reload):
```bash
npm run dev
```

**Production Mode**:
```bash
npm start
```

### Step 6: Access the Application

Open your web browser and navigate to:
```
http://localhost:3000
```

The application will redirect you to the login page.

---

## Project Structure

```
Smonify/
├── bin/
│   └── www                 # Server entry point
├── config/
│   └── database.js         # MongoDB connection configuration
├── models/
│   ├── User.js             # User model
│   └── QuizResult.js       # Quiz result model
├── public/
│   ├── css/                # Stylesheets
│   ├── javascripts/        # Client-side JavaScript
│   └── media/              # Images, songs, and assets
│       ├── album/          # Album covers
│       ├── artist/         # Artist images
│       └── songs/          # Audio files
├── routes/
│   ├── index.js            # Home route
│   ├── login.js            # Authentication routes
│   ├── category.js         # Music category routes
│   ├── quiz.js             # Quiz routes
│   ├── about.js            # About page route
│   └── records.js          # Quiz records route
├── utils/
│   └── emailService.js     # Email service utilities
├── views/
│   ├── partials/           # Reusable EJS partials
│   └── *.ejs               # EJS templates
├── tests/                  # Test files
├── app.js                  # Express app configuration
├── package.json            # Dependencies and scripts
└── README.md               # Project documentation
```

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start the production server |
| `npm run dev` | Start development server with auto-reload |
| `npm run dev:debug` | Start with Node.js debugger |
| `npm test` | Run test suite |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Generate test coverage report |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint errors automatically |

---

## Usage

### Creating an Account

1. Navigate to the login page
2. Click "Sign Up" (if available) or use the default credentials
3. Complete the registration form

### Using the Music Player

1. Browse categories or search for songs
2. Click on any song to start playing
3. Use the player controls to pause, skip, or adjust volume

### Taking Quizzes

1. Navigate to the Quiz section
2. Answer music-related questions
3. Submit your answers and view your score
4. Check your records to track progress over time

---

## Security Features

- **Password Hashing** - Passwords are securely hashed using bcrypt
- **Session Management** - Secure session handling with HTTP-only cookies
- **Password Reset** - Secure OTP-based password reset via email
- **XSS Protection** - Input sanitization and output encoding

---

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---


## Acknowledgments

- Music icons and assets
- Open-source community libraries
- Inspiration from modern music streaming platforms
