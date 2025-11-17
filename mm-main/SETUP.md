# ParkManager - Parking Tracking System

A modern, full-stack parking management system built with MERN stack, Firebase authentication, and Tailwind CSS.

## 🚀 Features

- **User Authentication**: Email/Password and Google OAuth via Firebase
- **User Dashboard**: View real-time parking availability and parked vehicles
- **Admin Dashboard**: Manage vehicles, update parking spaces
- **Real-time Updates**: Live monitoring of parking status
- **Modern UI**: Beautiful, responsive interface with Tailwind CSS
- **MongoDB Integration**: Persistent data storage

## 📋 Prerequisites

- Node.js 18+ and pnpm
- MongoDB instance (local or cloud)
- Firebase project (already configured)

## ⚙️ Environment Setup

### 1. MongoDB Setup

You have two options:

#### Option A: Local MongoDB

```bash
# Install MongoDB Community Edition
# https://docs.mongodb.com/manual/installation/

# Start MongoDB
mongod
```

#### Option B: Cloud MongoDB (Recommended)

Use MongoDB Atlas (https://www.mongodb.com/cloud/atlas):

1. Create a free account
2. Create a cluster
3. Get your connection string
4. Use the connection string in your `.env` file

### 2. Environment Variables

Create a `.env` file in the project root:

```env
# MongoDB Connection String
MONGODB_URI=mongodb://localhost:27017/parking-system
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/parking-system

# Optional: Custom ping message
PING_MESSAGE=Server is running
```

## 🔐 Admin Account

The admin account uses fixed credentials:

- **Email**: `admin@parking.com`
- **Password**: `Admin@12345`

**Important**:

1. You must create this account in Firebase before logging in as admin
2. Go to Firebase Console → Authentication → Add user with these credentials
3. Or simply try logging in as admin, then create the account if it doesn't exist

## 📦 Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The app will be available at `http://localhost:5173`

## 🏗️ Project Structure

```
client/
  ├── pages/
  │   ├── Home.tsx          # Landing page
  │   ├── Login.tsx         # Login page
  │   ├── SignUp.tsx        # Sign up page
  │   ├── Dashboard.tsx     # User dashboard
  │   └── Admin.tsx         # Admin dashboard
  ├── lib/
  │   ├── firebase.ts       # Firebase configuration
  │   └── auth-context.tsx  # Authentication provider
  └── components/
      └── protected-route.tsx # Route protection component

server/
  ├── models/
  │   ├── Vehicle.ts        # Vehicle MongoDB model
  │   └── ParkingSpace.ts   # Parking space MongoDB model
  └── routes/
      └── vehicles.ts       # Vehicle management API routes

shared/
  └── api.ts               # Shared types and interfaces
```

## 🔌 API Endpoints

### Vehicle Management

- `GET /api/vehicles` - Get all vehicles
- `GET /api/parking-status` - Get current parking status
- `POST /api/vehicles/add` - Add a new vehicle
- `POST /api/vehicles/remove` - Remove a vehicle
- `PUT /api/parking-spaces` - Update total parking spaces

## 🧪 Testing the Application

### As a Regular User:

1. Click "Sign Up" on the landing page
2. Create an account with email/password or Google
3. View the user dashboard with parking status

### As Admin:

1. Click "Admin Login" on the login page
2. Use credentials: `admin@parking.com` / `Admin@12345`
3. Add/remove vehicles and manage parking spaces

## 🚀 Deployment

### Option 1: Netlify (Recommended)

1. [Connect to Netlify via MCP](#open-mcp-popover)
2. Deploy directly from the Builder.io interface

### Option 2: Vercel

1. [Connect to Vercel via MCP](#open-mcp-popover)
2. Deploy directly from the Builder.io interface

### Option 3: Manual Deployment

```bash
# Build the project
pnpm build

# Start production server
pnpm start
```

## 📱 Responsive Design

The application is fully responsive and works on:

- Desktop (1920px and above)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## 🎨 Styling

- **Framework**: Tailwind CSS 3
- **Component Library**: Radix UI
- **Icons**: Lucide React
- **Color Scheme**: Modern blue palette optimized for parking systems

## 🔒 Security Notes

1. **Firebase**: All authentication is handled securely through Firebase
2. **Admin Routes**: Protected with route guards that verify admin email
3. **API**: All endpoints validate input data
4. **Database**: MongoDB credentials should be stored in environment variables

## 📝 Database Initialization

The application automatically:

- Creates the `Vehicle` collection on first vehicle addition
- Creates the `ParkingSpace` document with default 100 spaces
- Initializes all necessary indexes

## 🐛 Troubleshooting

### MongoDB Connection Failed

- Ensure MongoDB is running
- Check your connection string in `.env`
- Verify network access if using MongoDB Atlas

### Firebase Authentication Issues

- Ensure your Firebase project is properly configured
- Check that the config in `client/lib/firebase.ts` is correct
- Verify API keys in Firebase Console

### Admin Login Not Working

- Create the admin account in Firebase Console
- Email: `admin@parking.com`
- Password: `Admin@12345`

## 📚 Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Router](https://reactrouter.com/)

## 📄 License

This project is provided as-is for educational and commercial purposes.

## 🤝 Support

For issues or questions, please refer to the troubleshooting section or check the relevant documentation links above.
