# Backend API Documentation

A Node.js + Express + MongoDB backend with user authentication and profile management.

## Features

- ✅ User Registration with email validation
- ✅ User Login with JWT authentication
- ✅ Profile image upload with Cloudinary
- ✅ Get user profile (protected route)
- ✅ Update user profile (protected route)
- ✅ Error handling middleware
- ✅ Password hashing with bcrypt
- ✅ Input validation

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Cloudinary** - Image storage
- **Multer** - File upload handling
- **Validator** - Email validation

## Installation

1. Install dependencies:
```bash
npm install
```

2. Setup environment variables:
   - See `ENV_SETUP.md` for detailed instructions
   - Create a `.env` file with required variables

3. Start the server:
```bash
# Development mode with nodemon
npm run app

# Production mode
npm start
```

## API Endpoints

### Public Routes

#### POST `/api/user/register`
Register a new user
- **Body** (multipart/form-data):
  - `name` (string, required)
  - `email` (string, required)
  - `password` (string, required, min 6 characters)
  - `profileImage` (file, optional)
- **Response**: User object + JWT token

#### POST `/api/user/login`
Login with existing credentials
- **Body** (JSON):
  - `email` (string, required)
  - `password` (string, required)
- **Response**: User object + JWT token

### Protected Routes
(Require `Authorization: Bearer <token>` header)

#### GET `/api/user/profile`
Get current user profile
- **Headers**: `Authorization: Bearer <token>`
- **Response**: User object

#### PUT `/api/user/profile`
Update user profile
- **Headers**: `Authorization: Bearer <token>`
- **Body** (multipart/form-data):
  - `name` (string, optional)
  - `profileImage` (file, optional)
- **Response**: Updated user object

## Project Structure

```
backend/
├── config/
│   ├── cloudinary.js    # Cloudinary configuration
│   └── db.js            # MongoDB connection
├── controllers/
│   └── userController.js # User-related business logic
├── middleware/
│   ├── auth.js          # JWT authentication middleware
│   ├── errorHandler.js  # Error handling middleware
│   └── multer.js        # File upload configuration
├── models/
│   └── userModel.js     # User schema
├── routes/
│   └── userRoute.js     # User routes
├── server.js            # Entry point
├── package.json         # Dependencies
└── ENV_SETUP.md         # Environment setup guide
```

## User Model Schema

```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  profileImage: {
    url: String,
    public_id: String
  },
  isEmailVerified: Boolean (default: false),
  createdAt: Date,
  updatedAt: Date
}
```

## Security Features

- Passwords are hashed with bcrypt (salt rounds: 10)
- JWT tokens for authentication
- Password field excluded from API responses
- Email validation
- Protected routes with authentication middleware
- Error messages sanitized

## Notes

- Profile images are uploaded to Cloudinary and automatically resized to 200x200px
- Old profile images are automatically deleted when updating
- Email verification is optional (currently disabled by default)
- CORS is enabled for all origins (configure for production)

## Future Enhancements

- Email verification system
- Password reset functionality
- Refresh tokens
- Rate limiting
- Request validation middleware
- API documentation with Swagger

