# SecureWipe - Certified Data Sanitization Platform

A full-stack web application for managing certified data sanitization with digital certificates. Users sign up, get a unique product key, use a desktop app to wipe drives, and view wipe history on the web dashboard.

## Project Structure

```
SecureX/
├── BE/                           # Backend (Node.js + Express)
│   ├── auth/                     # Authentication routes
│   ├── certificate/              # Certificate management routes
│   ├── dashboard/                # Dashboard analytics routes
│   ├── db/                       # Database client
│   ├── middleware/               # Express middleware
│   ├── router/                   # Main API router
│   ├── config.js                 # Configuration
│   ├── server.js                 # Express server
│   ├── .env                      # Environment variables
│   └── package.json              # Dependencies
│
└── FE/                           # Frontend (React + Vite)
    ├── src/
    │   ├── components/           # React components (Header, Footer)
    │   ├── context/              # React Context (AuthContext)
    │   ├── pages/                # Page components
    │   ├── routes/               # Route definitions
    │   ├── utils/                # Utility functions
    │   ├── App.jsx               # Main App component
    │   ├── main.jsx              # React entry point
    │   └── index.css             # Global styles
    ├── index.html                # HTML template
    ├── vite.config.js            # Vite configuration
    └── package.json              # Dependencies
```

## Tech Stack

- **Frontend:** React 18 + Vite + React Router v6 + Lucide React
- **Backend:** Node.js + Express (ES modules)
- **Database:** Supabase (PostgreSQL)
- **Authentication:** JWT (jsonwebtoken + bcrypt)
- **File Upload:** Multer (memory storage)
- **Styling:** Pure CSS with design variables (no frameworks)

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd BE
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file with your configuration:
   ```env
   PORT=3000
   JWT_SECRET=your_jwt_secret_here
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_KEY=your_supabase_anon_key
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

   The backend will run on `http://localhost:3000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd FE
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   The frontend will run on `http://localhost:5173`

## Database Schema

SecureWipe requires three tables in Supabase:

### users
- `id` (uuid, primary key)
- `name` (text)
- `email` (text, unique)
- `password_hash` (text)
- `product_key` (text, unique)
- `created_at` (timestamp)

### certificates
- `id` (text, primary key)
- `product_key` (text, references users)
- `device_name` (text)
- `capacity` (text)
- `passes` (text)
- `wipe_date` (timestamp)
- `method` (text)
- `hash` (text)
- `created_at` (timestamp)

### user_stats
- `id` (uuid, references users, primary key)
- `product_key` (text, references users, unique)
- `total_wipes` (integer)
- `certificates_issued` (integer)

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user data (protected)

### Certificates
- `POST /api/cert/create` - Create new certificate
- `GET /api/cert/verify-by-id/:certid` - Verify certificate by ID
- `POST /api/cert/verify` - Verify certificate file (multipart)

### Dashboard
- `GET /api/dashboard/stats` - Get user statistics (protected)

## Features

### Frontend Pages

1. **Landing Page** - Hero section, features, how it works, stats banner
2. **Login** - Email/password authentication with validation
3. **Signup** - User registration with password confirmation
4. **Dashboard** - User stats, product key display, recent activity
5. **Verify** - Certificate verification by ID or file upload
6. **Download** - Desktop app downloads and instructions
7. **FAQ** - Frequently asked questions with accordion

### Key Features

- ✅ JWT-based authentication
- ✅ Product key generation and masking
- ✅ Certificate creation and verification
- ✅ Wipe history tracking
- ✅ Digital signatures (SHA-256)
- ✅ Responsive design
- ✅ Loading states with skeleton screens
- ✅ Error handling and validation
- ✅ Protected routes
- ✅ NIST SP 800-88 Rev. 1 compliance

## Environment Variables

### Backend (.env)

```env
PORT=3000
JWT_SECRET=generate_a_strong_secret_key_here
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your_anon_public_key
```

### Frontend

The frontend connects to the backend via the API constant in pages:
```javascript
const API = 'http://localhost:3000';
```

## Design System

The application uses a custom CSS design system with:

- **Colors:** Teal (#0F6E56), text grays, danger red
- **Typography:** System fonts with fallbacks
- **Spacing:** Consistent rem-based scale
- **Radius:** 4 scale levels (sm, md, lg, xl)
- **Components:** Buttons, cards, forms, badges, accordion

## Building for Production

### Backend
```bash
cd BE
npm start
```

### Frontend
```bash
cd FE
npm run build
```

The production build will be in `FE/dist/`.

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- iOS Safari 14+
- Chrome for Android

## License

MIT

## Support

For issues or questions, contact support@securewipe.example.com
