# Environment Variables Setup

Create a `.env` file in the backend directory with the following variables:

## Server Configuration
```
PORT=5000
```

## Database Configuration
```
MONGO_URI=mongodb://localhost:27017/your_database_name
```
Or for MongoDB Atlas:
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/database_name
```

## JWT Configuration
```
JWT_SECRET=your_jwt_secret_key_here_should_be_long_and_random
```

## Cloudinary Configuration (for image uploads)
```
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

## Optional: Payment Gateway Configuration
```
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
```

## How to Get These Values

### MongoDB
- Local: Install MongoDB and use `mongodb://localhost:27017/your_database_name`
- Cloud: Sign up at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and get your connection string

### JWT Secret
- Generate a random string (at least 32 characters): `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

### Cloudinary
- Sign up at [Cloudinary](https://cloudinary.com/)
- Get your credentials from the dashboard

### Payment Gateways (Optional)
- Razorpay: [https://razorpay.com/](https://razorpay.com/)
- Stripe: [https://stripe.com/](https://stripe.com/)

