# ⚡ ParkManager - Quick Start Guide (Updated)

## 🎯 Key Updates

- **Fixed Admin Credentials**: ID: `MMDU1323` | Password: `mullana@mmdu1`
- **Vehicle Request System**: Users can request parking spots
- **Auto-Approval**: Requests auto-approve if space available (≤2000)
- **Admin Approval**: If full, admin must approve
- **Status Tracking**: Green (approved) / Yellow (pending)

## 🚀 5-Minute Setup

### What You'll Need

- A MongoDB instance (cloud: MongoDB Atlas - already configured!)
- Firebase account (already configured)
- Node.js 18+ installed

### Step 1: MongoDB is Ready ✅

The MongoDB URI is already configured to use: `mongodb+srv://ambersharma457:***@cluster0.69ivl4v.mongodb.net`

You don't need to set anything up - it's already connected!

### Step 2: Start Development (30 seconds)

```bash
# Terminal: Start the app
pnpm dev

# The app opens at http://localhost:5173
```

That's it! 🎉

---

## 🔑 Credentials

### Admin Login

- **Admin ID**: `MMDU1323`
- **Password**: `mullana@mullana@mmdu1`
- Uses the regular login form (not a special admin page)
- Can: Add/remove vehicles, approve requests, manage parking

### Regular Users

- Sign up with email/password on the app
- Can: Request parking spots, view status
- Note: NO Google login on signup (email/password only)

⚠️ **Important**: Admin account (`admin@parking.com`) must exist in Firebase first:

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select project "jyoti-bcf89"
3. Go to Authentication → Users
4. Click "Add User"
5. Create account:
   - Email: `admin@parking.com`
   - Password: `Admin@12345`

---

## 📱 System Pages & Features

### 🏠 **Home Page** (`/`)

- Landing page with features
- Sign Up / Sign In buttons

### 📝 **Sign Up** (`/signup`)

- Create user account
- Email & password ONLY (no Google on signup)

### 🔓 **Login** (`/login`)

- Sign in as regular user or admin
- Email/password: Regular user login
- Admin ID: `MMDU1323` | Password: `mullana@mmdu1`
- Google login available for users only

### 👤 **User Dashboard** (`/dashboard`)

After login, see:

- Total parking spaces (2000)
- Available spaces
- Occupied spaces
- List of parked vehicles
- "Request Parking" button

### 🚗 **Request Vehicle** (`/request-vehicle`)

Users can:

- Enter vehicle number
- Request a spot
- See status:
  - ✅ **GREEN (Scheduled)**: Auto-approved (space available)
  - ⏳ **YELLOW (Pending)**: Waiting admin review
  - ❌ **RED (Rejected)**: Denied by admin
- View all their requests with progress bars

### 🛠️ **Admin Dashboard** (`/admin`)

Admin can:

- View all vehicles & parking status
- Add vehicle manually (legacy system)
- Remove vehicle
- Update total parking spaces
- **APPROVE/REJECT pending requests**
  - Shows all pending user requests
  - Can approve → vehicle gets parked
  - Can reject → must provide reason

---

## 🧪 Quick Test Flow

### Test as Regular User

1. Go to **Sign Up**
2. Create account: `test@example.com` / `Test@12345`
3. Redirected to **Dashboard**
4. Click "Request Parking"
5. Enter vehicle number: `TEST12345`
6. See **GREEN bar** (auto-approved since space available)
7. Vehicle appears in pending list

### Test as Admin

1. Go to **Login**
2. Use Admin ID: `MMDU1323` | Password: `mullana@mmdu1`
3. Redirected to **Admin Dashboard**
4. See "Pending Vehicle Requests" section
5. View user's request for TEST12345
6. Click "Approve" or "Reject"
7. If approved → vehicle moves to parked list
8. If rejected → appears as rejected in user's dashboard

### Test Auto-Rejection (Full Parking)

1. As admin, update total spaces to `1` (just for testing)
2. As user, request a new vehicle
3. See **YELLOW bar** (pending) since no space available
4. As admin, review and approve/reject the request

---

## 📊 System Logic

### Vehicle Request Flow

```
USER REQUESTS VEHICLE
    ↓
CHECK AVAILABLE SPACES (out of 2000)
    ↓
SPACE AVAILABLE?
├─ YES → Auto-approve (GREEN) → Add to parking immediately
└─ NO  → Set to pending (YELLOW) → Admin must approve
    ↓
ADMIN REVIEWS (if pending)
├─ APPROVE → Vehicle added to parking (GREEN)
└─ REJECT  → Mark as rejected (RED) + reason sent to user
```

### Auto-Approval

- If `availableSpaces > 0`: Immediate approval ✅
- Vehicle added to parking automatically
- User sees green bar instantly

### Admin Approval

- If `availableSpaces = 0`: Pending status ⏳
- Goes to admin pending requests list
- Admin can approve or reject
- User sees status update in real-time

---

## 🔄 Real-Time Updates

Both dashboards refresh every 5 seconds:

- Vehicle list updates
- Parking status updates
- Request status changes

---

## 📚 Key Features

### For Users

✅ Request parking spot with vehicle number
✅ See real-time parking availability
✅ Track request status with visual bars
✅ View all past requests
✅ Google login support
✅ Secure Firebase authentication

### For Admins

✅ Fixed admin credentials (MMDU1323)
✅ Approve/reject pending requests
✅ Add/remove vehicles manually (legacy)
✅ Update total parking spaces
✅ View all parking statistics
✅ Real-time admin dashboard

---

## 🐛 Troubleshooting

### Admin Login Not Working

- Make sure `admin@parking.com` account exists in Firebase
- Use correct credentials: `MMDU1323` / `mullana@mmdu1`
- These are the FIXED admin credentials (can't change)

### MongoDB Connection Failed

- MongoDB Atlas connection is already configured
- Check internet connection
- If getting "Authentication failed", contact the system admin

### Vehicle Not Added After Approval

- Check if space became full between request and approval
- Refresh the page (auto-refresh every 5 seconds)
- Check admin dashboard for any errors

### Request Shows Wrong Status

- Try refreshing the page
- Wait for auto-refresh (5 seconds)
- Clear browser cache

---

## 🚀 Next Steps

1. **Test Everything**
   - Create user account
   - Request a vehicle
   - As admin, approve the request
   - See it appear in parking

2. **Monitor Parking**
   - Check available spaces in real-time
   - Process pending requests
   - Remove exited vehicles

3. **Manage Capacity**
   - Adjust total spaces as needed
   - Monitor occupancy percentage
   - Plan for peak hours

---

## 📞 Need Help?

- **Check README.md** - Full documentation
- **Check DEPLOYMENT.md** - Deployment guide
- Review this Quick Start guide again
- Contact system administrator with issues

---

## 🎉 You're Ready!

Your parking management system is now running with:

- 2000 total parking spaces
- Vehicle request system with auto-approval
- Admin approval workflow
- Real-time tracking
- Beautiful, modern UI

**Let's manage parking like pros!** 🅿️
