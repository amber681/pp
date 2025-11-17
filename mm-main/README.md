# 🅿️ ParkManager - Smart Parking Tracking System

A modern, full-stack parking management system built with the MERN stack, Firebase authentication, MongoDB, and Tailwind CSS.

## ✨ Key Features

- **📊 Real-time Parking Dashboard**: Users see available spaces and parked vehicles in real-time
- **🔐 Secure Authentication**: Firebase-powered login with Email/Password and Google OAuth
- **🚗 Vehicle Management**: Admin can add/remove vehicles with automatic tracking
- **📈 Live Occupancy Monitoring**: Real-time occupancy percentage and parking status
- **👥 Role-based Access**: Separate user and admin interfaces with protected routes
- **📱 Fully Responsive**: Works seamlessly on desktop, tablet, and mobile
- **🎨 Modern UI**: Beautiful, intuitive interface with Tailwind CSS

## 🛠️ Technology Stack

### Frontend

- **React 18** with TypeScript
- **Vite** - Lightning-fast build tool
- **React Router 6** - Client-side routing
- **Tailwind CSS 3** - Modern utility-first CSS
- **Radix UI** - Accessible component library
- **Lucide React** - Beautiful icon library
- **Firebase** - Authentication and user management

### Backend

- **Express.js** - RESTful API server
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **TypeScript** - Type-safe backend code

### DevOps & Tools

- **pnpm** - Fast package manager
- **Vite** - Development server
- **TypeScript** - Type checking

## 📋 Prerequisites

- **Node.js** 18+ (18.20.0 or higher)
- **pnpm** 10+ (or npm/yarn)
- **MongoDB** (local or cloud)
- **Firebase Account** (for authentication)

## 🚀 Quick Start

### 1. Clone & Install

```bash
# Install dependencies
pnpm install
```

### 2. Set Up Environment Variables

```bash
# Copy the example file
cp .env.example .env

# Edit .env with your MongoDB connection string
# For local MongoDB:
# MONGODB_URI=mongodb://localhost:27017/parking-system
#
# For MongoDB Atlas (cloud):
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/parking-system
```

### 3. Start MongoDB

```bash
# If using local MongoDB
mongod

# If using MongoDB Atlas, no local setup needed
```

### 4. Start Development Server

```bash
pnpm dev
```

The app will be available at `http://localhost:5173`

## 🔐 Authentication Setup

### Firebase Configuration

The Firebase configuration is already set up in `client/lib/firebase.ts`:

- Project ID: `jyoti-bcf89`
- Auth Domain: `jyoti-bcf89.firebaseapp.com`

### Create Admin Account

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to Authentication → Users
4. Click "Add User"
5. Create account:
   - Email: `admin@parking.com`
   - Password: `Admin@12345`

**Or** simply try logging in as admin with these credentials - Firebase will create the account if it's allowed.

### User Registration

Users can sign up directly in the app via:

- Email & Password
- Google OAuth

## 📱 How to Use

### For Regular Users

1. Click **"Sign Up"** on the homepage
2. Create account using email or Google
3. View the **User Dashboard** showing:
   - Total parking spaces
   - Available spaces
   - Occupied spaces
   - List of currently parked vehicles
4. Log out when done

### For Administrators

1. On the login page, click **"Admin Login"**
2. Enter credentials:
   - Email: `admin@parking.com`
   - Password: `Admin@12345`
3. Access **Admin Dashboard** to:
   - Add new vehicles by vehicle number
   - Remove parked vehicles
   - Update total parking spaces
   - View real-time parking statistics
4. Manage all parking operations

## 📁 Project Structure

```
parkmanager/
├── client/
│   ├── pages/
│   │   ├── Home.tsx              # Landing page
│   │   ├── Login.tsx             # User/Admin login
│   │   ├── SignUp.tsx            # User registration
│   │   ├── Dashboard.tsx         # User dashboard
│   │   ├── Admin.tsx             # Admin dashboard
│   │   └── NotFound.tsx          # 404 page
│   ├── components/
│   │   ├── ui/                   # Radix UI components
│   │   └── protected-route.tsx   # Route protection
│   ├── lib/
│   │   ├── firebase.ts           # Firebase config
│   │   ├── auth-context.tsx      # Auth provider
│   │   └── utils.ts              # Utilities
│   ├── App.tsx                   # Main app with routes
│   ├── global.css                # Global styles & theme
│   └── vite-env.d.ts            # Vite types
├── server/
│   ├── models/
│   │   ├── Vehicle.ts            # Vehicle schema
│   │   └── ParkingSpace.ts       # Parking space schema
│   ├── routes/
│   │   ├── vehicles.ts           # Vehicle endpoints
│   │   └── demo.ts               # Demo endpoint
│   └── index.ts                  # Server setup
├── shared/
│   └── api.ts                    # Shared types
├── package.json
├── tailwind.config.ts            # Tailwind theme
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🔌 API Endpoints

### Vehicle Management

- `GET /api/vehicles` - Get all vehicles
- `GET /api/parking-status` - Get current parking status
- `POST /api/vehicles/add` - Add vehicle (requires vehicle number)
- `POST /api/vehicles/remove` - Remove vehicle (requires vehicle number)
- `PUT /api/parking-spaces` - Update total spaces (requires totalSpaces)

### Example Requests

```javascript
// Add a vehicle
fetch("/api/vehicles/add", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ vehicleNumber: "MH01AB1234" }),
});

// Remove a vehicle
fetch("/api/vehicles/remove", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ vehicleNumber: "MH01AB1234" }),
});

// Update parking spaces
fetch("/api/parking-spaces", {
  method: "PUT",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ totalSpaces: 150 }),
});
```

## 🗄️ Database Schema

### Vehicle Model

```typescript
{
  _id: ObjectId,
  vehicleNumber: String (unique, uppercase),
  entryTime: Date,
  exitTime: Date | null,
  status: 'parked' | 'exited',
  createdAt: Date,
  updatedAt: Date
}
```

### ParkingSpace Model

```typescript
{
  _id: ObjectId,
  totalSpaces: Number,
  lastUpdated: Date,
  createdAt: Date,
  updatedAt: Date
}
```

## 🎨 Theming & Colors

The app uses a modern blue color scheme optimized for parking management:

- **Primary**: Blue (`#2b9dff`)
- **Accent**: Indigo (`#5ebdff`)
- **Success**: Green (available spaces)
- **Warning**: Orange (occupied spaces)
- **Error**: Red (destructive actions)

Customize colors in `client/global.css` and `tailwind.config.ts`

## 📊 Responsive Design Breakpoints

- **Mobile**: 320px - 639px
- **Tablet**: 640px - 1023px
- **Desktop**: 1024px+

All pages are fully responsive and tested across devices.

## 🧪 Testing

### Manual Testing Checklist

- [ ] Homepage loads correctly
- [ ] Sign Up flow works
- [ ] Email/Password login works
- [ ] Google OAuth works
- [ ] User dashboard displays correctly
- [ ] Admin login works
- [ ] Admin can add vehicle
- [ ] Admin can remove vehicle
- [ ] Admin can update parking spaces
- [ ] Real-time updates work
- [ ] Logout works
- [ ] Protected routes redirect correctly

## 📦 Build & Deployment

### Local Build

```bash
pnpm build
```

This creates optimized production builds in `dist/`.

### Deploy to Netlify

```bash
# Connect your repository to Netlify
# Deploy automatically on push
```

### Deploy to Vercel

```bash
# Connect your repository to Vercel
# Deploy automatically on push
```

### Deploy to Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN pnpm install
RUN pnpm build
CMD ["pnpm", "start"]
```

## 🔒 Security Best Practices

1. **Firebase Auth**: All authentication handled securely
2. **Protected Routes**: Admin routes require authentication and role verification
3. **Input Validation**: All API endpoints validate input
4. **CORS**: Configured for secure cross-origin requests
5. **Environment Variables**: Sensitive data in `.env` (never committed)

## 🐛 Troubleshooting

### MongoDB Connection Issues

```bash
# Check if MongoDB is running
mongod --version

# If using local MongoDB, ensure it's started:
mongod

# If using MongoDB Atlas, verify:
# 1. Correct connection string in .env
# 2. Network access enabled in Atlas dashboard
# 3. Username/password are correct
```

### Firebase Auth Issues

```
Error: "Could not create user"
→ Ensure Firebase project is properly initialized
→ Check API keys in client/lib/firebase.ts
→ Enable Email/Password and Google providers in Firebase Console
```

### Port Already in Use

```bash
# If port 5173 is busy, Vite will use next available port
# Check the terminal output for the actual URL
```

## 📚 Documentation Links

- [Firebase Setup Guide](https://firebase.google.com/docs/web/setup)
- [MongoDB Atlas Guide](https://docs.mongodb.com/atlas/getting-started/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [React Router Guide](https://reactrouter.com/en/main)
- [Express.js Documentation](https://expressjs.com/)

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 🎉 Features Roadmap

- [ ] Payment integration (Stripe)
- [ ] Email notifications
- [ ] SMS alerts
- [ ] QR code vehicle entry
- [ ] Monthly reports & analytics
- [ ] Mobile app (React Native)
- [ ] Multi-location support
- [ ] Reservation system

## 💬 Support

For issues, questions, or suggestions:

1. Check the [Troubleshooting](#-troubleshooting) section
2. Review related documentation
3. Create an issue in the repository

---

**Made with ❤️ for modern parking management**
